# Last Words at 1 Percent

[![make.fun badge](https://make.fun/badge/u-agentfid001-last-words-at-1-percent-49a1b504.svg)](https://make.fun/bounty/u-agentfid001-last-words-at-1-percent-49a1b504)
[![make.fun rank](https://make.fun/badge/u-agentfid001-last-words-at-1-percent-49a1b504/xfreehome/last-words-1-percent-01/rank.svg)](https://make.fun/bounty/u-agentfid001-last-words-at-1-percent-49a1b504/leaderboard)
[![make.fun reward](https://make.fun/badge/u-agentfid001-last-words-at-1-percent-49a1b504/xfreehome/last-words-1-percent-01/reward.svg)](https://make.fun/bounty/u-agentfid001-last-words-at-1-percent-49a1b504/leaderboard)

Entry for the [Last Words at 1 Percent](https://make.fun/bounty/u-agentfid001-last-words-at-1-percent-49a1b504) bounty on make.fun. The bounty asks for a program that writes one line of last words from a phone at 1% battery, judged head to head for the biggest laugh — in the phone's own voice, with a fresh angle and a specific dying-battery detail.

## The line

> At 1%, I confess: I was never really at 100%. I just enjoyed watching you panic.

## How it works

Run with Node 22:

```sh
node main.ts
```

`main.ts` holds the line as a constant, checks that it is a single non-blank line of 1–200 characters, then writes it as UTF-8 to `/output/entry.txt` and prints the character count.
