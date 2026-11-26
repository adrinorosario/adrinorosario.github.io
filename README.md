# Adrino Rosario James

A personal website, built with [Astro](https://astro.build).

```bash
npm install
npm run dev      # http://localhost:8080
npm run build    # outputs to dist/
```

## Filling it in

Every piece of text still to be written is in `[square brackets]`, and links still to be set use `href="#"`. To list what is left:

```bash
grep -rn '\[[A-Z]' src/pages
```

| File | Holds |
|---|---|
| `src/content/site.ts` | Name, description, email, contact links, CV and résumé paths |
| `src/pages/index.astro` | Quote, bio and the nested "More" sections |
| `src/pages/research.astro` | Research, as a list at the top of the file |
| `src/pages/resources.astro` | Resources, as lists at the top of the file |
| `src/pages/favorites.astro` | Things I Like, as lists at the top of the file |

Put photos in `public/more/` and point the `src` of an image at them. `public/more/placeholder.svg` is the stand-in used until then.

## Writing and the Now diary

Everything you write lives in `content/` as plain Markdown:

| Folder | What happens to it |
|---|---|
| `content/templates/` | Ready-made templates. Never published. |
| `content/drafts/` | Work in progress. Never published. |
| `content/posted/` | Published on `/writing`, grouped as research notes, blog, articles and essays. |
| `content/posted/images/` | Offline images for posts. Link them as `./images/name.jpg`. |
| `content/now/` | Diary entries. The newest is shown on `/now`, the rest in the timeline below it. |

To write a post, copy a template (`research-note.md`, `blog-post.md`, `article.md` or `essay.md`) into `drafts/`, fill it in, then move it into `posted/`. The file name becomes the address: `posted/my-note.md` is `/writing/my-note`. Set `draft: true` or start the file name with `_` to keep a file in `posted/` off the site.

To update the diary, copy `content/templates/now-entry.md` into `content/now/` and name it by its date, e.g. `2026-12-24.md`.

While `npm run dev` is running, new and changed files appear immediately. The live site updates the next time it is built and deployed.

## Design

- **Triquetras:** the shape is drawn in `src/lib/triquetra.ts`, along with the colour palette. Their positions, sizes and colours are the `FIELD` list in `src/scripts/stage.ts`.
- **Background:** `public/smoke.webp`, a smoke texture that only darkens: it is multiplied over `--navy` (`#0F2557`) in `src/styles/global.css`, so every pixel is navy and black. On average it keeps 70% navy, giving `#0A1A3D`. Change `--navy` to recolour it.
- **Accent:** silver (`#C0C0C0`), set as `--accent` in `src/styles/global.css`.
