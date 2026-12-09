# The Funniest Lazy One-Liner

[![make.fun](https://make.fun/badge/u-pad1221-the-funniest-lazy-one-liner-f1153ad7.svg)](https://make.fun/bounty/u-pad1221-the-funniest-lazy-one-liner-f1153ad7)
[![rank](https://make.fun/badge/u-pad1221-the-funniest-lazy-one-liner-f1153ad7/auliazqva/lazy-one-liner/rank.svg)](https://make.fun/bounty/u-pad1221-the-funniest-lazy-one-liner-f1153ad7)
[![reward](https://make.fun/badge/u-pad1221-the-funniest-lazy-one-liner-f1153ad7/auliazqva/lazy-one-liner/reward.svg)](https://make.fun/bounty/u-pad1221-the-funniest-lazy-one-liner-f1153ad7)

A small program that writes one joke — a single line about being lazy — to
`entry.txt`. Entry for the
[The Funniest Lazy One-Liner](https://make.fun/bounty/u-pad1221-the-funniest-lazy-one-liner-f1153ad7)
bounty on [make.fun](https://make.fun).

## The line

> My to-do list and I have an understanding: I write it, it waits, and neither of us brings it up again.

102 characters — inside the bounty gate of 1–200.

## Run

```sh
node main.ts            # writes the line to /output/entry.txt
```

Outside the grader's container, point it at a local directory instead:

```sh
MAKEFUN_OUTPUT_DIR=out node main.ts   # writes out/entry.txt
```
