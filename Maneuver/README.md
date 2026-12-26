# Maneuver

An interactive 2D simulator of car turning geometry. Use it to study parking and driving in tight spaces. The UI is in English and Russian. It works on desktop and on phones.

## What you can do

- Drive a car with Ackermann steering geometry.
- Set length, width, wheelbase and track width, or pick a preset (sedan, city bus, truck).
- See the turning radius and the turn center.
- Draw the path of each of the four wheels.
- Draw obstacle lines and points on a metre grid, in a color you choose. Zoom and pan, with two fingers on a phone.
- Drive continuously or in fixed steps.
- Undo, redo and repeat recent moves.
- Record, edit and replay a maneuver script at a chosen speed.
- Repeat the last moves one or more times (1 to 20).
- Make the car see-through with the eye button that appears over the car. You see only a dashed outline and the wheel lines, so the wheel tracks stay visible under the car.

## How to run

Open `public/index.html` in a browser. No build, no server, no external files.

The language follows the browser. Switch it in the header, or add `?lang=en` or `?lang=ru` to the URL.

## Limits

The model is geometric only. It has no inertia, no wheel slip and no collision checks.
