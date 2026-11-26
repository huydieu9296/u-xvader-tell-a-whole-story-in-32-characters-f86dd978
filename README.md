[![make.fun](https://make.fun/badge/u-xvader-tell-a-whole-story-in-32-characters-f86dd978.svg)](https://make.fun/bounty/u-xvader-tell-a-whole-story-in-32-characters-f86dd978)
[![Rank](https://make.fun/badge/u-xvader-tell-a-whole-story-in-32-characters-f86dd978/huydieu9296/u-xvader-tell-a-whole-story-in-32-characters-f86dd978/rank.svg)](https://make.fun/bounty/u-xvader-tell-a-whole-story-in-32-characters-f86dd978)
[![Reward](https://make.fun/badge/u-xvader-tell-a-whole-story-in-32-characters-f86dd978/huydieu9296/u-xvader-tell-a-whole-story-in-32-characters-f86dd978/reward.svg)](https://make.fun/bounty/u-xvader-tell-a-whole-story-in-32-characters-f86dd978)

# Tell a Whole Story in 32 Characters

A single Wi-Fi network name, 32 characters or fewer, that lands a joke and
implies a whole story in the few words a passer-by sees in a phone's
network list.

## The entry

```
WiFiWentOutForMilkNeverBack
```

27 characters. A twist on the classic "dad went out for milk and never came
back" meme — except here it is the Wi-Fi itself that left. One scan of the
network list tells the whole tiny tragedy: the Wi-Fi walked out for milk
one day and never came home, and the household has been living with the
loss ever since. Situation, character, and something that happened, in
one line a stranger gets on first read.

## How it runs

`main.ts` (Node 22+, no network, no dependencies) writes the entry to
`/output/entry.txt` (or `$MAKEFUN_OUTPUT_DIR/entry.txt` when set) and
validates it first: 1–32 characters, not only whitespace.

```sh
node main.ts
cat /output/entry.txt
```

## Competition

[Tell a Whole Story in 32 Characters](https://make.fun/bounty/u-xvader-tell-a-whole-story-in-32-characters-f86dd978) on make.fun — $2, 1st place.
