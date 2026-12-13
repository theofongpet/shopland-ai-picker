# ShopLand AI Assistants — v3 True 24fps Transparent Video System (Zero-Pop)

Real 24fps seamless looping transparent-background video package for **Lala AI (`#63`, Buyer Site)** and **Olala AI (`#60`, Seller Center)** — 20 website-ready actions (10 per character, **71 frames @ 24fps / 2.96s each**), generated with **Google Flow (`Omni 1.2 Flash`)** using pixel-identical Start == End `#00FF00` anchor frames, keyed with studio unconditional despill & VP9 chroma-bleed protection, and verified post-decode on pure `#09090b` black.

---

## What's Inside

| Path | Description |
| :--- | :--- |
| `shopland-mascot-engine.js` | Zero-dependency **v3.0** HTML5 Canvas `<video>` engine (`VP9 yuva420p .webm` with automatic Safari/iOS 24fps transparent `.webp` fallback, Smart Blend & Strict 0% Pop Seam Sync, live `playbackRate`, smooth 2.5D facing turn) |
| `character-studio.js` | Shared controller powering both dedicated single-character Motion Studio pages |
| `../lala.html` / `lala.html` | Dedicated **Page 1: Lala AI (#63)** Motion Studio (all 10 animations, Mall Sandbox, `.webm`/`.webp` downloads) |
| `../olala.html` / `olala.html` | Dedicated **Page 2: Olala AI (#60)** Motion Studio (all 10 animations, Seller Center Sandbox, `.webm`/`.webp` downloads) |
| `../motion.html` / `index.html` | **2-Page Split Hub** with live previews and quick-jump animation links to both `lala.html` and `olala.html` |
| `lala_63/loops_webm/` | 10 transparent VP9 Alpha (`yuva420p`) `480×640` 24fps `.webm` loops for Lala AI (`#63`) |
| `lala_63/loops_webp/` | 10 transparent 24fps animated `480×640` `.webp` loops for Lala AI (`#63`) (Safari/iOS & `<img>` fallback) |
| `lala_63/frames/hub_neutral.png` | Pixel-aligned `480×640` transparent neutral standing poster PNG |
| `lala_63/animations.json` | 24fps timing, dimensions, file sizes, and bilingual metadata |
| `olala_60/loops_webm/` | 10 transparent VP9 Alpha (`yuva420p`) `480×640` 24fps `.webm` loops for Olala AI (`#60`) |
| `olala_60/loops_webp/` | 10 transparent 24fps animated `480×640` `.webp` loops for Olala AI (`#60`) |
| `olala_60/frames/hub_neutral.png` | Pixel-aligned `480×640` transparent neutral standing poster PNG |
| `olala_60/animations.json` | 24fps timing, dimensions, file sizes, and bilingual metadata |
| `video_v3/qa_proofs/` | Post-decode VP9 `.webm` pure-black (`#09090b`) QA contact sheets (`MASTER_QA_lala_63.png`, `MASTER_QA_olala_60.png`) |

---

## Quick Website Embed

```html
<canvas id="lala-mascot" width="480" height="640" style="width:180px;height:240px"></canvas>
<script src="/motion/shopland-mascot-engine.js"></script>
<script>
  const lala = new window.ShopLandMascot(document.getElementById('lala-mascot'), {
    character: 'lala_63',
    baseUrl: '/motion/lala_63/',
    switchMode: 'smart', // 'smart' (blend or seam) | 'seam' (strict 0% pop end-of-loop)
    speed: 1.0,
  });
  lala.ready.then(() => lala.start());

  // Switch seamlessly between any of the 10 actions:
  // lala.setAction('wave');
  // lala.setFacing(-1);
  // lala.setAction('shield');
</script>
```

> **No-JS HTML Embed:** Use `<video autoplay loop muted playsinline width="480" height="640"><source src="/motion/lala_63/loops_webm/lala_63_wave.webm" type="video/webm"></video>` (with `loops_webp/lala_63_wave.webp` in `<img>` for Safari/iOS).
