# artemavv.github.io

Personal portfolio (English + Italian) with a small blog and static copies of three projects.
Plain static files, no external dependencies (no CDN, no web fonts), so everything works offline.

## View locally

Either open `index.html` straight from the file system (all links are relative), or serve the folder:

```
python3 -m http.server 8000    # then open http://localhost:8000
```

## Layout

| Path | What it is |
|---|---|
| `index.html`, `it/index.html`, `de/index.html`, `es/index.html` | Landing page in English, Italian, German and Spanish (EN/IT/DE/ES switcher top-right) |
| `assets/style.css` | Shared stylesheet (light, GitHub-like, mobile friendly) |
| `assets/lightbox.js` | Opens the full-size project screenshot (`assets/img/*.png`) in a popup |
| `assets/img/photo.jpg` | Profile photo: square crop without metadata (the original `photo.jpg` is git-ignored) |
| `assets/img/projects/` | Project card images: 800×469 JPG, made from the screenshots in `assets/img/` (same proportion as `chronoline.png`) |
| `projects/italian-prepositions/` | Static copy of github.com/artemavv/italian-prepositions |
| `projects/italiaregioni/` | Static build of github.com/artemavv/italiaregioni |
| `projects/dictionary-clock/` | Unchanged copy of github.com/artemavv/dictionary-clock (word lists keep their own licences, see its README) |
| `projects/murmuration/` | Unchanged copy of `murmuration.html` from github.com/artemavv/visual-experiments |
| `blog-src/*.md` | Blog posts (source) |
| `blog/` | Generated blog pages – commit them, GitHub Pages serves them as-is |
| `tools/build_blog.py` | Blog generator (Python 3 standard library only) |
| `archive/` | Old site and Pelican blog, **local only** (git-ignored, not linked) |

`cv_text.txt` and the CV files (PDF and HTML) are git-ignored too: they contain a phone number and address.

## Blog: adding a post

```
python3 tools/build_blog.py --new "My post title"   # creates blog-src/my-post-title.md (as a draft)
# edit the file; remove the "draft: true" line when it is ready
python3 tools/build_blog.py                          # regenerates blog/
python3 tools/build_blog.py --drafts                 # same, but also builds drafts (local preview)
```

Post images go to `assets/img/blog/` and are referenced as `![alt](../assets/img/blog/file.png)`.
The supported Markdown subset is described at the top of `tools/build_blog.py`.

## Updating the project copies

- **italian-prepositions**: copy `index.html style.css data.js logic.js progress.js app.js` into `projects/italian-prepositions/`
  and re-add the "Back to portfolio" line before `</body>` in `index.html`.
- **italiaregioni**: build with a relative base and a non-module script (so it also opens from `file://`) –
  `vite.config.js` with `base: './'`, `output.format: 'iife'`, `inlineDynamicImports: true`, and
  `<script type="module" crossorigin` replaced by `<script defer` in the built `index.html` –
  then copy `dist/` into `projects/italiaregioni/`.
- **dictionary-clock**: a plain html+js page; copy `index.html words.js words-it.js words-ru.js LICENSE README.md` into `projects/dictionary-clock/` as they are.
- **murmuration**: copy `murmuration.html` from `visual-experiments` to `projects/murmuration/index.html` as it is.
- **Italiano A2** (https://italianoa2.artemavv.top/) and **Chrono Line** (https://chronoline.top/, repo
  `technology-foundations`) are hosted on their own domains and only linked from the cards.
  `projects/italian-prepositions/` is an older copy that the cards no longer link to.
