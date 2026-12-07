# nilslockean

Personal website built with Astro in a pnpm workspace.

## Local development

Use Node.js >=22.23.4 (Node 24 LTS recommended) and Corepack 0.37. If Corepack is not included with Node, install it with `npm install --global corepack`. Enable Corepack to use the root `packageManager` pin, pnpm 12.26.0:

```sh
corepack enable
pnpm install
pnpm dev
```

Run `pnpm check` to validate the app and `pnpm build` to check and build it. Run these commands from the workspace root.

Run `pnpm lint` for Oxlint, `pnpm format` to format code, CSS and SVG files, and `pnpm format:check` to check formatting. Oxlint checks JavaScript and TypeScript, including scripts in Astro files; it does not lint Astro templates. Keep using `pnpm check` for Astro diagnostics.

## Content

Markdown lives in `packages/content/`: `pages/` contains page content, `work/` contains work entries, `organisations/` contains organisation profiles, and `writing/` contains articles. Add a `.md` file to the relevant directory; its filename without `.md` is its ID. There is no draft mechanism: content in these collections is published on build.

For example, `organisations/example-studio.md`:

```md
---
name: Example Studio
url: https://example.com
---

About the organisation.
```

Only `name` is required; `url` is optional. The displayed start year is derived from the earliest associated work item.

For example, `work/example-project.md`:

```md
---
title: Example project
date: "2024-06-01"
description: Built an example website.
organisation: example-studio
technologies: [astro, react]
relatedWriting: [example-article]
---
```

`title`, `date`, and `description` are required. The optional `organisation` must match an existing organisation ID; `technologies` and `relatedWriting` are optional lists. Related writing IDs match filenames in `writing/`.

For example, `writing/example-article.md`:

```md
---
title: Example article
date: "2024-06-15"
description: Notes on an example project.
---

Article text goes here.
```

Writing requires `title` and `date`; `description` is optional. For work and writing, quote dates and use a valid calendar date in `YYYY-MM-DD` format, such as `"2024-06-15"`. Dates older than a year display as month and year, as of the most recent build.

## Design

The logo is in `apps/astro/src/layouts/Base.astro`, the portrait is `apps/astro/src/assets/profile.jpg`, and the CSS palette is in `apps/astro/src/styles/global.css`.

## Cloudflare Workers Builds

Configure the build in Cloudflare Workers Builds:

- Root directory: `/`
- Build command: `corepack enable && pnpm install --frozen-lockfile && pnpm build`
- Deploy command: `pnpm --filter @nilslockean/astro exec wrangler deploy --config wrangler.jsonc`
- Environment variable: `NODE_VERSION=24`

The Wrangler configuration is `apps/astro/wrangler.jsonc`; it deploys the static Astro output in `apps/astro/dist`. No secrets are required.
