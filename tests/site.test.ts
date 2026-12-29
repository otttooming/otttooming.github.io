import assert from 'node:assert/strict';
import { globSync } from 'node:fs';
import { createServer } from 'node:http';
import type { AddressInfo } from 'node:net';
import { after, before, test } from 'node:test';
import next from 'next';

const app = next({ dev: false });
const server = createServer(app.getRequestHandler());
let origin: string;

before(async () => {
  await app.prepare();
  await new Promise<void>((resolve) => {
    server.listen(0, resolve);
  });
  origin = `http://localhost:${(server.address() as AddressInfo).port}`;
});

after(async () => {
  server.close();
  server.closeAllConnections();
  await app.close();
});

/** All addresses on this site that a page links to or loads. */
const getAddresses = (html: string, page: string) =>
  Array.from(html.matchAll(/ (?:href|src)="([^"]+)"/g), ([, address]) => {
    const url = new URL(address.replaceAll('&amp;', '&'), origin + page);
    const isResized = url.pathname === '/_next/image';

    // Resizing takes long, so look for the original picture instead.
    return isResized ? new URL(`${url.searchParams.get('url')}`, origin) : url;
  })
    .filter((url) => url.origin === origin)
    .map(({ pathname, search }) => pathname + search);

test('every page can be reached, and nothing on it is broken', async () => {
  // Visits what is added to the map while the loop runs too.
  const foundOn = new Map([['/', '/']]);
  const problems: string[] = [];

  for (const [address, page] of foundOn) {
    const response = await fetch(origin + address);
    const type = response.headers.get('content-type');
    const body = await response.text();

    if (!response.ok) {
      problems.push(`${page} has ${address}, which gives a ${response.status}`);
    } else if (type?.startsWith('text/html')) {
      for (const found of getAddresses(body, address)) {
        foundOn.set(found, foundOn.get(found) ?? address);
      }
    }
  }

  for (const file of globSync('public/content/{about,projects}/*/index.mdx')) {
    const page = file.slice('public/content'.length, -'/index.mdx'.length);

    if (!foundOn.has(page)) {
      problems.push(`No page links to ${page}`);
    }
  }

  assert(!problems.length, `\n${problems.join('\n')}\n`);
});

test('an unknown address gives a 404', async () => {
  for (const address of ['/unknown', '/projects/unknown', '/about/unknown']) {
    assert.equal((await fetch(origin + address)).status, 404, address);
  }
});
