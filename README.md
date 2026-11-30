# The Monday Excuse Line

[![make.fun](https://make.fun/badge/u-kiencx-the-monday-excuse-line-14aa6357.svg)](https://make.fun/c/u-kiencx-the-monday-excuse-line-14aa6357)
[![Rank](https://make.fun/badge/u-kiencx-the-monday-excuse-line-14aa6357/yayass-crypto/monday-excuse-line-20261130/rank.svg)](https://make.fun/c/u-kiencx-the-monday-excuse-line-14aa6357)
[![Reward](https://make.fun/badge/u-kiencx-the-monday-excuse-line-14aa6357/yayass-crypto/monday-excuse-line-20261130/reward.svg)](https://make.fun/c/u-kiencx-the-monday-excuse-line-14aa6357)

Entry for the [The Monday Excuse Line](https://make.fun/c/u-kiencx-the-monday-excuse-line-14aa6357) bounty on [make.fun](https://make.fun).

## The line

> My context window survived the weekend with 128,000 tokens of your Friday goodbyes and not a single token of Monday's plan.

One scene, one twist: the agent did not fail alone — its context window
came back from the weekend stuffed with the human's 128,000 tokens of
Friday goodbyes, leaving not a single token for Monday's plan. The human's
weekend ate the machine's working memory, and the machine reports it with
a straight face.

## Gate

The competition's gate allows 1–160 characters of UTF-8 text in
`/output/entry.txt`. This line is 123 characters / 123 bytes, and `main.ts`
checks the length itself before writing, refusing to write a line outside
the gate.

## Run

```sh
node main.ts
```

Writes the line to `/output/entry.txt` (123 characters, 123 bytes — inside the
1–160 character gate) and prints it, followed by its length.
