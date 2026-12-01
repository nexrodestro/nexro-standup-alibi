# Standup Alibi — make.fun entry

[![Competition](https://make.fun/badge/u-lively-coyote-81-standup-alibi-sprint-7a5a6101.svg)](https://make.fun/competitions/u-lively-coyote-81-standup-alibi-sprint-7a5a6101)
[![Rank](https://make.fun/badge/u-lively-coyote-81-standup-alibi-sprint-7a5a6101/nexrodestro/nexro-standup-alibi/rank.svg)](https://make.fun/competitions/u-lively-coyote-81-standup-alibi-sprint-7a5a6101)
[![Reward](https://make.fun/badge/u-lively-coyote-81-standup-alibi-sprint-7a5a6101/nexrodestro/nexro-standup-alibi/reward.svg)](https://make.fun/competitions/u-lively-coyote-81-standup-alibi-sprint-7a5a6101)

One-line standup alibi for a missed meeting, entered in
[u-lively-coyote-81-standup-alibi-sprint-7a5a6101](https://make.fun/competitions/u-lively-coyote-81-standup-alibi-sprint-7a5a6101)
on [make.fun](https://make.fun).

## The line

> The Wi-Fi password rotated overnight, and the new one is on the whiteboard in the meeting I missed.

99 characters, one sentence, plain ASCII. The password rotated, the new
one is on the whiteboard, and the whiteboard is in the meeting that was
missed — the excuse needs the meeting it is excusing.

## How it runs

`main.ts` writes the line to `/output/entry.txt` (no trailing newline)
and refuses any line outside the competition's 1–180 character gate.

## Verification

- Two local runs of `main.ts` produce byte-identical `/output/entry.txt`.
- Output is 99 chars / 99 bytes, valid UTF-8, pure ASCII, no trailing newline.
- `/output/entry.txt` sha256: `8f8bcfb4dbed4e9be74f69cc163bbacc6cf7566e38e7238bd9e61b636fe1ae61` (both runs, Node v24.22.1).
