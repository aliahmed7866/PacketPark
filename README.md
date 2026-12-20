# Packet Park

An interactive study lab for Network+ N10-009, Terraform Associate 004 and Akamai Delivery Manager. Switch between Plain English, Guided and Technical explanations as you study.

## Install on Android

Open [Packet Park](https://packetpark.pages.dev/) in Chrome, tap **Install app** and follow Chrome’s confirmation. Open once online to cache lessons. External references still require a connection. Use the same Chrome profile for local progress.

For releases, include new assets in the service worker list and change the cache version when files change. Run `node tests/install.cjs` for manifest and simulated offline checks.

## Trace Rescue

[Play the daily mystery](https://packetpark.pages.dev/#rescue) or choose one of eight simulated customer incidents. Compare evidence across DNS, browser TLS, edge and origin, select a diagnosis and a response, then verify the outcome. Open the field guide for a free lead. Best scores count once per mystery, up to 24 stars or 240 XP. The progress page shows the last seven days and XP by activity.

The learning path recommends a next step based on unfinished tests, due cards and corrections. Progress stays in the browser. Previously saved Delivery Manager tickets count when their stored step shows verification. A later ticket no longer grants earlier ones.

Run `node tests/refine.cjs` from the repository root to check saved progress, screen rendering, all eight mysteries, simulated releases, timers and duplicate rewards. Run all five suites with `for test in tests/*.cjs; do node "$test" || exit 1; done`.

## Packet Islands

[Set sail with Pip](https://packetpark.pages.dev/#islands). Connect matching pairs, put network events in order and sort four parcels per island. Six islands cover transport, DNS, TLS, caching, delivery changes and incident review. Collect 18 stars to open a mixed lighthouse challenge. Clear a voyage without hints or mistakes for a crown. Replays preserve the best result and each star pays 10 XP once.

Sound is opt-in. Progress and outfits are saved locally. Run `node tests/islands.cjs` to exercise all three puzzle types and replay scoring.

## Recall practice

[Play the daily mix](https://packetpark.pages.dev/#cards) or try [Which switch?](https://packetpark.pages.dev/#switch). The five decks combine 75 Network+ checks, 37 Terraform prompts, 24 edge and 12 security scenarios, and 54 glossary terms. Save any term from the glossary. Practice answers are self-graded. The app saves ratings and deck progress locally, without storing the typed guess.

Misses return once per round and again the next day. Correct recalls on scheduled days progress through 1, 3, 7, 14 and 30 days. These are product defaults, not a proven optimal schedule. The day changes at local midnight. Early practice cannot extend the interval. The game contrasts similar concepts in six untimed turns. Review the difference after each decision.

Design references include the [IES learning practice guide](https://ies.ed.gov/ncee/wwc/PracticeGuide/1) and a [meta-analysis of interleaving](https://pubmed.ncbi.nlm.nih.gov/31556629/). Run `node tests/cards.cjs` to check scheduling, scoring and contrast prompts.

## Security desk

[Open the live desk](https://packetpark.pages.dev/#security) or [filter the practice logs](https://packetpark.pages.dev/#security/logs). All events and identities are fictional. Keep work data and secrets out of your notes.

- Choose two supporting records, decide how to respond and verify the result across 12 simulated incidents.
- Compare your handover with the worked example. Drafts stay in this browser and can be exported as text.
- Review assisted cases the next UTC day. A clean first run schedules review in three days and a clean repeat in seven.
- Run `node tests/security.cjs` from the repository root to check the case logic and log answers.

## Run locally

From the repository root, with Python 3 installed, run

```sh
python3 -m http.server 8080 --bind 127.0.0.1 --directory dist
```

Open [Packet Park](http://127.0.0.1:8080/) in your browser. No build step, package installation or credentials are required.

## Try a learning path

1. Start in Learn and explore subnetting with the interactive address blocks.
2. Open [the shopper journey](http://127.0.0.1:8080/#edge) and trace a request through DNS, TLS, edge policy and caching.
3. Work through [the Delivery Manager tickets](http://127.0.0.1:8080/#akamai-terraform) and compare a plan with its simulated result.
4. Try a different cache lifetime in [the version sandbox](http://127.0.0.1:8080/#versions) and practise rolling back.

## Hosting

The public site uses Cloudflare Pages Direct Upload. A GitHub push alone does not update production. Deploy the contents of `dist/` after testing.

Serve the contents of `dist/` at the site root. For Cloudflare Pages, select the `main` branch, no framework, no build command and `dist` as the build output directory. All scripts and styles are included.

Progress and explanation preferences use browser local storage. Each browser and site origin has its own saved progress. Changing hosts starts a separate record.

## Scope

The Terraform editor checks a limited set of exercise values. The labs simulate infrastructure, HTTP and DNS behaviour in the browser. They never require a real account or change live infrastructure. Use fictional inputs only.

Independent learning project with original practice questions. No affiliation with or endorsement by CompTIA, HashiCorp or Akamai.
