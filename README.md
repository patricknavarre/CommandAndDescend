# Command and Descend

A war strategy game for the browser. Take ground on a turn-based campaign map, command each battle in real time from above, then drop into any soldier, vehicle or aircraft and fight in first person.

## Play

Open `index.html` in a desktop or mobile browser, keeping the `sfx` folder beside it. There is nothing to install or build. An internet connection is needed the first time, because the page loads Three.js and two fonts from public CDNs.

To run it from a local server instead:

```
python3 -m http.server 8000
```

Then open http://localhost:8000.

## How it fits together

- **Campaign:** one map for each war, with real places and real Marine Corps battles, four resources, buildings, research, supply lines and an enemy that expands against you. Take every named battle, then the last one, to win the war. Your most experienced squads pass their honors on to the next.
- **Open ground:** much of each map has nobody on it. Walk a squad in to claim it without a battle, and it pays every turn. An army takes two steps a turn, or attacks once instead. A star pays double, and a question mark hides something for whoever gets there first.
- **Supply lines:** a territory needs an unbroken chain of your own ground back to a city. Cut off, it earns nothing, its army fights at three quarters strength with one grenade each and slow reloads, and after three turns it shrinks. A city feeds itself until the other side holds everything around it. The same goes for the enemy.
- **Named units:** every squad, crew and flight has a real Marine unit's name and Marines with made-up nicknames in it. They gain experience in battles they live through. The Units tab shows their record, lets you change any name, and remembers the fallen.
- **Battle:** engaging an enemy opens a real-time battle on that ground, with the troops you have in that territory. Losses are permanent.
- **Winning a battle:** beat every enemy unit. Destroying their HQ cuts off reinforcements and sends their aircraft home, but you still have to clear out whoever is left. They come looking for you, and red markers show where they are. The battle ends only when nobody is left, so the count at the top always matches the red markers. If four minutes pass without another enemy lost, the rest surrender, and the end screen says how many. If your HQ falls, nobody else can join you, but you fight on until your last soldier is down, and he can still win it. You get a warning when your HQ is hit, at half strength, and when it is about to fall. Against a friend, destroying the HQ wins.
- **Building an army:** plains bring manpower, forests supplies, hills steel and dry steppe fuel. Infantry can be raised in any city, armor needs a factory and aircraft need an airfield.
- **First person:** take over any unit at any point in the battle. Your staff leads the rest while you fight.

Single battles, Easy, Normal and Hard are available from the title screen.

Tanks and other vehicles can run over enemy infantry. Keep your own head up: they can do it to you too.

## Air support

Planes fly high and slow enough to aim from. Rifles cannot reach them; vehicle guns can, now and then.

From Vietnam to Iraq, except when you fight against a friend:

- **Spectre gunship** (5, or ↓ on the controller in command view). Two seats, swapped with R or □. The pilot has a flight deck, and L2 or right click looks out of the left window. The gunner has the gatling gun and a 105 mm howitzer, and the autopilot circles to the left while nobody is flying. In co-op one of you flies while the other shoots; ask to trade seats with the same button. It has 90 seconds of fuel, which comes back while you are away.
- **Chinook**. Troops board only when you tell them to: select up to eight infantry, then right click the Chinook itself (✕ on it with a controller, or tap it). Its card, or 6, does the same. You get the controls once they are aboard. With nobody selected, its card puts you in the cockpit alone, and □ or R there loads the nearest men. The men loading it ring the aircraft and cover it, then peel off to the ramp one at a time. You can also walk up the ramp. You fly from the cockpit; V or the touchpad switches to the outside view. Hold Space or ✕ to spool up and lift off, C or ○ to come down. It needs flat, open ground, and the troops get out by themselves when it lands. A replacement comes if you lose it.

In Afghanistan and Iraq, except when you fight against a friend:

- **7-ton truck**. It waits near your HQ and carries up to eight. Load it like the Chinook: select infantry, then right click the truck (✕ on it with a controller, or tap it), or use its card or 7. You can also walk up to the tailgate. There are three places, and R or □ moves to the next: the wheel, the machine gun in the ring over the cab, and the back, where you stand and shoot your rifle. In co-op each of you takes a different one. The crew does whatever nobody else is doing: they drive where you order the truck, man the gun, and shoot over the sides. Alone, you can still steer from the gun or the back. Stop and press F or R1 to let everyone out; from the back, you climb down with them and carry on as a soldier. G or L1 loads the nearest men. V or the touchpad switches to the outside view. Another truck comes a minute after you lose one.

## Eras

World War I, World War II, Korean War, Vietnam War, Gulf War, Afghanistan, Iraq, and Ukraine and Russia. Each has its own weapons, vehicles, aircraft and battlefield. You lead US Marines in every war except Ukraine, where no American Marines have fought and you lead the Ukrainian Marine Corps.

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
| Grenade (infantry) | Hold L1, then R2 | Hold G, then click |
| Climb / descend (helicopter, drone) | ✕ / ○ | Space / C |
| Pause | Options | Esc |

### Touch

On phones and tablets an on-screen controller appears in battle, with the same buttons as a PS5 controller.

- **Tap** a unit to select it, twice for all of that kind, then tap ground or an enemy to send them.
- **Drag** to move the view, **pinch** to zoom and **twist** to turn. Hold, then drag, to draw a box around units.
- **In first person,** drag anywhere to aim, pinch to raise or lower your sights, and slide on R2 to fire and aim together. Push the left stick past its ring to sprint.
- **On the campaign map,** pinch or scroll to zoom and drag to move.
- **With a controller,** the left stick moves a hand across the campaign map. ✕ presses the territory or button under it, the D-pad jumps from item to item, and the right stick scrolls the side panel.

It can be turned off in the pause menu.

## Houses and med kits

Teal houses can be entered. They have two floors, a balcony and a flat roof with a low wall for cover. The stairs are at the back. Windows and doors let bullets through; walls and floors stop them. In the command view, select infantry and send them to a teal house, and up to six take the roof and balcony. The computer's soldiers use houses too.

Each house has a med kit that restores full health and comes back after 45 seconds. A green cross marks it when you are close.

## Grenades

Every infantryman carries three, and so does the enemy. An ammunition box on the other floor from the med kit refills you to three, and comes back after 45 seconds.

- **Throw:** hold L1 (or G) to bring one up. Dots show the path and a ring shows where it stops. Fire throws it, and letting go puts it away. On a touch screen, L1 stays on until you throw or tap it again.
- **Fuse:** it goes off three seconds after the throw, and bounces and rolls until then, so you can throw it around a corner.
- **Warning:** a flashing marker shows which way an enemy grenade is when one lands close. Move.

## Snipers

From the Vietnam War on, every second infantry squad brings a sniper, on both sides. They count as infantry everywhere else, wear a brimmed hat, and have a crosshair above them in the command view.

- **Take one over:** press ↓ on the controller, 4 on the keyboard, or the Sniper button.
- **Scope:** L2 or right click. ↑ and ↓, the wheel, or R1 while scoped switch between 4x and 8x. One hit drops an infantryman. The rifle can't hurt armor, and there is no rocket launcher.
- **Shotgun:** R1 (F) with the scope down swaps to a six-shot pump shotgun, and back again. It is deadly inside a house or the dam, much weaker past about 25 m, and reaches 40 m at most. Snipers you aren't playing pull theirs out by themselves when someone gets within 14 m.
- **Steady your aim:** the scope drifts as you breathe. Stand still, lie down, or hold L3 (Shift) to hold your breath for up to four seconds.
- **Enemy snipers** like houses and lie down before they shoot. Their scope glints when they aim, if nothing is between you.

## Selecting groups, kneeling and going prone

- **Groups on the controller:** hold ✕ to grow a circle and sweep it over your troops. Tap ✕ twice on a unit for every unit of that kind in view. L1 selects everyone, and holding L2 adds to what you have.
- **Groups with the mouse:** drag a box, or double click a unit for every one of that kind in view. Shift adds.
- **Kneel and prone:** press ○, or C on the keyboard. Each press takes you one step: kneel, lie prone, stand. The button shows what the next press does. The lower you are, the harder you are to spot and hit and the steadier your aim, but the slower you move. Jumping or sprinting gets you up.
- **Camera:** press the touchpad button, or V on the keyboard.

## Inside the tank

Take over a tank and you sit in the gunner's seat, with working dials, a loader who handles real shells, and a hull and turret that move separately.

| | PS5 controller | Keyboard and mouse |
|---|---|---|
| Left track / right track | L2 / R2 | WASD drives and steers |
| Drive or reverse | ✕ | S |
| Brake | ○ | Space |
| Main gun / machine gun | R1 / L1 | Left click / F |
| Turret and gun | Right stick | Mouse |
| Gunsight | L3 | Hold right click |
| Set the range | R3 | X |
| Adjust the range | Left stick or ↑ ↓, in the sight | Wheel |
| Change shell | □ | R |
| Look around inside | Left stick | Hold Z |
| Inside, hatch or third person | Touchpad | V |

- **Steering:** pull both triggers evenly to go straight and unevenly to curve. One alone pivots the tank around its stopped track.
- **Range:** shells drop, so set the range before you fire. From the Gulf War on a laser does it at once. Earlier, the commander takes a second to judge it, and can be slightly off. On Easy the range sets itself in single player.
- **Shells:** AP is for armor. HE is for infantry and buildings.
- **Older tanks** have no stabilizer, so the gun bounces with the hull. Stop before you fire.
- **Your HQ** repairs the tank and restocks shells while you are parked beside it.

The pause menu can turn off the trigger tracks, or realistic tank controls altogether. The on-screen controller on phones steers with the left stick.

## Playing with a friend

Play at https://patricknavarre.github.io/CommandAndDescend/. Nobody needs an account.

1. Press **Play with a friend**, then **Open a room**.
2. Send the invite link. It opens straight into your room. Your friend can also type in the five character code.
3. Pick how you fight and the war, both press **Ready**, and either of you starts the battle.

**Together, against the computer:** you are both Blue and share one army and one stock of supplies. Pick the difficulty, and in the Iraq war one of the real battlefields if you like. Take over any unit your friend isn't driving. While one of you commands from above, the troops follow orders. When you are both in first person, your staff leads the rest. You win and lose together. If your friend drops out, whoever opened the room can fight on.

**Against each other:** whoever opens the room is Blue and the friend is Red, on both screens, with equal armies and gear. A gold marker with their name shows which unit the other player is driving. The battle keeps running while a menu is open. Two people fit in a room, and it closes when the person who opened it leaves.

The players' browsers connect directly to each other with WebRTC, so each can technically see the other's IP address. [PeerJS](https://peerjs.com) (MIT, in `lib/`) and its free public server introduce the browsers. Some networks and browsers block this kind of connection, and then the game needs a relay to pass the traffic on. Put the address of one in `relay.json`, as `{"url": "..."}`, where the address returns a list of ICE servers. A [Metered](https://www.metered.ca/tools/openrelay/) TURN credential address works. Use only the credential's own API key there, never the account's secret key, because the file is public. Your friend hears the sounds in `sfx`, not ones you dropped into your own browser.

## Winning a campaign

1. **Expand.** Walk squads into open ground and take the weak grey territories around you. Hills and desert give the steel and fuel that build tanks.
2. **Split your army.** Send about double the defender's strength. Whoever stays can attack or claim ground somewhere else in the same turn.
3. **Take a second city,** then build armor and aircraft closer to the front.
4. **Protect your supply lines, and cut theirs.** Garrisons at the named battles get fresh troops every few turns unless you surround them.
5. **Gather one strong army** for the last battle, which opens once you hold the others.

The number on a territory is its army's strength: infantry count 1, armor 3, aircraft 4. A red **!** means the enemy can take that territory next turn. The **Plan** panel lists your best moves, and tapping one does it.

## The wars

| War | Named battles, in campaign order |
| --- | --- |
| World War I | Belleau Wood, Soissons, Saint-Mihiel, Blanc Mont, the Meuse |
| World War II, the Pacific | Guadalcanal, Tarawa, Saipan, Peleliu, Iwo Jima, Okinawa |
| Korea | the Naktong Bulge, Inchon, Seoul, the Punchbowl, Outpost Vegas, the Chosin Reservoir |
| Vietnam | Van Tuong (Starlite), Hue City, Dai Do, Con Thien, the Hill Fights, Da Krong Valley (Dewey Canyon) |
| The Gulf War | Khafji, the Breach, Al Jaber, Burgan, Kuwait International Airport |
| Afghanistan | Garmsir, Nawa, Marjah, Now Zad, Sangin |
| Iraq | Haditha Dam, Al Asad, Ramadi, Fallujah (April and November 2004), Karma by night, Baghdad |
| Ukraine | Davydiv Brid, Staromaiorske, Urozhaine, Krynky, Mariupol |

The battlefields are inspired by the real places, not exact copies. No real Marine is named: the squads use joke nicknames. Each map keeps its order by geography, not always by date.

## The Iraq campaign

Choose **Iraq** and start a campaign to fight down the Euphrates from the Syrian border to Baghdad. These places on the map are named battles with their own battlefields. 3/4, Darkside, is with you from the first turn:

| Battle | When | The ground |
|---|---|---|
| Haditha Dam | April 2003 | The road across the top, nine levels inside, quarters in a big U around the water, and a village below |
| Al Asad | April 2003 | Runway, aircraft shelters, control tower and fuel tanks |
| Ramadi | 2006 | City streets, the Government Center and two outposts by the river |
| Fallujah, first battle | April 2004 | The cloverleaf and the first blocks of the city |
| Fallujah, second battle | November and December 2004 | The same ground, then the city itself |
| Baghdad | April 2003 | The avenue to the government district |

- **Hidden caches** (Vietnam on, except inside Haditha Dam): the enemy hides up to three stockpiles behind walls or inside a house, each with its own guards. Get near one to spot it, clear the guards, then stand by it for 5 seconds. Each one gives 70 supplies, heals and reloads your men nearby and slows enemy reinforcements. Every point you capture earns a tip: a yellow circle on the map with a cache inside. In a campaign each is also worth 15 supplies on the map.
- Ukraine has four looks: burned pine woods in the mist (Krynky and forest territory), shelled apartment blocks under patchy snow (Mariupol and towns), open country in a whiteout, and summer villages with green sheet fences (Davydiv Brid, Staromaiorske, Urozhaine). In mist and snow, nobody spots as far.
- The gun swings with each stride when you run. Sunlight slides along it, it throws its shadow on your hands and sleeves, and it dulls when you step into shade.
- The 7-ton has a faint turbo whistle when you hold the gas down hard.
- The driver sits on an air-ride seat: bumps turn into a slow, soft bounce.
- **Fallujah, start to finish** is a skirmish (and co-op) battle in three stages: the train station, the highway, then the last blocks. Win a stage by holding all three points and destroying their HQ. Your HQ moves up to where theirs stood, and everyone still alive goes with you, patched up and with 90 more supplies. Enemies who get away fall back to the next stage. If you lose, you start again from the stage you reached, also after closing the game (in co-op, until the host closes it).
- **Chow run to the FOB** is a convoy mission in the Iraq skirmish list (and co-op). Drive three 7-tons out of the firm base, through the serpentines and the cloverleaf, to the FOB in a mansion inside Fallujah. Stop by the mansion and Marines carry the green chow totes inside while Sgt Red Face runs the offload. That is only halfway: you win when the chow truck and every man still alive are back inside the firm base. The end screen counts the totes delivered and the men who made it home. Ride as driver, gunner or in the back; if you are not driving, the truck drives itself.
- **Relieve the FOB** uses the same map. The FOB is under attack and two holes have been blown in its walls. Take three trucks of Marines out of the firm base, break through the roadblock in the city and get inside the walls, then get your men off the trucks and hold against three to five attacks, depending on the difficulty. "FOB holding" drops while you are on the way, when its Marines fall, and when enemies reach the walls or the yard. At zero the FOB is lost.
- **Overpass raid**: a platoon of 24 with three 7-tons lives under a highway overpass, two exits down from the cloverleaf. Drive to a walled house on the edge of Fallujah, get your men out, clear it and take out the man upstairs. Six men stack up on the door and go in with you, or without you after 12 seconds. Then everyone loads up and you drive them to the firm base. If the lead truck is lost, the next one takes over.
- **Karma: the night run**: three 7-tons leave the firm base in the dark, cross the desert and squeeze through the alleys of Karma. At the Euphrates bridge Spectre sets an enemy pickup on fire. Steer your truck around the wreck: there is room, but part of the rail is missing, and a hard swerve through the gap puts you in the river. With a gas station on your left, park behind the brick wall on either side of the road, shoot over it from the truck beds or from the crates stacked against it, then clear the palm grove on the other side and the sniper at the top of the mosque, which is across the street and down the road.
- **Mail run with Sgt Red Face**: he leads the convoy and talks you through it. A roadside bomb starts the ambush in the city street, the bags come off at the FOB, and you take the Marines' letters home past a second ambush at the cloverleaf.
- The chow run, the mail run and Relieve the FOB share one long road: about 1.2 km from the truck park to the mansion, winding past a village and a palm grove where somebody always takes a few shots at the convoy.
- The chow run, the mail run, Relieve the FOB, the overpass raid and the night run are made-up missions, not records of real ones.
- In the three stages the main roads are blocked with serpentines: barriers, wrecks, tires and rubble from one side and then the other, so you have to weave through slowly.
- The order follows the river, not the calendar. Fallujah and Ramadi can go either way round, and Baghdad opens once you hold the other four.
- Garrisons hold their ground until you attack. The army in Baghdad moves, so guard H1 Airfield.
- If H1 Airfield falls, your base moves to your strongest city and the campaign goes on. You lose only when you have no territory left.
- At Fallujah you can drive or walk over and under the overpasses. The position underneath has a med kit and grenades.
- To play one on its own, choose Iraq and press **Fight a battle now**.
- The rifles are modelled on the real ones and made of their own materials: blued steel, walnut, plastic, anodized aluminium. Soldiers farther away carry a lighter version of the same gun.
- Spent cases leave through each gun's own port, sized to the round, and bounce where they land. Bolt-action rifles and the shotgun throw theirs when the action is worked. The M1 Garand throws its clip after the last round.
- Explosions flash and light the ground, burn out into smoke, and throw sparks, dust and pieces of what was hit: earth, wall or metal.
- Man the truck gun: in the command view, select a soldier, point at a 7-ton and press R3 (or Shift and right click). He climbs up and takes the turret gun, and stays on it when the others get out. Select the truck and press R3 on it again to bring him down.
- The weapon wheel (hold R3 or T, or tap Weapons on a phone) picks the rifle, bayonet, K-Bar, pistol or grenades. Snipers have a shotgun in place of the bayonet.
- Suppressors are a rare find beside a med kit, from Vietnam onward: about three battlefields in ten have one. It stays with the soldier who finds it, into the next stage and the next campaign battle.
- The 7-ton's steering wheel has the spinner knob many Motor-T drivers added.
- The hands and sleeves you see holding a weapon have skin, glove and cloth textures, folds and stitched cuffs. Your side wears plain uniforms up to Vietnam, the six-color "chocolate chip" desert pattern in the Gulf, and a digital pattern after that. The squad's uniforms match.
- Vehicles, aircraft, houses and walls have rounded edges, shading that shifts from top to bottom, and baked shadow in corners and along the ground. House walls show worn plaster, brick, damp and wood grain.
- The sky has layered clouds lit from the sun's side, haze at the horizon and its own sun height for each war. The sun you see is the light that casts the shadows.
- Trees have bark, leaflets and needles, rocks are weathered stone, and the far hills have ridges and gullies.
- Every cab, turret and cockpit has rounded, worn edges with soft shadow in the corners. Aircraft panels have five dials that read your real speed, power, heading, height and climb.
- The back of the 7-ton holds 8, four on each side, all facing straight out. That includes you: ○ or C changes sides.
- At night your squad's rifles carry infrared lasers, a thin faint glow seen only through the goggles, and tracers streak both ways: orange from your side, green from insurgents. Some glance off and tumble into the sky.
- The Spectre gunner has a labeled heat view switch: touchpad button, V, or tap it. People and vehicles glow.

### Inside Haditha Dam

The dam is hollow, and soldiers can fight all the way through it. It has nine levels, numbered on the stairwell walls: five above the river and four below. It is a simplified version of the real one.

- **Ways in:** the two huts on the road across the top, the office door on the valley side, the far ends of the quarters, and the walkway doors.
- **On top:** trucks for the quick reaction force wait along the red curb, by the crane and the hoist towers.
- **The quarters:** seen from above they make a big U, with the dam as the bottom. A wing runs down each bank, five levels high at the dam and one less with each step, down to a single floor at the far end. Narrow concrete hallways, plywood doors, and a small balcony over the water for the rooms above the ground floor. Each roof is a terrace for the floor above.
- **Sound:** inside, everything outside is muffled by the concrete, and more so on the levels below the river. A generator hum and the roar of the river fill the place, loudest near the turbines, and water trickles somewhere far off every so often, with a long echo. Your own `oif_dam_trickle` recordings get the same echo, so leave them dry. The walkway and balconies are open to the air.
- **The walkway:** it runs along the foot of the dam, underneath the water pouring out.
- **Inside the dam:** stores and workshops around an open middle, then the turbine hall, where you take point B, then the pipe gallery, the inspection gallery and the lowest hallway.
- **From above:** select soldiers and right click the dam or the B marker to send them inside. Vehicles stay outside. Guards inside count toward winning. They hold their posts until the troops outside are beaten or the enemy HQ falls, then they come out to fight.

### Night mission: Karma

Karma sits next to Fallujah on the map. It is optional and takes two night battles: the palm groves along the Euphrates, then the town. Win the first and you can press on the same night or wait for more troops.

- **Night vision goggles** start on. Press **Create** on the controller, **N** on the keyboard or **Goggles** on a phone to switch them.
- With goggles on you see the laser on your own rifle and on your squad's.
- Enemies have no goggles. They see soldiers at half their usual range until the soldier fires.
- **The mosque is open.** Go in, take the door in the east wall and climb the minaret to the gallery at the top. You can fire in every direction over the low wall. An enemy lookout is already up there.

These are battlefields built around real places, not exact copies. Force sizes are set for play. The real Al Asad was almost undefended.

## Sound

The game asks for 270 sounds by name. Any that isn't recorded yet uses a generated placeholder or stays silent.

- **Try a sound:** open **Sound lab** from the title screen or pause menu, or drop files anywhere on the game. They play right away and stay in that browser. Files are matched by name plus a take number, such as `ww1_rifle_fire_close_01.wav`.
- **See what plays when:** turn on **Show triggers while playing** in the Sound lab to list each sound's name as the game asks for it.
- **Ship a sound:** put your masters in a `masters` folder and run `node tools/sounds.mjs`. It converts one-shots to MP3 and loops to FLAC, puts them in `sfx`, and updates `sfx/sounds.json`, which the game reads. It needs Node and ffmpeg. The `masters` folder stays out of the repository.
- **Drones:** one real recording, cut into two seamless loops: `sfx/ukr_drone_incoming_01.flac` for any drone near you and `sfx/ukr_drone_onboard_loop_01.flac` while you fly one.
- **Title theme:** `sfx/all_music_title_01.mp3` ("Frontline Assault" by backroomsociety) loops on the main menu. Pick an era there and that war's campaign song takes over.
- **Iraq campaign map:** `sfx/oif_music_campaign_01.mp3` ("Descent into the Night") and then `_02` ("Descent into the Night Again"), both by backroomsociety, play in turn on the Iraq campaign map only, not in battles. Add `_03` and so on to extend the list.
- **The other campaign maps** each loop their own song: `ww1_music_campaign_01.mp3` ("The Last Bugle Call"), `ww2_` ("Pacific Resolve"), `korea_` ("Winter Front"), `viet_` ("Jungle Fever"), `gulf_` ("Neon Highway"), `oef_` ("Valley of Ashes") and `ukr_` ("Iron Choir"). A `_02` plays after it, as with Iraq.
- **Wind** has a slot in every era, for example `oif_wind_ambience_01.wav`. It plays under the whole battle on top of the era's bed. Send any steady recording of 20 seconds or more: the game blends the end into the start, so it needs no loop point.
- **Era beds** (`oif_amb_bed_loop_01.wav`) are blended at the loop point the same way, so a fade at either end is fine.
- **Radio chatter** can be short clips (2 to 6 s, fired at random) or one long recording, which plays through once and then rests.
- **Bullets passing by** (`all_bullet_by`) play only for rounds that pass within 1.3 m of your own head while you are on foot. The distance is `WHIZ` in `index.html`.
- **A recorded burst** can serve as single shots. `cuts` in `sfx/sounds.json` lists where each round starts, in ms, and the game plays one round per shot (see `oif_rifle_fire_close_01`). The last round should ring out.
- **A recorded walk or run** (`all_step_sand_01`) works the same way: `cuts` lists where each step starts, and the last entry marks where the final step ends. `all_walk_sand` is the slow set, used below about 3.4 m/s.
- **Distant enemy bursts** (`oif_enemy_rifle_far_burst`) mix in with the single shots of `oif_enemy_rifle_far`. The game makes bursts of 3 to 11 rounds from one long recording, using its `cuts`.
- **Fly-bys** start early, so the loudest moment lands when the aircraft is closest to you. A recording that moves across the stereo field is mirrored when the aircraft goes the other way.
- **Automatic guns** can be single shots, or a loop with an ending: `gulf_air_guns_loop_01.wav` plus `gulf_air_guns_tail_01.wav`.
- **Levels:** set them in the Sound lab, press **Copy levels**, and paste them into `mix` in `sfx/sounds.json`.

## Code

Everything except recorded sounds is in `index.html`: markup, styles and one script, split by section comments. Recorded sounds are in `sfx/`.

| To change | Look for |
|---|---|
| Unit stats and weapons | `const T` and `const W` |
| Eras, gear and landscapes | `const ERAS` |
| Difficulty | `const DIFF` |
| The Iraq map and its battlefields | `const IRAQ` and `const BATTLES` |
| Resources, yields and costs | `const RES`, `YIELD`, `SITE` and `COST` |
| Weapon models | `function weapon` |
| Soldier models and animation | `function soldierGeo` and `poseMan` |
| The tank's driving, gunnery and interior | `function stepTank`, `buildCab` and `drawSight` |
| Grenades and ammunition boxes | `function flyNade`, `myNade` and `aiNade` |
| Running people over | `function runOver` |
| Every sound's name | `const CAT` |
| When each sound plays | `fireSound`, `scape` and calls to `snd()` |
| Synthesised placeholders | `const FX` and `sfx()` |
| On-screen controller and gestures | `readTouch` and `tpShow` |
| Surface textures | `const SURF` |
| Houses, stairs and med kits | the `Houses you can enter` section: `buildHouse()`, `footing()`, `garrison()` and `kits()` |
| Two player battles | the `Two players` section: `sendWorld()`, `readWorld()`, `onMsg()` and `lobby()` |
| Goals and suggested moves | `goals()` and `moves()` |
| Enemy pace by difficulty | `endTurn()` and `NERVE` |
| The wars: maps, cities, battles, unit names | `const WARS` |
| Named battlefields | `const BATTLES` and `field_()` |
| Haditha Dam, inside and out | `buildDam()`, `navPath()`, `damSee()` and `damGuards()` |
| Supply lines | `supply()`, `cut()` and `starve()` |
| Named units | `roster()`, `recruit()`, `toll()` and `unitCard()` |
| Open ground and finds | `scatter()`, `discover()` and `claim()` |

Campaign progress and settings are saved in the browser's local storage.

## Look and ground detail

- Soldiers are sculpted in code with faces, folded cloth and gear for each era, in three levels of detail. Vehicles have linked tracks, real wheels and stowage. Wear is set per era: heavy on the old, light on the modern.
- The tank interior is lit through its vision blocks, by a roof lamp and by the muzzle flash. Sunlight moves across it as the turret turns.
- Streets, fields and deserts are dressed from a seeded list (`dress()`), so both players in a shared battle see the same things. Scenery is drawn in tiles, only where it is near and in view.
- Iraqi and Afghan roads have no painted lines: broken tarmac, patches and drifted sand.
- Vietnam battles have fighting holes, and five of them have a tunnel you can walk through (`tun` and `dig` on a battle). Tunnel guards count toward winning, and climb out for the last fight.
- If a machine is slow, turn off High detail in the options.
