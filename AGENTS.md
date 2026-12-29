# Rules for this repository

This is the source of https://tooming.me, the portfolio of Ott Tooming. The
README explains the commands, the content and how to go live.

- All of `public/content` and `src/images/portrait-ott.jpg` is personal content.
  Never edit, convert, move, rename or reformat it, not even to fix a typo,
  unless Ott asks for exactly that change. If something in it looks wrong, say
  so, or handle it in the code. Logos and icons may change.
- Commit to `development`, with conventional commits. Never push, only Ott does.
- tooming.me still serves a version from December 2020, and has to until Ott
  decides to go live. Do not change `vercel.json` before that.
- Stay on Next.js with static pages. Do not add a package for something that the
  browser, React, Next.js or Node.js can do.
- Use current web standards. Only evergreen browsers have to work, see
  `browserslist` in `package.json`.
- Run `pnpm lint` and `pnpm test` before every commit.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
