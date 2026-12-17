# CreatorOS — 60s Video: Edit Plan & Shot List

Companion to `ai-video-prompts.md` (scene visuals) and `voice-over-script.md` (VO + cutdowns).
This file is the assembly sheet: what goes where, in what order, from which asset, with which text and sound.

---

## 1. Deliverables

| Cut | Length | Aspect / res | FPS | Primary use |
|---|---|---|---|---|
| Master | 60s | 1920×1080 + 1080×1920 | 30 | Website hero, YouTube, paid social |
| Cut | 30s | 1920×1080 + 1080×1920 | 30 | Meta / YouTube pre-roll, X, LinkedIn |
| Teaser | 15s | 1080×1920 (also 1920×1080) | 30 | Reels, Shorts, TikTok, Stories |

Alternative: export a 24fps "cinematic" pass of the master for the site hero. Keep 30fps everywhere else —
social compresses motion at 24fps more visibly.

**Loudness (all cuts):** integrated −14 LUFS, true peak −1 dBTP. VO sits ~4–5 dB above the music bed.

---

## 2. Master timeline (60s)

| Time | Scene | Visual / source | Voice-over (in at) | On-screen text | Sound |
|---|---|---|---|---|---|
| 0:00–0:07 | 1 | AI shot — cluttered desk, phone pings, creator mid-task (Prompt S1) | in ~0:01 "Being a creator is more than creating content." | "Too many tools. Too much to manage." | Music bed in low; notification pings under VO |
| 0:07–0:14 | 2 | AI shot — clutter dissolving into a clean UI (Prompt S2) | in ~0:07 "It's time to bring your entire creator business together." | "Meet CreatorOS." | Riser into S2 end; clutter SFX fades |
| 0:14–0:25 | 3 | **Real captures**: bio page → dashboard → analytics (composite; Prompt S3 for framing) | 4 beats: "Plan your content. / Organize your workflow. / Manage your relationships. / Make smarter decisions." (pause 0.4s each) | "One Workspace. More Control." | Pings silent; soft UI ticks on each beat |
| 0:25–0:37 | 3–4 | Real screen motion — link-in-bio builder, store, courses (Prompt S4) | in ~0:25 "Turn your ideas into a system. Transform your workflow into momentum." | "Create Smarter. Grow Strategically." | Music builds; subtle whooshes on cuts |
| 0:37–0:49 | 5 | AI shot — creator working confidently + real checkout/payout UI composite (Prompt S5) | in ~0:37 "Spend less time managing the chaos, and more time building what comes next." | "Your Creativity. Your Business. Your Future." | Bed settles; one soft impact on "next" |
| 0:49–0:60 | 6 | **Brand reveal asset** — `brand-reveal/index.html` (Full preset, 16:9) | in ~0:49 "CreatorOS. Create. Grow. Sell. Automate. All in one place. Start building your creator business today." | Brand lockup + tagline + `usecreatoros.co` (built into the reveal) | Music resolves; soft sub-hit on "CreatorOS."; fade to black at 0:60 |

**Mounting rule:** cut to each scene ~0.5–1.0s before its VO line, so the picture reads first.

---

## 3. Scene 6 — brand reveal asset kit

The reveal is already built and self-contained (no Blender, no dependencies).

| What | File | Notes |
|---|---|---|
| Standalone reveal (record this) | `brand-reveal/index.html` | Buttons: Full (~10s) / 30s cut / 15s cut; Replay; 9:16 toggle |
| Force a cut via URL | `brand-reveal/index.html?cut=30` / `?cut=15` | Same animation, tightened timing |
| Live web version (Framer Motion) | route `/brand-reveal` in the `creatoros` app | Also usable as an on-site hero, same design |
| Static lockups | `brand/creatoros-logo-horizontal-dark.svg` / `-light.svg` / `-mono-white.svg`, `brand/creatoros-logo-mark.svg` | Thumbnails, end card, lower-thirds |
| PNG exports (2×) | `brand/png/*.png` | 1720×520 lockups, 1024×1024 mark |

**Recording the reveal**
1. Open `brand-reveal/index.html` in Chrome or Edge, full screen (F11).
2. Pick the preset for the cut: Full for the 60s, **30s cut** for the 30s, **15s cut** for the teaser.
3. Set the aspect with the 9:16 button (or record 16:9 and crop for vertical).
4. Screen-record the dark frame only — the control buttons sit outside it.
5. Press `Space` to replay if you miss the start; the scene auto-loops with a clean fade.

**In the edit:** the reveal's own timing is the shot's timing — don't retime it, just trim the tail.
Drop the final VO over it, hold the last frame ~1.5s, fade to black.

---

## 4. Cutdowns

### 30s cut → reveal preset `?cut=30` (~5s reveal + hold)

| Time | Footage | Voice-over |
|---|---|---|
| 0:00–0:05 | S1 trimmed | "Being a creator is more than creating content." |
| 0:05–0:10 | S2 | "It's time to bring your entire creator business together." |
| 0:10–0:17 | S3 + S4 montage | "Plan. Organize. Manage. Decide. Turn your ideas into a system." |
| 0:17–0:23 | S5 | "Spend less time managing the chaos — more time building what comes next." |
| 0:23–0:30 | S6 reveal | "CreatorOS. Create. Grow. Sell. Automate. All in one place. Explore CreatorOS." |

Music runs continuous — no second drop. Tighten pauses, keep the warm read.

### 15s teaser → reveal preset `?cut=15` (~3s reveal)

| Time | Footage | Voice-over |
|---|---|---|
| 0:00–0:04 | S2 transition into workspace | "Bring your entire creator business together." |
| 0:04–0:09 | S4 create + grow montage | "Create smarter. Grow strategically." |
| 0:09–0:15 | S6 reveal | "CreatorOS. Create. Grow. Sell. Automate. All in one place." |

One confident read. End on the lockup. Always ship this one vertical-first.

---

## 5. Music & SFX cue sheet

| Cue | Where | Character |
|---|---|---|
| Bed in | 0:00 | Warm, minimal, low energy; leaves space for VO |
| Notification pings | 0:00–0:07 | Small, dry, irregular — the "noise" of too many tools |
| Riser | 0:12–0:14 | Sells the clutter → clarity turn |
| Sub-hit | 0:14 | Land the first UI reveal |
| Pulse | 0:14–0:49 | Steady build, one layer added per module |
| Soft sub-hit | 0:49 | Under "CreatorOS." in Scene 6 |
| Resolve + tail | 0:52–1:00 | Music resolves, reverb tail into black |

VO is complementary to on-screen text — never read the on-screen text verbatim.

---

## 6. Text & typography

- Font: Inter; fallback `ui-sans-serif, system-ui, "Segoe UI", Arial`. Weight 600 for headlines, 500 for body.
- Colors: ink `#f8fafc`, secondary `#a8b3c7`, brand `#8b5cf6`, gradient `#a78bfa → #67e8f9`, night `#0b1020`.
- Keep on-screen copy to ≤6 words per card, one idea per card.
- Render titles at final resolution — don't scale up lower-res text.
- The reveal already contains the lockup, tagline and URL; add nothing on top of it.

---

## 7. Delivery checklist

- [ ] VO recorded, levelled (−14 LUFS / −1 dBTP), de-essed, breath gaps kept
- [ ] Music bed licensed; cue sheet timed in
- [ ] Scenes 1–5 assembled; each cut lands 0.5–1s before its VO
- [ ] Scene 6 recorded from the correct preset for this cut
- [ ] On-screen text reviewed for the ≤6-word rule and brand colors
- [ ] 16:9 and 9:16 exported at 1080p; 30s and 15s cut from the same timeline
- [ ] Captions burned in for social (or SRT shipped)
- [ ] Thumbnail / poster from `brand/png/` lockups
- [ ] Final view at 100% on a phone before publishing

---

## 8. Guardrails

- Composite **real** CreatorOS screens; never show invented numbers as if live.
- If sample data appears, label it on screen (the site already declares illustrative sample data).
- Don't claim features that aren't live. Current live modules: bio pages, store & payments,
  courses, bookings, leads CRM, email, analytics, community, AI strategy coach.
- Pronounce the brand "Creator-O-S". Keep the URL lowercase: `usecreatoros.co`.
