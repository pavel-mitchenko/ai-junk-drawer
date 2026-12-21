# Captain's Compass

A helper for the captain (the spymaster) in the board game Codenames. It shows all 25 words with their colors on one screen, so the captain does not have to look back and forth between the color key and the table.

The UI is in Russian and English. It works on desktop and on phones.

## What you can do

- See every word in its team color, with the number of cards left for each color.
- Tap a card to mark it as guessed. A guessed card turns face down: the word is hidden, the color stays.
- Tap the blue or red counter to show only that team's words.
- Load a new board from JSON, or copy the current board as JSON.
- Copy a link to the current game and send it to the other captain. The link opens the same board with the same marks.
- Copy ready-made instructions for an AI chat: it reads two photos (the color key and the word layout) and replies with the JSON.

## How to run

Open `public/index.html` in a browser. No build, no server, no external files.

The language is Russian by default. Switch it in the header, or add `?lang=en` or `?lang=ru` to the URL.

## Limits

- The page does not read photos. An AI chat does that, using the copied instructions.
- The game is stored in the browser only (`localStorage`).
