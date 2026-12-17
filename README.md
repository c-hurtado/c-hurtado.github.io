# Carlos Hurtado Website

My [personal site](https://www.carloshurtado.com): portfolio, game dev projects, awards, resume and art. Synthwave style, with optional background music.

It runs on [GitHub Pages](https://pages.github.com/) with Jekyll. The theme started from **[Moon](https://taylantatli.github.io/Moon)** and is heavily modded. The homepage is now a small React app, precompiled to plain JS so the browser doesn't need Babel.

## How it fits together

| Part | Where |
| --- | --- |
| Jekyll config | `_config.yml` |
| Homepage layout | `_layouts/demo2.html`, used by `index.markdown` |
| Homepage React source | `assets/jsx/` (components, sections, data) |
| Compiled homepage JS | `assets/js/app.js` (built, don't edit by hand) |
| Project and award data | `assets/jsx/data/projects.js`, `assets/jsx/data/awards.js` |
| Art gallery data | `assets/art-data.js`, `assets/art-captions.js` |
| Image thumbnails | `assets/img/thumbs/`, listed in `assets/image-thumbs.js` |
| No-JS fallback HTML | `_includes/prerender.html` (generated) |
| Styles | `_sass/` |
| Old project pages | `_gameDevProjects/` (not output; their old URLs redirect to the homepage) |
| Custom domain | `CNAME` |

## Run locally

Needs Ruby with Bundler.

```
bundle install
bundle exec jekyll serve
```

Then open http://localhost:4000.

## Build steps

The build tooling needs Node. Run `npm install` once.

| Command | What it does | Run it after |
| --- | --- | --- |
| `npm run build:js` | Joins the files in `assets/jsx/`, compiles them with Babel and minifies with Terser into `assets/js/app.js` | Any change in `assets/jsx/` |
| `npm run thumbs` | Makes WebP thumbnails and lightbox copies, writes `assets/image-thumbs.js`. Needs ImageMagick 7 (`magick`) on PATH. Skips images that are already up to date | Adding art or project images |
| `npm run prerender` | Writes `_includes/prerender.html`, plain HTML of the projects and awards for crawlers that don't run JavaScript | Editing `projects.js` or `awards.js` |

`build:js` uses `cat`, so on Windows run it from Git Bash or WSL. A new file in `assets/jsx/` also has to be added to the list in `package.json`.

Commit the generated files (`assets/js/app.js`, `assets/image-thumbs.js`, `_includes/prerender.html`), since GitHub Pages only runs Jekyll.

## License

The original Moon theme is MIT licensed, see `LICENSE`.
