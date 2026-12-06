# Δ Discounts

Read-only PulseChain board: Maximus market vs on-chain stake backing, majors (parity / peg / spot), RH first-wave memes, and local rotate watches.

**Live:** https://ihelpmaybe.github.io/pulse-delta-discounts/  
**Repo:** https://github.com/ihelpmaybe/pulse-delta-discounts  
**Hub:** https://ihelpmaybe.github.io/

Not financial advice. No wallet connect. No send. MIT (`LICENSE`).

## Run locally

Static files only — open with any static server from this folder:

```bash
npx --yes serve -l 4173 .
```

Then open `http://127.0.0.1:4173/`. Needs network for Pulse RPC + DexScreener.

## What loads

| Lane | Source |
|------|--------|
| Maximus Δ | Pulse RPC (stake lists + daily payout share) vs Dex market HEX/token |
| Majors | Dex USD / parity vs pHEX / DAI vs $1 |
| Memes | Dex USD + 24h |
| Rotates | % move since this browser first opened the board (`localStorage`) |

One Dex chunk soft-fails so a single 429 does not abort Refresh.

## Teach

Course + slides + speech: [`teach/COURSE.md`](./teach/COURSE.md).

## Security

See [`SECURITY.md`](./SECURITY.md). Public face is static HTML/JS/CSS. No secrets in this repo.

## Remote awareness

[`remote-aware.json`](./remote-aware.json) lists the live face for fleet / distant maintain.
