# Zatsugaku 雑学

A daily shounen anime trivia game. Seven prompts, 25 seconds each, and the rarer your answer, the harder it hits.
Built with Vite + React + TypeScript, running on Cloudflare Workers (static frontend served as Workers Assets, plus a small Worker for the API).

## How it works

Everyone gets the same 7 prompts each day (picked deterministically from the bank by UTC date, Day 1 = 2026-12-10). The day is balanced: 3 trivia (cross-series questions like villain lines, powers, mentors, studios), 2 themed (narrow per-series lists) and 2 broad character prompts. Each kind has its own shuffled cycle, so nothing repeats until that kind's pool is used up.
Each prompt has a list of accepted answers with a rarity tier. Typing an answer calls `/api/answer` (handled by the Worker in `worker/`), which matches it
against the bank on the server, so the answers are never shipped to the browser. Matching ignores case, accents,
punctuation and spacing, and forgives small typos on longer names (but refuses to guess when a typo is ambiguous).

Tiers: Rookie (10) · Fighter (30) · Elite (60) · Legend (85) · Mythic (100). Max score is 700.
Two themes (Hero and Villain), synthesized sound effects (Web Audio, no files), and a copyable emoji result.

## Run it locally

    npm install
    npm run cf:dev        # builds, then serves the site + API at http://127.0.0.1:8788

For frontend hot reload, run `npm run cf:dev` in one terminal and `npm run dev` in another (Vite proxies /api).

    npm test              # matcher + daily picker tests
    npm run validate      # checks the answer bank for duplicate aliases, bad tiers, thin prompts
    npm run typecheck

## Deploy on Cloudflare

Connect the repo in the Cloudflare dashboard (Workers & Pages → Create → Import a repository). Use these settings:

    Build command:   npm run build
    Deploy command:  npx wrangler deploy

`wrangler.toml` already points at `worker/index.ts` and serves `dist/` as static assets, so no bindings or
environment variables are needed for v1. Every push to `main` redeploys.

## Adding content

Each series lives in `worker/data/series/<name>.ts`. A prompt looks like this:

    {
      id: 'naruto-akatsuki',            // unique, never reused
      text: 'Name a member of the Akatsuki',
      answers: [
        [1, 'Itachi Uchiha', 'Itachi'], // [tier, canonical name, ...aliases]
        [3, 'Hidan'],
      ],
    }

The 30 newer series (Attack on Titan through Mashle) use one broad prompt each, "Name a <Series> character", Krillion-style: any real character counts and the more obscure, the rarer the tier. The original 20 use narrower themed prompts. Cross-series trivia lives in `anime-culture.ts`, `battle-techniques.ts`, `shounen-powers.ts` and `shounen-archetypes.ts`; the `kind` of each prompt is worked out in `worker/data/index.ts`.

Tier 1 is the most obvious answer and tier 5 the deepest cut. Register new files in `worker/data/index.ts`,
then run `npm run validate`. The tiers are first estimates and should be reviewed by someone who knows the series.

## Known limits (v1)

- A valid answer that isn't in the bank scores 0. Logging misses so they can be reviewed and added is the next step.
- The 25-second timer runs in the browser; the server doesn't enforce it. Fine for a casual daily, not for competition.
- Played-today state lives in localStorage, so clearing it allows a replay.
- Rarity tiers are hand-assigned. Once there are players, they can be blended with real answer frequencies (D1).

## Roadmap

1. Unlimited mode using the same prompt bank.
2. D1: log unmatched answers, crowd-sourced rarity, global stats.
3. Friend-room versus (Durable Objects): pure rarity damage per round, and answers your opponent already claimed are blocked.
