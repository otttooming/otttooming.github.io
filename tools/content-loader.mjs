import { open, readFile } from 'node:fs/promises';
import path from 'node:path';
import { parse } from 'yaml';

/**
 * Next.js compiles the content in `public/content` with its own MDX compiler,
 * which does not know about frontmatter. This loader runs before it. It never
 * writes to the content files: it hides the frontmatter from the compiler and
 * exports what the pages need to know about a file:
 *
 * - `frontmatter`: the parsed YAML
 * - `excerpt`: the first paragraph as plain text
 * - `images`: the size of every image in the text, to reserve space for it
 */
export default async function contentLoader(source) {
  const [frontmatterBlock = '', yaml = ''] =
    /^---\r?\n([\s\S]*?)\r?\n---\r?\n/.exec(source) ?? [];
  const body = source.slice(frontmatterBlock.length);

  const exports = {
    frontmatter: parse(yaml),
    excerpt: getExcerpt(body),
    images: await getImageSizes(body, this),
  };

  const code = Object.entries(exports).map(
    ([name, value]) => `export const ${name} = ${JSON.stringify(value)};`,
  );

  return [...code, '', body].join('\n');
}

const NOT_A_PARAGRAPH = /^(#|<|!\[|[-*] |\d+\. )/;

function getExcerpt(body) {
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

async function getImageSizes(body, { resourcePath, addDependency }) {
  const names = new Set(Array.from(body.matchAll(IMAGE), ([, name]) => name));

  const sizes = Array.from(names, async (name) => {
    const file = path.join(path.dirname(resourcePath), name);
    addDependency?.(file);

    return [name, await getImageSize(file)];
  });

  return Object.fromEntries(await Promise.all(sizes));
}

async function getImageSize(file) {
  const size = await READERS[path.extname(file).toLowerCase()]?.(file);

  if (!size?.width || !size.height) {
    throw new Error(`Could not read the size of ${file}`);
  }

  return size;
}

const READERS = {
  '.png': readPngSize,
  '.jpg': readJpegSize,
  '.jpeg': readJpegSize,
  '.svg': readSvgSize,
};

async function readHeader(file, length) {
  const handle = await open(file);

  try {
    const { buffer, bytesRead } = await handle.read({
      buffer: Buffer.alloc(length),
      position: 0,
    });

    return buffer.subarray(0, bytesRead);
  } finally {
    await handle.close();
  }
}

async function readPngSize(file) {
  const header = await readHeader(file, 24);

  return { width: header.readUInt32BE(16), height: header.readUInt32BE(20) };
}

/** Skips from segment to segment until the one that starts the image frame. */
async function readJpegSize(file) {
  const data = await readFile(file);
  let offset = 2;

  while (offset < data.length) {
    const marker = data[offset + 1];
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
}

async function readSvgSize(file) {
  const [tag] = /<svg[^>]*>/.exec(await readFile(file, 'utf8')) ?? [''];
  const [, , width, height] =
    /viewBox="([\d.-]+) ([\d.-]+) ([\d.]+) ([\d.]+)"/.exec(tag)?.slice(1) ?? [];

  return { width: Number(width), height: Number(height) };
}
