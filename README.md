# otttooming.github.com

The source of [tooming.me](https://tooming.me), a static site built with Next.js
and React.

## Commands

Needs the Node.js version in `.nvmrc`.

| Command         | What it does                                    |
| --------------- | ----------------------------------------------- |
| `npm ci`        | Installs exactly what is in `package-lock.json` |
| `npm run dev`   | Starts a development server                     |
| `npm run build` | Builds the site                                 |
| `npm start`     | Serves the build                                |
| `npm run lint`  | Checks code style and types, changes nothing    |
| `npm run fix`   | Fixes code style                                |

## Content

All content is in `public/content`, as MDX with the images next to it. No
command changes these files.

- `projects/<name>`, `about/<name>`: a page each
- `technologies/<name>`: a card on the technologies page
- `persons/<name>`: the photos on the home page

`tools/content-loader.mjs` reads the frontmatter and the image sizes, and
Next.js compiles the text. MDX can use `<MasonryGallery>`, `<Illustration>`,
`<PieChart>` and `<Socials>`.

## Deploying

Automatic deployments are off, see `vercel.json`. tooming.me still serves the
version of December 2020. To go live, replace `"git": { … }` in
`vercel.json` with `"framework": "nextjs"` and push `development`.

## Dependencies

`.npmrc` blocks install scripts, and only accepts versions that are at least a
week old. GitHub Actions looks for known vulnerabilities every week.
