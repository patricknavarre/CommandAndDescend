# Command and descend

A war strategy game for the browser. Take ground on a turn-based campaign map, command each battle in real time from above, then drop into any soldier, vehicle or aircraft and fight in first person.

## Play

Open `index.html` in a desktop browser. There is nothing to install or build. An internet connection is needed the first time, because the page loads Three.js and two fonts from public CDNs.

To run it from a local server instead:

```
python3 -m http.server 8000
```

Then open http://localhost:8000.

## How it fits together

- **Campaign:** a hex map with cities, supplies, research and an enemy that expands against you. Capture the enemy capital to win.
- **Battle:** engaging an enemy opens a real-time battle on that ground, with the troops you have in that territory. Losses are permanent.
- **First person:** take over any unit at any point in the battle. Your staff leads the rest while you fight.

Single battles, Easy, Normal and Hard are available from the title screen.

## Eras

World War I, World War II, Korean War, Vietnam War, Gulf War, Afghanistan, Iraq, and Ukraine and Russia. Each has its own weapons, vehicles, aircraft and battlefield. In a campaign you can research your way from one era to the next.

## Controls

The full list is under **Controls** on the title screen.

| | PS5 controller | Keyboard and mouse |
|---|---|---|
| Move the view, or your unit | Left stick | WASD |
| Turn and zoom, or aim | Right stick | Q, E and wheel, or mouse |
| Select | ✕ | Left click or drag |
| Order | □ | Right click |
| Take control, or return to command | △ | Tab |
| Fire / aim | R2 / L2 | Left click / right click |
| Secondary weapon | R1 | F |
| Climb / descend (helicopter, drone) | ✕ / ○ | Space / C |
| Pause | Options | Esc |

## Code

Everything is in `index.html`: markup, styles and one script, split by section comments.

| To change | Look for |
|---|---|
| Unit stats and weapons | `const T` and `const W` |
| Eras, gear and landscapes | `const ERAS` |
| Difficulty | `const DIFF` |
| Sound effects (all synthesised) | `const FX` and `sfx()` |
| Surface textures | `const SURF` |
| Campaign map and cities | `const ROWS` and `CITY` |

Campaign progress and settings are saved in the browser's local storage.
