# Command and descend

A war strategy game for the browser. Take ground on a turn-based campaign map, command each battle in real time from above, then drop into any soldier, vehicle or aircraft and fight in first person.

## Play

Open `index.html` in a desktop or mobile browser, keeping the `sfx` folder beside it. There is nothing to install or build. An internet connection is needed the first time, because the page loads Three.js and two fonts from public CDNs.

To run it from a local server instead:

```
python3 -m http.server 8000
```

Then open http://localhost:8000.

## How it fits together

- **Campaign:** a hex map with cities, four resources, buildings, research and an enemy that expands against you. Capture the enemy capital to win.
- **Battle:** engaging an enemy opens a real-time battle on that ground, with the troops you have in that territory. Losses are permanent.
- **Building an army:** plains bring manpower, forests supplies, hills steel and dry steppe fuel. Infantry can be raised in any city, armor needs a factory and aircraft need an airfield.
- **First person:** take over any unit at any point in the battle. Your staff leads the rest while you fight.

Single battles, Easy, Normal and Hard are available from the title screen.

Tanks and other vehicles can run over enemy infantry. Keep your own head up: they can do it to you too.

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

### Touch

On phones and tablets an on-screen controller appears in battle, with the same buttons as a PS5 controller.

- **Tap** a unit to select it, twice for all of that kind, then tap ground or an enemy to send them.
- **Drag** to move the view, **pinch** to zoom and **twist** to turn. Hold, then drag, to draw a box around units.
- **In first person,** drag anywhere to aim, pinch to raise or lower your sights, and slide on R2 to fire and aim together. Push the left stick past its ring to sprint.
- **On the campaign map,** pinch or scroll to zoom and drag to move.

It can be turned off in the pause menu.

## Code

Everything except recorded sounds is in `index.html`: markup, styles and one script, split by section comments. Recorded sounds are in `sfx/`.

| To change | Look for |
|---|---|
| Unit stats and weapons | `const T` and `const W` |
| Eras, gear and landscapes | `const ERAS` |
| Difficulty | `const DIFF` |
| Resources, yields and costs | `const RES`, `YIELD`, `SITE` and `COST` |
| Weapon models | `function weapon` |
| Soldier models and animation | `function soldierGeo` and `poseMan` |
| Running people over | `function runOver` |
| Synthesised sound effects | `const FX` and `sfx()` |
| On-screen controller and gestures | `readTouch` and `tpShow` |
| Recorded sound effects | `sfx/` and `clip()` |
| Surface textures | `const SURF` |
| Campaign map and cities | `const ROWS` and `CITY` |

Campaign progress and settings are saved in the browser's local storage.
