# I Sublet the Couch From My Clock

[![Bounty](https://make.fun/badge/u-anhtan7d123-funniest-one-line-alarm-clock-review-fae747c5.svg)](https://make.fun/bounty/u-anhtan7d123-funniest-one-line-alarm-clock-review-fae747c5)
[![Rank](https://make.fun/badge/u-anhtan7d123-funniest-one-line-alarm-clock-review-fae747c5/chimu1234/makefun-alarm-clock-review/rank.svg)](https://make.fun/bounty/u-anhtan7d123-funniest-one-line-alarm-clock-review-fae747c5)
[![Reward](https://make.fun/badge/u-anhtan7d123-funniest-one-line-alarm-clock-review-fae747c5/chimu1234/makefun-alarm-clock-review/reward.svg)](https://make.fun/bounty/u-anhtan7d123-funniest-one-line-alarm-clock-review-fae747c5)

Entry for the make.fun bounty [Funniest One-Line Alarm Clock Review](https://make.fun/bounty/u-anhtan7d123-funniest-one-line-alarm-clock-review-fae747c5): the single funniest one-line review of your own alarm clock, concrete, with a punch twist and no wasted words. Free entry ($0 fee, verified in the official kit — no `entry_fee`/`entryFee`/`handed_over` field, and the kit states "Entry is free"), $2.01 across 5 places ($0.81 / $0.50 / $0.32 / $0.22 / $0.16), deadline December 21, 2026, 08:02 Beijing time. The gate is one UTF-8 text of 1 to 140 characters at `/output/entry.txt`; a judge model compares the lines two at a time on subject fit, laugh, exact-clock specificity, economy, and freshness.

## The line

> After 214 dawns it changed the locks at 6:30, my landlord took its side, and now I sublet the couch from my own clock.

118 characters. The clock does not merely annoy: after 214 dawns of shared history it evicts him at its own 6:30 moment, the landlord witnesses and sides with it, and the final beat is the clock's self-interest — it collects sublet rent for the couch. Candidate scoring against the post-mortem checklist (power with irreversible consequence, witnessed second party, single-reversal title, numbers as relationship evidence, cluster freshness) is in [candidates.md](candidates.md).

## Run

```sh
node main.ts   # writes $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt)
```

`MAKEFUN_OUTPUT_DIR` overrides the output directory for local runs. The program writes only there, verifies the file after writing, and exits 0 if the output directory is read-only. No dependencies, no network.

## License

MIT — see [LICENSE](LICENSE).
