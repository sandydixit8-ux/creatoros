# CreatorOS — Scene Prompts by Tool (Veo 3.1 · Kling 3.0 · Runway Gen-4.5)

Companion to `ai-video-prompts.md` (that file = tool-agnostic concepts).
This file = copy-paste prompts shaped to each model's own strengths, syntax and
parameter set.

Model facts verified **Oct 2026** — re-check the vendor docs before a big spend:

| | Veo 3.1 (Google) | Kling 3.0 (Kuaishou) | Runway Gen-4.5 / Gen-4 Turbo |
|---|---|---|---|
| Clip length | 4 / 6 / **8s** (1080p + 4k need 8s) | **3–15s** | Gen-4.5: 2–10s · Gen-4 Turbo: 5 or 10s |
| Native audio | Always on (Gemini API) | On by default, toggleable | No (add VO/music in post) |
| Negative field | `negativePrompt` (Vertex API) | Yes, first-class field | **No** — positive phrasing only |
| Max res | 1080p (4k preview) | 1080p (Pro) / 4k tier | **720p only** |
| Ref images | `referenceImages` (≤3, can't be combined with first-frame `image`) | Multi-Elements / up to 7 refs on O3 | Gen-4 References (≤3) — **not on Gen-4.5 yet** |
| Best at | Sound design, cinematic grammar, 1080p | Long single takes, multi-shot beats, start+end frames | Image-to-video motion, cheapest iteration |
| Prompt length | Structured, 5-part | Short sentences, one beat each | 2–3 sentences, motion only |

### Duration coverage (edit plan → generations)

| Scene | Slot | Length | Veo 3.1 | Kling 3.0 | Runway |
|---|---|---|---|---|---|
| S1 Challenge | 0–7s | 7s | 1 × 8s → trim | 1 × 7s | Gen-4.5 1 × 7s / Turbo 1 × 5s + 1 × 5s |
| S2 Transition | 7–14s | 7s | 1 × 8s → trim | 1 × 7s | Gen-4.5 1 × 7s / Turbo 2 × 5s |
| S3 Workspace | 14–25s | 11s | 1 × 8s + extend (+7s) → trim | **1 × 11s** | Gen-4.5 10s + 2s |
| S4 Create & Grow | 25–37s | 12s | 8s + extend → trim | **1 × 12s** | Gen-4.5 10s + 2s (or 2 × 6s) |
| S5 Business | 37–49s | 12s | 8s + extend → trim | **1 × 12s** | Gen-4.5 10s + 2s |
| S6 Logo sting | 49–60s | 10s | — | — | — **already rendered in Blender** |

Only Kling 3.0 covers the three long scenes in one take. Veo buys you 1080p + real
sound; Runway buys you the cheapest motion iteration. Practical split: **Veo 3.1 for
people/hero shots, Kling 3.0 for the long UI/pan scenes, Runway Gen-4 Turbo as the
cheap test bed.**

---

## 0. Global blocks

### Shared brand look (every scene, every tool)

Deep night-navy surface `#0b1020`, violet rim light `#8b5cf6`, secondary cyan accent
`#67e8f9`, warm practical desk lamp, soft volumetric haze, high dynamic range, subtle
film grain, blue-violet grade with warm highlights, premium tech-commercial finish,
24 fps, photoreal (never CGI-looking).

**Hard rule for all three models: they cannot render readable text.** Every screen is
blank/unlabelled in the generation; real CreatorOS UI is composited in post. Never let
the prompt invite text.

### Reference plates (build once, reuse everywhere)

Generate these two stills first (any image model), then feed them per tool:

- **Character plate** — "Creator, late 20s, South Asian, natural skin texture, medium
  brown skin, dark hair pulled back, minimal makeup, heather-grey knit sweater, sitting
  at a desk in a dark studio, blue-violet rim light, 50mm, shallow depth of field."
- **Location plate** — "Dark creator studio at night, matte-black desk, large monitor
  switched off, warm desk lamp, soft window bokeh behind, deep navy walls, moody, no
  text on any surface, 35mm."

How each tool consumes them:

- **Veo 3.1** — either `image` (first frame, `resizeMode: "crop"`) **or**
  `referenceImages` (≤3, `referenceType: "asset"`). The two are mutually exclusive, and
  refs force 8s + 720p, so use `referenceImages` only where consistency matters more
  than resolution.
- **Kling 3.0** — Multi-Elements / Element Binding: bind the character plate and the
  location plate as elements, then write "preserve" instructions in the prompt.
- **Runway** — Gen-4 References (≤3 images) for character + location consistency; use
  plain Gen-4 Turbo image-to-video for single-shot pickups (it has no refs).

### Global style strings (paste into every prompt)

**Veo 3.1** — append to every prompt:
```
Photoreal cinematic technology commercial. 24 fps, premium color grade: deep navy and
violet ambient with warm practical highlights, soft volumetric haze, subtle film grain,
high dynamic range, realistic screen reflections and cast light. Real photography, not CG.
```

**Kling 3.0** — append to every prompt:
```
Cinematic live-action, 24fps, deep navy-and-violet grade, warm practical highlights,
soft haze, subtle grain, realistic skin texture.
```

**Runway** — append to every prompt (positive phrasing only):
```
Cinematic live action, 24fps, deep navy and violet grade with warm practical highlights,
soft haze, subtle film grain, sharp focus on the subject, realistic skin texture.
```

### Global negatives

**Veo 3.1 `negativePrompt`** (Vertex field; on the Gemini API write exclusions *inside*
the prompt as ordinary description, never as "no …"):
```
text, lettering, subtitles, caption, watermark, logo, UI labels, garbled writing,
distorted hands, extra fingers, melted face, warped eyes, jitter, camera shake, warp,
lens distortion, oversaturated color, cartoon, CGI, plastic skin, multiple heads
```

**Kling 3.0 negative field** (name the thing, never "no X" — keep it short or motion
drops):
```
text, subtitles, watermark, logo, garbled writing, distorted hands, extra fingers,
melted face, jitter, shaking camera, oversaturated, cartoon, CGI
```

**Runway — no field.** Convert each negative into a positive: "sharp focus throughout",
"clean edges", "locked-off camera", "natural skin texture", "plain unlabelled screen".

---

## 1. Scene 1 — The Creator's Challenge (0–7s)

VO: "Being a creator is more than creating content."
Post text: *Too many tools. Too much to manage.*
Sound: keyboard taps, notification pings, low tension bed.

### Veo 3.1

**16:9**
```
Slow dolly-in from a wide shot to a medium close-up. A young South Asian creator sits
hunched at a dark studio desk at night, rubbing her temple, overwhelmed. Around her,
several glowing unlabelled application windows and plain notification bubbles crowd a
large monitor and a laptop; a warm desk lamp and cool blue monitor light mix on her face.
Photoreal cinematic technology commercial. 24 fps, premium color grade: deep navy and
violet ambient with warm practical highlights, soft volumetric haze, subtle film grain,
high dynamic range, realistic screen reflections and cast light. Real photography, not CG.
Ambient noise: a quiet room hum, faint city traffic through glass. SFX: soft keyboard
taps and distant notification pings.
```
**9:16**
```
Vertical medium close-up, slow push-in. A young South Asian creator at her dark night
studio desk, overwhelmed, pressing two fingers to her temple, surrounded by glowing
unlabelled app windows stacked on a laptop; cool blue screen glow on her face, warm desk
lamp behind. Photoreal cinematic technology commercial. 24 fps, deep navy and violet
ambient with warm practical highlights, soft volumetric haze, subtle film grain, real
photography, not CG. Ambient noise: a quiet room hum. SFX: soft keyboard taps, distant
notification pings.
```
**Settings** — `aspectRatio` 16:9 or 9:16 · `durationSeconds` 8 (trim to 7) ·
`resolution` 1080p · `personGeneration` "allow_adult" · `sampleCount` 2 · `seed` 70011 ·
`negativePrompt` = global Veo negatives · audio: on (mute in edit — VO goes on top).
Re-roll only by changing `seed`, one change at a time.

### Kling 3.0

**16:9**
```
Slow push-in, medium shot. The creator sits hunched at her desk, overwhelmed. She rubs
her temple. Her shoulders drop. Unlabelled app windows glow on the monitor and laptop.
Preserve her face, hair and sweater. Warm desk lamp and cool blue screen light. Cinematic
live-action, 24fps, deep navy-and-violet grade, warm practical highlights, soft haze,
subtle grain, realistic skin texture.
Audio: quiet room hum, soft keyboard taps, distant notification pings.
```
**9:16**
```
Slow push-in, vertical medium close-up. The creator presses two fingers to her temple and
exhales. Her eyes drop to the laptop. Unlabelled windows glow on the screen.
Preserve her face and sweater. Cool blue screen glow, warm desk lamp behind. Cinematic
live-action, 24fps, deep navy-and-violet grade, soft haze, subtle grain.
Audio: quiet room hum, soft keyboard taps.
```
**Settings** — ratio 16:9 / 9:16 · duration **7** (3–15s, so no trim needed) ·
`cfgScale` 0.6 (people work better slightly strict) · audio on (mute in edit) ·
negative = global Kling negatives.

### Runway (Gen-4.5, or Gen-4 Turbo for cheap tests)

**16:9**
```
The camera pushes slowly forward as the subject rubs her temple and exhales. Unlabelled
application windows glow on the screen and shift slightly. Warm lamp light and cool blue
screen light move on her face. Slow, controlled movement throughout, sharp focus on the
subject. Cinematic live action, 24fps, deep navy and violet grade with warm practical
highlights, soft haze, subtle film grain.
```
**9:16**
```
The camera pushes slowly in as the subject presses two fingers to her temple and drops
her gaze to the screen. Unlabelled windows glow and shimmer on the laptop. Slow,
controlled movement, locked horizon, sharp focus on the subject. Cinematic live action,
24fps, deep navy and violet grade, soft haze, subtle film grain.
```
**Settings** — upload the character/location plate as the input image (it becomes frame 1) ·
duration 7 (Gen-4.5) or 5 + 5 (Turbo) · ratio matched to the plate · seed locked ·
run 3 seeds, keep one.
Remember: Runway ignores negatives — "no text" must be written as *"plain unlabelled
screen"* and the screen must already be blank in the plate.

---

## 2. Scene 2 — The Transition (7–14s)

VO: "It's time to bring your entire creator business together."
Post text: *Meet CreatorOS.*
Sound: digital whoosh, rising synth, tension releasing.

### Veo 3.1

**16:9**
```
Slow orbital camera around a cluster of floating translucent glass panels in dark empty
space, then a smooth tilt down that lands on a front-facing laptop screen. The panels
drift, rotate and dissolve into one clean unified panel of light. Fine dust drifts
through the beams. Photoreal cinematic technology commercial, glassy realistic panels,
no readable text on any surface. 24 fps, deep navy and violet ambient with cool violet
light trails, soft volumetric haze, subtle film grain, real photography, not CG.
Ambient noise: a low airy hum. SFX: a soft digital whoosh that resolves into a clean tone.
```
**9:16**
```
Vertical, slow orbital camera around floating unlabelled panel cards that swirl inward and
merge into one glowing surface, then settle into a laptop screen at the bottom of frame.
Fine particles drift, violet light trails sweep. Photoreal cinematic technology
commercial, glassy panels, no lettering. 24 fps, deep navy and violet grade, volumetric
haze, subtle grain, real photography, not CG. SFX: digital whoosh resolving to a clean tone.
```
**Settings** — `durationSeconds` 8 (trim to 7) · `resolution` 1080p · `sampleCount` 2 ·
`seed` 70022 · no people → `personGeneration` "dont_allow" is fine here · audio on.
Note: the morph is the risky part — if it melts, split into two generations (panels → laptop).

### Kling 3.0

**16:9**
```
Slow orbital camera around floating glassy panels. The panels drift inward and merge into
one clean interface. The camera tilts down to a laptop screen. The merged interface
settles onto the screen. Preserve the panel layout. No lettering on any surface.
Cinematic live-action, 24fps, deep navy-and-violet grade, soft haze, subtle grain.
Audio: soft digital whoosh, rising synth tone.
```
**9:16**
```
Slow orbital camera, vertical. Glassy unlabelled panels swirl inward and merge into a
single glowing interface. The camera pushes in as it settles onto the laptop screen.
Preserve the layout. Cinematic live-action, 24fps, deep navy-and-violet grade, soft haze.
Audio: soft digital whoosh.
```
**Settings** — duration 7 · `cfgScale` 0.5 · audio on (mute in edit) ·
negative = global.
Kling 3.0 handles "merge into one" across beats well; write each beat as its own short
sentence and keep to 4–5 beats.

### Runway

**16:9**
```
Glassy panels drift slowly inward and merge into a single clean interface. The camera
orbits gently, then tilts down onto a laptop screen as the merged interface settles in
place. Fine dust drifts through the light. Smooth continuous movement, plain unlabelled
surfaces, sharp edges. Cinematic live action, 24fps, deep navy and violet grade, soft
haze, subtle film grain.
```
**9:16**
```
Glassy panels swirl slowly inward and merge into one glowing interface. The camera pushes
in as the interface settles onto the laptop screen. Dust drifts through the light.
Smooth continuous movement, plain unlabelled surfaces, sharp edges. Cinematic live action,
24fps, deep navy and violet grade, subtle film grain.
```
**Settings** — Gen-4.5 is the better model for this morph; 7s · ratio matched ·
Runway is weakest at abstract morphs → expect 3–4 re-rolls, or do the morph in post
(cross-dissolve two clips) instead.

---

## 3. Scene 3 — One Unified Workspace (14–25s)

VO: "Plan your content. Organize your workflow. Manage your relationships. Make smarter decisions."
Post text: *One Workspace. More Control.*
Sound: clean electronic pulse begins.
**Post:** real CreatorOS screens go on the blank screen area — never invent dashboards.

### Veo 3.1

**16:9**
```
Controlled dolly across a sleek dark-mode workspace on a large monitor. The camera slides
left to right past tidy panels, a calendar grid and clean line graphs — all surfaces plain
and unlabelled. The creator's hands enter frame and scroll calmly. Cool light trails drift
behind the screen, glass reflects the room. Photoreal cinematic technology commercial.
24 fps, deep navy and violet ambient with warm practical highlights, shallow depth of
field, soft volumetric haze, subtle film grain, real photography, not CG.
Ambient noise: a low room hum. SFX: a soft click as she scrolls.
```
**9:16**
```
Vertical dolly-in on a creator's hand scrolling a dark unlabelled dashboard on a laptop.
Clean panels and graphs slide past; the surface stays plain. Cool blue-violet rim light on
her forearm, cool reflections on glass. Photoreal cinematic technology commercial. 24 fps,
deep navy and violet grade, shallow depth of field, soft haze, subtle grain, real
photography, not CG. Ambient noise: quiet room hum.
```
**Settings** — this scene is 11s: generate `durationSeconds` 8 at 1080p, then **extend**
with the returned video (`video` param, +7s) and trim to 11 · `seed` 70033 ·
`personGeneration` "allow_adult" · audio on.

### Kling 3.0

**16:9** — one 11s take, written as beats:
```
Slow lateral tracking shot. The camera glides right past a dark unlabelled dashboard.
A calendar grid slides by. Clean line graphs rise. Her hand enters and scrolls. Light
trails pass behind the screen. Preserve the layout. Cinematic live-action, 24fps, deep
navy-and-violet grade, soft haze, subtle grain.
Audio: clean electronic pulse.
```
**9:16**
```
Slow dolly-in, vertical. The creator's hand scrolls a dark unlabelled workspace. Panels
and a calendar grid pass by. A clean line graph rises. Light trails drift. Preserve the
layout. Cinematic live-action, 24fps, deep navy-and-violet grade, soft haze.
Audio: clean electronic pulse.
```
**Settings** — duration **11** · `cfgScale` 0.7 (strict — you want the layout to hold) ·
audio on (mute in edit) · negative = global.
Kling 3.0 multishot alternative (API `providerSettings.multiPrompt`): 3 segments —
"panels + calendar" / "hands scroll/zoom" / "graphs rise" — 4s + 4s + 3s.

### Runway

**16:9**
```
The camera dollies slowly to the right across a dark unlabelled workspace. Panels, a
calendar grid and clean line graphs slide past the lens. The creator's hand enters and
scrolls calmly. Light trails drift behind the glass. Smooth, controlled movement, plain
unlabelled surfaces, sharp focus. Cinematic live action, 24fps, deep navy and violet grade
with warm practical highlights, subtle film grain.
```
**9:16**
```
The camera dollies slowly in as a hand scrolls a dark unlabelled workspace on a laptop.
Panels and charts shift and pass. Cool reflections travel across the glass. Slow
controlled movement, plain unlabelled surfaces, sharp focus. Cinematic live action, 24fps,
deep navy and violet grade, subtle film grain.
```
**Settings** — 10s at Gen-4.5 + a 2s tail generation (continue from the last frame plate) ·
Gen-4 Turbo 2 × 6s and cut · ratio matched.

---

## 4. Scene 4 — Create and Grow (25–37s)

VO: "Turn your ideas into a system. Transform your workflow into momentum."
Post text: *Create Smarter. Grow Strategically.*
Sound: music lifts, optimistic.

### Veo 3.1

**16:9**
```
Two-beat sequence. First, a medium shot: the creator writes at her desk and smiles softly,
glancing up at the screen. Then a slow push into a macro shot of a plain unlabelled
publishing calendar grid and a rising performance curve on glass, with reflected light
moving across the surface. Photoreal cinematic technology commercial. 24 fps, deep navy
and violet ambient with warm practical highlights, shallow depth of field, soft volumetric
haze, subtle film grain, real photography, not CG.
SFX: soft keystrokes, a quiet swell of low synth.
```
**9:16**
```
Vertical tracking shot following the creator as she works confidently at her desk, a small
smile forming. Cut feel to a macro close-up of an unlabelled content calendar and an
ascending analytics curve, light gliding across the glass. Photoreal cinematic technology
commercial. 24 fps, deep navy and violet grade, shallow depth of field, soft haze, subtle
film grain, real photography, not CG. SFX: soft keystrokes, low synth swell.
```
**Settings** — 8s + `video` extension (7s) → trim to 12 · `resolution` 1080p ·
`personGeneration` "allow_adult" · `seed` 70044 · audio on.
Keep the macro shots as separate generations if the cut inside one clip fights itself —
Veo one-idea-per-clip is the safer read of the docs.

### Kling 3.0

**16:9** (Kling's multi-shot strength — use the split)
```
Shot 1, tracking shot: the creator works at her desk and a small smile forms.
Shot 2, macro insert: an unlabelled content calendar, light gliding across the glass.
Shot 3, macro close-up: an ascending analytics curve. Preserve the layout. Cinematic
live-action, 24fps, deep navy-and-violet grade, soft haze, subtle grain.
Audio: soft keystrokes, rising synth.
```
**9:16**
```
Vertical tracking shot. The creator works at her desk and smiles softly. The camera drifts
to a macro close-up of an unlabelled content calendar, then an ascending curve. Light
glides across the glass. Cinematic live-action, 24fps, deep navy-and-violet grade, soft
haze. Audio: soft keystrokes, low synth swell.
```
**Settings** — duration **12** single shot, or use multishot (`multiPrompt`, up to 6
segments) with three 4s beats for the 16:9 version · `cfgScale` 0.55 · audio on.

### Runway

**16:9**
```
The camera tracks slowly as the subject works at her desk and a small smile forms. The
frame moves to an unlabelled content calendar with light gliding across it, then to a
rising analytics curve on glass. Smooth, controlled movement, plain unlabelled surfaces,
sharp focus on the subject. Cinematic live action, 24fps, deep navy and violet grade,
subtle film grain.
```
**9:16**
```
The camera follows the subject as she works confidently, then pushes in on an unlabelled
calendar and an ascending analytics curve, light gliding across the glass. Smooth
movement, plain unlabelled surfaces, sharp focus. Cinematic live action, 24fps, deep navy
and violet grade, subtle film grain.
```
**Settings** — two clips stitched (subject 5s + macro 5s) and match-cut in the edit —
this is the scene where "cut it together from several clips" beats one long generation.

---

## 4b. Scene 4 alternate — macro insert pack (all tools)

Cheap, reusable B-roll. Generate at 5s, no people, no audio.

```
Veo 3.1:  Macro close-up of a plain dark glass surface. Soft violet rim light glides
across it as bare unlabelled card shapes and a rising curve shift subtly. Shallow depth
of field, dust motes in the light. 24fps, cinematic, photoreal.
Kling:    Slow push-in on a dark glass surface. A violet rim light glides across. Plain
cards and a curve shift slightly. Preserve the layout. 24fps, cinematic.
Runway:   A violet rim light glides slowly across a plain dark glass surface. Bare card
shapes and a rising curve shift subtly. Dust motes drift through the light. Slow,
controlled movement, plain unlabelled surfaces, sharp focus.
```

---

## 5. Scene 5 — Build a Creator Business (37–49s)

VO: "Spend less time managing the chaos, and more time building what comes next."
Post text: *Your Creativity. Your Business. Your Future.*
Sound: confident driving rhythm.
**Post:** overlay real CreatorOS UI. Never imply a number you cannot verify.

### Veo 3.1

**16:9**
```
Slow lateral tracking shot sliding past a polished dark workspace: rows of plain unlabelled
campaign cards and tidy workflow panels on glass, blue-violet light trails curling in the
air behind them. The camera pulls back to a wide shot of the creator standing relaxed and
confident in her studio, arms lightly crossed, looking just past the lens. Photoreal
cinematic technology commercial. 24 fps, deep navy and violet ambient with warm practical
highlights, soft volumetric haze, subtle film grain, real photography, not CG.
Ambient noise: a low room tone. SFX: a soft rising synth swell.
```
**9:16**
```
Vertical lateral glide past tidy unlabelled business panels, then a low-angle heroic
medium-wide of the creator standing confidently, arms lightly crossed, chin slightly up.
Violet light trails swirl behind her, dust in the air. Photoreal cinematic technology
commercial. 24 fps, deep navy and violet grade, shallow depth of field, soft haze, subtle
film grain, real photography, not CG. SFX: rising synth swell.
```
**Settings** — 8s + extension → trim to 12 · `resolution` 1080p ·
`personGeneration` "allow_adult" · `seed` 70055 · audio on.

### Kling 3.0

**16:9**
```
Slow lateral tracking shot past organised business panels — cards and workflow steps, all
unlabelled. The camera pulls back. The creator stands relaxed and confident in her studio,
arms loosely crossed, looking ahead. Preserve her face and posture. Light trails drift
behind her. Cinematic live-action, 24fps, deep navy-and-violet grade, soft haze, subtle
grain.
Audio: soft synth swell, low room tone.
```
**9:16**
```
Slow lateral glide past tidy unlabelled panels. The camera settles on a wide heroic shot
of the creator standing confidently, arms lightly crossed, chin up. Light trails drift
around her. Preserve her face and posture. Cinematic live-action, 24fps, deep
navy-and-violet grade, soft haze.
Audio: soft synth swell.
```
**Settings** — duration **12** · `cfgScale` 0.6 · audio on. Using a start frame (the
location plate) + an end frame (the hero pose plate) is the most reliable way to land the
"pull back to hero" beat — Kling 3.0 supports first **and** last frame.

### Runway

**16:9**
```
The camera glides sideways past plain unlabelled panels, then pulls back as the subject
stands confidently in her studio with her arms loosely crossed, looking ahead. Light
trails drift behind her. Smooth, controlled movement, plain unlabelled surfaces, sharp
focus on the subject. Cinematic live action, 24fps, deep navy and violet grade, subtle
film grain.
```
**9:16**
```
The camera glides sideways past plain unlabelled panels and settles on the subject
standing confidently, arms lightly crossed, chin up. Light trails drift around her.
Smooth movement, plain unlabelled surfaces, sharp focus on the subject. Cinematic live
action, 24fps, deep navy and violet grade, subtle film grain.
```
**Settings** — panel pass 5s + hero shot 5s, cut together, or Gen-4.5 10s + 2s.
For the hero pose use Act-Two with the character plate if you need body performance.

---

## 6. Scene 6 — Logo sting (49–60s)

**Already rendered in `blender/`** — `renders/creatoros_scene6_16x9.mp4` and
`creatoros_scene6_9x16.mp4` (10s, 24fps, Inter wordmark, brand-exact colours). Use the
Blender render, not an AI generation: only a real render can hold the logo and type
steady at the end of a brand film.

Prompt blocks below are only a fallback (e.g. you want an AI-generated background plate
behind the logo burn-in).

**Veo 3.1**
```
Slow dolly-in through dark empty space. Fine violet and cyan light trails drift and
dissolve inward. Dust motes float through the light. The centre of the frame stays dark
and clear. Photoreal cinematic technology commercial. 24 fps, deep navy and violet ambient
with warm practical highlights, soft volumetric haze, subtle film grain, real
photography, not CG. Ambient noise: a clean low synth pad resolving to near silence.
```
**Kling 3.0**
```
Slow push-in through dark space. Violet and cyan light trails drift inward and dissolve.
Dust floats through the light. The centre of the frame stays clear. Preserve the dark
centre. Cinematic live-action, 24fps, deep navy-and-violet grade, soft haze, subtle grain.
Audio: clean low synth pad settling.
```
**Runway**
```
Dark space with fine violet and cyan light trails drifting slowly inward and dissolving.
Dust motes drift through the light. The camera pushes forward slowly. Smooth, continuous
movement, the centre of the frame stays dark and clear. Cinematic live action, 24fps,
deep navy and violet grade, subtle film grain.
```
Settings: 8s (Veo) / 7s (Kling) · 16:9 and 9:16 separately. Then burn in the Blender
wordmark + URL in post.

---

## 7. Per-tool gotchas

**Veo 3.1**
- 1080p and 4k **require** `durationSeconds: 8`. 720p is the default and is what you get
  if you forget `resolution`.
- `image` (first frame) and `referenceImages` cannot be combined. Refs also force 8s.
- Audio is always generated on the Gemini API → strip the track in the edit. On Vertex,
  `generateAudio: false` is available.
- `negativePrompt` exists on Vertex. On the Gemini API put exclusions inside the prompt as
  plain description ("a plain unlabelled screen").
- Extension needs a 24fps, 720p/1080p, 1–30s MP4 input; output is 720p.
- Videos are deleted from the server after 2 days — download immediately.
- Output is SynthID-watermarked.

### Kling 3.0

- 3–15s per generation, `cfgScale` 0–1 (default 0.5). 0.3–0.4 = creative, 0.7–1.0 =
  strict adherence. Use 0.55–0.6 for people, 0.7+ for UI/layout shots.
- Prompt style: camera first, then one movement per short sentence, then style.
  Counted/complex physics (three fireballs, acrobatics) break — cut instead.
- Image-to-video: 20–40 words, motion only, use "Preserve X" for anything that must not
  drift (face, layout, posture).
- Negative field: write the thing you don't want ("text"), never "no text". Long lists
  kill motion.
- 2.5 Turbo Pro has no audio; 3.0 Standard/Pro and 2.6 Pro do. Audio on by default in 3.0.
- Multishot (up to 6 segments, 3–15s total) is the best tool for S3/S4/S5 beats.

### Runway

- **No negative prompts.** "No camera movement" can produce movement. Say "locked-off
  camera" / "camera holds still".
- Don't re-describe the input image — the image sets identity, the prompt sets motion.
  Referring to "the subject" beats naming her.
- One scene, one action per clip on Gen-4; Gen-4.5 can chain sequenced instructions but
  still prefers 2–3 sentences.
- State the camera every time, including "static camera", or the frame drifts.
- Gen-4.5 is **720p** and has no reference-image support yet; use Gen-4 / Gen-4 Turbo
  (which do take references) when character consistency matters, and use Gen-4.5 for the
  final motion quality.
- Lock the seed, change one element at a time; Turbo (5 cr/s) is the test bed, Gen-4.5
  (12/s) is the final — same as Runway's own "explore in Turbo, finish in the flagship".

---

## 7b. QA checklist before you accept a clip

1. Any readable text anywhere? Reject — models only produce garbled glyphs.
- Motion smooth, no morph/warp on face, hands or garment edges
- Camera move lands exactly where the edit needs it (start pose and end pose)
- Colour stays in the navy-violet + warm-highlight family
- Character matches the plate (face, hair, sweater, posture)
- Screen areas are plain enough to composite the real CreatorOS UI over them
- Final frame is stable enough to cut on
- Download immediately (Veo purges after 2 days)

### Recommended pipeline

1. Build the character + location plates (once).
2. Cheap motion tests on **Runway Gen-4 Turbo** (5s, 5 credits/sec) for every scene.
2. Final people/hero shots on **Veo 3.1** at 1080p with audio stripped.
3. Long UI/pan scenes (S3, S4, S5) on **Kling 3.0** in one take, start+end frames where
   a specific landing pose matters.
4. Assemble in the edit: real CreatorOS screens composited on every blank screen, all
   on-screen text, VO and music added in post, Blender sting at the tail.
5. Never imply a metric, feature or customer you cannot verify from the live product.
