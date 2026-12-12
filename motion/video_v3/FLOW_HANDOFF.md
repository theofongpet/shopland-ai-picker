# ShopLand AI Assistants — v3 Real Video Looping & Green-Screen Flow Handoff

> **Purpose:** Complete, zero-ambiguity production spec for generating **20 smooth 24fps looping green-screen videos** (10 Lala AI `#63` + 10 Olala AI `#60`) in **Google Flow** (Local Desktop Antigravity session) OR **Gemini Omni 1.2 Flash API**, then keying out `#00FF00` to spotless transparent WebM/WebP for the live ShopLand website.

---

## 1. Exact Flow / Video Model Settings (LOCK THESE FIRST)

| Setting | Required Value | Why |
| :--- | :--- | :--- |
| **Mode** | **Frames to Video** (`First Frame` + `Last Frame`) | Locks Start Frame == End Frame so every video loops with **0% pop** AND transitions between ANY two actions with **0% pop**! |
| **Start Frame AND End Frame** | Upload the **EXACT SAME** green-screen anchor image for BOTH Start & End: <br>• Lala `#63`: `anchors/lala_63_anchor_9x16_greenscreen.png` <br>• Olala `#60`: `anchors/olala_60_anchor_9x16_greenscreen.png` | Guarantees pixel-identical return pose across all 10 actions per character. |
| **Aspect Ratio** | **9:16 Portrait** (`720×1280` or `1080×1920`) | Matches the anchor frames 1:1 with zero cropping or scaling drift. |
| **Duration** | **3s – 4s** (shortest clean loop length available; 4s–5s if Flow minimum is 5s) | Snappy UI mascot pacing & compact file size. |
| **Audio** | **Off / Muted** (or ignored during `chroma_key_pipeline.py` `-an` export) | Website floating assistants run silent autoplay loops. |
| **Save Output To** | `raw_mp4/lala_63_<action>.mp4` and `raw_mp4/olala_60_<action>.mp4` | Matches `chroma_key_pipeline.py` auto-batch naming. |

---

## 2. Universal Prompt Prefix & Rules (Prepend to EVERY Prompt)

```text
Static locked camera, zero zoom, zero pan. Pure flat uniform chroma-key green screen background (#00FF00) with zero floor shadow, zero cast shadow, zero gradient, zero lighting change on the green background. Crisp 2D chibi anime cel-shaded style with thick dark outlines matching the exact character design, outfit, glasses/headset, proportions, and scale of the start and end frame. No neon green props or green glow anywhere on the character. Smooth 24fps animation starting smoothly from the exact first frame neutral standing pose and returning cleanly to the exact final frame neutral standing pose.
```

---

## 3. All 20 Action Prompts

### 🟣 Lala AI (`#63`) — Anchor: `anchors/lala_63_anchor_9x16_greenscreen.png`
1. **`lala_63_idle.mp4`** — *Idle Breathe & Blink*
   > Gentle living idle loop: subtle relaxed breathing rising and falling her shoulders, natural smooth double eye blink behind her round glasses, faint gentle sway of her long chestnut ponytail, warm friendly smile, feet planted still on the spot, returning smoothly to the exact neutral pose.
2. **`lala_63_wave.mp4`** — *Greeting Wave*
   > Cheerful greeting wave: slight cute knee bend into a light happy hop while raising her right hand high to wave side-to-side with joyful smiling closed `^ ^` eyes, ponytail bouncing naturally, then landing smoothly and lowering her hand back to the exact neutral standing pose.
3. **`lala_63_walk.mp4`** — *Patrol Walk Cycle (In-Place)*
   > Smooth energetic walking-in-place cycle facing slightly left: alternating bent elbows swinging naturally, stepping legs smoothly in place with bouncy chestnut ponytail motion and happy expression, transitioning seamlessly out of and back into the exact standing pose.
4. **`lala_63_run.mp4`** — *Flash-Deal Sprint (In-Place)*
   > Cute determined fast running-in-place sprint facing slightly left: leaning slightly forward, bent arms pumping rapidly, brisk high-step stride, ponytail streaming back energetically, bright excited expression, decelerating cleanly back into the exact standing pose.
5. **`lala_63_point.mp4`** — *Point & Highlight CTA*
   > Helpful guide gesture: smoothly raises her right arm with a natural bent elbow and extends her index finger clearly to the left to highlight a button, nods warmly with an encouraging smile and tiny bright golden sparkle near her fingertip, then lowers her arm smoothly back to the exact neutral pose.
6. **`lala_63_talk.mp4`** — *Multilingual AI Chat*
   > Lively friendly conversation gesture: natural expressive talking mouth movement, gentle open-palm explaining gestures with both bent arms, subtle head tilts and friendly blinks as if answering a shopper's question, relaxing smoothly back to the exact neutral standing pose.
7. **`lala_63_think.mp4`** — *AI Search & Thinking*
   > Thoughtful comparison pose: smoothly folds her left arm across her waist and lifts her right forefinger gently to her chin, glances slightly upward thinking with a cute curious tilt as three tiny sky-blue thought dots float briefly above her head, then lights up with an "Aha!" smile and returns smoothly to the exact neutral standing pose.
8. **`lala_63_shield.mp4`** — *Scam-Blocker Shield*
   > Protective verification gesture: smoothly summons a crisp glowing golden emblem shield with a white checkmark held neatly in front of her right side while giving a confident reassuring thumbs-up with her left hand and warm smile, then lets the golden shield fade away cleanly and returns to the exact neutral standing pose.
9. **`lala_63_appraise.mp4`** — *Antique Loupe Scan*
   > Vintage antique appraiser gesture: lifts a classic brass-gold magnifying glass held tightly in her right hand up near her glasses, leans in slightly scanning carefully from left to right, smiles joyfully with satisfied `^ ^` eyes and a tiny golden glint on the lens, then lowers the loupe cleanly away back to the exact neutral standing pose.
10. **`lala_63_celebrate.mp4`** — *Shopping Bag Celebrate*
    > Joyful shopping celebration: brief crouch into an upbeat cheerful mid-air jump while tightly gripping a sleek navy-blue shopping bag with gold handles in her right hand and pumping her left fist high with ecstatic `^ ^` closed-eye smile and a few crisp golden star sparkles (no green confetti), landing softly as the bag and sparkles fade out cleanly into the exact neutral standing pose.

---

### 🟢 Olala AI (`#60`) — Anchor: `anchors/olala_60_anchor_9x16_greenscreen.png`
1. **`olala_60_idle.mp4`** — *Idle & Headset Ready*
   > Gentle ready-to-help idle loop: subtle breathing motion, natural smooth blink, slight bounce of her short brown bob hair, faint gentle cyan pulse on her headset earcup ring, feet planted cleanly, returning smoothly to the exact neutral standing pose.
2. **`olala_60_ok_wink.mp4`** — *Signature Wink & OK*
   > Signature playful OK gesture: puts her left hand confidently on her hip, raises her right hand near her cheek forming a crisp cute "OK" finger ring while giving a cheerful wink and upbeat smile with a gentle rhythmic bounce, then smoothly relaxes both arms back into the exact neutral standing pose.
3. **`olala_60_walk.mp4`** — *Brisk Store Walk (In-Place)*
   > Crisp upbeat walking-in-place cycle facing slightly left: swinging arms naturally with bent elbows, pleated navy skirt fluttering gently, lively brisk footsteps in place with confident happy smile, transitioning cleanly back into the exact neutral standing pose.
4. **`olala_60_run.mp4`** — *60-Sec Fast Sprint (In-Place)*
   > High-energy fast sprint-in-place facing slightly left: leaning eagerly forward, pumping bent fists quickly, brisk running stride with short bob hair bouncing, determined excited grin, slowing cleanly back into the exact neutral standing pose.
5. **`olala_60_point.mp4`** — *Step-by-Step Pointer*
   > Onboarding tutorial pointer: rests her left hand neatly on her hip and smoothly raises her right arm with bent elbow pointing her index finger crisply to the left with an encouraging nod and tiny golden highlight sparkle, then lowers her hand cleanly back into the exact neutral standing pose.
6. **`olala_60_talk.mp4`** — *Headset GTM Coaching*
   > Live voice-coach gesture: smoothly brings her left fingertips lightly to her cyan headset earcup while gesturing warmly with her open right palm and talking expressively with natural mouth movement and tiny sky-blue sound wave arcs beside the headset, then smoothly lowers both hands back to the exact neutral standing pose.
7. **`olala_60_upload.mp4`** — *Auto-Build Listings*
   > Efficient catalog-builder gesture: smoothly holds a crisp white checklist clipboard cradled in her left arm and swiftly jots checkmarks with a navy stylus held tightly in her right hand, smiling proudly as tiny sky-blue and golden sparkles pop near the clipboard (NO green icons), then smoothly clears the clipboard back into the exact neutral standing pose.
8. **`olala_60_pricing.mp4`** — *3-Tier B2B Pricing (NO GREEN ARROW)*
   > B2B pricing coach gesture: holds a clean white presentation board with both hands showing a bold rising **golden-orange** upward profit arrow (strictly golden-orange/amber, NO green color anywhere on the board!), points enthusiastically at the rising arrow with a proud smile, then smoothly puts the board away back into the exact neutral standing pose.
9. **`olala_60_design.mp4`** — *1-Click Theme Design*
   > Storefront designer gesture: cups a cute miniature blue-and-white boutique storefront model in her left hand while waving a wooden artist paintbrush held tightly in her right hand to paint tiny golden magic sparkles over the mini shop with joyful `^ ^` eyes, then smoothly lowers both hands back to the exact neutral standing pose.
10. **`olala_60_launch.mp4`** — *Store Live Rocket!*
    > Store launch celebration: quick playful crouch into a high joyful jump raising both fists in a V-shape cheer with ecstatic `^ ^` closed-eye smile as a cute coral-red miniature rocket blasts upward cleanly beside her head with warm orange-gold flame and golden star sparkles (NO green elements), landing smoothly as the rocket flies out of frame back into the exact neutral standing pose.

---

## 4. After Generating All 20 `.mp4` Clips → 1-Command Clean Chroma Key & WebM Export

Drop the raw `.mp4` clips into `video_v3/raw_mp4/` and run:
```bash
python3 video_v3/chroma_key_pipeline.py
```
This automatically:
1. Decodes every 24fps clip via `ffmpeg`.
2. Runs **color-difference Chroma Key (`G - max(R,B)`) + Green Spill Suppression (`Despill`) + Dark-Ink Edge Decontamination** (zero green halo, zero white halo, zero holes in white shirts/socks!).
3. Auto-crops cleanly around the unified character bounding box (`360×440` or `480×600`) with rock-solid baseline alignment.
4. Exports **Transparent VP9 `.webm` (`yuva420p`)**, **24fps Transparent `.webp`** (Safari/fallback), and a **dark `#09090b` QA proof sheet** for every single video!
