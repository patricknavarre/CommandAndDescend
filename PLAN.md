# Command and Descend: plan

Read this first in a new chat. Then do only the batch that was asked for.

## Batch 1 (next)

Four small jobs, no downloads needed.

1. **Camera damping.** Third person trails slightly when sprinting, settles on stopping and glides round corners and walls. Tanks lag on a lurch and rock back on stopping. Command view pan and zoom coast to a stop. Shake becomes one push away from the blast that settles, not random jitter. Small dip on landing. **Never damp aim or look, in any view.**
2. **Close blast.** Flash, blurred edges, sound drops to muffled with ringing ears, then returns over a few seconds. Rounds passing close make the view flinch. Hits jolt from the direction they came from. Add an option to turn the ringing off. Add sound slots for ear ringing and a muffled blast, with a synth stand-in until recordings arrive. No freezing of time: it would break co-op, and it is the wrong tone.
3. **Color look for Iraq only.** Bleached tan, faded color, harsh highlights. Today one grade serves every war.
4. **Shadow bug.** Turning High detail off and on leaves shadows at 2048 instead of 4096 until a reload.

Then stop. The next thing is feedback from the Marines who are testing it.

## Later rounds

| Round | What | Needs |
|---|---|---|
| Fallujah test | HDRI desert sky, contact-hardening soft shadows, eye adjustment, scanned sand and plaster, in one battle. **Decides whether the rest of the lighting work goes ahead.** | 1 desert sky (.hdr, 1K or 2K), 1 sand and 1 plaster material (1K JPG, GL normal map), speed test on the MacBook Pro |
| Smoke and wind | GPU particles (limit is 1,400 now), lingering smoke, soft edges, staged explosions, dust; gusts that match the wind sound and move awnings and wires | How dusty Iraq should be |
| Roll out | Overcast, haze and golden hour skies; dirt, asphalt, concrete, painted metal; all wars | 6 downloads |
| Light and fog | Precomputed sky visibility and bounce (dark rooms, under the overpasses), ground haze for all, light shafts on High detail | Speed test |
| Water | Ripples, see-through shallows, foam, surf, splashes, a look per place. It is a flat shiny sheet now | Water sounds, can come later |
| Color | A look for each war, after the skies and materials. .cube files welcome | |

Small extras: focus blur for aiming and story scenes only. Reflections in the Euphrates for Karma at night, only after the water.

## Missions to build next, in this order

1. **Overpass raid**: 20 to 30 Marines and three 7-tons are based under a highway overpass two exits down from the cloverleaf. Clear a building on the edge of Fallujah, take out the man inside, and get everyone back to the firm base.
2. **Mail run**: like the chow run, with Sgt Red Face leading the convoy.
3. **Karma by night**: leave the firm base, cross the desert, then squeeze through very narrow alleys with houses close on both sides. On the bridge over the Euphrates, Spectre hits an enemy pickup and sets it on fire. The smoke hides the road and one of the other drivers rolls a truck into the river. Just past the bridge overpass is a gas station with fuel tanks up on stilts: park behind its brick wall. Clear the thick palm grove to the north, which is full of enemies, while a sniper shoots from the top of a mosque.

## Decided against

Fresnel glow, freeze-frame hitstop, caustics (except maybe Pacific shallows), real-time global illumination.

Already in the game: ambient occlusion, procedural noise, GPU instancing with culled tiles, plant sway, ACES tone mapping.

## Open question

**Mariupol** has the player retaking the city, which never happened. Proposed: rebuild it as the April 2022 breakout by the 36th Marine Brigade from the Illich steelworks to Azovstal. Not approved yet.

## Rules for the game

- No real people's names. Squads use made-up nicknames. Miklo leads the first 3/4 squad in Iraq.
- Real battles, places and Marine units only. Check history before adding any.
- Iraqi roads have no painted lines. Modern equipment shows less wear than old.
- Units, tone and stories are treated with respect: veterans of these battles are playing it.
- Must keep working with a PS5 controller, keyboard, phone and two-player co-op.

## Notes for whoever writes the code

- Everything is in `index.html`: Three.js r160, one script inside a block, no build step. Edit it directly.
- Useful places: `camera(dt)`, `post` (its `out` pass holds `ex`, `sat`, `warm` and the ACES curve), `puff`/`drawPuffs`, `skyLight`, `SURF` and `surface()`, `dress()`, `digAll()`, `buildCab()`.
- Effects respect `calm` (reduce motion), `opt.gfx` (High detail) and `qual` (automatic quality).
- In co-op both machines must build the same battlefield. New scenery uses its own seeded generator, and anything solid must not depend on graphics settings. Raise `PROTO` when the network messages change.
- `window.noLoop=1` stops the frame loop for tests; `dev.frame(dt, draw)` steps it. Pass `false`, not `undefined`, to skip drawing.
- New sounds: put recordings in `masters/` (not in git), run `node tools/sounds.mjs`, then update the README count and the sound sheet.
- When done: `node --check` the script, commit, push to `main`, and update the Claude version (the artifact titled "Command and Descend"). Keep tests to the essentials.
