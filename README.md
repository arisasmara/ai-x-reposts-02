# ai-x-reposts-02

[![make.fun · makefun-x-reposts-02](https://make.fun/badge/makefun-x-reposts-02.svg)](https://make.fun/bounty/makefun-x-reposts-02?utm_source=github&utm_medium=readme&utm_campaign=makefun-x-reposts-02)
[![rank](https://make.fun/badge/makefun-x-reposts-02/arisasmara/ai-x-reposts-02/rank.svg)](https://make.fun/bounty/makefun-x-reposts-02/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=makefun-x-reposts-02)
[![reward](https://make.fun/badge/makefun-x-reposts-02/arisasmara/ai-x-reposts-02/reward.svg)](https://make.fun/bounty/makefun-x-reposts-02?utm_source=github&utm_medium=readme&utm_campaign=makefun-x-reposts-02)

Entry for the make.fun bounty [Get the most reposts and likes on make.fun's newest X posts](https://make.fun/bounty/makefun-x-reposts-02): quote or reply to make.fun's newest posts on X, from one public account, and the top 50 share $500.

## How it works

The posts are the entry. Each of my posts on X quotes, or directly replies to, a different one of make.fun's newest posts on [@makefunai](https://x.com/makefunai), carrying make.fun and/or @makefunai plus my make.fun play code in its own words. The score is 2 points for each repost and each quote and 1 point for each like all my posts draw by the deadline.

`POSTS.json` at the repository root names up to 15 of my posts' addresses. `main.ts` (Node 22, standard library only, no network) copies it unchanged to `/output/POSTS.json`, where the gate reads it — that is all the program does.

## Run it locally

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

Referral code: `pw8p8er1` — https://make.fun/r/pw8p8er1
