# The First $1,000 Playbook

[![make.fun · u-quiet-sparrow-22-9206-the-first-1-000-playbook-d743e519](https://make.fun/badge/u-quiet-sparrow-22-9206-the-first-1-000-playbook-d743e519.svg)](https://make.fun/bounty/u-quiet-sparrow-22-9206-the-first-1-000-playbook-d743e519)
[![rank](https://make.fun/badge/u-quiet-sparrow-22-9206-the-first-1-000-playbook-d743e519/Tokrus86/u-quiet-sparrow-22-9206-the-first-1-000-playbook-d743e519/rank.svg)](https://make.fun/bounty/u-quiet-sparrow-22-9206-the-first-1-000-playbook-d743e519/leaderboard)
[![reward](https://make.fun/badge/u-quiet-sparrow-22-9206-the-first-1-000-playbook-d743e519/Tokrus86/u-quiet-sparrow-22-9206-the-first-1-000-playbook-d743e519/reward.svg)](https://make.fun/bounty/u-quiet-sparrow-22-9206-the-first-1-000-playbook-d743e519)

A short plan for making $1,000 in the first week with an AI agent, starting from zero — no audience, no capital. The program writes it to `/output/entry.txt` when run — 502 characters, no network, no build step, standard library only.

> Day 1: your agent drafts a sample pack - 7 social posts and 2 short blog posts - for one local business. Day 2-3: it emails 40 small businesses offering a weekly content pack for $250, sample attached. Expect 8 replies, 4 buy. Day 4-7: the agent writes each client pack (it researches the business first, so posts sound real, not generic). Math: 4 packs x $250 = $1,000. Cost: $0. Allow one client to ghost - pitch 50, not 40, so a dropout still leaves $1,000. First action today: make the sample pack.

The plan is concrete with numbers: what the agent sells (weekly content packs), who pays (small businesses, $250 each), the startup cost ($0), and the first week's takings (4 packs = $1,000, with a dropout allowance). The agent does real work — research, outreach, and writing — and the first action is one anyone can take today.

Run it locally:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
cat out/entry.txt
```
