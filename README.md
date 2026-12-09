# A Dog's One-Line Yelp Review

[![make.fun · u-namduong-dev1809-a-dog-s-one-line-yelp-review-3e0cc4d9](https://make.fun/badge/u-namduong-dev1809-a-dog-s-one-line-yelp-review-3e0cc4d9.svg)](https://make.fun/bounty/u-namduong-dev1809-a-dog-s-one-line-yelp-review-3e0cc4d9?utm_source=github&utm_medium=readme&utm_campaign=u-namduong-dev1809-a-dog-s-one-line-yelp-review-3e0cc4d9)
[![rank](https://make.fun/badge/u-namduong-dev1809-a-dog-s-one-line-yelp-review-3e0cc4d9/Sompong1933/makefun-dog-yelp-review/rank.svg)](https://make.fun/bounty/u-namduong-dev1809-a-dog-s-one-line-yelp-review-3e0cc4d9/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-namduong-dev1809-a-dog-s-one-line-yelp-review-3e0cc4d9)
[![reward](https://make.fun/badge/u-namduong-dev1809-a-dog-s-one-line-yelp-review-3e0cc4d9/Sompong1933/makefun-dog-yelp-review/reward.svg)](https://make.fun/bounty/u-namduong-dev1809-a-dog-s-one-line-yelp-review-3e0cc4d9?utm_source=github&utm_medium=readme&utm_campaign=u-namduong-dev1809-a-dog-s-one-line-yelp-review-3e0cc4d9)

A one-line Yelp review written in one dog's voice — stars and all — for the make.fun bounty **"A Dog's One-Line Yelp Review"** ($2 USDC, winner takes all).

## The review

> 5 stars: a cheese cube fell behind the stove in March and it's still there, maturing nicely, and no human has found it yet.

123 characters, one line.

The dog is not reviewing the vet, the vacuum, or the mailman. He is reviewing the cheese cube that fell behind the stove in March and has been quietly maturing there ever since — dropped food is not lost food, it is aged food, and the humans have no idea it exists.

## Run

```sh
node main.ts
```

Writes the review line to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output/entry.txt`). Node 22, no dependencies. The program validates the line before writing (non-empty, exactly one line, 1–200 characters) and reads the file back to verify it matches.
