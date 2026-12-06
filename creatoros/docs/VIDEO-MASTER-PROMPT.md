# CreatorOS — Master Video Prompt

One reusable prompt for any text-to-video or image-to-video model (Veo, Sora, Runway, Kling,
Pika, etc.). Fill the brief, paste the master prompt, generate footage **without text**, then add
text, logo, voiceover and real product screens in the edit.

Companion files: `ai-video-prompts.md` (60s launch, scene by scene), `ai-video-prompts-by-tool.md`
(per-tool wording), `docs/VIDEO-SCRIPTS.md` (10 founder scripts + hooks).

---

## 1. The brief (fill this first, 30 seconds)

| Field | Value |
| --- | --- |
| `{FORMAT}` | `9:16` reels/shorts · `16:9` YouTube · `1:1` feed |
| `{DURATION}` | 6s bumper · 15s hook · 30s ad · 45–60s launch |
| `{AUDIENCE}` | US/UK creator, coach or consultant, 25–40, sells digital products, courses or bookings |
| `{ONE_MESSAGE}` | One sentence. Example: "Your link-in-bio should sell, not just list." |
| `{LOCALE}` | `US English` or `UK English` — pick one and stay consistent (spelling + currency) |
| `{HOOK}` | Spoken in the first 2 seconds, e.g. "Most creators pay for four tools to do one job." |
| `{BEATS}` | 3–5 visual beats, each one shot |
| `{CTA}` | Free signup at usecreatoros.co, or /pricing |

Rule: one video = one message. If you have two messages, make two videos.

---

## 2. MASTER PROMPT (copy-paste, fill the braces)

```text
You are a commercial director and cinematographer. Produce {DURATION} seconds of {FORMAT}
ad footage for CreatorOS, a creator-business SaaS. Output footage only: no text, no captions,
no subtitles, no logos, no watermarks, no UI copy anywhere in frame.

AUDIENCE & MESSAGE
US/UK creator, coach or consultant, 25–40, who sells digital products, courses or bookings.
Single message: {ONE_MESSAGE}.

BRAND LOOK (lock this on every clip)
Premium photoreal tech commercial, not CGI. Palette: near-black navy #0B1020 base, deep navy
#10172A mid-tones, soft violet accents #8B5CF6 and #7C3AED, pale cyan rim light, warm practical
highlights. Soft volumetric haze, realistic screen reflections on skin and glass, high dynamic
range, subtle 35mm film grain, clean premium color grade, 24fps.

LENS & CAMERA
35mm and 50mm lenses, shallow depth of field, motivated moves only: slow push-in, controlled
dolly, gentle orbit, match cut. No whip pans, no zoom pumping, no drone shots, no shaky handheld.

CAST & SET (reuse the same reference image or seed in every shot)
One creator, late 20s, medium-brown skin, shoulder-length dark wavy hair, minimal makeup,
charcoal oversized knit sweater, simple watch. Calm, competent, understated. Modern minimal
home studio at night: wood desk, large monitor, laptop, microphone arm, one warm desk lamp,
shelves with camera gear, blurred city bokeh through the window. Same person, wardrobe, room and
lighting in every shot.

PERFORMANCE & MOTION
Natural acting, micro-expressions, real hands, realistic screen glow on skin. She works with
focus, then relaxes with quiet confidence. No exaggerated gestures, no talking to camera
(voiceover is added in post). Smooth, continuous motion.

SCREEN RULE
All screens, dashboards and phone UIs stay blank, dim, out of focus or turned away. Never render
readable text, numbers, logos or fake interfaces; real CreatorOS screens are composited in post.

END FRAME
Hold one clean second of negative space on the right third for the logo and URL added in post.

AUDIO (only if the model generates audio)
No dialogue, no vocals, no music. Soft room tone and subtle UI clicks only. Voiceover and music
are added in post.

STRICT
No on-screen text of any kind. No brand logos. No fake metrics. No income or earnings claims.
No testimonials. No celebrity or real-person likeness. No extra fingers, distorted faces,
flicker, morphing, warping or duplicated limbs.

NEGATIVE PROMPT
text, letters, captions, subtitles, watermark, logo, UI text, gibberish typography, fake
dashboard numbers, distorted hands, extra fingers, deformed face, warped eyes, flickering
screen, strobing, morphing artifacts, cartoon, anime, 3D render look, plastic skin, low
resolution, blurry, jpeg artifacts, oversaturated colors, duplicated limbs, unnatural
proportions, camera shake, abrupt cuts.
```

---

## 3. Scene block (generate one clip per beat)

```text
SCENE {n} — {BEAT} ({start}–{end}s)
Subject: {who / what is in frame}
Action: {one clear action, present tense}
Camera: {push-in / dolly / orbit / static} at {35mm|50mm}, shallow depth of field
Light & grade: #0B1020 base, violet #8B5CF6 accents, warm desk lamp, cyan rim, soft haze
Transition out: {match cut / light wipe / dissolve to black}
Constraint: no text, no logo, screens blank or out of focus
```

Generate each beat separately at whatever maximum clip length the tool allows, then trim to the
timecodes. Lock one seed per shot and reuse it across re-rolls. Do `9:16` and `16:9` as separate
generations, never one cropped into the other.

---

## 4. Ready variants

### A. 15s vertical — "4 tools, 1 job" (traffic/reels)

| Time | Beat | Voiceover | On-screen text (post) |
| --- | --- | --- | --- |
| 0–2s | Overwhelmed desk, many glowing tabs | "Most creators pay for four tools to do one job." | 4 tools. 1 job. |
| 2–6s | Close-up: thumb scrolling a blank link page | "Link page here. Store there. Email somewhere else." | One link should do more. |
| 6–11s | Calm workspace, one clean screen | "What if one link sold your products, took bookings and grew your list?" | Sell. Book. Email. One place. |
| 11–15s | End frame, negative space right third | "CreatorOS. Create. Grow. Sell. Automate." | CreatorOS · usecreatoros.co |

### B. 30s horizontal — YouTube pre-roll

Beats: audience arrives → bio link that only lists → product checkout → paid booking → email
list → end card. One message: "Your link-in-bio should be a store, not a list." Keep every
product shot as a real screen composite, never a generated dashboard.

### C. 6s bumper

Three macro shots: ring light switching on, hand placing a product card on a desk, a notification
light pulse (no text, no numbers). End on one second of clean negative space.

### D. 10s product-demo plate

Clean device shots (laptop, phone) with screens dimmed or turned away, generous negative space,
slow push-in. This is the base layer for real screenshots in the edit — no AI-generated UI.

---

## 5. Post-production spec

- **Logo:** official CreatorOS mark, white or full colour, never redrawn or "AI-styled".
- **Type:** Inter/Geist semibold, white `#F8FAFC`, accent `#8B5CF6`. Minimum 24px at 1080-wide.
- **Safe areas:** keep text inside 80% centre; leave top 220px and bottom 320px clear for platform UI.
- **Voiceover:** one accent only (US or UK), 150–165 wpm, warm and confident, no hype voice.
- **Music:** minimal electronic, 90–110 BPM, no vocals, ducked 12–18 dB under voice.
- **Captions:** burned-in, 2 lines max, same font and colours as on-screen text.
- **Currency:** USD for US edits, GBP for UK edits; take every price from `/pricing` at publish time.
- **End card:** logo + tagline + URL, held ≥1.5s, readable at phone size.

---

## 6. Compliance guardrails (non-negotiable)

- No fabricated testimonials, reviews, user counts, revenue or "results".
- No income claims ("make $X", "guaranteed") and no before/after earnings.
- No "PCI compliant", "GDPR certified" or similar claims without evidence.
- Prices only as shown on `/pricing`; pricing changes are proposals until approved.
- US/UK audience; do not reuse India-targeted creative or currency.
- No real person's likeness without written permission.

---

## 7. QA before accepting a clip

1. No readable text, logo, watermark or fake UI anywhere.
2. Same face, wardrobe, room and grade as the previous clip.
3. Hands and eyes correct in motion (watch the last 0.5s).
4. Screen areas are blank/out of focus and ready for a real composite.
5. No flicker, strobing or morphing at cuts.
6. Camera move is motivated and slow enough to trim.
7. End frame holds clean negative space.
8. No claim, number or price appears that is not approved.
9. 9:16 version framed intentionally, not cropped from 16:9.
10. Duration covers the edit with 1s handles on both ends.
