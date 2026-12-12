/**
 * ShopLand AI Dynamic Mascot Engine (v2.0 — Hand-Drawn Sprite Sheet + Canonical Hub Zero-Pop Runtime)
 * ---------------------------------------------------------------------------------------------------
 * Drives true hand-drawn 8-frame 2D animation sprite sheets for Lala AI (#63) & Olala AI (#60).
 *
 * Zero-Pop Architecture:
 *  1. Every action sheet is scale-normalized & ground-baseline registered to identical pixel dimensions (360x400).
 *  2. All expressive hub actions start (Frame 0) and finish (Frame 7 -> Frame 0) on the exact same
 *     Canonical Neutral Standing Pose with hand-drawn intermediate enter (F1) & exit (F6, F7) frames.
 *  3. Switching from Action A -> Action B gracefully plays Action A's natural hand-drawn exit back to
 *     Canonical Neutral (~0.14s) and cross-blends seamlessly into Action B's enter frames — ZERO pop,
 *     ZERO stiff paper-doll arms, 100% genuine anime/chibi art!
 */
(function (global) {
  'use strict';

  function clamp(v, lo, hi) { return v < lo ? lo : v > hi ? hi : v; }
  function lerp(a, b, t) { return a + (b - a) * t; }
  function smoothstep(t) { const x = clamp(t, 0, 1); return x * x * (3 - 2 * x); }

  const ACTION_CATALOG = {
    lala_63: [
      { id: 'idle',      mode: 'cycle', frameMs: 150, zh: '1. 待機呼吸＆眨眼',   en: '1. Idle Breathe & Blink',   useZh: '頁面角落待機懸浮',           useEn: 'Corner floating standby' },
      { id: 'wave',      mode: 'hub',   frameMs: 115, zh: '2. 熱情招手歡迎',     en: '2. Greeting Wave',          useZh: '首次進站／LINE 開場打招呼',   useEn: 'First-visit & LINE greeting' },
      { id: 'walk',      mode: 'cycle', frameMs: 105, zh: '3. 巡場散步移動',     en: '3. Patrol Walk Cycle',      useZh: '在商品架間自然走動巡場',      useEn: 'Strolling across shelves' },
      { id: 'run',       mode: 'cycle', frameMs:  80, zh: '4. 急忙跑去報好康',   en: '4. Flash-Deal Sprint',      useZh: '奔向即期特賣／限時折扣區',    useEn: 'Dashing to Outlet flash deals' },
      { id: 'point',     mode: 'hub',   frameMs: 125, zh: '5. 指向商品＆結帳',   en: '5. Point & Highlight CTA',  useZh: '引導推薦卡片或一鍵 PromptPay', useEn: 'Highlighting cards & checkout' },
      { id: 'talk',      mode: 'hub',   frameMs: 120, zh: '6. AI 多語語音對話',  en: '6. Multilingual AI Chat',   useZh: 'Web/LINE 即時穿搭與商品解說', useEn: 'Active AI chat & styling' },
      { id: 'think',     mode: 'hub',   frameMs: 145, zh: '7. AI 搜尋比價思考',  en: '7. AI Search & Thinking',   useZh: '托腮思考・即時比價與翻譯中',  useEn: 'Chin-rest AI search & compare' },
      { id: 'shield',    mode: 'hub',   frameMs: 130, zh: '8. 防詐金盾正品守護', en: '8. Scam-Blocker Shield',    useZh: 'Entrupy 防詐驗證／阻擋假貨',  useEn: 'Fake & scam buyer protection' },
      { id: 'appraise',  mode: 'hub',   frameMs: 135, zh: '9. 古董＆二手鑑定',   en: '9. Antique Loupe Scan',     useZh: '舉放大鏡靠眼鑑定古董與二手品', useEn: 'Heirloom & pre-loved appraisal' },
      { id: 'celebrate', mode: 'hub',   frameMs: 115, zh: '10. 滿箱批發省錢慶祝',en: '10. Shopping Bag Celebrate',useZh: '提精品袋跳躍・B2B 省錢慶祝',  useEn: 'Luxury bag jump & B2B win' }
    ],
    olala_60: [
      { id: 'idle',      mode: 'cycle', frameMs: 150, zh: '1. 待機呼吸＆耳麥',   en: '1. Idle & Headset Ready',   useZh: '賣家中心待命懸浮',           useEn: 'Seller Center standby' },
      { id: 'ok_wink',   mode: 'hub',   frameMs: 125, zh: '2. 招牌眨眼比 OK',    en: '2. Signature Wink & OK',    useZh: '60 秒完成設定／Shadow KYC 通過', useEn: 'Setup confirmed & Shadow KYC' },
      { id: 'walk',      mode: 'cycle', frameMs: 105, zh: '3. 輕快巡店移動',     en: '3. Brisk Store Walk',       useZh: '引導賣家切換開店流程步驟',    useEn: 'Moving across setup steps' },
      { id: 'run',       mode: 'cycle', frameMs:  80, zh: '4. 60秒極速開店衝刺', en: '4. 60-Sec Fast Sprint',     useZh: '強調 60 秒內極速上線商店',    useEn: 'Under-60s store launch rush' },
      { id: 'point',     mode: 'hub',   frameMs: 125, zh: '5. 指向功能教學引導', en: '5. Step-by-Step Pointer',   useZh: '指向「拖曳型錄」或發布按鈕',  useEn: 'Pointing to upload / publish' },
      { id: 'talk',      mode: 'hub',   frameMs: 120, zh: '6. 耳麥語音開店指導', en: '6. Headset GTM Coaching',   useZh: '輕扶耳麥語音建議與 GTM 指導', useEn: 'Voice guidance & GTM coaching' },
      { id: 'upload',    mode: 'hub',   frameMs: 130, zh: '7. PDF 型錄自動建檔', en: '7. Auto-Build Listings',    useZh: '手握夾板與筆自動生成中英商品', useEn: 'Writing checklist & SKU build' },
      { id: 'pricing',   mode: 'hub',   frameMs: 130, zh: '8. 三階批發智能定價', en: '8. 3-Tier B2B Pricing',     useZh: '雙手展示成長圖表與三階批發價', useEn: 'Growth chart & B2B tier pricing' },
      { id: 'design',    mode: 'hub',   frameMs: 130, zh: '9. 一鍵換膚店面設計', en: '9. 1-Click Theme Design',   useZh: '掌心托起小店＋畫筆一鍵換風格', useEn: 'Mini shop & theme brush design' },
      { id: 'launch',    mode: 'hub',   frameMs: 115, zh: '10. 開店成功火箭慶祝',en: '10. Store Live Rocket!',    useZh: '雙手歡呼跳躍＋火箭升空慶祝',  useEn: 'Store live rocket jump!' }
    ]
  };

  function loadImage(src) {
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.crossOrigin = 'anonymous';
      img.onload = () => resolve(img);
      img.onerror = () => reject(new Error('Failed to load ' + src));
      img.src = src;
    });
  }

  class ShopLandMascot {
    constructor(canvas, opts) {
      this.canvas = canvas;
      this.ctx = canvas.getContext('2d');
      this.charId = opts.character || 'lala_63';
      this.sheetsBaseUrl = opts.sheetsBaseUrl || '';
      this.sheetMap = opts.sheetMap || null; // optional { idle: 'data:image/png;base64,...', ... }
      this.frameW = opts.frameW || 360;
      this.frameH = opts.frameH || 400;
      this.cols = 4;
      this.speed = opts.speed != null ? opts.speed : 1.0;
      this.smoothTransition = opts.smoothTransition !== false;
      this.blendDuration = opts.blendDuration != null ? opts.blendDuration : 0.18;

      this.catalog = ACTION_CATALOG[this.charId] || [];
      this.sheets = {};

      // Active playback state
      this.action = 'idle';
      this.frameIdx = 0;
      this.frameAccMs = 0;

      // Zero-Pop Exit -> Hub -> Enter state machine
      this.pendingAction = null;
      this.exiting = false;

      // Cross-dissolve overlay when bridging non-hub cycles (walk/run) or hub entry
      this.fadeFromAction = null;
      this.fadeFromFrame = 0;
      this.fadeT = 1; // 1 = done

      this.facingTarget = 1;
      this.facingCur = 1;
      this.rafId = null;
      this.lastTs = null;
      this.paused = false;

      this.ready = this._loadAllSheets();
    }

    getMeta(actionId) {
      return this.catalog.find((a) => a.id === actionId) || this.catalog[0];
    }

    async _loadAllSheets() {
      const tasks = this.catalog.map((item) => {
        const src = (this.sheetMap && this.sheetMap[item.id])
          ? this.sheetMap[item.id]
          : `${this.sheetsBaseUrl}${this.charId}_${item.id}_sheet.png`;
        return loadImage(src).then((img) => { this.sheets[item.id] = img; });
      });
      await Promise.all(tasks);
      this.render();
      return this;
    }

    /**
     * Switch seamlessly to `nextAction` with ZERO POP:
     *  - If current action is a hub-anchored action currently mid-pose (frames 1..5) and smoothTransition is ON,
     *    gracefully plays its natural hand-drawn return frames (6 -> 7 -> 0) before entering `nextAction` at Frame 0!
     *  - If current action is walk/run (no standing hub frame), smoothly cross-dissolves over `blendDuration`.
     */
    setAction(nextAction, opts) {
      if (!this.sheets[nextAction]) return;
      const immediate = (opts && opts.immediate) || !this.smoothTransition || this.blendDuration <= 0.01;
      if (nextAction === this.action && !this.pendingAction) return;

      if (immediate) {
        this.action = nextAction;
        this.frameIdx = 0;
        this.frameAccMs = 0;
        this.pendingAction = null;
        this.exiting = false;
        this.fadeT = 1;
        return;
      }

      const curMeta = this.getMeta(this.action);
      // Already at Canonical Neutral (F0 or F7 of hub/idle) -> enter immediately with silky micro-crossfade!
      if (this.frameIdx === 0 || (curMeta.mode === 'hub' && this.frameIdx === 7)) {
        this._commitSwitch(nextAction);
        return;
      }

      // If in a hub-anchored action during peak pose (F1..F5), play its real hand-drawn exit (F6 -> F7 -> Hub)!
      if (curMeta.mode === 'hub' && this.frameIdx >= 1 && this.frameIdx <= 5) {
        this.pendingAction = nextAction;
        this.exiting = true;
        // Jump smoothly to exit beat F6 only if already past F2; if still entering at F1, reverse right back to F0!
        if (this.frameIdx === 1) {
          this._commitSwitch(nextAction);
        } else {
          this.frameIdx = 6;
          this.frameAccMs = 0;
        }
        return;
      }

      // If already on F6/F7 exiting, just update pending target
      if (this.exiting) {
        this.pendingAction = nextAction;
        return;
      }

      // For continuous cycles (idle, walk, run), cross-dissolve smoothly into the new action's F0!
      this._commitSwitch(nextAction);
    }

    _commitSwitch(nextAction) {
      this.fadeFromAction = this.action;
      this.fadeFromFrame = this.frameIdx;
      this.fadeT = 0;
      this.action = nextAction;
      this.frameIdx = 0;
      this.frameAccMs = 0;
      this.pendingAction = null;
      this.exiting = false;
    }

    setFacing(dir) {
      this.facingTarget = dir < 0 ? -1 : 1;
    }

    getStatusText() {
      if (this.exiting && this.pendingAction) {
        return `EXIT → HUB → ${this.pendingAction.toUpperCase()}`;
      }
      if (this.fadeT < 1) {
        return `BLEND ${Math.round(this.fadeT * 100)}%`;
      }
      return `LOOP F${this.frameIdx + 1}/8`;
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
      const meta = this.getMeta(this.action);
      const stepMs = (this.exiting ? 65 : meta.frameMs) / Math.max(0.25, this.speed);
      this.frameAccMs += dt * 1000;

      while (this.frameAccMs >= stepMs) {
        this.frameAccMs -= stepMs;
        if (this.exiting) {
          if (this.frameIdx < 7) {
            this.frameIdx += 1;
          } else {
            const target = this.pendingAction || 'idle';
            this._commitSwitch(target);
            break;
          }
        } else {
          this.frameIdx = (this.frameIdx + 1) % 8;
        }
      }

      if (this.fadeT < 1) {
        const dur = Math.max(0.06, this.blendDuration);
        this.fadeT = Math.min(1, this.fadeT + dt / dur);
      }

      // Smooth 2.5D horizontal turn (zero snap!)
      const turnRate = Math.min(1, dt * 13);
      this.facingCur = lerp(this.facingCur, this.facingTarget, turnRate);
      if (Math.abs(this.facingCur - this.facingTarget) < 0.005) this.facingCur = this.facingTarget;
    }

    _drawSpriteFrame(ctx, actionId, idx, alpha) {
      const sheet = this.sheets[actionId];
      if (!sheet || alpha <= 0.005) return;
      const col = idx % this.cols;
      const row = Math.floor(idx / this.cols);
      const sx = col * this.frameW;
      const sy = row * this.frameH;

      const cw = this.canvas.width;
      const ch = this.canvas.height;
      const scale = Math.min((cw * 0.94) / this.frameW, (ch * 0.94) / this.frameH);
      const dw = this.frameW * scale;
      const dh = this.frameH * scale;

      ctx.save();
      ctx.globalAlpha *= alpha;
      ctx.translate(cw / 2, ch * 0.96);
      ctx.scale(this.facingCur, 1);
      ctx.drawImage(sheet, sx, sy, this.frameW, this.frameH, -dw / 2, -dh, dw, dh);
      ctx.restore();
    }

    render() {
      const ctx = this.ctx;
      ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
      if (!this.sheets[this.action]) return;

      // Subtle grounded shadow right below feet (does NOT obscure shoes!)
      ctx.save();
      ctx.fillStyle = 'rgba(0, 0, 0, 0.24)';
      ctx.beginPath();
      ctx.ellipse(this.canvas.width / 2, this.canvas.height * 0.935, this.canvas.width * 0.17, this.canvas.height * 0.018, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      if (this.fadeT < 1 && this.fadeFromAction) {
        const t = smoothstep(this.fadeT);
        this._drawSpriteFrame(ctx, this.fadeFromAction, this.fadeFromFrame, 1 - t);
        this._drawSpriteFrame(ctx, this.action, this.frameIdx, t);
      } else {
        // Optional subtle inter-frame micro-blend in last 25% of frame duration for silky 2D motion
        const meta = this.getMeta(this.action);
        const stepMs = (this.exiting ? 65 : meta.frameMs) / Math.max(0.25, this.speed);
        const frac = clamp(this.frameAccMs / stepMs, 0, 1);
        if (this.smoothTransition && this.blendDuration > 0.01 && frac > 0.72) {
          const nextIdx = this.exiting
            ? (this.frameIdx < 7 ? this.frameIdx + 1 : 0)
            : (this.frameIdx + 1) % 8;
          const nextAct = (this.exiting && this.frameIdx === 7 && this.pendingAction) ? this.pendingAction : this.action;
          const microT = smoothstep((frac - 0.72) / 0.28) * 0.45;
          this._drawSpriteFrame(ctx, this.action, this.frameIdx, 1 - microT);
          this._drawSpriteFrame(ctx, nextAct, nextIdx, microT);
        } else {
          this._drawSpriteFrame(ctx, this.action, this.frameIdx, 1);
        }
      }
    }
  }

  ShopLandMascot.ACTION_CATALOG = ACTION_CATALOG;

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = ShopLandMascot;
  } else {
    global.ShopLandMascot = ShopLandMascot;
  }
})(typeof window !== 'undefined' ? window : globalThis);
