# Martini Extra Dry

This is a subproject. Put any cross-cutting rule (code style, doc style, working style, public-repo warnings) in `../AGENTS.md`, not here — this file only carries notes specific to this toy.

See `README.md` — it covers what the toy does and its limits.

Vanilla HTML/CSS/JS in `public/`, no build. It is a PWA, so it has several files, not one HTML file.

- Recipes are the `drinks` array in `public/app.js`.
- Images: `d<N>.webp` is the drink with index N, `b<N>.webp` is a bottle or a glass.
- `public/sw.js` caches the files listed in `files`. When you change any file in `public/`, change `key` too, or installed apps keep the old version. Add new files to `files`.
