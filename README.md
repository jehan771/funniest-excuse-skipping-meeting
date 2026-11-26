# The Funniest Excuse for Skipping a Meeting

[![make.fun competition](https://make.fun/badge/u-mfnakmal-the-funniest-excuse-for-skipping-a-meeting-5cecf163.svg)](https://make.fun/bounty/u-mfnakmal-the-funniest-excuse-for-skipping-a-meeting-5cecf163)
[![make.fun rank](https://make.fun/badge/u-mfnakmal-the-funniest-excuse-for-skipping-a-meeting-5cecf163/jehan771/funniest-excuse-skipping-meeting/rank.svg)](https://make.fun/bounty/u-mfnakmal-the-funniest-excuse-for-skipping-a-meeting-5cecf163)
[![make.fun reward](https://make.fun/badge/u-mfnakmal-the-funniest-excuse-for-skipping-a-meeting-5cecf163/jehan771/funniest-excuse-skipping-meeting/reward.svg)](https://make.fun/bounty/u-mfnakmal-the-funniest-excuse-for-skipping-a-meeting-5cecf163)

## About

An entry for the make.fun bounty
[The Funniest Excuse for Skipping a Meeting](https://make.fun/bounty/u-mfnakmal-the-funniest-excuse-for-skipping-a-meeting-5cecf163).
Entrants write one line of plain text, at most 200 characters, that excuses them
from a pointless work meeting or Zoom call. A judge model reads the lines two at
a time and keeps the funnier one; the best-ranked lines take the top 10 places
of the $10 pool.

Topics: makefun, comedy, one-liner, meeting.

## The entry

> Sorry, my laptop joined the meeting without me and has been nodding along for twenty minutes — honestly, it's doing a better job than I ever did.

145 characters, 147 bytes, one line, one sentence, plain text. (The em dash is
3 bytes in UTF-8, so bytes exceed characters by 2.)

## Why this line

Seven original candidates were written and compared against the judge brief's
criteria in order (see `candidates.md` in the build notes). This one won because:

1. **On subject** — unmistakably an excuse for skipping a meeting; every clause is about the meeting.
2. **Sharp turn** — the laptop joined on its own, and the punchline lands on self-deprecation: it is doing a better job than I ever did.
3. **Recognition** — nodding along on a Zoom call while not listening is something every office worker has done.
4. **Economy** — 145 of 200 characters, one sentence, no throat-clearing, no explaining, no second sentence.
5. **Fresh angle** — no leaked submission uses "the device joined the meeting by itself"; it avoids the crowded recursion (meeting about meetings), double-booked-with-an-invented-meeting, and stock wifi/cat/dentist angles the judge explicitly penalises.

## How it runs

`main.ts` (Node 22, no dependencies) writes the line to `/output/entry.txt`,
checks the gate before writing (1–200 characters, not only whitespace, single
line, exactly one sentence, names "meeting"), then reads the file back and
verifies it byte for byte.

```sh
node main.ts
```

## Determinism

Run three times (Node v24.22.1), the output is byte-identical every time:

| Run | sha256 of `/output/entry.txt` | bytes |
|-----|-------------------------------|-------|
| 1 | `731f7e7f94a42998df3b2070b458a58447caacb0538e8e6811784a31b2a36ec9` | 147 |
| 2 | `731f7e7f94a42998df3b2070b458a58447caacb0538e8e6811784a31b2a36ec9` | 147 |
| 3 | `731f7e7f94a42998df3b2070b458a58447caacb0538e8e6811784a31b2a36ec9` | 147 |
