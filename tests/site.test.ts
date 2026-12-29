import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { after, before, test } from 'node:test';
import next from 'next';

const SITE = 'https://tooming.me';

const app = next({ dev: false });
const server = createServer(app.getRequestHandler());
let origin: string;

before(async () => {
  await app.prepare();
  await new Promise<void>((resolve) => {
    server.listen(0, resolve);
  });

  const address = server.address();
  assert(address && typeof address === 'object');
  origin = `http://localhost:${address.port}`;
});

after(async () => {
  server.close();
  server.closeAllConnections();
  await app.close();
});

/** All addresses on this site that a page links to, loads or mentions. */
const getAddresses = (html: string, page: string) =>
  Array.from(
    html.matchAll(/ (?:href|src)="([^"]+)"|(https:\/\/tooming\.me[^"\\<]*)/g),
    ([, link, mention = '']) => {
      const address = (link ?? mention).replaceAll('&amp;', '&');
      const url = new URL(address.replace(SITE, origin), origin + page);
      const isResized = url.pathname === '/_next/image';

      // Resizing takes long, so look for the original picture instead.
      return isResized
        ? new URL(`${url.searchParams.get('url')}`, origin)
        : url;
    },
  )
    .filter((url) => url.origin === origin)
    .map(({ pathname, search }) => pathname + search);

test('every page can be reached, and nothing on it is broken', async () => {
  // Visits what is added to the map while the loop runs too.
  const foundOn = new Map([['/', '/']]);
  const pages = new Set<string>();
  const problems: string[] = [];

  for (const [address, page] of foundOn) {
    const response = await fetch(origin + address);
    const type = response.headers.get('content-type');
    const body = await response.text();

    if (!response.ok) {
      problems.push(`${page} has ${address}, which gives a ${response.status}`);
    } else if (type?.startsWith('text/html')) {
      const canonical = /<link rel="canonical" href="([^"]+)"/.exec(body)?.[1];

      if (new URL(canonical ?? origin).href !== new URL(address, SITE).href) {
        problems.push(`${address} says that its address is ${canonical}`);
      }

      pages.add(address);

      for (const found of getAddresses(body, address)) {
        foundOn.set(found, foundOn.get(found) ?? address);
      }
    }
  }

  const sitemap = await (await fetch(`${origin}/sitemap.xml`)).text();
  const listed = new Set(
    Array.from(sitemap.matchAll(/<loc>([^<]+)/g), ([, url = '']) =>
      url.replace(SITE, '').replace(/^$/, '/'),
    ),
  );

  for (const page of listed.difference(pages)) {
    problems.push(`No page links to ${page}`);
  }

  for (const page of pages.difference(listed)) {
    problems.push(`${page} is not in the sitemap`);
  }

  assert(!problems.length, `\n${problems.join('\n')}\n`);
});

test('an unknown address gives a 404', async () => {
  for (const address of ['/unknown', '/projects/unknown', '/about/unknown']) {
    assert.equal((await fetch(origin + address)).status, 404, address);
  }
});
