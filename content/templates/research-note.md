---
# ─────────────────────────────────────────────────────────────────────────────
# RESEARCH NOTE TEMPLATE
#
# 1. Copy this file into content/drafts/ while you write it.
# 2. Move it into content/posted/ when it is ready. It appears on /writing.
# 3. The file name becomes the web address:
#      content/posted/sr-diffusion-notes.md  →  /writing/sr-diffusion-notes
#    Use lowercase words joined by hyphens.
#
# Lines starting with # are notes to you and never show on the site.
# ─────────────────────────────────────────────────────────────────────────────

title: "Heading of the research note"
date: 2026-11-26              # the date you wrote it: YYYY-MM-DD
# updated: 2026-12-01         # optional: the date of your last real revision
kind: research-note           # research-note | blog | article | essay

# TL;DR. One or two sentences. Shown at the top of the post and in the list on /writing.
summary: "The whole note in a sentence or two: what you looked at, and what you found."

themes: [Theme one, Theme two]          # the broad areas, e.g. Computer Vision
keywords: [keyword one, keyword two]    # the specific terms, e.g. super-resolution, PSNR

# Optional cover image at the top of the post. Delete the # on these lines to use it.
# cover:
#   src: ./images/cover.jpg                    # an offline image: put the file in content/posted/images/
#   # src: https://example.com/picture.jpg     # or an online image: paste its full link instead
#   alt: "What the image shows, for people who cannot see it"
#   caption: "Optional caption under the image"

draft: false                  # true keeps it off the site even while it sits in posted/
---

## Introduction

What question are you asking, and why does it matter? Give the reader just enough background to follow the rest.

## Body

Replace this heading with your own, and add as many `##` sections as the note needs. Use `###` for subsections.

A sentence that needs a side note.[^1] Another one with a second note.[^2]

> A quote or key result, set off from the text.

```python
# Code blocks keep their formatting.
print("hello")
```

<!--
IMAGES. Copy a block out of this comment to use it. An italic line straight
under an image (no blank line between) becomes its caption.

Offline image (put the file in content/posted/images/ first):

![What the image shows](./images/figure-1.png)
*Figure 1. Caption under the image.*

Online image (paste the full link):

![What the image shows](https://example.com/figure.png)
*Figure 2. Caption under the image.*
-->

## Conclusion

What you found, what it means, and what you would look at next.

[^1]: Footnote text. The site lists footnotes at the end, just above the references.
[^2]: A second footnote.

## References

1. Author, A., & Author, B. (Year). *Title of the paper*. Venue. [Link](https://example.com)
2. Author, C. (Year). *Title of the book*. Publisher.
