# Δ Discounts — course

Short class for reading the live board and teaching others the same path.  
Not financial advice. No wallet. No shared server beyond public Pages + public RPC/Dex.

**Mascot:** none yet — stay on the board mascot **need** roster until real art ships.

| Artifact | What |
|----------|------|
| [pulse-delta-discounts.pptx](./pulse-delta-discounts.pptx) | Slideshow (also opens in Google Slides) |
| [SPEECH.md](./SPEECH.md) | Spoken walkthrough — advance on each slide |
| [TEACH-OTHERS.md](./TEACH-OTHERS.md) | How to teach this class |
| [GOOGLE-SLIDES.md](./GOOGLE-SLIDES.md) | Import the deck into Google Slides |
| [../README.md](../README.md) | Product + local run |
| [../SECURITY.md](../SECURITY.md) | What the face fetches |

## Class length

~15–25 minutes + optional local serve lab.

## Outcomes

Learner can:

1. Open the live board and name the four lanes.  
2. Explain Maximus Δ as market vs on-chain backing (and the TEAM skim caveat).  
3. Distinguish majors / memes / rotates without inventing fake hit-rates.  
4. Serve the same static files locally if they want a clone.

## Session plan

| # | Block | Material |
|---|--------|----------|
| 1 | Open Live · name four lanes | Slides 1–2 |
| 2 | Honesty · no wallet · NFA | Slide 3 · live strip |
| 3 | Walk Refresh · soft-fail | Slide 4 |
| 4 | Teach rule · lab optional | Slide 5 · [TEACH-OTHERS](./TEACH-OTHERS.md) |

## Rebuild the PPTX (maintainers)

```bash
cd presentations
python build_pulse_delta_discounts_deck.py
```

Copies into this `teach/` folder automatically.
