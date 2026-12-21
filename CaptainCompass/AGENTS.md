# Captain's Compass

This is a subproject. Put any cross-cutting rule (code style, doc style, working style, public-repo warnings) in `../AGENTS.md`, not here — this file only carries notes specific to this toy.

See `README.md` — it covers what the toy does and its limits.

Single-file vanilla HTML/CSS/JS in `public/index.html`. No external dependencies, no build, no server.

UI in Russian and English:

- All UI strings live in the `I18N` object at the top of the script. Add every new key to both languages.
- Static elements use `data-i18n` or `data-i18n-aria`. Text built in code calls `t(key)`.
- Language order: `?lang=ru|en` in the URL, then the saved choice in `localStorage`, then Russian.
- The instructions for the AI chat are in `I18N` too (`instructions`). Keep both versions in step.
- The example board has one word list per language and one shared color list.

Board JSON:

- Format: `{"version":1,"startingTeam":"blue","cells":[{"word":"...","color":"blue"}, ...]}` with 25 cells, row by row.
- `validate()` checks it. The counts must be 9 (starting team), 8, 7 neutral, 1 black.
- The instructions for the AI chat describe the same format. Change both together.

Share link:

- The link is the page URL with `?data=`: the board JSON as base64url (UTF-8, no padding). Marks go in an extra `done` array of cell indexes.
- `loadShared()` reads it on page load, saves the game and removes `data` from the URL.
- It asks before it replaces a game that is already open.
