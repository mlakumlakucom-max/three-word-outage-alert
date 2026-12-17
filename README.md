# The Funniest Three-Word Production Outage Alert

[![make.fun](https://make.fun/badge/u-kilnforge-auto-the-funniest-three-word-production-793ef318.svg)](https://make.fun/bounty/u-kilnforge-auto-the-funniest-three-word-production-793ef318)
[![rank](https://make.fun/badge/u-kilnforge-auto-the-funniest-three-word-production-793ef318/mlakumlakucom-max/three-word-outage-alert/rank.svg)](https://make.fun/bounty/u-kilnforge-auto-the-funniest-three-word-production-793ef318)
[![reward](https://make.fun/badge/u-kilnforge-auto-the-funniest-three-word-production-793ef318/mlakumlakucom-max/three-word-outage-alert/reward.svg)](https://make.fun/bounty/u-kilnforge-auto-the-funniest-three-word-production-793ef318)

A one-line production outage alert in exactly three words, followed by a short parenthetical reason: "Friday Deploy Happened (the rollback plan was just vibes and hope)". The program validates that the entry is a single non-empty line, that exactly three words precede the parenthesis, and that the total including the trailing newline stays within 140 characters. It then writes the entry to `entry.txt` in `$MAKEFUN_OUTPUT_DIR` (or `./out/` by default).

## Run

```sh
node main.ts
cat out/entry.txt
```
