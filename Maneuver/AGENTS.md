# Maneuver

This is a subproject. Put any cross-cutting rule (code style, doc style, working style, public-repo warnings) in `../AGENTS.md`, not here — this file only carries Maneuver-specific notes.

See `README.md` — it covers what the toy does and the limits of the model.

Single-file vanilla HTML/CSS/JS in `public/index.html`. No external dependencies, no build, no server.

UI in Russian and English:

- All UI strings live in the `I18N` object at the top of the script. Add every new key to both languages.
- Static elements use `data-i18n`, `data-i18n-html`, `data-i18n-title` or `data-i18n-aria`. Text built in code calls `t(key)`.
- Language order: `?lang=ru|en` in the URL, then the saved choice in `localStorage`, then the browser language.
- In `draw()` the local variable `t` hides the `t()` function. Use `I18N[lang]` there.

Mobile:

- Below 740px the canvas sticks to the top and the controls scroll under it.
- Two fingers on the canvas zoom and pan. One finger pans or draws a line.
- Only the hold buttons (`#go`, `#back`) use `touch-action: none`. Other buttons must not block page scroll.
