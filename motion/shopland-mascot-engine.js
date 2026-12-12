/**
 * ShopLand AI Dynamic Mascot Engine (v1.0)
 * ----------------------------------------
 * Real-time 60 FPS 2D Skeletal Animation Runtime for Lala AI (#63) & Olala AI (#60).
 *
 * Zero-Pop Guarantees:
 *  1. Every action pose is a strictly periodic closed-form harmonic function over phase p in [0, 1),
 *     so pose(0) === pose(1) identically (zero loop seam).
 *  2. Switching between ANY two actions at ANY millisecond cross-fades every bone transform,
 *     squash/stretch, facing flip, hair spring, and prop alpha/scale over `blendDuration` (default 0.28s)
 *     using cubic smoothstep interpolation — eliminating pops/snaps completely.
 *
 * Usage:
 *   const mascot = new ShopLandMascot(canvasEl, {
 *     character: 'lala_63', // or 'olala_60'
 *     rig: rigJson,
 *     assetsBaseUrl: './lala_63/parts/', // or imageMap: { head: 'data:image/png;base64,...' }
 *   });
 *   await mascot.ready;
 *   mascot.setAction('wave');
 */
(function (global) {
  'use strict';

  const TAU = Math.PI * 2;
  const DEG = Math.PI / 180;

  function clamp(v, lo, hi) {
    return v < lo ? lo : v > hi ? hi : v;
  }

  function lerp(a, b, t) {
    return a + (b - a) * t;
  }

  function smoothstep(t) {
    const x = clamp(t, 0, 1);
    return x * x * (3 - 2 * x);
  }

  // ---- Action Catalog Metadata (Bilingual ZH / EN) ----
  const ACTION_CATALOG = {
    lala_63: [
      { id: 'idle',      period: 2.8, zh: '1. 待機呼吸＆眨眼',   en: '1. Idle Breathe & Blink',   useZh: '頁面角落待機懸浮',           useEn: 'Corner floating standby' },
      { id: 'wave',      period: 1.4, zh: '2. 熱情招手歡迎',     en: '2. Greeting Wave',          useZh: '首次進站／LINE 開場打招呼',   useEn: 'First-visit & LINE greeting' },
      { id: 'walk',      period: 1.1, zh: '3. 巡場散步移動',     en: '3. Patrol Walk Cycle',      useZh: '在商品架間自然走動巡場',      useEn: 'Strolling across shelves' },
      { id: 'run',       period: 0.72,zh: '4. 急忙跑去報好康',   en: '4. Flash-Deal Sprint',      useZh: '奔向即期特賣／限時折扣區',    useEn: 'Dashing to Outlet flash deals' },
      { id: 'point',     period: 1.5, zh: '5. 指向商品＆結帳',   en: '5. Point & Highlight CTA',  useZh: '引導推薦卡片或一鍵 PromptPay', useEn: 'Highlighting cards & checkout' },
      { id: 'talk',      period: 1.3, zh: '6. AI 多語語音對話',  en: '6. Multilingual AI Chat',   useZh: 'Web/LINE 即時穿搭與商品解說', useEn: 'Active AI chat & styling' },
      { id: 'think',     period: 2.2, zh: '7. AI 搜尋比價思考',  en: '7. AI Search & Thinking',   useZh: '即時 AI 搜尋比價與翻譯中',    useEn: 'Searching & comparing prices' },
      { id: 'shield',    period: 1.8, zh: '8. 防詐金盾正品守護', en: '8. Scam-Blocker Shield',    useZh: 'Entrupy 防詐驗證／阻擋假貨',  useEn: 'Fake & scam buyer protection' },
      { id: 'appraise',  period: 1.9, zh: '9. 古董＆二手鑑定',   en: '9. Antique Loupe Scan',     useZh: '精品古董估價與二手正品鑑定',  useEn: 'Heirloom & pre-loved appraisal' },
      { id: 'celebrate', period: 1.25,zh: '10. 滿箱批發省錢慶祝',en: '10. Deal Unlocked Celebrate',useZh: 'B2B 混箱達標／搶到優惠慶祝', useEn: 'B2B tier savings & checkout win' }
    ],
    olala_60: [
      { id: 'idle',      period: 2.8, zh: '1. 待機呼吸＆耳麥',   en: '1. Idle & Headset Ready',   useZh: '賣家中心待命懸浮',           useEn: 'Seller Center standby' },
      { id: 'ok_wink',   period: 1.8, zh: '2. 招牌眨眼比 OK',    en: '2. Signature Wink & OK',    useZh: '60 秒完成設定／Shadow KYC 通過', useEn: 'Setup confirmed & Shadow KYC' },
      { id: 'walk',      period: 1.05,zh: '3. 輕快巡店移動',     en: '3. Brisk Store Walk',       useZh: '引導賣家切換開店流程步驟',    useEn: 'Moving across setup steps' },
      { id: 'run',       period: 0.72,zh: '4. 60秒極速開店衝刺', en: '4. 60-Sec Fast Sprint',     useZh: '強調 60 秒內極速上線商店',    useEn: 'Under-60s store launch rush' },
      { id: 'point',     period: 1.5, zh: '5. 指向功能教學引導', en: '5. Step-by-Step Pointer',   useZh: '指向「拖曳型錄」或發布按鈕',  useEn: 'Pointing to upload / publish' },
      { id: 'talk',      period: 1.3, zh: '6. 耳麥語音開店指導', en: '6. Headset GTM Coaching',   useZh: '市場調研與 GTM 策略語音建議', useEn: 'Voice guidance & GTM coaching' },
      { id: 'upload',    period: 1.5, zh: '7. PDF 型錄自動建檔', en: '7. Auto-Build Listings',    useZh: '解析 PDF／型錄自動生成中英商品', useEn: 'Parsing brochure into SKUs' },
      { id: 'pricing',   period: 1.7, zh: '8. 三階批發智能定價', en: '8. 3-Tier B2B Pricing',     useZh: '自動設定批發階梯價與毛利分析', useEn: 'Smart retail & B2B tier pricing' },
      { id: 'design',    period: 1.9, zh: '9. 一鍵換膚店面設計', en: '9. 1-Click Theme Design',   useZh: '切換精品／咖啡廳／動漫店面風格', useEn: 'Switching custom store themes' },
      { id: 'launch',    period: 1.25,zh: '10. 開店成功火箭慶祝',en: '10. Store Live Rocket!',    useZh: '商店正式上線／接到首單慶祝',  useEn: 'Store live milestone celebration' }
    ]
  };

  function defaultPose() {
    return {
      bodyX: 0,
      bodyY: 0,
      bodyRot: 0,
      scaleX: 1,
      scaleY: 1,
      headRot: 0,
      headY: 0,
      ponyRot: 0,
      armLRot: 0,
      armRRot: 0,
      legLRot: 0,
      legRRot: 0,
      legLY: 0,
      legRY: 0,
      okArmMix: 0,
      headsetGlow: 0.25,
      eyeMode: 'normal', // normal | wink | happy | focus
      mouthMode: 'smile', // smile | open | talk | ooh
      mouthOpen: 0,
      propLeft: null,   // { key, dx, dy, rot, scale, space: 'handL'|'world' }
      propRight: null,  // { key, dx, dy, rot, scale, space: 'handR'|'world' }
      fx: null          // 'speed' | 'dots' | 'waves' | 'sparkles' | 'shieldAura' | 'ticks'
    };
  }

  /**
   * Closed-form periodic pose evaluator: guaranteed pose(0) === pose(1).
   * @param {string} charId 'lala_63' | 'olala_60'
   * @param {string} actionId
   * @param {number} p Normalized phase in [0, 1)
   */
  function evaluatePose(charId, actionId, p) {
    const pose = defaultPose();
    const s1 = Math.sin(TAU * p);
    const c1 = Math.cos(TAU * p);
    const s2 = Math.sin(TAU * 2 * p);
    const c2 = Math.cos(TAU * 2 * p);
    const s3 = Math.sin(TAU * 3 * p);
    const isLala = charId === 'lala_63';

    if (actionId === 'idle') {
      pose.bodyY = -7 * s1;
      pose.scaleX = 1 + 0.012 * s1;
      pose.scaleY = 1 - 0.012 * s1;
      pose.headRot = 2.8 * Math.sin(TAU * p - 0.5);
      pose.headY = -2.5 * s1;
      pose.ponyRot = -4 * Math.sin(TAU * p - 0.9);
      pose.armLRot = 4 * s1;
      pose.armRRot = -4 * s1;
      pose.headsetGlow = 0.35 + 0.25 * (0.5 + 0.5 * s2);
      if (isLala) {
        pose.armRRot = 24 + 3 * s1;
        pose.propRight = { key: 'tablet', dx: -14, dy: -36, rot: -10 + 2 * s1, scale: 0.78, space: 'handR' };
      }
      return pose;
    }

    if (actionId === 'wave') {
      const bounce = Math.abs(s1);
      pose.bodyY = -18 * bounce;
      pose.bodyRot = -2.5 + 3.5 * s1;
      pose.scaleX = 1 - 0.028 * bounce + 0.018;
      pose.scaleY = 1 + 0.032 * bounce - 0.015;
      pose.headRot = -5 + 5 * s1;
      pose.ponyRot = -6 - 7 * Math.sin(TAU * p - 0.8);
      pose.armLRot = 118 + 20 * s2; // cheerful high wave up-left!
      pose.armRRot = 24 + 4 * s1;
      pose.legLRot = 4 * s1;
      pose.legRRot = -4 * s1;
      pose.eyeMode = 'happy';
      pose.mouthMode = 'open';
      pose.fx = 'sparkles';
      if (isLala) {
        pose.propRight = { key: 'tablet', dx: -14, dy: -36, rot: -10, scale: 0.76, space: 'handR' };
      }
      return pose;
    }

    if (actionId === 'ok_wink') {
      const bounce = 0.5 + 0.5 * s1;
      pose.bodyY = -12 * bounce;
      pose.bodyRot = -2 + 2.5 * s1;
      pose.scaleX = 1 - 0.018 * s1;
      pose.scaleY = 1 + 0.02 * s1;
      pose.headRot = -4 + 4.5 * Math.sin(TAU * p - 0.4);
      pose.armLRot = 8 * s2;
      pose.okArmMix = 1;
      pose.armRRot = -12 + 6 * s1;
      pose.legLRot = -2 * s1;
      pose.legRRot = 2 * s1;
      pose.eyeMode = 'wink';
      pose.mouthMode = 'open';
      pose.headsetGlow = 0.55 + 0.45 * (0.5 + 0.5 * s2);
      pose.fx = 'sparkles';
      return pose;
    }

    if (actionId === 'walk') {
      const stepBounce = Math.abs(s1);
      pose.bodyX = 8 * c1;
      pose.bodyY = -16 * stepBounce;
      pose.bodyRot = 3.5 + 3.2 * c1;
      pose.scaleX = 1 - 0.022 * stepBounce + 0.012;
      pose.scaleY = 1 + 0.025 * stepBounce - 0.012;
      pose.headRot = -2 + 4 * Math.sin(TAU * p - 0.6);
      pose.headY = -4 * stepBounce;
      pose.ponyRot = -6 - 8 * Math.sin(TAU * p - 1.1);
      pose.armLRot = 24 * s1 + 12;
      pose.armRRot = 24 * s1 - 12;
      pose.legLRot = 24 * s1;
      pose.legRRot = -24 * s1;
      pose.legLY = -Math.max(0, c1) * 18;
      pose.legRY = -Math.max(0, -c1) * 18;
      pose.mouthMode = 'smile';
      return pose;
    }

    if (actionId === 'run') {
      const hop = Math.abs(s1);
      pose.bodyX = 12 * c1;
      pose.bodyY = -30 * hop - 4;
      pose.bodyRot = -8.5 - 3.5 * c1; // leaning forward left into the sprint!
      pose.scaleX = 1 - 0.04 * hop + 0.025;
      pose.scaleY = 1 + 0.045 * hop - 0.022;
      pose.headRot = 4 + 4 * Math.sin(TAU * p - 0.5);
      pose.headY = -6 * hop;
      pose.ponyRot = -14 - 10 * Math.sin(TAU * p - 1.0);
      pose.armLRot = 36 * s1 + 42;
      pose.armRRot = 36 * s1 - 36;
      pose.legLRot = 34 * s1;
      pose.legRRot = -34 * s1;
      pose.legLY = -Math.max(0, c1) * 28;
      pose.legRY = -Math.max(0, -c1) * 28;
      pose.mouthMode = 'open';
      pose.fx = 'speed';
      if (isLala) {
        pose.armLRot = 68 + 16 * s1;
        pose.propLeft = { key: 'tag', dx: -16, dy: 18, rot: -14 + 14 * s1, scale: 0.72, space: 'handL' };
      } else {
        pose.armLRot = 72 + 16 * s1;
        pose.propLeft = { key: 'stopwatch', dx: -18, dy: -16, rot: 12 * s2, scale: 0.74, space: 'handL' };
      }
      return pose;
    }

    if (actionId === 'point') {
      const pulse = 0.5 + 0.5 * s2;
      pose.bodyX = -10 * (0.5 + 0.5 * s1);
      pose.bodyY = -9 * pulse;
      pose.bodyRot = -4 - 2.2 * s1;
      pose.headRot = -3 + 3 * s1;
      pose.ponyRot = -5 - 6 * Math.sin(TAU * p - 0.7);
      pose.armLRot = 84 + 12 * s2; // crisp outward left pointer!
      pose.armRRot = isLala ? 24 + 3 * s1 : -14 + 5 * s1;
      pose.legLRot = 6;
      pose.legRRot = -5;
      pose.mouthMode = 'open';
      pose.fx = 'sparkles';
      if (isLala) {
        pose.propRight = { key: 'tablet', dx: -14, dy: -36, rot: -10, scale: 0.78, space: 'handR' };
      }
      return pose;
    }

    if (actionId === 'talk') {
      pose.bodyY = -8 * (0.5 + 0.5 * s2);
      pose.bodyRot = 2.2 * s1;
      pose.headRot = 4.5 * s1;
      pose.headY = -4 * (0.5 + 0.5 * s2);
      pose.ponyRot = -5 * Math.sin(TAU * p - 0.8);
      pose.armLRot = 48 + 16 * s1;
      pose.armRRot = -44 + 16 * c1;
      pose.mouthMode = 'talk';
      pose.mouthOpen = 0.25 + 0.75 * (0.5 + 0.5 * s3);
      pose.headsetGlow = 0.5 + 0.5 * (0.5 + 0.5 * s3);
      pose.fx = 'waves';
      if (isLala) {
        pose.propLeft = { key: 'chat', dx: -255, dy: -320 + 14 * s1, rot: -4 + 4 * s1, scale: 0.78, space: 'world' };
      }
      return pose;
    }

    if (actionId === 'think') {
      pose.bodyY = -5 * s1;
      pose.bodyRot = -3 + 1.8 * s1;
      pose.headRot = -8 + 3.2 * s1;
      pose.ponyRot = -4 * Math.sin(TAU * p - 0.6);
      pose.armLRot = 58 + 7 * s1;
      pose.armRRot = 24 + 3 * s1;
      pose.eyeMode = 'focus';
      pose.mouthMode = 'ooh';
      pose.fx = 'dots';
      if (isLala) {
        pose.propRight = { key: 'tablet', dx: -14, dy: -36, rot: -10 + 3 * s1, scale: 0.76, space: 'handR' };
      }
      return pose;
    }

    if (actionId === 'shield') {
      const pulse = 0.5 + 0.5 * s1;
      pose.bodyY = -11 * pulse;
      pose.bodyRot = -2 + 2 * s1;
      pose.scaleX = 1 - 0.015 * s1;
      pose.scaleY = 1 + 0.018 * s1;
      pose.headRot = 3 * s1;
      pose.ponyRot = -5 - 6 * Math.sin(TAU * p - 0.8);
      pose.armLRot = 88 + 8 * s1;
      pose.armRRot = -18 - 5 * s1;
      pose.mouthMode = 'smile';
      pose.fx = 'shieldAura';
      pose.propLeft = { key: 'shield', dx: -22, dy: -18, rot: -6 + 5 * s1, scale: 0.92 + 0.05 * s2, space: 'handL' };
      return pose;
    }

    if (actionId === 'appraise') {
      pose.bodyX = -8 * s1;
      pose.bodyY = -6 * Math.abs(s1);
      pose.bodyRot = -5 + 3 * s1;
      pose.headRot = -6 + 4.5 * c1;
      pose.ponyRot = -6 - 7 * Math.sin(TAU * p - 0.9);
      pose.armLRot = 78 + 14 * s1;
      pose.armRRot = 24 + 4 * c1;
      pose.eyeMode = 'focus';
      pose.mouthMode = 'ooh';
      pose.fx = 'sparkles';
      pose.propLeft = { key: 'loupe', dx: -24 + 10 * c1, dy: -22 + 10 * s1, rot: -14 + 12 * s1, scale: 0.92, space: 'handL' };
      return pose;
    }

    if (actionId === 'upload') {
      pose.bodyY = -8 * (0.5 + 0.5 * s2);
      pose.bodyRot = 2 * s1;
      pose.headRot = 4 + 3.5 * s2;
      pose.armLRot = 58 + 16 * s2;
      pose.armRRot = 24 + 5 * s1;
      pose.mouthMode = 'smile';
      pose.headsetGlow = 0.6 + 0.4 * (0.5 + 0.5 * s2);
      pose.fx = 'ticks';
      pose.propRight = { key: 'clipboard', dx: -16, dy: -40, rot: -8 + 3 * s1, scale: 0.86, space: 'handR' };
      return pose;
    }

    if (actionId === 'pricing') {
      const pulse = 0.5 + 0.5 * s1;
      pose.bodyY = -12 * pulse;
      pose.bodyRot = -2.5 + 3 * s1;
      pose.headRot = -3 + 4 * s1;
      pose.armLRot = 84 + 10 * s1;
      pose.armRRot = -26 + 8 * s1;
      pose.mouthMode = 'open';
      pose.fx = 'sparkles';
      pose.propLeft = { key: 'chart', dx: -26, dy: -22, rot: -6 + 5 * s1, scale: 0.9, space: 'handL' };
      return pose;
    }

    if (actionId === 'design') {
      pose.bodyY = -10 * (0.5 + 0.5 * s2);
      pose.bodyRot = 4.5 * s1;
      pose.headRot = -5 * s1;
      pose.armLRot = 78 + 14 * s1;
      pose.armRRot = -76 + 14 * s1;
      pose.eyeMode = 'happy';
      pose.mouthMode = 'open';
      pose.fx = 'sparkles';
      pose.propLeft = { key: 'palette', dx: -22, dy: -16, rot: -15 + 14 * s1, scale: 0.86, space: 'handL' };
      pose.propRight = { key: 'shop', dx: 22, dy: -22 + 10 * s2, rot: 4 * s1, scale: 0.86, space: 'handR' };
      return pose;
    }

    if (actionId === 'celebrate' || actionId === 'launch') {
      const hop = Math.abs(s1);
      pose.bodyY = -40 * hop;
      pose.bodyRot = 4.5 * s1;
      pose.scaleX = 1 - 0.05 * hop + 0.035;
      pose.scaleY = 1 + 0.06 * hop - 0.03;
      pose.headRot = 6 * s1;
      pose.headY = -5 * hop;
      pose.ponyRot = -10 - 12 * Math.sin(TAU * p - 0.8);
      pose.armLRot = 110 + 16 * s2;
      pose.armRRot = -110 - 16 * s2;
      pose.legLRot = -16 * hop + 8 * s1;
      pose.legRRot = 16 * hop - 8 * s1;
      pose.legLY = -16 * hop;
      pose.legRY = -16 * hop;
      pose.eyeMode = 'happy';
      pose.mouthMode = 'open';
      pose.headsetGlow = 0.7 + 0.3 * hop;
      pose.fx = 'sparkles';
      if (isLala) {
        pose.propLeft = { key: 'bag', dx: -22, dy: 14, rot: -14 + 14 * s1, scale: 0.86, space: 'handL' };
        pose.propRight = { key: 'tag', dx: 24, dy: -22, rot: 14 * c1, scale: 0.78, space: 'handR' };
      } else {
        pose.propLeft = { key: 'rocket', dx: -275 + 14 * c1, dy: -315 - 24 * hop, rot: -10 + 10 * s1, scale: 0.84, space: 'world' };
        pose.propRight = { key: 'shop', dx: 285, dy: -285 - 16 * hop, rot: 5 * s1, scale: 0.80, space: 'world' };
      }
      return pose;
    }

    return pose;
  }

  function blendNumericPoses(a, b, alpha) {
    const t = smoothstep(alpha);
    return {
      bodyX: lerp(a.bodyX, b.bodyX, t),
      bodyY: lerp(a.bodyY, b.bodyY, t),
      bodyRot: lerp(a.bodyRot, b.bodyRot, t),
      scaleX: lerp(a.scaleX, b.scaleX, t),
      scaleY: lerp(a.scaleY, b.scaleY, t),
      headRot: lerp(a.headRot, b.headRot, t),
      headY: lerp(a.headY, b.headY, t),
      ponyRot: lerp(a.ponyRot, b.ponyRot, t),
      armLRot: lerp(a.armLRot, b.armLRot, t),
      armRRot: lerp(a.armRRot, b.armRRot, t),
      legLRot: lerp(a.legLRot, b.legLRot, t),
      legRRot: lerp(a.legRRot, b.legRRot, t),
      legLY: lerp(a.legLY, b.legLY, t),
      legRY: lerp(a.legRY, b.legRY, t),
      okArmMix: lerp(a.okArmMix, b.okArmMix, t),
      headsetGlow: lerp(a.headsetGlow, b.headsetGlow, t),
      mouthOpen: lerp(a.mouthOpen, b.mouthOpen, t),
      eyeMode: t < 0.5 ? a.eyeMode : b.eyeMode,
      mouthMode: t < 0.5 ? a.mouthMode : b.mouthMode,
      fx: t < 0.5 ? a.fx : b.fx,
      // Keep both source & target props for smooth opacity/scale crossfade!
      _propFadeA: 1 - t,
      _propFadeB: t,
      _propsA: { left: a.propLeft, right: a.propRight },
      _propsB: { left: b.propLeft, right: b.propRight }
    };
  }

  function loadImage(src) {
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.crossOrigin = 'anonymous';
      img.onload = () => resolve(img);
      img.onerror = (e) => reject(new Error('Failed to load ' + src));
      img.src = src;
    });
  }

  class ShopLandMascot {
    constructor(canvas, opts) {
      this.canvas = canvas;
      this.ctx = canvas.getContext('2d');
      this.charId = opts.character || 'lala_63';
      this.rig = opts.rig;
      this.assetsBaseUrl = opts.assetsBaseUrl || '';
      this.imageMap = opts.imageMap || null;
      this.blendDuration = opts.blendDuration != null ? opts.blendDuration : 0.28;
      this.speed = opts.speed != null ? opts.speed : 1.0;

      this.images = {};
      this.action = 'idle';
      this.prevAction = null;
      this.phase = 0;
      this.prevPhase = 0;
      this.blendT = 1; // 1 = fully in `action`
      this.prevPoseSnapshot = null;

      this.facingTarget = 1; // 1 = normal, -1 = mirrored
      this.facingCur = 1;
      this.blinkTimer = 0;
      this.time = 0;
      this.rafId = null;
      this.lastTs = null;
      this.paused = false;

      // Secondary spring physics for smooth hair lag
      this.hairAngle = 0;
      this.hairVel = 0;

      this.ready = this._loadAssets();
    }

    async _loadAssets() {
      const tasks = [];
      const allKeys = {};
      for (const [k, info] of Object.entries(this.rig.parts)) {
        allKeys[k] = info.file;
      }
      for (const [k, fname] of Object.entries(this.rig.props || {})) {
        allKeys['prop_' + k] = fname;
      }
      for (const [k, fname] of Object.entries(allKeys)) {
        const src = (this.imageMap && this.imageMap[k])
          ? this.imageMap[k]
          : (this.assetsBaseUrl + fname);
        tasks.push(loadImage(src).then((img) => { this.images[k] = img; }));
      }
      await Promise.all(tasks);
      this.render();
      return this;
    }

    getActionPeriod(actionId) {
      const list = ACTION_CATALOG[this.charId] || [];
      const item = list.find((a) => a.id === actionId);
      return item ? item.period : 1.5;
    }

    setAction(nextAction, opts) {
      if (nextAction === this.action && this.blendT >= 1) return;
      const dur = (opts && opts.blendDuration != null) ? opts.blendDuration : this.blendDuration;
      // Snapshot the exact live pose RIGHT NOW so switching mid-blend STILL never pops!
      this.prevPoseSnapshot = this._getCurrentBlendedPose();
      this.prevAction = this.action;
      this.action = nextAction;
      this.phase = 0;
      this.blendT = dur <= 0 ? 1 : 0;
      this._activeBlendDuration = Math.max(0.05, dur);
    }

    setFacing(dir) {
      this.facingTarget = dir < 0 ? -1 : 1;
    }

    start() {
      if (this.rafId) return;
      this.paused = false;
      this.lastTs = performance.now();
      const tick = (now) => {
        const dt = Math.min(0.05, (now - this.lastTs) / 1000);
        this.lastTs = now;
        this.update(dt);
        this.render();
        if (!this.paused) this.rafId = requestAnimationFrame(tick);
      };
      this.rafId = requestAnimationFrame(tick);
    }

    stop() {
      this.paused = true;
      if (this.rafId) {
        cancelAnimationFrame(this.rafId);
        this.rafId = null;
      }
    }

    update(dt) {
      const step = dt * this.speed;
      this.time += step;
      this.blinkTimer += step;

      const period = this.getActionPeriod(this.action);
      this.phase = (this.phase + step / period) % 1;

      if (this.blendT < 1) {
        const dur = this._activeBlendDuration || this.blendDuration;
        this.blendT = Math.min(1, this.blendT + dt / dur);
      }

      // Smooth 2.5D horizontal turn (zero snap!)
      const turnRate = Math.min(1, dt * 11);
      this.facingCur = lerp(this.facingCur, this.facingTarget, turnRate);
      if (Math.abs(this.facingCur - this.facingTarget) < 0.005) this.facingCur = this.facingTarget;

      // Damped spring-pendulum for ponytail secondary follow-through
      const targetPose = this._getCurrentBlendedPose();
      const springTarget = targetPose.ponyRot - targetPose.bodyRot * 0.45 - targetPose.headRot * 0.35;
      const k = 120;
      const damp = 14;
      const acc = k * (springTarget - this.hairAngle) - damp * this.hairVel;
      this.hairVel += acc * dt;
      this.hairAngle += this.hairVel * dt;
    }

    _getCurrentBlendedPose() {
      const liveTarget = evaluatePose(this.charId, this.action, this.phase);
      if (this.blendT >= 1 || !this.prevPoseSnapshot) {
        return Object.assign({}, liveTarget, {
          _propFadeA: 0,
          _propFadeB: 1,
          _propsA: { left: null, right: null },
          _propsB: { left: liveTarget.propLeft, right: liveTarget.propRight }
        });
      }
      return blendNumericPoses(this.prevPoseSnapshot, liveTarget, this.blendT);
    }

    _getBlinkAmount() {
      // Smooth periodic natural blink every ~3.4s (lasts 0.16s)
      const cycle = this.blinkTimer % 3.4;
      if (cycle < 0.08) return smoothstep(cycle / 0.08);
      if (cycle < 0.16) return 1 - smoothstep((cycle - 0.08) / 0.08);
      return 0;
    }

    _drawPart(ctx, key, rotDeg, extraX, extraY, alpha) {
      const img = this.images[key];
      const info = this.rig.parts[key];
      if (!img || !info) return;
      ctx.save();
      if (alpha != null && alpha < 0.999) ctx.globalAlpha *= alpha;
      ctx.translate(info.worldPivotX + (extraX || 0), info.worldPivotY + (extraY || 0));
      if (rotDeg) ctx.rotate(rotDeg * DEG);
      ctx.drawImage(img, -info.pivotX, -info.pivotY);
      ctx.restore();
    }

    _drawProp(ctx, propSpec, pose, fade) {
      if (!propSpec || fade <= 0.01) return;
      const img = this.images['prop_' + propSpec.key];
      if (!img) return;
      const s = (propSpec.scale || 1) * (0.45 + 0.55 * smoothstep(fade));
      ctx.save();
      ctx.globalAlpha *= smoothstep(fade);

      if (propSpec.space === 'handL' || propSpec.space === 'handR') {
        const armKey = propSpec.space === 'handL' ? 'armL' : 'armR';
        const armInfo = this.rig.parts[armKey];
        const armRot = (armKey === 'armL' ? pose.armLRot : pose.armRRot) * DEG;
        const tip = this.rig.handTips[armKey];
        // Compute exact rotated hand position in character local space
        const rx = tip[0] * Math.cos(armRot) - tip[1] * Math.sin(armRot);
        const ry = tip[0] * Math.sin(armRot) + tip[1] * Math.cos(armRot);
        ctx.translate(armInfo.worldPivotX + rx + (propSpec.dx || 0), armInfo.worldPivotY + ry + (propSpec.dy || 0));
        ctx.rotate((propSpec.rot || 0) * DEG);
      } else {
        // World space anchored around character center (416, 620)
        ctx.translate(416 + (propSpec.dx || 0), 620 + (propSpec.dy || 0));
        ctx.rotate((propSpec.rot || 0) * DEG);
      }
      ctx.scale(s, s);
      ctx.drawImage(img, -img.width / 2, -img.height / 2);
      ctx.restore();
    }

    _drawFaceOverlay(ctx, pose) {
      const f = this.rig.face;
      const col = this.rig.colors;
      const skin = `rgb(${col.skin[0]},${col.skin[1]},${col.skin[2]})`;
      const ink = `rgb(${col.ink[0]},${col.ink[1]},${col.ink[2]})`;
      const mouthFill = `rgb(${col.mouthFill[0]},${col.mouthFill[1]},${col.mouthFill[2]})`;
      const blink = pose.eyeMode === 'normal' ? this._getBlinkAmount() : 0;

      // Helper to cover an eye with matched skin matte & draw clean cartoon arc
      const drawClosedEye = (eye, style, amt) => {
        if (amt <= 0.05) return;
        ctx.save();
        ctx.globalAlpha *= amt;
        // Soft skin patch strictly inside glasses lens / eye area
        ctx.fillStyle = skin;
        ctx.beginPath();
        ctx.ellipse(eye.cx, eye.cy, eye.rx * 0.98, eye.ry * 0.96, 0, 0, TAU);
        ctx.fill();
        // Crisp cartoon lash curve matching original ink thickness
        ctx.strokeStyle = ink;
        ctx.lineWidth = 7;
        ctx.lineCap = 'round';
        ctx.beginPath();
        if (style === 'happy' || style === 'wink') {
          ctx.arc(eye.cx, eye.cy + 14, eye.rx * 0.68, Math.PI * 1.15, Math.PI * 1.85, false);
        } else {
          // Gentle downward blink curve
          ctx.arc(eye.cx, eye.cy - 10, eye.rx * 0.65, Math.PI * 0.16, Math.PI * 0.84, false);
        }
        ctx.stroke();
        ctx.restore();
      };

      if (pose.eyeMode === 'happy') {
        drawClosedEye(f.eyeL, 'happy', 1);
        drawClosedEye(f.eyeR, 'happy', 1);
      } else if (pose.eyeMode === 'wink') {
        drawClosedEye(f.eyeR, 'wink', 1);
      } else if (blink > 0.05) {
        drawClosedEye(f.eyeL, 'blink', blink);
        drawClosedEye(f.eyeR, 'blink', blink);
      }

      // Dynamic mouth expressions (open happy, animated lip-sync talk, curious ooh)
      if (pose.mouthMode !== 'smile') {
        const m = f.mouth;
        ctx.save();
        // Mask original thin smile line smoothly with local skin tone
        ctx.fillStyle = skin;
        ctx.beginPath();
        ctx.ellipse(m.cx, m.cy, m.rx * 1.1, m.ry * 1.15, 0, 0, TAU);
        ctx.fill();

        ctx.fillStyle = mouthFill;
        ctx.strokeStyle = ink;
        ctx.lineWidth = 5.5;
        ctx.lineJoin = 'round';
        ctx.lineCap = 'round';

        if (pose.mouthMode === 'open') {
          ctx.beginPath();
          ctx.moveTo(m.cx - 28, m.cy - 6);
          ctx.quadraticCurveTo(m.cx, m.cy - 10, m.cx + 28, m.cy - 6);
          ctx.quadraticCurveTo(m.cx + 22, m.cy + 26, m.cx, m.cy + 26);
          ctx.quadraticCurveTo(m.cx - 22, m.cy + 26, m.cx - 28, m.cy - 6);
          ctx.closePath();
          ctx.fill();
          ctx.stroke();
        } else if (pose.mouthMode === 'talk') {
          const hOpen = 6 + 20 * clamp(pose.mouthOpen, 0, 1);
          const wOpen = 16 + 10 * clamp(pose.mouthOpen, 0, 1);
          ctx.beginPath();
          ctx.ellipse(m.cx, m.cy + hOpen * 0.22, wOpen, hOpen * 0.72, 0, 0, TAU);
          ctx.fill();
          ctx.stroke();
        } else if (pose.mouthMode === 'ooh') {
          ctx.beginPath();
          ctx.ellipse(m.cx, m.cy + 4, 13, 14, 0, 0, TAU);
          ctx.fill();
          ctx.stroke();
        }
        ctx.restore();
      }

      // Olala headset cyan luminous AI glow pulse
      if (f.headsetGlow) {
        const g = f.headsetGlow;
        const glow = clamp(pose.headsetGlow, 0, 1);
        ctx.save();
        const grad = ctx.createRadialGradient(g.cx, g.cy, 4, g.cx, g.cy, g.r * (1.8 + 0.6 * glow));
        grad.addColorStop(0, `rgba(56, 232, 255, ${0.42 * glow})`);
        grad.addColorStop(1, 'rgba(56, 232, 255, 0)');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(g.cx, g.cy, g.r * 2.4, 0, TAU);
        ctx.fill();
        ctx.restore();
      }
    }

    _drawFX(ctx, pose) {
      if (!pose.fx) return;
      const p = this.phase;
      ctx.save();
      if (pose.fx === 'sparkles') {
        const stars = [
          { x: 165, y: 240, phaseOff: 0, sz: 22, col: '#fbbf24' },
          { x: 665, y: 215, phaseOff: 0.35, sz: 18, col: '#38bdf8' },
          { x: 695, y: 360, phaseOff: 0.7, sz: 14, col: '#fbbf24' }
        ];
        for (const st of stars) {
          const pulse = 0.55 + 0.45 * Math.sin(TAU * (p + st.phaseOff));
          const sy = st.y - 12 * Math.sin(TAU * (p + st.phaseOff));
          this._drawStar4(ctx, st.x, sy, st.sz * pulse, st.col);
        }
      } else if (pose.fx === 'speed') {
        ctx.strokeStyle = 'rgba(148, 163, 184, 0.75)';
        ctx.lineWidth = 7;
        ctx.lineCap = 'round';
        for (let i = 0; i < 3; i++) {
          const shift = ((p * 2 + i * 0.33) % 1) * 55;
          const y = 620 + i * 115;
          ctx.globalAlpha = 1 - ((p * 2 + i * 0.33) % 1);
          ctx.beginPath();
          ctx.moveTo(640 + shift, y);
          ctx.lineTo(725 + shift, y);
          ctx.stroke();
        }
      } else if (pose.fx === 'dots') {
        // Floating animated AI thinking dots
        for (let i = 0; i < 3; i++) {
          const bounce = Math.sin(TAU * (p - i * 0.16));
          const cx = 615 + i * 38;
          const cy = 225 - Math.max(0, bounce) * 20;
          ctx.fillStyle = '#38bdf8';
          ctx.strokeStyle = '#1e1b4b';
          ctx.lineWidth = 4;
          ctx.beginPath();
          ctx.arc(cx, cy, 12, 0, TAU);
          ctx.fill();
          ctx.stroke();
        }
      } else if (pose.fx === 'waves') {
        // Sound / voice rings radiating near headset / mouth
        const ox = this.charId === 'olala_60' ? 620 : 610;
        const oy = 345;
        for (let i = 0; i < 3; i++) {
          const t = (p * 2 + i / 3) % 1;
          ctx.strokeStyle = this.charId === 'olala_60' ? '#38e8ff' : '#818cf8';
          ctx.globalAlpha = (1 - t) * 0.85;
          ctx.lineWidth = 6;
          ctx.lineCap = 'round';
          ctx.beginPath();
          ctx.arc(ox, oy, 22 + t * 65, -0.55, 0.55);
          ctx.stroke();
        }
      } else if (pose.fx === 'shieldAura') {
        const pulse = 0.5 + 0.5 * Math.sin(TAU * p);
        const grad = ctx.createRadialGradient(210, 520, 20, 210, 520, 145 + 25 * pulse);
        grad.addColorStop(0, 'rgba(251, 191, 36, 0.28)');
        grad.addColorStop(1, 'rgba(251, 191, 36, 0)');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(210, 520, 175, 0, TAU);
        ctx.fill();
      } else if (pose.fx === 'ticks') {
        // Rising checkmarks / listing dots for Olala auto-builder
        for (let i = 0; i < 3; i++) {
          const t = (p + i / 3) % 1;
          const x = 620 + i * 32;
          const y = 440 - t * 140;
          ctx.globalAlpha = Math.sin(Math.PI * t);
          this._drawStar4(ctx, x, y, 16, '#34d399');
        }
      }
      ctx.restore();
    }

    _drawStar4(ctx, cx, cy, r, fill) {
      ctx.save();
      ctx.translate(cx, cy);
      ctx.fillStyle = fill;
      ctx.strokeStyle = '#241a18';
      ctx.lineWidth = 3.5;
      ctx.beginPath();
      for (let i = 0; i < 8; i++) {
        const rad = i % 2 === 0 ? r : r * 0.36;
        const a = (i * Math.PI) / 4;
        const x = Math.cos(a) * rad;
        const y = Math.sin(a) * rad;
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    }

    render() {
      const ctx = this.ctx;
      const cw = this.canvas.width;
      const ch = this.canvas.height;
      ctx.clearRect(0, 0, cw, ch);
      if (!this.images.head || !this.images.torso) return;

      const pose = this._getCurrentBlendedPose();
      const rigW = this.rig.canvasW;
      const rigH = this.rig.canvasH;
      // Fit rig nicely inside canvas with generous headroom & side margin for jumps and held props
      const fitScale = Math.min(cw / (rigW * 1.38), ch / (rigH * 1.12));

      ctx.save();
      // Anchor at bottom-center feet level so squash-and-stretch grounds cleanly!
      ctx.translate(cw / 2, ch * 0.94);
      ctx.scale(fitScale, fitScale);

      // Subtle grounded shadow ellipse that shrinks smoothly during jumps!
      const shadowScale = clamp(1 + pose.bodyY / 180, 0.55, 1.08);
      ctx.save();
      ctx.fillStyle = 'rgba(0, 0, 0, 0.22)';
      ctx.beginPath();
      ctx.ellipse(pose.bodyX * 0.6, 12, 138 * shadowScale, 20 * shadowScale, 0, 0, TAU);
      ctx.fill();
      ctx.restore();

      // Apply facing flip + root translation + squash/stretch around feet (416, 1175)
      ctx.scale(this.facingCur, 1);
      ctx.translate(pose.bodyX, pose.bodyY);
      ctx.scale(pose.scaleX, pose.scaleY);
      ctx.rotate(pose.bodyRot * DEG);
      ctx.translate(-416, -1175);

      // 1. PONYTAIL (behind everything, driven by live spring physics!)
      if (this.images.ponytail) {
        this._drawPart(ctx, 'ponytail', this.hairAngle, 0, pose.headY);
      }

      // 2. LEGS (behind skirt — hip joint 100% hidden!)
      this._drawPart(ctx, 'legL', pose.legLRot, 0, pose.legLY);
      this._drawPart(ctx, 'legR', pose.legRRot, 0, pose.legRY);

      // 3. ARMS (behind torso lapels/vest armholes so shoulder cap never gaps!)
      if (this.images.armL_ok && pose.okArmMix > 0.01) {
        if (pose.okArmMix < 0.99) {
          this._drawPart(ctx, 'armL', pose.armLRot, 0, 0, 1 - pose.okArmMix);
        }
        this._drawPart(ctx, 'armL_ok', pose.armLRot * 0.35, 0, 0, pose.okArmMix);
      } else {
        this._drawPart(ctx, 'armL', pose.armLRot, 0, 0, 1);
      }
      this._drawPart(ctx, 'armR', pose.armRRot, 0, 0, 1);

      // 4. TORSO (unoccluded blazer/vest + skirt)
      this._drawPart(ctx, 'torso', 0, 0, 0, 1);

      // 5. HEAD + LIVE FACIAL EXPRESSIONS (blink, wink, happy, talk, headset glow)
      ctx.save();
      const hi = this.rig.parts.head;
      ctx.translate(hi.worldPivotX, hi.worldPivotY + pose.headY);
      ctx.rotate(pose.headRot * DEG);
      ctx.drawImage(this.images.head, -hi.pivotX, -hi.pivotY);
      // Draw face overlays in world space relative to head pivot
      ctx.translate(-hi.worldPivotX, -hi.worldPivotY);
      this._drawFaceOverlay(ctx, pose);
      ctx.restore();

      // 6. PROPS (smooth alpha+scale crossfade between old & new action props!)
      if (pose._propFadeA > 0.01) {
        const sameL = pose._propsA.left && pose._propsB.left && pose._propsA.left.key === pose._propsB.left.key;
        const sameR = pose._propsA.right && pose._propsB.right && pose._propsA.right.key === pose._propsB.right.key;
        if (!sameL) this._drawProp(ctx, pose._propsA.left, pose, pose._propFadeA);
        if (!sameR) this._drawProp(ctx, pose._propsA.right, pose, pose._propFadeA);
      }
      if (pose._propFadeB > 0.01) {
        const sameL = pose._propsA.left && pose._propsB.left && pose._propsA.left.key === pose._propsB.left.key;
        const sameR = pose._propsA.right && pose._propsB.right && pose._propsA.right.key === pose._propsB.right.key;
        this._drawProp(ctx, pose._propsB.left, pose, sameL ? 1 : pose._propFadeB);
        this._drawProp(ctx, pose._propsB.right, pose, sameR ? 1 : pose._propFadeB);
      }

      // 7. AMBIENT MOTION FX (sparkles, speed lines, voice waves, thinking dots)
      this._drawFX(ctx, pose);

      ctx.restore();
    }
  }

  ShopLandMascot.ACTION_CATALOG = ACTION_CATALOG;
  ShopLandMascot.evaluatePose = evaluatePose;

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = ShopLandMascot;
  } else {
    global.ShopLandMascot = ShopLandMascot;
  }
})(typeof window !== 'undefined' ? window : globalThis);
