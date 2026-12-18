# Selective Reference Transfer: Keep, Copy, or Remove Each Acoustic Factor

Static listening page for **selective reference transfer**. A command covers five acoustic
factors: ambient noise, foreground event, coloration, early reflections, and late
reverberation. For each factor it says keep (the carrier's), copy (the reference's), or remove.
Speech always comes from the carrier. Every model output is paired with the exact target for
its command.

## Local preview

Browsers do not allow `fetch()` from a local `file://` page. Serve the directory locally:

```bash
python3 -m http.server 8000
```

Then open <http://localhost:8000>.

## GitHub Pages deployment

1. Push this repository to GitHub.
2. Open **Settings → Pages**.
3. Under **Build and deployment**, select **Deploy from a branch**.
4. Select the `main` branch and `/ (root)` directory.

The resulting site is available at
`https://<github-user>.github.io/selective-reference-transfer-demo/`.

## Listening-example details

- Speech: EARS validation speakers (p071–p080), not used for training; 6.0 s segments
  - Sample 1: carrier p078 `rainbow_03_highpitch`, reference p076 `emo_embarassment_freeform`
  - Sample 2: carrier p079 `emo_interest_freeform`, reference p071 `emo_sadness_freeform`
- Sample 1 scenes
  - Carrier: TAU shopping mall (London) at 18.4 dB SNR; FSD50K breaking glass at 10.3 dB from
    2.26 s for 1.41 s; low-pass at 7.36 kHz; large room, T60 0.91 s, DRR −2.7 dB
  - Reference: WHAM! background at 12.8 dB SNR; FSD50K motorcycle at 5.6 dB from 3.03 s for
    2.43 s; band-pass 0.79–2.14 kHz; medium room at near distance, T60 0.51 s, DRR 12.6 dB
- Sample 2 scenes
  - Carrier: TAU airport (Vienna) at 8.5 dB SNR; FSD50K applause at 5.6 dB from 1.22 s for
    0.95 s; 3rd-order high-pass at 26 Hz; no room
  - Reference: TAU metro (Lisbon) at 21.7 dB SNR; 3rd-order high-pass at 1.45 kHz; no event;
    no room
- Model: slot model with query decoder, epoch 20 (step 14,100), code commit `ad35e3b`,
  checkpoint SHA-256 `43eb798a2a4f…`
- Inference: one pass over the 6 s segment
- Sampling rate: 48 kHz, 16-bit PCM
- Waveform normalization: none

Targets are rendered from the clean carrier speech and the frozen carrier and reference
scenes. When the room is copied, the model synthesizes the reference room, so output and target
are not sample-identical; they should share the same room character.
