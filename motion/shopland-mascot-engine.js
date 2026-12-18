/**
 * ShopLand AI Dynamic Mascot Engine (v3.4 — Exact Porter-Duff 'lighter' Linear Blend + Zero-Pop Zero-Darken Runtime)
 * --------------------------------------------------------------------------------------------------------------------
 * Drives 30 real Google Flow 24fps transparent looping videos (10 Lala AI #63 + 10 Olala AI #60 + 10 Chibi Sell Me).
 * Every clip shares the exact pixel-identical Canonical Neutral Pose on Frame 1 & Final Frame (Start == End),
 * enabling 0% loop seam pop, 0% alpha darkening, and 0% outline swell between ANY two actions.
 *
 * Cross-browser architecture:
 *  - Chrome / Edge / Firefox / Android: Hardware-accelerated VP9 Alpha (.webm yuva420p) composited on Canvas
 *    using mathematically exact Porter-Duff linear blending (source-over (1-t) + lighter (t)),
 *    requestVideoFrameCallback decoded-frame gating, destination-over floor shadow, and smooth 2.5D facing turn.
 *  - Safari / iOS WebKit: Automatic 24fps transparent animated .webp fallback with smooth crossfade & flip.
 */
(function (global) {
  'use strict';

  function clamp(v, lo, hi) { return v < lo ? lo : v > hi ? hi : v; }
  function lerp(a, b, t) { return a + (b - a) * t; }
  function smoothstep(t) { const x = clamp(t, 0, 1); return x * x * (3 - 2 * x); }

  const ACTION_CATALOG = {
    lala_63: [
      { id: 'idle',      mode: 'cycle', zh: '1. 待機呼吸＆眨眼',   en: '1. Idle Breathe & Blink',   useZh: '頁面角落待機懸浮',           useEn: 'Corner floating standby' },
      { id: 'wave',      mode: 'hub',   zh: '2. 熱情招手歡迎',     en: '2. Greeting Wave',          useZh: '首次進站／LINE 開場打招呼',   useEn: 'First-visit & LINE greeting' },
      { id: 'walk',      mode: 'cycle', zh: '3. 巡場散步移動',     en: '3. Patrol Walk Cycle',      useZh: '在商品架間自然走動巡場',      useEn: 'Strolling across shelves' },
      { id: 'run',       mode: 'cycle', zh: '4. 急忙跑去報好康',   en: '4. Flash-Deal Sprint',      useZh: '奔向即期特賣／限時折扣區',    useEn: 'Dashing to Outlet flash deals' },
      { id: 'point',     mode: 'hub',   zh: '5. 指向商品＆結帳',   en: '5. Point & Highlight CTA',  useZh: '引導推薦卡片或一鍵 PromptPay', useEn: 'Highlighting cards & checkout' },
      { id: 'talk',      mode: 'hub',   zh: '6. AI 多語語音對話',  en: '6. Multilingual AI Chat',   useZh: 'Web/LINE 即時穿搭與商品解說', useEn: 'Active AI chat & styling' },
      { id: 'think',     mode: 'hub',   zh: '7. AI 搜尋比價思考',  en: '7. AI Search & Thinking',   useZh: '托腮思考・即時比價與翻譯中',  useEn: 'Chin-rest AI search & compare' },
      { id: 'shield',    mode: 'hub',   zh: '8. 防詐金盾正品守護', en: '8. Scam-Blocker Shield',    useZh: 'Entrupy 防詐驗證／阻擋假貨',  useEn: 'Fake & scam buyer protection' },
      { id: 'appraise',  mode: 'hub',   zh: '9. 古董＆二手鑑定',   en: '9. Antique Loupe Scan',     useZh: '舉放大鏡靠眼鑑定古董與二手品', useEn: 'Heirloom & pre-loved appraisal' },
      { id: 'celebrate', mode: 'hub',   zh: '10. 滿箱批發省錢慶祝',en: '10. Shopping Bag Celebrate',useZh: '提精品袋跳躍・B2B 省錢慶祝',  useEn: 'Luxury bag jump & B2B win' }
    ],
    olala_60: [
      { id: 'idle',      mode: 'cycle', zh: '1. 待機呼吸＆耳麥',   en: '1. Idle & Headset Ready',   useZh: '賣家中心待命懸浮',           useEn: 'Seller Center standby' },
      { id: 'ok_wink',   mode: 'hub',   zh: '2. 招牌眨眼比 OK',    en: '2. Signature Wink & OK',    useZh: '60 秒完成設定／Shadow KYC 通過', useEn: 'Setup confirmed & Shadow KYC' },
      { id: 'walk',      mode: 'cycle', zh: '3. 輕快巡店移動',     en: '3. Brisk Store Walk',       useZh: '引導賣家切換開店流程步驟',    useEn: 'Moving across setup steps' },
      { id: 'run',       mode: 'cycle', zh: '4. 60秒極速開店衝刺', en: '4. 60-Sec Fast Sprint',     useZh: '強調 60 秒內極速上線商店',    useEn: 'Under-60s store launch rush' },
      { id: 'point',     mode: 'hub',   zh: '5. 指向功能教學引導', en: '5. Step-by-Step Pointer',   useZh: '指向「拖曳型錄」或發布按鈕',  useEn: 'Pointing to upload / publish' },
      { id: 'talk',      mode: 'hub',   zh: '6. 耳麥語音開店指導', en: '6. Headset GTM Coaching',   useZh: '輕扶耳麥語音建議與 GTM 指導', useEn: 'Voice guidance & GTM coaching' },
      { id: 'upload',    mode: 'hub',   zh: '7. PDF 型錄自動建檔', en: '7. Auto-Build Listings',    useZh: '手握夾板與筆自動生成中英商品', useEn: 'Writing checklist & SKU build' },
      { id: 'pricing',   mode: 'hub',   zh: '8. 三階批發智能定價', en: '8. 3-Tier B2B Pricing',     useZh: '雙手展示成長圖表與三階批發價', useEn: 'Growth chart & B2B tier pricing' },
      { id: 'design',    mode: 'hub',   zh: '9. 一鍵換膚店面設計', en: '9. 1-Click Theme Design',   useZh: '掌心托起小店＋畫筆一鍵換風格', useEn: 'Mini shop & theme brush design' },
      { id: 'launch',    mode: 'hub',   zh: '10. 開店成功火箭慶祝',en: '10. Store Live Rocket!',    useZh: '雙手歡呼跳躍＋火箭升空慶祝',  useEn: 'Store live rocket jump!' }
    ],
    chibi_sellme: [
      { id: 'filming',   mode: 'hub',   zh: '1. 自拍環燈拍爆款',   en: '1. Filming Viral Video',    useZh: '舉補光燈自拍桿眨眼比 YA 拍短影音', useEn: 'Ring-light selfie wink & peace sign' },
      { id: 'workout',   mode: 'cycle', zh: '2. 活力健身啞鈴跳',   en: '2. Kawaii Workout',         useZh: '粉紅髮帶＋水藍啞鈴側步律動',     useEn: 'Pink headband & blue dumbbell lunge' },
      { id: 'live',      mode: 'hub',   zh: '3. 泰國直播帶貨主持', en: '3. Thai LIVE Host',         useZh: '手持麥克風熱情介紹限時閃購',     useEn: 'Studio mic hosting & flash-deal CTA' },
      { id: 'dance',     mode: 'cycle', zh: '4. TikTok 爆紅熱舞',  en: '4. Viral TikTok Dance',     useZh: '超可愛流行舞步＋輕盈跳躍律動',   useEn: 'Upbeat viral pop dance & mid-air hop' },
      { id: 'unbox',     mode: 'hub',   zh: '5. 驚喜開箱星光秀',   en: '5. Gift Box Unbox',         useZh: '打開牛皮禮盒閃耀金色驚喜星芒',   useEn: 'Kraft gift box reveal & gold sparkles' },
      { id: 'mukbang',   mode: 'hub',   zh: '6. 熱騰騰拉麵吃播',   en: '6. Ramen Mukbang',          useZh: '捧陶瓷碗筷子夾起香濃起司拉麵',   useEn: 'Steaming ramen bowl & chopsticks lift' },
      { id: 'ideas',     mode: 'hub',   zh: '7. AI 爆款腳本靈感',  en: '7. Viral Hook Eureka',      useZh: '手指舉起點亮金色燈泡想出爆紅金句', useEn: 'Glowing golden lightbulb hook eureka' },
      { id: 'hearts',    mode: 'hub',   zh: '8. 雙手愛心刷爆讚',   en: '8. Send Viral Hearts',      useZh: '雙手比大愛心眨眼飄出粉紅愛心',   useEn: 'Two-hand heart wink & coral hearts' },
      { id: 'megaphone', mode: 'hub',   zh: '9. 大聲公閃購應援跳', en: '9. Flash-Sale Hype',        useZh: '拿大聲公跳躍歡呼催單限時優惠',   useEn: 'Mid-air cheer jump with megaphone' },
      { id: 'run',       mode: 'cycle', zh: '10. 衝榜爆紅全力跑',  en: '10. Trending Sprint',       useZh: '活力小跑步招手帶觀眾衝向熱門區', useEn: 'Energetic high-step sprint & wave' }
    ]
  };

  function detectVp9AlphaSupport() {
    if (typeof document === 'undefined' || typeof navigator === 'undefined') return false;
    const ua = navigator.userAgent || '';
    const isAppleWebKitOnly =
      (/AppleWebKit/i.test(ua) && !/Chrome|Chromium|Edg|OPR|Firefox/i.test(ua)) ||
      /iPad|iPhone|iPod/i.test(ua);
    if (isAppleWebKitOnly) return false;
    const v = document.createElement('video');
    return Boolean(v && typeof v.canPlayType === 'function' && v.canPlayType('video/webm; codecs="vp9"'));
  }

  function loadImage(src) {
    return new Promise((resolve) => {
      const img = new Image();
      if (typeof location !== 'undefined' && location.protocol !== 'file:') {
        img.crossOrigin = 'anonymous';
      }
      img.onload = () => resolve(img);
      img.onerror = () => resolve(null);
      img.src = src;
    });
  }

  class ShopLandMascot {
    constructor(canvas, opts) {
      this.canvas = canvas;
      this.ctx = canvas.getContext('2d');
      this.charId = opts.character || 'lala_63';
      this.baseUrl = (opts.baseUrl || opts.assetsBaseUrl || `./motion/${this.charId}/`).replace(/\/?$/, '/');
      this.frameW = opts.frameW || 480;
      this.frameH = opts.frameH || 640;
      this.speed = opts.speed != null ? opts.speed : 1.0;
      this.blendDuration = opts.blendDuration != null ? opts.blendDuration : 0.22;
      this.switchMode = opts.switchMode || 'smart'; // 'smart' | 'seam' | 'instant'
      this.useVp9 = opts.preferWebp ? false : detectVp9AlphaSupport();
      this.showShadow = opts.showShadow !== false;

      this.catalog = ACTION_CATALOG[this.charId] || [];
      this.videos = {};
      this.decodedReady = {};
      this.neutralImg = null;

      const requestedInit = opts.initialAction;
      const fallbackAction = (this.catalog[0] && this.catalog[0].id) ? this.catalog[0].id : 'idle';
      this.action = (requestedInit && this.catalog.some((a) => a.id === requestedInit)) ? requestedInit : fallbackAction;
      this.pendingAction = null;
      this.waitingForSeam = false;
      this.loadingAction = null;
      this.staging = null;
      this.autoTour = Boolean(opts.autoTour);
      this.onActionChange = typeof opts.onActionChange === 'function' ? opts.onActionChange : null;

      this.fadeFromAction = null;
      this.fadeIsSeam = true;
      this.fadeT = 1;

      this.facingTarget = 1;
      this.facingCur = 1;
      this.rafId = null;
      this.lastTs = null;
      this.paused = false;

      // Fallback WebP <img> overlay for Safari / iOS WebKit
      this.fallbackImg = null;
      if (!this.useVp9 && this.canvas && this.canvas.parentElement) {
        this._mountWebpFallback();
      }

      this.ready = this._boot();
    }

    _mountWebpFallback() {
      const img = document.createElement('img');
      img.width = this.frameW;
      img.height = this.frameH;
      img.alt = this.charId;
      img.className = this.canvas.className;
      img.style.objectFit = 'contain';
      img.style.transition = 'transform 160ms ease, opacity 160ms ease';
      img.style.pointerEvents = 'none';
      this.canvas.style.display = 'none';
      this.canvas.parentElement.insertBefore(img, this.canvas.nextSibling);
      this.fallbackImg = img;
    }

    getMeta(actionId) {
      return this.catalog.find((a) => a.id === actionId) || this.catalog[0];
    }

    getWebmUrl(actionId) {
      return `${this.baseUrl}loops_webm/${this.charId}_${actionId}.webm`;
    }

    getWebpUrl(actionId) {
      return `${this.baseUrl}loops_webp/${this.charId}_${actionId}.webp`;
    }

    _ensureVideo(actionId) {
      if (this.videos[actionId]) return this.videos[actionId];
      const v = document.createElement('video');
      v.muted = true;
      v.loop = true;
      v.playsInline = true;
      v.preload = 'auto';
      if (typeof location !== 'undefined' && location.protocol !== 'file:') {
        v.crossOrigin = 'anonymous';
      }
      v.setAttribute('muted', '');
      v.setAttribute('playsinline', '');
      v.setAttribute('loop', '');
      v.src = this.getWebmUrl(actionId);
      v.playbackRate = this.speed;
      v.load();
      this.decodedReady[actionId] = false;
      this.videos[actionId] = v;
      return v;
    }

    _armDecodedFrame(actionId, v) {
      if (!v) return;
      if (typeof v.requestVideoFrameCallback === 'function') {
        v.requestVideoFrameCallback(() => {
          this.decodedReady[actionId] = true;
        });
      } else {
        const mark = () => {
          if (v.readyState >= 3 && !v.seeking && v.videoWidth > 0) {
            this.decodedReady[actionId] = true;
          }
        };
        v.addEventListener('timeupdate', mark, { once: true });
      }
    }

    setAutoTour(enabled, onChange) {
      this.autoTour = Boolean(enabled);
      if (typeof onChange === 'function') this.onActionChange = onChange;
      if (!this.autoTour && this.waitingForSeam && !this.pendingAction) {
        this.waitingForSeam = false;
      }
    }

    _waitVideoReady(v) {
      if (v.readyState >= 2) return Promise.resolve(v);
      return new Promise((resolve) => {
        const done = () => {
          v.removeEventListener('loadeddata', done);
          v.removeEventListener('canplay', done);
          v.removeEventListener('error', done);
          resolve(v);
        };
        v.addEventListener('loadeddata', done, { once: true });
        v.addEventListener('canplay', done, { once: true });
        v.addEventListener('error', done, { once: true });
      });
    }

    async _boot() {
      this.neutralImg = await loadImage(`${this.baseUrl}frames/hub_neutral.png`);
      if (!this.useVp9) {
        if (this.fallbackImg) this.fallbackImg.src = this.getWebpUrl(this.action);
        return this;
      }
      this.render();
      const idleVid = this._ensureVideo(this.action);
      await this._waitVideoReady(idleVid);
      this._armDecodedFrame(this.action, idleVid);
      try { await idleVid.play(); } catch (_) {}
      this.render();
      // Warm remaining 9 actions in background for instant zero-latency switching
      setTimeout(() => {
        for (const item of this.catalog) {
          if (item.id !== this.action) this._ensureVideo(item.id);
        }
      }, 250);
      return this;
    }

    setSpeed(spd) {
      this.speed = clamp(Number(spd) || 1.0, 0.4, 2.0);
      for (const k in this.videos) {
        if (Object.prototype.hasOwnProperty.call(this.videos, k)) {
          try { this.videos[k].playbackRate = this.speed; } catch (_) {}
        }
      }
    }

    setSwitchMode(mode) {
      this.switchMode = mode || 'smart';
    }

    setFacing(dir) {
      this.facingTarget = dir < 0 ? -1 : 1;
      if (this.fallbackImg) {
        this.fallbackImg.style.transform = `scaleX(${this.facingTarget})`;
      }
    }

    setAction(nextAction, opts) {
      if (!this.catalog.some((a) => a.id === nextAction)) return;
      const immediate = Boolean(opts && opts.immediate);
      if (nextAction === this.action && !this.pendingAction && !immediate) return;

      if (!this.useVp9) {
        this.action = nextAction;
        this.pendingAction = null;
        if (this.fallbackImg) {
          this.fallbackImg.src = this.getWebpUrl(nextAction);
        }
        return;
      }

      const nextVid = this._ensureVideo(nextAction);
      const curVid = this.videos[this.action];

      const executeSwitch = () => {
        if (immediate || this.switchMode === 'instant') {
          this._commitSwitch(nextAction, 0.01);
          return;
        }
        // Wait cleanly for the exact Start==End neutral seam when in 'seam' mode or near end of loop!
        const dur = (curVid && isFinite(curVid.duration) && curVid.duration > 0.4) ? curVid.duration : 2.96;
        const curT = curVid ? curVid.currentTime : 0;
        const nearEnd = curT >= dur - 0.60;
        const nearStart = curT <= 0.14;

        if (nearStart) {
          this._commitSwitch(nextAction, 0.10, true);
          return;
        }
        if (this.switchMode === 'seam' || nearEnd) {
          this.pendingAction = nextAction;
          this.waitingForSeam = true;
          return;
        }
        // Mid-action responsive switch: stage nextVid at t=0 and opaque-base blend once non-seeking
        this._commitSwitch(nextAction, this.blendDuration, false);
      };

      if (nextVid.readyState >= 2) {
        this.loadingAction = null;
        executeSwitch();
      } else {
        this.loadingAction = nextAction;
        this.pendingAction = nextAction;
        this._waitVideoReady(nextVid).then(() => {
          if (this.loadingAction !== nextAction) return;
          this.loadingAction = null;
          executeSwitch();
        });
      }
    }

    _commitSwitch(nextAction, blendSec, isSeam) {
      const nextVid = this._ensureVideo(nextAction);
      nextVid.playbackRate = this.speed;
      this.decodedReady[nextAction] = false;
      try {
        if (nextVid.readyState >= 1 && (nextVid.currentTime > 0.04 || nextVid.ended)) {
          nextVid.currentTime = 0;
        }
      } catch (_) {}
      this._armDecodedFrame(nextAction, nextVid);
      if (!this.paused) {
        nextVid.play().catch(() => {});
      }
      // Stage switch — NEVER swap canvas until requestVideoFrameCallback confirms live GPU frame!
      this.staging = {
        action: nextAction,
        blendSec: blendSec,
        isSeam: Boolean(isSeam),
        startedAt: performance.now()
      };
      this.pendingAction = null;
      this.waitingForSeam = false;
    }

    _finalizeStagedSwitch() {
      if (!this.staging) return;
      const st = this.staging;
      const v = this.videos[st.action];
      const waited = performance.now() - st.startedAt;
      const ready = Boolean(
        v && !v.seeking && v.videoWidth > 0 && (this.decodedReady[st.action] || (v.readyState >= 3 && v.currentTime >= 0.01 && waited > 90))
      );
      const fallback = Boolean(
        v && v.readyState >= 2 && !v.seeking && v.videoWidth > 0 && waited > 260
      );
      if (!ready && !fallback) return;

      const prevAction = this.action;
      this.staging = null;
      if (prevAction !== st.action && st.blendSec > 0.02 && this.videos[prevAction]) {
        this.fadeFromAction = prevAction;
        this.fadeIsSeam = st.isSeam;
        this.fadeDuration = st.blendSec;
        this.fadeT = 0;
      } else {
        this._pauseUnused(st.action, null);
        this.fadeFromAction = null;
        this.fadeT = 1;
      }
      this.action = st.action;
      if (this.onActionChange) {
        try { this.onActionChange(this.action); } catch (_) {}
      }
    }

    _pauseUnused(keepA, keepB) {
      for (const k in this.videos) {
        if (!Object.prototype.hasOwnProperty.call(this.videos, k)) continue;
        if (k !== keepA && k !== keepB && (!this.staging || k !== this.staging.action)) {
          try {
            this.videos[k].pause();
            if (this.videos[k].readyState >= 1 && this.videos[k].currentTime > 0.02) {
              this.videos[k].currentTime = 0;
            }
          } catch (_) {}
        }
      }
    }

    getStatusText() {
      if (!this.useVp9) return `24fps WebP · ${this.action.toUpperCase()}`;
      if (this.loadingAction) return `LOAD ${this.loadingAction.toUpperCase()}...`;
      if (this.waitingForSeam && this.pendingAction) return `SEAM SYNC → ${this.pendingAction.toUpperCase()}`;
      if (this.fadeT < 1) return `BLEND ${Math.round(this.fadeT * 100)}%`;
      const v = this.videos[this.action];
      if (v && isFinite(v.duration) && v.duration > 0) {
        const frame = Math.min(71, Math.floor(v.currentTime * 24) + 1);
        return `24fps · F${frame}/71`;
      }
      return '24fps VP9';
    }

    start() {
      this.paused = false;
      if (!this.useVp9) return;
      const v = this.videos[this.action];
      if (v) {
        v.playbackRate = this.speed;
        v.play().catch(() => {});
      }
      if (this.rafId) return;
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
      for (const k in this.videos) {
        if (Object.prototype.hasOwnProperty.call(this.videos, k)) {
          try { this.videos[k].pause(); } catch (_) {}
        }
      }
    }

    update(dt) {
      // Video-clock-driven auto-tour: queue next action cleanly right before the exact F68-F70 neutral seam!
      if (this.autoTour && !this.waitingForSeam && !this.pendingAction && !this.staging && this.fadeT >= 1 && this.catalog.length > 1) {
        const curVid = this.videos[this.action];
        if (curVid && isFinite(curVid.duration) && curVid.duration > 1.0) {
          const rem = curVid.duration - curVid.currentTime;
          if (rem <= 0.10) {
            const curIdx = Math.max(0, this.catalog.findIndex((a) => a.id === this.action));
            const nextId = this.catalog[(curIdx + 1) % this.catalog.length].id;
            this._commitSwitch(nextId, 0.10, true);
          }
        }
      }

      if (this.waitingForSeam && this.pendingAction) {
        const curVid = this.videos[this.action];
        if (!curVid || !isFinite(curVid.duration) || curVid.duration <= 0) {
          this._commitSwitch(this.pendingAction, 0.10, true);
        } else {
          const rem = curVid.duration - curVid.currentTime;
          if (rem <= 0.10 || curVid.currentTime <= 0.05) {
            this._commitSwitch(this.pendingAction, 0.10, true);
          }
        }
      }

      if (this.staging) {
        this._finalizeStagedSwitch();
      }

      if (this.fadeT < 1) {
        const dur = Math.max(0.05, this.fadeDuration || this.blendDuration);
        this.fadeT = Math.min(1, this.fadeT + dt / dur);
        if (this.fadeT >= 1) {
          this._pauseUnused(this.action, null);
          this.fadeFromAction = null;
        }
      }

      // Smooth 2.5D horizontal turn
      const turnRate = Math.min(1, dt * 13);
      this.facingCur = lerp(this.facingCur, this.facingTarget, turnRate);
      if (Math.abs(this.facingCur - this.facingTarget) < 0.005) this.facingCur = this.facingTarget;
    }

    _drawMedia(ctx, source, alpha, compositeOp) {
      if (!source || alpha <= 0.005) return;
      const sw = source.videoWidth || source.naturalWidth || this.frameW;
      const sh = source.videoHeight || source.naturalHeight || this.frameH;
      if (!sw || !sh) return;

      const cw = this.canvas.width;
      const ch = this.canvas.height;
      const scale = Math.min((cw * 0.96) / sw, (ch * 0.97) / sh);
      const dw = sw * scale;
      const dh = sh * scale;

      ctx.save();
      if (compositeOp) ctx.globalCompositeOperation = compositeOp;
      ctx.globalAlpha *= alpha;
      ctx.translate(cw / 2, ch * 0.985);
      ctx.scale(this.facingCur, 1);
      ctx.drawImage(source, -dw / 2, -dh, dw, dh);
      ctx.restore();
    }

    render() {
      if (!this.useVp9) return;
      const ctx = this.ctx;
      ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

      const curVid = this.videos[this.action];
      const curSource = (curVid && this.decodedReady[this.action] && curVid.videoWidth > 0) ? curVid : this.neutralImg;

      if (this.fadeT < 1 && this.fadeFromAction) {
        const fromVid = this.videos[this.fadeFromAction];
        const fromSource = (fromVid && this.decodedReady[this.fadeFromAction] && fromVid.videoWidth > 0) ? fromVid : this.neutralImg;
        const t = smoothstep(this.fadeT);
        // Mathematically exact Porter-Duff linear mix:
        //   Pass 1 (source-over): alpha = (1 - t)
        //   Pass 2 (lighter):     alpha = t
        //   => A_out = (1-t)*A_from + t*A_cur  (interior 1.000 -> 1.000, edge 0.500 -> 0.500!)
        //   Zero alpha dip, zero darkening, zero outline swell, zero end-of-blend pop!
        this._drawMedia(ctx, fromSource, 1 - t, 'source-over');
        this._drawMedia(ctx, curSource, t, 'lighter');
      } else {
        this._drawMedia(ctx, curSource, 1, 'source-over');
      }

      // Draw floor shadow BEHIND mascot using destination-over so 'lighter' never touches the shadow
      if (this.showShadow) {
        ctx.save();
        ctx.globalCompositeOperation = 'destination-over';
        ctx.fillStyle = 'rgba(0, 0, 0, 0.24)';
        ctx.beginPath();
        ctx.ellipse(this.canvas.width / 2, this.canvas.height * 0.915, this.canvas.width * 0.145, this.canvas.height * 0.015, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    }
  }

  ShopLandMascot.ACTION_CATALOG = ACTION_CATALOG;
  ShopLandMascot.supportsVp9Alpha = detectVp9AlphaSupport;

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = ShopLandMascot;
  } else {
    global.ShopLandMascot = ShopLandMascot;
  }
})(typeof window !== 'undefined' ? window : globalThis);
