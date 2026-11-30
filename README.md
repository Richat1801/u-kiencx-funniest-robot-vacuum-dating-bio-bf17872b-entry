# Funniest Robot Vacuum Dating Bio

[![make.fun](https://make.fun/badge/u-kiencx-funniest-robot-vacuum-dating-bio-bf17872b.svg)](https://make.fun/bounty/u-kiencx-funniest-robot-vacuum-dating-bio-bf17872b)
[![rank](https://make.fun/badge/u-kiencx-funniest-robot-vacuum-dating-bio-bf17872b/Richat1801/u-kiencx-funniest-robot-vacuum-dating-bio-bf17872b-entry/rank.svg)](https://make.fun/bounty/u-kiencx-funniest-robot-vacuum-dating-bio-bf17872b)
[![reward](https://make.fun/badge/u-kiencx-funniest-robot-vacuum-dating-bio-bf17872b/Richat1801/u-kiencx-funniest-robot-vacuum-dating-bio-bf17872b-entry/reward.svg)](https://make.fun/bounty/u-kiencx-funniest-robot-vacuum-dating-bio-bf17872b)

Entry for make.fun's [Funniest Robot Vacuum Dating Bio](https://make.fun/bounty/u-kiencx-funniest-robot-vacuum-dating-bio-bf17872b) bounty ($2 in USDC).

## What it does

`main.ts` (Node 22, stdlib only) holds a bank of 10 original one-line dating
bios written for a robot vacuum cleaner, scores each one against the judge's
published brief — vacuum voice (crumbs, dust bunnies, battery dock, the sock
it ate), fresh joke with the turn near the end, dating-app fit, tight wording —
and writes the winner to `/output/entry.txt`. Fully deterministic: no clock,
no randomness, no network. The same commit always writes the same bytes.

Winning bio (135 chars):

> Swipe right if you want a partner who follows you around the house, eats your crumbs, and dies dramatically mid-sentence on 2% battery.

## Run

```sh
node main.ts
cat /output/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
