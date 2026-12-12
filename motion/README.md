# ShopLand AI Assistants — v2 Hand-Drawn 8-Frame Motion System (Zero-Pop)

True hand-drawn frame-by-frame sprite-sheet animation package for **Lala AI (`#63`, Buyer Site)** and **Olala AI (`#60`, Seller Center)** — 20 website-ready actions (10 per character, **160 genuine hand-drawn frames total**), normalized to a single Canonical Neutral Standing Hub so every action loops seamlessly and transitions between ANY two actions with **ZERO POP**.

---

## ✨ What's Inside

| Path | Description |
| :--- | :--- |
| `shopland-mascot-engine.js` | Zero-dependency **v2.0** HTML5 Canvas sprite-sheet engine with `Exit → Canonical Hub → Enter` Zero-Pop state machine, micro frame cross-blend, and smooth 2.5D facing turn |
| `index.html` | Interactive **Motion Studio v2** (Dark `#09090b`, ZH/EN toggle, Live Motion Lab, Website Patrol Sandbox, 1-click downloads) |
| `lala_63/spritesheets/` | 10 transparent `1440×800` (`4×2`, `360×400`/frame) PNG sprite sheets for Lala AI (`#63`) |
| `lala_63/loops_webp/` | 10 ready-to-drop transparent animated `.webp` loops for Lala AI (`#63`) |
| `lala_63/frames/hub_neutral.png` | Canonical Neutral Standing Hub PNG (`360×400`, ideal Start=End frame for Google Flow / Veo) |
| `lala_63/animations.json` | Frame timing, loop mode (`hub` / `cycle`), and bilingual metadata |
| `olala_60/spritesheets/` | 10 transparent `1440×800` (`4×2`, `360×400`/frame) PNG sprite sheets for Olala AI (`#60`) |
| `olala_60/loops_webp/` | 10 ready-to-drop transparent animated `.webp` loops for Olala AI (`#60`) |
| `olala_60/frames/hub_neutral.png` | Canonical Neutral Standing Hub PNG (`360×400`, ideal Start=End frame for Google Flow / Veo) |
| `olala_60/animations.json` | Frame timing, loop mode (`hub` / `cycle`), and bilingual metadata |

---

## 🎯 Zero-Pop Architecture (Canonical Neutral Hub)

1. **Every action starts & ends at the identical Canonical Neutral Pose (`Frame 1` & `Frame 8`)**:
   - Scale normalized to `TARGET_BODY_H = 326px` inside a `360×400` transparent RGBA cell.
   - Horizontal center locked to foot/torso anchor (`0.65 * foot_cx + 0.35 * body_cx`) so outstretched arms, props, or ponytail never shift the character sideways.
   - Grounded feet locked to `GROUND_Y = 382px` (while preserving vertical airtime height on `wave`, `walk`, `run`, `celebrate`, and `launch`).
2. **Smooth State-Machine Transitions (`setAction(nextId)`)**:
   - **Hub-anchored actions (`wave`, `point`, `talk`, `think`, `shield`, `appraise`, `celebrate`, `ok_wink`, `upload`, `pricing`, `design`, `launch`)**: smoothly finish winding down (`F6 → F7 → F0`) back to the Canonical Neutral Hub, then micro-crossfade (`130ms`) cleanly into the next action — ZERO instant snapping.
   - **Locomotion cycles (`idle`, `walk`, `run`)**: seamlessly crossfade (`150ms`) into any target action at full frame rate with synchronized ground shadow and smooth 2.5D horizontal turn when switching left/right.

---

## 🎬 Full 20-Action Catalog

### Lala AI (`#63`) — Buyer Site & LINE Chat Concierge
| # | Action ID | ZH | EN | Mode |
| :---: | :--- | :--- | :--- | :--- |
| 1 | `idle` | 待機呼吸＆眨眼 | Idle Breathe & Blink | `cycle` |
| 2 | `wave` | 熱情招手歡迎 | Greeting Wave | `hub` |
| 3 | `walk` | 巡場散步移動 | Patrol Walk Cycle | `cycle` |
| 4 | `run` | 急忙跑去報好康 | Flash-Deal Sprint | `cycle` |
| 5 | `point` | 指向商品＆結帳 | Point & Highlight CTA | `hub` |
| 6 | `talk` | AI 多語語音對話 | Multilingual AI Chat | `hub` |
| 7 | `think` | AI 搜尋比價思考 | AI Search & Thinking | `hub` |
| 8 | `shield` | 防詐金盾正品守護 | Scam-Blocker Shield | `hub` |
| 9 | `appraise` | 古董＆二手鑑定 | Antique Loupe Scan | `hub` |
| 10 | `celebrate` | 滿箱批發省錢慶祝 | Shopping Bag Celebrate | `hub` |

### Olala AI (`#60`) — Seller Center 60-Sec Store Architect
| # | Action ID | ZH | EN | Mode |
| :---: | :--- | :--- | :--- | :--- |
| 1 | `idle` | 待機呼吸＆耳麥 | Idle & Headset Ready | `cycle` |
| 2 | `ok_wink` | 招牌眨眼比 OK | Signature Wink & OK | `hub` |
| 3 | `walk` | 輕快巡店移動 | Brisk Store Walk | `cycle` |
| 4 | `run` | 60秒極速開店衝刺 | 60-Sec Fast Sprint | `cycle` |
| 5 | `point` | 指向功能教學引導 | Step-by-Step Pointer | `hub` |
| 6 | `talk` | 耳麥語音開店指導 | Headset GTM Coaching | `hub` |
| 7 | `upload` | PDF 型錄自動建檔 | Auto-Build Listings | `hub` |
| 8 | `pricing` | 三階批發智能定價 | 3-Tier B2B Pricing | `hub` |
| 9 | `design` | 一鍵換膚店面設計 | 1-Click Theme Design | `hub` |
| 10 | `launch` | 開店成功火箭慶祝 | Store Live Rocket! | `hub` |

---

## 🚀 Website Embed (Quick Start)

```html
<canvas id="lala-mascot" width="360" height="400" style="width:180px;height:200px"></canvas>
<script src="/motion/shopland-mascot-engine.js"></script>
<script>
  const lala = new window.ShopLandMascot({
    canvas: document.getElementById('lala-mascot'),
    character: 'lala_63',
    sheetsBaseUrl: '/motion/lala_63/spritesheets',
    initialAction: 'idle',
    facing: 1,       // 1 = facing left (default art), -1 = flipped facing right
    crossfade: true, // micro-crossfade between frames & transitions
    onStateChange: (info) => console.log(info.action, info.phase),
  });
  lala.load().then(() => lala.start());

  // Switch between ANY actions with ZERO POP:
  // lala.setAction('walk');
  // lala.setFacing(-1);
  // lala.setAction('shield');
</script>
```

> **Static / No-JS Option:** Drop any `loops_webp/<char>_<action>.webp` directly into `<img src="...">` — every WebP is pre-cropped, transparent RGBA, and loops seamlessly without JavaScript.
