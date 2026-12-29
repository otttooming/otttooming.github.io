import { open, readFile } from 'node:fs/promises';
import path from 'node:path';
import { parse } from 'yaml';
import type { ImageSize } from './content';

/** The part of the webpack loader API that this loader needs. */
interface LoaderContext {
  resourcePath: string;
  addDependency: (file: string) => void;
}

/**
 * Next.js compiles the content in `public/content` with its own MDX compiler,
 * which does not know about frontmatter. This loader runs before it. It never
 * writes to the content files: it hides the frontmatter from the compiler and
 * exports what the pages need to know about a file:
 *
 * - `frontmatter`: the parsed YAML
 * - `excerpt`: the first paragraph as plain text
 * - `images`: the size of every image in the text and the frontmatter, to
 *   reserve space for it
 */
export default async function contentLoader(
  this: LoaderContext,
  source: string,
): Promise<string> {
  // Turbopack keeps its results, and does not notice changes to this file itself.
  this.addDependency(import.meta.filename);

  const [frontmatterBlock = '', yaml = ''] =
    /^---\r?\n([\s\S]*?)\r?\n---\r?\n/.exec(source) ?? [];
  const body = source.slice(frontmatterBlock.length);

  const frontmatter: unknown = parse(yaml);

  const exports = {
    frontmatter,
    excerpt: getExcerpt(body),
    images: await getImageSizes(getImages(body, frontmatter), this),
  };

  const code = Object.entries(exports).map(
    ([name, value]) => `export const ${name} = ${JSON.stringify(value)};`,
  );

  return [...code, '', body].join('\n');
}

const NOT_A_PARAGRAPH = /^(#|<|!\[|[-*] |\d+\. )/;

function getExcerpt(body: string) {
  const paragraph = body
    .split(/\r?\n\s*\r?\n/)
    .map((block) => block.trim())
    .find((block) => block && !NOT_A_PARAGRAPH.test(block));

  return (paragraph ?? '')
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/\*\*|`/g, '')
    .replace(/\s+/g, ' ');
}

const IMAGE = /!\[[^\]]*\]\(([^)\s]+)\)/g;

function getImages(body: string, frontmatter: unknown) {
  const { featured } = isObject(frontmatter) ? frontmatter : {};
  const { src, illustration } = isObject(featured) ? featured : {};
  const names = Array.from(body.matchAll(IMAGE), ([, name]) => name);

  return new Set([src, illustration, ...names].filter(isText));
}

const isObject = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null;

const isText = (value: unknown): value is string =>
  typeof value === 'string' && value !== '';

async function getImageSizes(
  names: Set<string>,
  { resourcePath, addDependency }: LoaderContext,
): Promise<Record<string, ImageSize>> {
  const sizes = Array.from(names, async (name) => {
    const file = path.join(path.dirname(resourcePath), name);
    addDependency(file);

    return [name, await getImageSize(file)] as const;
  });

  return Object.fromEntries(await Promise.all(sizes));
}

async function getImageSize(file: string) {
  const size = await READERS[path.extname(file).toLowerCase()]?.(file);

  if (!size?.width || !size.height) {
    throw new Error(
      `Could not read the size of ${file}. It has to be a PNG, JPEG or SVG`,
    );
  }

  return size;
}

const READERS: Record<
  string,
  (file: string) => Promise<ImageSize | undefined>
> = {
  '.png': readPngSize,
  '.jpg': readJpegSize,
  '.jpeg': readJpegSize,
  '.svg': readSvgSize,
};

async function readPngSize(file: string) {
  const handle = await open(file);

  try {
    const { buffer } = await handle.read({ buffer: Buffer.alloc(24) });

    return { width: buffer.readUInt32BE(16), height: buffer.readUInt32BE(20) };
  } finally {
    await handle.close();
  }
}

/** Skips from segment to segment until the one that starts the image frame. */
async function readJpegSize(file: string) {
  const data = await readFile(file);
  let offset = 2;

  while (offset < data.length) {
    const marker = data.readUInt8(offset + 1);
    const isFrame =
      marker >= 0xc0 && marker <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(marker);

    if (isFrame) {
      return {
        width: data.readUInt16BE(offset + 7),
        height: data.readUInt16BE(offset + 5),
      };
    }

    offset += 2 + data.readUInt16BE(offset + 2);
  }

  return undefined;
}

async function readSvgSize(file: string) {
  const [tag = ''] = /<svg[^>]*>/.exec(await readFile(file, 'utf8')) ?? [];
  const [, width, height] =
    /viewBox="[\d.-]+ [\d.-]+ ([\d.]+) ([\d.]+)"/.exec(tag) ?? [];

  return { width: Number(width), height: Number(height) };
}
