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
| `src/pages/now.astro` | Now page |
| `src/pages/research.astro` | Research, as a list at the top of the file |
| `src/pages/writing.astro` | Writings |
| `src/pages/resources.astro` | Resources, as lists at the top of the file |
| `src/pages/favorites.astro` | Things I Like, as lists at the top of the file |

Put photos in `public/more/` and point the `src` of an image at them. `public/more/placeholder.svg` is the stand-in used until then.

## Design

- **Triquetras:** the shape is drawn in `src/lib/triquetra.ts`, along with the colour palette. Their positions, sizes and colours are the `FIELD` list in `src/scripts/stage.ts`.
- **Background:** `public/smoke.webp`, a smoke texture that only darkens: it is multiplied over `--navy` (`#0F2557`) in `src/styles/global.css`, so every pixel is navy and black. On average it keeps 70% navy, giving `#0A1A3D`. Change `--navy` to recolour it.
- **Accent:** silver (`#C0C0C0`), set as `--accent` in `src/styles/global.css`.
