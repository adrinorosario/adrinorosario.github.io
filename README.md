# Adrino Rosario James: website

```
index.html                 The full homepage. Edit it whenever you want.
writings/                  Your articles. One HTML file each.
  _template.html           Copy this to start an article.
  _layout.html             The look of all articles.
assets/                    Fonts and the tab icon.
Adrino_Rosario_CV.pdf      Your CV. Replace it with a file of the same name.
build.mjs                  Makes the list of articles. No need to edit it.
.github/workflows/         Tells GitHub how to publish. No need to edit it.
```

## Host on GitHub Pages (one time)

1. Extract the zip into your repository folder. `index.html` must be at the top level of the repository, not inside another folder.
2. Make sure that the hidden folder `.github` is also there. The site does not publish without it.
3. On GitHub, open the repository, then **Settings > Pages**. Under **Build and deployment**, set **Source** to **GitHub Actions**.
4. In the repository folder, run:

```bash
git add .
```

```bash
git commit -m "New website"
```

```bash
git push
```

5. Open the **Actions** tab. When "Publish website" is green, the address is in **Settings > Pages**.

- If the repository name is `adrinorosario.github.io`, the address is `https://adrinorosario.github.io`. For any other name, it is `https://adrinorosario.github.io/repository-name/`. Both work.
- If the push was before step 3 and the job is red, open **Actions > Publish website > Run workflow**.
- The publish step runs on the branch `main` or `master`.
- With a free GitHub account, the repository must be public.

## Change the homepage

Edit `index.html`, then commit and push. You can also edit it on github.com with the pencil button.

### Colours, modes and background

These are in `index.html`, in three marked blocks. The articles copy them automatically.

- `shared-look`: the colours. The first list is light mode, the second is dark mode.
- `shared-mode`: selects light or dark mode. It uses the last choice of the visitor, or the setting of their device.
- `shared-background`: the moving sand. `SPEED` changes how fast it moves: `0.5` is half as fast, `2` is twice as fast.

Keep the `id` names. Without them, the articles lose their look.

## Add an article

1. Put an HTML file in `writings/`, for example `writings/my-first-article.html`. Start from `_template.html`.
2. Commit and push. On github.com you can also open `writings/` and use **Add file > Upload files**.

The title goes on the homepage and links to the article.

- `<title>` is the name in the list. The date (`YYYY-MM-DD`) sets the order, newest first. An article with no date goes last.
- The article gets the same look as the homepage. A file with its own `<style>` or stylesheet keeps its own look.
- A name that starts with `_` is a draft. The website does not show it, but it is visible in a public repository.
- For an article with images, make a folder: `writings/my-article/index.html`, with the images beside it.

## Test on your computer (optional)

Install Node.js 18 or later, then run this in the repository folder and open http://localhost:3000:

```bash
node build.mjs dev
```
