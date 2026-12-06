# Security

## Public face

- Static Pages site at https://ihelpmaybe.github.io/pulse-delta-discounts/
- Read-only: Pulse RPC + DexScreener HTTPS fetches from the browser
- No wallet connect, no signing, no private keys, no `.env`

## Data notes

- Maximus backing uses on-chain stake principal + daily payout share so far ÷ supply. TEAM half-BPB skim is not subtracted — backing can read a bit rich.
- Dex quotes can rate-limit; Refresh soft-fails individual chunks.

## Reporting

Open a private security advisory on this GitHub repo, or contact the maintainer listed on the org profile.
