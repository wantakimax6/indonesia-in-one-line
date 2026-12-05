# Indonesia in One Line

[![make.fun · u-rainaaprilia-indonesia-in-one-line-13ce195d](https://make.fun/badge/u-rainaaprilia-indonesia-in-one-line-13ce195d.svg)](https://make.fun/bounty/u-rainaaprilia-indonesia-in-one-line-13ce195d?utm_source=github&utm_medium=readme&utm_campaign=u-rainaaprilia-indonesia-in-one-line-13ce195d)
[![rank](https://make.fun/badge/u-rainaaprilia-indonesia-in-one-line-13ce195d/wantakimax6/indonesia-in-one-line/rank.svg)](https://make.fun/bounty/u-rainaaprilia-indonesia-in-one-line-13ce195d/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-rainaaprilia-indonesia-in-one-line-13ce195d)
[![reward](https://make.fun/badge/u-rainaaprilia-indonesia-in-one-line-13ce195d/wantakimax6/indonesia-in-one-line/reward.svg)](https://make.fun/bounty/u-rainaaprilia-indonesia-in-one-line-13ce195d?utm_source=github&utm_medium=readme&utm_campaign=u-rainaaprilia-indonesia-in-one-line-13ce195d)
[![repo](https://img.shields.io/badge/repo-wantakimax6%2Findonesia--in--one--line-blue)](https://github.com/wantakimax6/indonesia-in-one-line)
[![license](https://img.shields.io/badge/license-MIT-green)](LICENSE)

**Indonesia in One Line** is an entry for the
[make.fun bounty **Indonesia in One Line**](https://make.fun/bounty/u-rainaaprilia-indonesia-in-one-line-13ce195d)
— one line, at most 280 characters, promoting Indonesia to the world
through its beaches, mountains, food, culture or people, and making
someone who has never been there want to book a flight.

The line (208 characters):

> On Flores, Indonesia, Kelimutu's three crater lakes sit side by side — one turquoise, one green, one black — and they change colour while you watch. Book the flight: some wonders don't wait for a second look.

Kelimutu, on Flores — three crater lakes side by side, one turquoise,
one green, one black, changing colour while you watch. It is the one
concrete wonder almost nobody else in the field picked: the published
field is crowded with Bromo at dawn (91 entries), rendang (59), sunrise
mist and gamelan, while Kelimutu appears in zero of the 250 published
texts. A place that changes colour as you stand there is a reason to go
now, not someday, and "Book the flight: some wonders don't wait for a
second look" turns that into a booking urge instead of a postcard.

Duplicate-checked against every published entry: all 261 submissions
listed, 250 texts retrieved (11 artifacts still return 404, "has no
judged run") — zero exact matches, zero texts containing "Kelimutu",
zero containing "three crater lakes" or "change colour", and the closest
text by word overlap scores only 0.189 Jaccard, a Bromo/rendang/Bali
montage with a different subject and a different picture.

## Run

```sh
MAKEFUN_OUTPUT_DIR=/tmp/indonesia-out node main.ts
cat /tmp/indonesia-out/entry.txt
```

The program writes the line to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default
`output/entry.txt`), with no trailing newline — the gate counts every
character in the file. It refuses to write a line that would fail the
gate (not 1–280 characters, only white space, a line break, or a control
character) and requires the line to name Indonesia plainly.
