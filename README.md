# Ayushi Jain's portfolio

A one-page portfolio built with [SvelteKit](https://svelte.dev/docs/kit). It builds to plain files that any static host can serve.

## Run it

Needs [Node.js](https://nodejs.org) 22.17 or later.

```sh
npm install
npm run dev -- --open
```

## Change it

| To change | Edit |
| --- | --- |
| Any text, project, link or picture | `src/lib/content.ts` |
| Colours and shared styles | `src/app.css` |
| One section of the page | its file in `src/lib/components/` |

Pictures are in `src/lib/assets/`.

## Publish it

```sh
npm run build
```

This writes the finished site to `build/`. Upload that folder, or connect the repository to a host such as Vercel, Netlify or Cloudflare Pages with `npm run build` as the build command and `build` as the output folder.

On GitHub Pages the site lives in a subfolder named after the repository, so build it with `BASE_PATH=/Ayushi-Portfolio npm run build`.

The site uses the system font on Apple devices and Inter everywhere else. Inter is under the licence in `src/lib/assets/fonts/OFL.txt`.
