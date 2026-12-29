import assert from 'node:assert/strict';
import { globSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { test } from 'node:test';

// TypeScript does not know the names in CSS files, so this compares them.

const read = (pattern: string) =>
  globSync(pattern).map((file) => ({
    file,
    text: readFileSync(file, 'utf8').replace(/\/\*[\s\S]*?\*\//g, ''),
  }));

const styles = read('src/**/*.css');
const scripts = read('src/{app,components}/**/*.{ts,tsx}');

const find = (text: string, pattern: RegExp) =>
  new Set(Array.from(text.matchAll(pattern), ([match, name = match]) => name));

test('every class has styles, and all styles are in use', () => {
  const problems: string[] = [];
  const imported = new Set<string>();

  for (const { file, text } of scripts) {
    const name = /import styles from '(.+)'/.exec(text)?.[1];

    if (!name) {
      continue;
    }

    const cssFile = path.join(path.dirname(file), name);
    const css = styles.find((style) => style.file === cssFile)?.text ?? '';
    const defined = find(css, /\.([a-z]\w*)(?=[^{};]*\{)/gi);
    const used = find(text, /\bstyles\.(\w+)/g);

    imported.add(cssFile);

    for (const className of used.difference(defined)) {
      problems.push(`${file} uses ${className}, which ${cssFile} lacks`);
    }

    // Any class can be behind `styles[variant]`.
    if (!text.includes('styles[')) {
      for (const className of defined.difference(used)) {
        problems.push(`Nothing uses ${className} in ${cssFile}`);
      }
    }
  }

  for (const { file } of styles) {
    if (file.endsWith('.module.css') && !imported.has(file)) {
      problems.push(`Nothing uses ${file}`);
    }
  }

  assert(!problems.length, `\n${problems.join('\n')}\n`);
});

test('every custom property is set, and all of them are in use', () => {
  const text = [...styles, ...scripts].map((file) => file.text).join('\n');
  const used = find(text, /(?:var\(|style\(|PropertyValue\(')(--[\w-]+)/g);
  const set = find(
    text.replace(/style\(.*?\)/g, ''),
    /--[\w-]+(?='?:)|(?<=variable: ')--[\w-]+/g,
  );

  assert.deepEqual([...used.difference(set)], [], 'used, but never set');
  assert.deepEqual([...set.difference(used)], [], 'set, but never used');
});
