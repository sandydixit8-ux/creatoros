# Production Sheet — "Chaos to Creator CEO" (30s)

Campaign: CreatorOS hybrid viral ad. Companion docs: `VIDEO-HYBRID-VIRAL-PROMPT.md` (pack),
`VIDEO-HOOKS-CHAOS2CEO.md` (3 hooks + first frames).

Rule of this production: **AI makes VFX plates, a human performs, real UI is screen-recorded,
text and logo are added in the edit.** Nothing readable is ever generated.

---

## 1. Deliverables & specs

| Item | Spec |
| --- | --- |
| Master | 1080 × 1920 (9:16), 30 fps, H.264, 12–16 Mbps |
| Secondary | 1920 × 1080 (16:9), 1080 × 1350 (4:5) — reframed, not blindly cropped |
| Audio | 48 kHz stereo, VO −14 LUFS integrated, true peak −1 dBTP |
| Captions | Burned-in + separate `.srt` |
| Thumbnails | 3 variants per platform, face + 3-word text max |
| Duration | 30.0s (±0.3s) |

---

## 2. Brand kit (lock before editing)

| Token | Value |
| --- | --- |
| Night base | `#0B1020` |
| Night mid | `#10172A` |
| Violet accent | `#8B5CF6` / `#7C3AED` |
| Cyan rim | `#67E8F9` (light only) |
| Ink / text | `#F8FAFC` |
| Secondary text | `#A8B3C7` |
| Type | Inter or Geist, semibold, 600–700 |
| Logo mark | `brand/png/creatoros-logo-mark.png` (347 KB) |
| Logo horizontal | `brand/png/creatoros-logo-horizontal-mono-white.png` |
| Logo vector | `brand/creatoros-logo-mark.svg`, `brand/creatoros-logo-horizontal-mono-white.svg` |

Logo rules: never redraw, recolor or "AI-style" it. Clear space = mark height on all sides.
Minimum on-screen width 240 px at 1080-wide. End card only.

Safe areas (9:16, 1080 × 1920): keep text inside x 108–972, y 220–1600.

---

## 3. Timeline (final 30.0s)

| Time | Shot | Source | Camera / lens | Move | Audio |
| --- | --- | --- | --- | --- | --- |
| 0.0–2.0 | Hook | Live action | 50mm equiv, tripod | Static + 3% push in post | Line 1, phone buzz ×3 |
| 2.0–6.0 | Chaos | Live action + AI plate B | 35mm, shoulder height | Slow drift | Line 2, rising bed, keyboard |
| 6.0–9.0 | Portal | AI plate A | 35mm | Slow push-in | Music stop, whoosh |
| 9.0–18.0 | 6 product beats | Real screen capture | Screen capture | 5% push per clip | Line 3, pulse, soft whooshes |
| 18.0–24.0 | CEO | Live action + AI plate C | 50mm | Slow push-in | Line 4, music drop |
| 24.0–30.0 | End card | Motion graphics + AI plate D | — | Drift, then hold | Lines 5–6, resolve |

---

## 4. Shot-by-shot

### S1 — Hook (0.0–2.0)

- Frame: medium close-up. Subject left third, eyes on upper third. Desk and 3 blurred browser
  tabs behind; warm lamp camera-right; cool monitor glow on face.
- Action: leans in slightly on "creator", deadpan on "IT department". Two takes: flat and annoyed.
- Camera: 50mm equiv, tripod, eye level. Add 3% push in post; no handheld.
- Light: cool key from monitor (5600K), warm practical rim (3200K).
- Sound: 3 notification buzzes, one keyboard clack, line clean.
- Overlay: `creator life rn` lower-left at 0.4s, 90 px, 2 lines max.
- Edit: cut on the word "department"; no fade.

Choose the line from `VIDEO-HOOKS-CHAOS2CEO.md` (A/B/C), keep the body identical.

### S2 — Chaos (2.0–6.0)

- Shots: (a) hands typing fast, (b) temple rub, (c) 3–4 blurred tabs, (d) laptop glow insert.
- AI plate B composited over (c): blank glass panels and notification shapes, no text.
- Camera: 35mm, slight shoulder-height drift; keep it controlled, not shaky.
- Sound: rising synth bed, keyboard, message pings, one low thud at 5.6s.
- Overlay: `too many tools` at 2.4s.
- Edit: 4 cuts, each 0.8–1.2s, on the beat.

### S3 — Portal (6.0–9.0)

- AI plate A (see master prompt) or a practical portal built in After Effects.
- Freeze the live action for 3 frames at 6.0s, then the portal opens; screens go dark.
- Camera: slow push-in; light spill across desk.
- Sound: music cuts to a single reversed hit; whoosh at 6.6s; low rumble under.
- Overlay: `meet CreatorOS` at 7.0s, centred, white on dimmed frame.

### S4 — Product montage (9.0–18.0)

Six 1.5s clips, in this order, from real recordings:

| Time | Screen | Action |
| --- | --- | --- |
| 9.0–10.5 | Bio page | Cursor moves from link to product button |
| 10.5–12.0 | Store product | Scroll to price, hover Buy |
| 12.0–13.5 | Course | Expand one module |
| 13.5–15.0 | Email automation | Show flow, add step |
| 15.0–18.0 | Booking + analytics | Select a slot, then charts |

- Capture 1080p 30fps, demo account, no PII, no real revenue, hidden browser chrome, dark theme.
- Add a 5% push per clip; hard cuts on the pulse; no spins or zooms.
- Overlay: `one login. six jobs.` at 9.2s, held 2s, then removed.
- Sound: electronic pulse, soft whoosh per cut, one click per UI action.
- Never invent a screen. If a module is not live, cut it, don't fake it.

### S5 — CEO (18.0–24.0)

- Same subject, blazer or clean shirt, same desk tidied, coffee in hand, calm.
- AI plate C behind: room sweeps clean, violet light ribbons.
- Tiny chaos monster: simple glowing orb with two eyes, 60 px, floats in at 20.0s.
- Action: looks at it, deadpan: "Not today, chaos." Two takes: deadpan, smirk.
- Camera: 50mm, slow push-in; light now clean and even with violet rim.
- Sound: music drop at 18.0s; tiny pop when the monster appears; light UI tick.
- Overlay: `not today, chaos` at 20.4s.

### S6 — End card (24.0–30.0)

- AI plate D background, drifting particles, negative space centre-right.
- Logo mark + wordmark centred, tagline under, CTA button, URL.
- Text: `CreatorOS` / `Create. Grow. Sell. Automate.` / `START FREE` / `usecreatoros.co`.
- Hold the final frame ≥1.5s with no motion blur on text.
- Sound: music resolves; one soft logo chime; tail fades by 30.0s.

---

## 5. VO record sheet

| Time | Line | Direction |
| --- | --- | --- |
| 0.0–3.0 | "I'm a creator… not an IT department." | Dry, self-deprecating |
| 3.0–7.0 | "Content, customers, products, marketing — too many tools." | Slightly overwhelmed |
| 7.0–11.0 | "Then I found CreatorOS. Everything in one place." | Relief |
| 11.0–19.0 | "My page, my store, my courses, my email, my bookings, my numbers." | Confident, rhythmic |
| 19.0–24.0 | "Less chaos. More creating." | Warm, calm |
| 24.0–27.0 | "CreatorOS. Create. Grow. Sell. Automate." | Brand read, no hype |
| 27.0–30.0 | "Start free at usecreatoros.co." | Clear, friendly |

Record 2 takes per line (flat + warm). One accent only (US or UK). 150–165 wpm. De-noise, but keep
breaths natural. No music under the brand read.

---

## 6. Sound design cue sheet

| Time | Cue |
| --- | --- |
| 0.0 | 3 phone buzzes, keyboard clack |
| 2.0 | Rising synth bed starts |
| 5.6 | Low thud, bed cuts |
| 6.0 | Reversed hit / silence |
| 6.6 | Portal whoosh + low rumble |
| 9.0 | Pulse starts, click per UI action |
| 18.0 | Music drop |
| 20.0 | Tiny pop (monster) |
| 24.0 | Resolve chord |
| 27.5 | Logo chime |
| 30.0 | Clean tail, no hard cut |

Music: futuristic electronic, 90–110 BPM, no vocals, licensed. Keep 12–18 dB under VO.

---

## 7. Screen-capture checklist

- [ ] Demo account, dark theme, 1080p, 30fps, browser chrome hidden
- [ ] No real name, email, customer data or revenue
- [ ] Cursor slow and deliberate; no accidental clicks
- [ ] Notifications off; no OS popups
- [ ] Record 8s per screen, trim to 1.5s
- [ ] Consistent zoom level (100%) and window size
- [ ] Re-record if any personal data appears in frame

---

## 8. Edit checklist

- [ ] Cuts land on the beat; no cut mid-word
- [ ] Hook line starts at 0.0s; face visible by 0.3s
- [ ] Overlay text inside safe area; 2 lines max; no emoji spam
- [ ] Captions match VO and are synced
- [ ] Logo only on the end card, official asset, correct proportions
- [ ] No fabricated numbers, reviews, income claims or "coming soon" features
- [ ] End card holds ≥1.5s; URL readable on a phone
- [ ] Loudness −14 LUFS, true peak ≤ −1 dBTP
- [ ] Export 9:16 master, then 16:9 and 4:5 reframes

---

## 9. Asset inventory

| Asset | Path |
| --- | --- |
| Logo mark PNG | `brand/png/creatoros-logo-mark.png` |
| Logo mono white PNG | `brand/png/creatoros-logo-horizontal-mono-white.png` |
| Logo mark SVG | `brand/creatoros-logo-mark.svg` |
| Logo mono white SVG | `brand/creatoros-logo-horizontal-mono-white.svg` |
| Brand reveal reference | `brand-reveal/index.html` |

---

## 10. Known risks

- AI plate renders text or fake UI → reject and re-roll; never "fix in post" by cropping.
- Logo generated by AI → discard; use the official asset only.
- Performer likeness → written consent if not the founder.
- Music licensing → use a licensed track; keep the receipt.
- Screen capture leaking PII → re-record with demo data.
- Claims drift → check final script against `/pricing` and the module list before export.
