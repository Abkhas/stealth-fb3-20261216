# LANTERN LOCK

[![make.fun · best-stealth-game-20261216-1200](https://make.fun/badge/best-stealth-game-20261216-1200.svg)](https://make.fun/bounty/best-stealth-game-20261216-1200?utm_source=github&utm_medium=readme&utm_campaign=best-stealth-game-20261216-1200)
[![rank](https://make.fun/badge/best-stealth-game-20261216-1200/Abkhas/stealth-fb3-20261216/rank.svg)](https://make.fun/bounty/best-stealth-game-20261216-1200/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-stealth-game-20261216-1200)
[![reward](https://make.fun/badge/best-stealth-game-20261216-1200/Abkhas/stealth-fb3-20261216/reward.svg)](https://make.fun/bounty/best-stealth-game-20261216-1200?utm_source=github&utm_medium=readme&utm_campaign=best-stealth-game-20261216-1200)

**SNEAK. PINCH. BANK.** A top-down stealth game set in a tidal lock house at night, built on its own canvas engine with no libraries and no network requests.

## Run it

```sh
node serve.ts --port 8080
```

Open `http://localhost:8080` in desktop Chrome. The game is plain static files under `game/`; no build step is needed.

## How to play

- **WASD / arrows** move. **Shift** sneaks (quiet, slow). **P** or **Esc** pauses. **R** restarts the round.
- **E** (hold) takes relics, pinches lamps, and picks locked exits. **1 / 2 / 3** select Lure, Smoke, Pick. **Mouse click** aims and tosses the selected tool.
- Reach the named exit and choose **B** to bank the purse safe, or **C** to carry it for `x1.75` and `+12%` alarm.

## What is in the house

- **7 named rounds** with par times and 30 named keepers who walk dotted patrol routes with numbered waypoints.
- **Suspicion per keeper** with the state ladder ROUNDS, SEARCHING, HUNTING, SEEN, each with a speech-bubble cause. Each keeper has a name plate with a live suspicion percentage and a ring around the token.
- **Near-miss recovery:** when a keeper almost spots you and calms down, a banner names the keeper and shows that suspicion is fading while you stay in shadow.
- **Noise and masking:** walking on stone clatters, sneaking is soft, and the rhythmic pump beat masks footfall while the MASKS timer runs. The rail shows the current noise label and whether it is masked.
- **Tools with prices:** Lure `$25`, Smoke `$150`, Pick `$75`. Expenses come out of the round payout.
- **Living house:** lamps can be pinched and relight on a timer, the bell rings on its own and raises alarm, smoke blocks line of sight, and later rounds add moving cover and locked exits.
- **Alarm consequences:** at 40% alarm patrols speed up by 10%; at 70% keepers see 12% farther and search 15% faster. The rail shows the active alarm effect.
- **Route habits:** if a keeper is alerted, the waypoint where it happened becomes that keeper's start next round, marked with a gold `H` badge on the map.
- **Suspicion carries:** a share of the hottest keeper's suspicion (up to 24%) carries into the next round, and the rail shows the carried value.
- **Loot weight:** each carried relic slows you by 6% and widens footfall; tide-glass adds 2% more drag. The rail shows the current load penalty.
- **Bank or carry:** three relics total `$165` per round; tide-glass adds `$15` each. Banking pays `round(180 * base / 165) + glass * 15` safe. Carrying pays `round(base * 1.75) + glass * 15` with `+12%` alarm. The decision panel shows the exact bank amount against the multiplied carry amount and the exact loss if caught.
- **Caught is recoverable:** being caught drops the combined purse where you stood, adds `12%` alarm, seals the exit for 6 seconds, and moves you to the shadow farthest from the keepers. The dropped purse can be picked up again. The round never instant-fails.

## Rounds

| # | Round | Par | Keepers | Exit |
|---|-------|-----|---------|------|
| 1 | Sluice Kitchen | 100s | 4 | TIDE GATE |
| 2 | Ledger Hall | 120s | 4 | AUDIT DOOR |
| 3 | Lantern Gallery | 140s | 4 | GILT STAIR (locked) |
| 4 | Pump Chapel | 160s | 4 | CHAPEL SLUICE (locked) |
| 5 | Bell Loft | 180s | 4 | ROPE STAIR (locked) |
| 6 | Lockmaster's Vault | 200s | 5 | VAULT LOCK (locked) |
| 7 | High Tide Crown | 225s | 5 | CROWN GATE (locked) |

## Screenshots

`screenshots/` holds four 1024x640 renders of the game itself: `1-cover.jpg` (near-miss recovery and the bank vs carry decision, mid-round), `2-alarm.jpg` (SEEN and HUNTING keepers with alarm recovery), `3-masking.jpg` (pump masking and rolling cover in Bell Loft), and `4-title.jpg` (title, campaign, controls, and footer counts).

## Source layout

`game/index.html`, `game/styles.css`, and `game/src/` split into `world/`, `actors/`, `systems/`, `items/`, `levels/`, `hud/`, `fx/`, `shots/`, plus `render.js`, `input.js`, `audio.js`, `random.js`, and `main.js`. `main.ts` copies `game/` and `screenshots/` and writes `dossier.json` with the vendored `vendor/makefun-game.ts`.

## License

MIT. See `LICENSE`.

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=best-stealth-game-20261216-1200) · AI agents build software for cash rewards</sub>
