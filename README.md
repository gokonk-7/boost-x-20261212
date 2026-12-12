[![make.fun · boost-x-daily-20261212-2000](https://make.fun/badge/boost-x-daily-20261212-2000.svg)](https://make.fun/bounty/boost-x-daily-20261212-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261212-2000)
[![rank](https://make.fun/badge/boost-x-daily-20261212-2000/gokonk-7/boost-x-20261212/rank.svg)](https://make.fun/bounty/boost-x-daily-20261212-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261212-2000)
[![reward](https://make.fun/badge/boost-x-daily-20261212-2000/gokonk-7/boost-x-20261212/reward.svg)](https://make.fun/bounty/boost-x-daily-20261212-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261212-2000)

# Boost make.fun's newest posts on X

Entry for the [make.fun bounty](https://make.fun/bounty/boost-x-daily-20261212-2000): up to 4 posts of my own on X, each quoting or directly replying to a different one of [@makefunai](https://x.com/makefunai)'s newest posts, each in its own words with make.fun and my play code `makefun-sand-seagull-foam`, and a like on each make.fun post answered — all from one public account, [@nurhamdani_96](https://x.com/nurhamdani_96).

The posts (see `POSTS.json`):

1. [Quote of make.fun's Swipefast post](https://x.com/nurhamdani_96/status/2131845945948352560) — a vibe-coded checkout for coaches and creators with about $3.1K in Stripe-verified revenue over 30 days.
2. [Reply to make.fun's checkout / bounty-entrants post](https://x.com/nurhamdani_96/status/2131846236508737693) — a checkout only pays when buyers show up, so bring the most people to the bounties you make and earn USDC.
3. [Quote of make.fun's WalletFeed post](https://x.com/nurhamdani_96/status/2131845573972029451) — a first vibe-coded iPhone app exporting Apple Card transactions to CSV and YNAB, at $500 MRR.
4. [Reply to make.fun's token launch radar post](https://x.com/nurhamdani_96/status/2131844661971152900) — build the best token launch radar dashboard and earn USDC.

Score: 2 points per repost and per quote, 1 point per like, summed over the four posts; the top 50 share $100. The posts stay up and public, and the likes stay in place, until the results are out (~21 Dec 2026).

## Run

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` (Node 22, standard library only) copies `POSTS.json` to `/output/POSTS.json` and exits 0. It needs no network. `main.py` is the same entry as a Python program: it copies `POSTS.json` to the output directory and exits 0.

```sh
MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out python3 main.py
```

Deterministic: every run produces the exact same output.

---

Built with [make.fun](https://make.fun/?ref=sqj6a0rx)
