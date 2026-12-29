# otttooming.github.com

The source of [tooming.me](https://tooming.me), a static site built with Next.js
and React.

## Commands

Needs [pnpm](https://pnpm.io) 12 and the Node.js version in `.nvmrc`.

| Command        | What it does                                 |
| -------------- | -------------------------------------------- |
| `pnpm install` | Installs what is in `pnpm-lock.yaml`         |
| `pnpm dev`     | Starts a development server                  |
| `pnpm build`   | Builds the site                              |
| `pnpm start`   | Serves the build                             |
| `pnpm lint`    | Checks code style and types, changes nothing |
| `pnpm fix`     | Fixes code style                             |
| `pnpm test`    | Builds the site and follows every link on it |

## Content

All content is in `public/content`, as MDX with the images next to it. No
command changes these files.

- `projects/<name>`, `about/<name>`: a page each
- `technologies/<name>`: a card on the technologies page
- `persons/<name>`: the photos on the home page

`src/content` reads them, and Next.js compiles the text. MDX can use
`<MasonryGallery>`, `<Illustration>`, `<PieChart>` and `<Socials>`.

A new project is a new folder in `projects`. Its name becomes the address, and
its `index.mdx` starts with:

```yaml
---
title: Anchorage
date: "2015-06-01"
link: https://anchorage.voog.com/
company: voog # From src/components/Logo/Logos.tsx
kind: template # From src/constants/kinds.ts
tech: # From src/constants/tech.ts
  - jquery
featured:
  src: featured.jpg
  fit: contain # Optional, shows the whole picture
  background: "#222" # Optional
---
```

A mistake in a file stops the build, with a message that says what to change.

## Deploying

Automatic deployments are off, see `vercel.json`. tooming.me still serves the
version of December 2020. To go live, replace `"git": { … }` in
`vercel.json` with `"framework": "nextjs"` and push `development`.

## Dependencies

pnpm does not run install scripts of packages, and `pnpm-workspace.yaml` only
accepts versions that are at least a week old. GitHub Actions looks for known
vulnerabilities every week.
