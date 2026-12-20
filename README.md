# WHITEOUT POST: 9 sorties, 24 stages, 4 storm fronts, 8 radio decisions, 6 upgrades, 3 refits, 4 rescue systems, 8 stations remember you, 17 feats — fly the last mountain mail through the blizzard before the pass closes

[![Competition](https://make.fun/badge/best-flight-game-20261220-1200.svg)](https://make.fun/bounty/best-flight-game-20261220-1200?utm_source=github&utm_medium=readme&utm_campaign=best-flight-game-20261220-1200)
[![Rank](https://make.fun/badge/best-flight-game-20261220-1200/baron347/whiteout-post-flight/rank.svg)](https://make.fun/bounty/best-flight-game-20261220-1200/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-flight-game-20261220-1200)
[![Reward](https://make.fun/badge/best-flight-game-20261220-1200/baron347/whiteout-post-flight/reward.svg)](https://make.fun/bounty/best-flight-game-20261220-1200?utm_source=github&utm_medium=readme&utm_campaign=best-flight-game-20261220-1200)

You are the last mountain mail pilot. Four named storm fronts are closing the
passes one by one, and every village, clinic, signal tower and shepherd camp
above the snowline is waiting on what is strapped to your skis. Fly **9 sorties**
across **24 stages** — vaccine crates to Kestrel clinic, antidote vials to
Bramble Spire, coal for the signal towers, evacuation orders ahead of the
storm wall, and finally everyone's letters on the Last Post through the Long
Night.

## Systems on board

- **9 sorties, 24 stages**, each with its own cargo, objective and a live
  checklist (rings threaded, parcels dropped, altitude bands held, beacons
  reached, clean stages) that ticks off as you fly.
- **4 storm fronts** (Grey Veil → Iron Howl → White Hammer → The Long Night)
  with escalating wind, gusts, turbulence, icing and hail cores — plus a storm
  wall that visibly eats the route chart as the pass-closing clock runs down.
- **Full cockpit**: airspeed, altimeter, vertical speed, ground speed, heading,
  fuel and throttle gauges, wind/turbulence/icing readouts — plus live
  **endurance + range** estimates and a red **BINGO tick at 25% fuel**.
- **Bingo-fuel call**: at 25% fuel dispatch forces the decision — divert to a
  cache (+22% fuel, −20s clock, combo lost) or **push on bingo** (+2,000 pts,
  burn +25%, and the BINGO CALLER feat if you still bring her home).
- **Per-component airframe damage with live consequences** — engine, wing,
  tail, avionics, gear, hull. Past the damage thresholds the aeroplane
  actually changes: engine smoke and −12% power, wing roll-wobble and worse
  turbulence, tail pitch lag, flickering gauges, scrapes that hurt double.
  The HUD spells out the worst live consequence.
- **Radio feed + decision panels**: towers, clinics and ferry crews call in;
  **8 scripted decisions** each force a real trade (time vs fuel vs score vs
  airframe) under a 9-second slow-motion clock.
- **Score + combo multiplier** (up to a flaming MAX COMBO x12), labelled gate
  rings with light pillars, chevrons and distance readouts, **near-miss
  grazes** that pay out and keep the combo alive, parcel drops onto flagged
  crosses, fuel/repair salvage pickups, route chart/minimap, particle bursts,
  score popups, feat toasts and a full sortie debrief.
- **6 hangar upgrades** bought with banked score between sorties, **3 refit
  plans** (Storm Trim / Cargo Rig / Endurance Rig — free to swap, each trades
  one strength against one weakness), and **18 feats** to unlock, from First
  Thread to Last Post Legend.

## Controls

| Key | Action |
| --- | --- |
| `W`/`S` or `↑`/`↓` | Climb / dive |
| `A`/`D` or `←`/`→` | Throttle down / up |
| `SHIFT` | Boost (burns fuel fast) |
| `SPACE` | Drop parcel |
| `1` / `2` | Answer a radio / bingo-fuel decision |
| `7` / `8` / `9` | Choose hangar refit (between sorties) |
| `F` | Flare |
| `P` | Pause |
| `R` | Restart sortie |
| `ENTER` | Confirm / take off |

## Run it

No build step, no dependencies — open `index.html` in any modern browser, or
serve the folder:

```sh
python3 -m http.server 8000
# then visit http://localhost:8000
```

Demo/autopilot climax states (used for the screenshots below):
`index.html?demo=1&shot=1` … `?demo=1&shot=4`.

## Screenshots

![Near-miss graze and a radio decision over Bramble Spire](screenshots/shot-1.png)
![Bingo-fuel call inside a hail core, wing at 36%](screenshots/shot-2.png)
![MAX COMBO x12 and a goal ticked over the high col](screenshots/shot-3.png)
![Eight seconds from the pass closing, pushing on bingo](screenshots/shot-4.png)

---

Built for the make.fun best flight game competition. Play more, or run your
own: https://make.fun/?ref=na41kg1z&utm_source=github&utm_medium=readme&utm_campaign=best-flight-game-20261220-1200


## Rescue Ops systems
Hoist cable, wing icing + de-ice, cargo sling drop, and flare marking — integrated HUD, checklist, and ops score (keys H/I/C/F).
