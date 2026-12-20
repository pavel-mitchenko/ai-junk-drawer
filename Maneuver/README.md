# Maneuver

An interactive 2D simulator of car turning geometry. Use it to study parking and driving in tight spaces. The UI is in English and Russian. It works on desktop and on phones.

## What you can do

- Drive a car with Ackermann steering geometry.
- Set length, width, wheelbase and track width, or pick a preset (sedan, city bus, truck).
- See the turning radius and the turn center.
- Draw the path of each of the four wheels.
- Draw obstacle lines on a metre grid. Zoom and pan, with two fingers on a phone.
- Drive continuously or in fixed steps.
- Undo, redo and repeat recent moves.
- Record, edit and replay a maneuver script at a chosen speed.

## How to run

Open `public/index.html` in a browser. No build, no server, no external files.

The language follows the browser. Switch it in the header, or add `?lang=en` or `?lang=ru` to the URL.

## Limits

The model is geometric only. It has no inertia, no wheel slip and no collision checks.
