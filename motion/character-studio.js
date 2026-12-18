/**
 * ShopLand AI Single-Character Motion Studio v3.1 Controller
 * Powers dedicated standalone pages for Lala AI (#63) and Olala AI (#60).
 */
(function () {
  'use strict';

  const cfg = window.SHOPLAND_STUDIO_CONFIG;
  if (!cfg || !window.ShopLandMascot) return;

  const CHAR_ID = cfg.character; // 'lala_63' | 'olala_60' | 'chibi_sellme'
  const IS_LALA = CHAR_ID === 'lala_63';
  const IS_CHIBI = CHAR_ID === 'chibi_sellme';
  const ACCENT = IS_LALA ? 'indigo' : IS_CHIBI ? 'amber' : 'emerald';
  const ASSETS_PREFIX = cfg.assetsPrefix || './motion/';
  const CACHE_BUST = '?v=5';

  const THEME = {
    indigo: {
      badge: 'bg-indigo-600 text-white',
      accentText: 'text-indigo-300',
      bannerBox: 'border-indigo-500/30 bg-indigo-950/25 text-indigo-200',
      bannerBadge: 'bg-indigo-600/30 border-indigo-400/40 text-indigo-200',
      activeBtn: 'bg-indigo-600 text-white border-indigo-400 shadow-lg shadow-indigo-950/50',
      tabActive: 'bg-indigo-600 text-white border-indigo-500',
      pillActive: 'bg-indigo-600 text-white',
      primaryBtn: 'bg-indigo-600 text-white border-indigo-500 hover:bg-indigo-500',
      qaBtn: 'border-indigo-500/40 bg-indigo-950/40 text-indigo-200 hover:bg-indigo-900/50',
      cardHover: 'hover:border-indigo-400 hover:bg-zinc-800/80',
      dlPrimary: 'bg-indigo-600 text-white hover:bg-indigo-500',
      bubbleHex: '#818cf8'
    },
    emerald: {
      badge: 'bg-emerald-600 text-white',
      accentText: 'text-emerald-300',
      bannerBox: 'border-emerald-500/30 bg-emerald-950/25 text-emerald-200',
      bannerBadge: 'bg-emerald-600/30 border-emerald-400/40 text-emerald-200',
      activeBtn: 'bg-emerald-600 text-white border-emerald-400 shadow-lg shadow-emerald-950/50',
      tabActive: 'bg-emerald-600 text-white border-emerald-500',
      pillActive: 'bg-emerald-600 text-white',
      primaryBtn: 'bg-emerald-600 text-white border-emerald-500 hover:bg-emerald-500',
      qaBtn: 'border-emerald-500/40 bg-emerald-950/40 text-emerald-200 hover:bg-emerald-900/50',
      cardHover: 'hover:border-emerald-400 hover:bg-zinc-800/80',
      dlPrimary: 'bg-emerald-600 text-white hover:bg-emerald-500',
      bubbleHex: '#34d399'
    },
    amber: {
      badge: 'bg-amber-600 text-white',
      accentText: 'text-amber-300',
      bannerBox: 'border-amber-500/35 bg-amber-950/30 text-amber-200',
      bannerBadge: 'bg-amber-600/30 border-amber-400/40 text-amber-200',
      activeBtn: 'bg-amber-600 text-white border-amber-400 shadow-lg shadow-amber-950/50',
      tabActive: 'bg-amber-600 text-white border-amber-500',
      pillActive: 'bg-amber-600 text-white',
      primaryBtn: 'bg-amber-600 text-white border-amber-500 hover:bg-amber-500',
      qaBtn: 'border-amber-500/40 bg-amber-950/40 text-amber-200 hover:bg-amber-900/50',
      cardHover: 'hover:border-amber-400 hover:bg-zinc-800/80',
      dlPrimary: 'bg-amber-600 text-white hover:bg-amber-500',
      bubbleHex: '#fbbf24'
    }
  };
  const TH = THEME[ACCENT];

  const CHAR_I18N = {
    lala_63: {
      zh: {
        pageTitle: 'Lala AI #63 — 24fps 透明動畫專屬工作台 (全部 10 支動作)',
        title: 'Lala AI（#63）24fps 透明動畫專屬工作台',
        subtitle: '買家購物＆LINE 客服 · 防詐阻擋 · 古董估價 · B2B 混箱批發教練｜全部 10 支 Google Flow 24fps 無縫透明影片',
        role: '買家購物＆LINE 客服 · 防詐阻擋 · 古董估價 · B2B 混箱批發教練',
        bannerText: '<b>Lala AI #63 獨立專屬動畫頁：</b>完整收錄 Lala 全部 <b>10 支 Google Flow 真 24fps 透明影片</b>（71 幀 · 480×640 · VP9 Alpha <code class="px-1 py-0.5 rounded bg-black/30 font-mono text-[11px]">.webm</code> ＋ 24fps 透明 <code class="px-1 py-0.5 rounded bg-black/30 font-mono text-[11px]">.webp</code>），首尾幀完全鎖定，單支循環零接縫、任意切換零 Pop！',
        bannerBadge: 'LALA #63 · 10 支 24fps 真影片',
        tabLab: '🎬 Lala 全部 10 支動畫測試台',
        tabSandbox: '🌐 ShopLand 買家商城跑動模擬',
        tabLoops: '📦 全部 10 支 Lala 影片下載',
        panelHeading: '全部 10 支 Lala 動畫',
        panelHint: '鍵盤 1–0 或 ← / → 快速切換',
        sbTitle: '🌐 點擊下方任意 ShopLand 買家情境卡 — 看 Lala 24fps 真影片自然走／跑過去並無縫切換動作！',
        sbSub: 'Chrome / Edge / Firefox 原生硬解透明 VP9 .webm，Safari / iOS 自動無縫降級 24fps 透明 .webp',
        sbSite: 'ShopLand Mall — AI 買家購物＆古董鑑賞',
        sbDefaultMsg: '點擊上方任意買家情境卡，看 Lala 以 24fps 真影片平順走過去無縫切換動作！',
        dlHeading: '📦 Lala AI #63 完整可上架透明影片包（10 支 VP9 Alpha .webm ＋ 10 支 24fps 透明 .webp）',
        dlSub: '統一 480×640 裁切座標（71 幀 @ 24fps，2.96 秒無縫循環），另附純黑底 #09090b QA 驗收總表。',
        loopHeading: '🟣 Lala AI（#63）10 支 24fps 透明無縫影片',
        dlHubBtn: '⬇️ Lala 基準圖 (.png)',
        dlQaBtn: '🔍 Lala 黑底 QA 總表',
        siblingLabel: '切換至另一角色專屬頁：',
        siblingCta: '🟢 前往 Olala AI #60 專屬動畫頁（10 支動作）→'
      },
      en: {
        pageTitle: 'Lala AI #63 — 24fps Transparent Motion Studio (All 10 Animations)',
        title: 'Lala AI (#63) 24fps Transparent Motion Studio',
        subtitle: 'Web & LINE Personal Shopper · Anti-Scam Shield · Antique Appraiser · B2B Deal Coach | All 10 Google Flow 24fps Loops',
        role: 'Web & LINE Personal Shopper · Anti-Scam Shield · Antique Appraiser · B2B Deal Coach',
        bannerText: '<b>Dedicated Lala AI #63 Page:</b> All <b>10 real Google Flow 24fps transparent video loops</b> (71 frames · 480×640 · VP9 Alpha <code class="px-1 py-0.5 rounded bg-black/30 font-mono text-[11px]">.webm</code> + 24fps <code class="px-1 py-0.5 rounded bg-black/30 font-mono text-[11px]">.webp</code>) with pixel-identical Start == End anchors for spotless zero-pop playback and switching.',
        bannerBadge: 'LALA #63 · 10 × 24FPS LOOPS',
        tabLab: '🎬 All 10 Lala Animations Lab',
        tabSandbox: '🌐 ShopLand Mall Live Sandbox',
        tabLoops: '📦 Download All 10 Lala Videos',
        panelHeading: 'All 10 Lala Animations',
        panelHint: 'Keys 1–0 or ← / → to switch',
        sbTitle: '🌐 Click any ShopLand buyer scenario — watch Lala walk or sprint over seamlessly in 24fps transparent video!',
        sbSub: 'Native VP9 Alpha .webm on Chrome/Edge/Firefox with automatic 24fps transparent .webp fallback on Safari/iOS',
        sbSite: 'ShopLand Mall — AI Shopping & Antique Appraisal',
        sbDefaultMsg: 'Click any scenario card above to watch Lala move and switch actions smoothly in 24fps!',
        dlHeading: '📦 Lala AI #63 Production Video Pack (10 VP9 Alpha .webm + 10 24fps Transparent .webp)',
        dlSub: 'Unified 480×640 framing (71 frames @ 24fps, 2.96s seamless loops) plus decoded-WebM #09090b QA proof sheet.',
        loopHeading: '🟣 Lala AI (#63) — All 10 True 24fps Transparent Video Loops',
        dlHubBtn: '⬇️ Lala Neutral (.png)',
        dlQaBtn: '🔍 Lala Black-BG QA',
        siblingLabel: 'Open the companion mascot page:',
        siblingCta: '🟢 Open Olala AI #60 Dedicated Page (10 Animations) →'
      }
    },
    olala_60: {
      zh: {
        pageTitle: 'Olala AI #60 — 24fps 透明動畫專屬工作台 (全部 10 支動作)',
        title: 'Olala AI（#60）24fps 透明動畫專屬工作台',
        subtitle: '60 秒極速開店 · PDF 型錄自動建檔 · 三階批發定價 · 一鍵換膚店面設計｜全部 10 支 Google Flow 24fps 無縫透明影片',
        role: '60 秒極速開店 · PDF 型錄自動建檔 · 三階批發定價 · 一鍵換膚店面設計',
        bannerText: '<b>Olala AI #60 獨立專屬動畫頁：</b>完整收錄 Olala 全部 <b>10 支 Google Flow 真 24fps 透明影片</b>（71 幀 · 480×640 · VP9 Alpha <code class="px-1 py-0.5 rounded bg-black/30 font-mono text-[11px]">.webm</code> ＋ 24fps 透明 <code class="px-1 py-0.5 rounded bg-black/30 font-mono text-[11px]">.webp</code>），首尾幀完全鎖定，單支循環零接縫、任意切換零 Pop！',
        bannerBadge: 'OLALA #60 · 10 支 24fps 真影片',
        tabLab: '🎬 Olala 全部 10 支動畫測試台',
        tabSandbox: '🌐 ShopLand 賣家中心跑動模擬',
        tabLoops: '📦 全部 10 支 Olala 影片下載',
        panelHeading: '全部 10 支 Olala 動畫',
        panelHint: '鍵盤 1–0 或 ← / → 快速切換',
        sbTitle: '🌐 點擊下方任意 ShopLand 賣家情境卡 — 看 Olala 24fps 真影片自然走／跑過去並無縫切換動作！',
        sbSub: 'Chrome / Edge / Firefox 原生硬解透明 VP9 .webm，Safari / iOS 自動無縫降級 24fps 透明 .webp',
        sbSite: 'ShopLand Seller Center — 60 秒極速開店',
        sbDefaultMsg: '點擊上方任意賣家情境卡，看 Olala 以 24fps 真影片平順走過去無縫切換動作！',
        dlHeading: '📦 Olala AI #60 完整可上架透明影片包（10 支 VP9 Alpha .webm ＋ 10 支 24fps 透明 .webp）',
        dlSub: '統一 480×640 裁切座標（71 幀 @ 24fps，2.96 秒無縫循環），另附純黑底 #09090b QA 驗收總表。',
        loopHeading: '🟢 Olala AI（#60）10 支 24fps 透明無縫影片',
        dlHubBtn: '⬇️ Olala 基準圖 (.png)',
        dlQaBtn: '🔍 Olala 黑底 QA 總表',
        siblingLabel: '切換至另一角色專屬頁：',
        siblingCta: '🟣 前往 Lala AI #63 專屬動畫頁（10 支動作）→'
      },
      en: {
        pageTitle: 'Olala AI #60 — 24fps Transparent Motion Studio (All 10 Animations)',
        title: 'Olala AI (#60) 24fps Transparent Motion Studio',
        subtitle: 'Under-60s Store Setup · PDF Catalog Builder · 3-Tier B2B Pricing · 1-Click Storefront Themes | All 10 Google Flow 24fps Loops',
        role: 'Under-60s Store Setup · PDF Catalog Builder · 3-Tier B2B Pricing · 1-Click Storefront Themes',
        bannerText: '<b>Dedicated Olala AI #60 Page:</b> All <b>10 real Google Flow 24fps transparent video loops</b> (71 frames · 480×640 · VP9 Alpha <code class="px-1 py-0.5 rounded bg-black/30 font-mono text-[11px]">.webm</code> + 24fps <code class="px-1 py-0.5 rounded bg-black/30 font-mono text-[11px]">.webp</code>) with pixel-identical Start == End anchors for spotless zero-pop playback and switching.',
        bannerBadge: 'OLALA #60 · 10 × 24FPS LOOPS',
        tabLab: '🎬 All 10 Olala Animations Lab',
        tabSandbox: '🌐 Seller Center Live Sandbox',
        tabLoops: '📦 Download All 10 Olala Videos',
        panelHeading: 'All 10 Olala Animations',
        panelHint: 'Keys 1–0 or ← / → to switch',
        sbTitle: '🌐 Click any ShopLand seller scenario — watch Olala walk or sprint over seamlessly in 24fps transparent video!',
        sbSub: 'Native VP9 Alpha .webm on Chrome/Edge/Firefox with automatic 24fps transparent .webp fallback on Safari/iOS',
        sbSite: 'ShopLand Seller Center — 60-Sec Store Setup',
        sbDefaultMsg: 'Click any scenario card above to watch Olala move and switch actions smoothly in 24fps!',
        dlHeading: '📦 Olala AI #60 Production Video Pack (10 VP9 Alpha .webm + 10 24fps Transparent .webp)',
        dlSub: 'Unified 480×640 framing (71 frames @ 24fps, 2.96s seamless loops) plus decoded-WebM #09090b QA proof sheet.',
        loopHeading: '🟢 Olala AI (#60) — All 10 True 24fps Transparent Video Loops',
        dlHubBtn: '⬇️ Olala Neutral (.png)',
        dlQaBtn: '🔍 Olala Black-BG QA',
        siblingLabel: 'Open the companion mascot page:',
        siblingCta: '🟣 Open Lala AI #63 Dedicated Page (10 Animations) →'
      }
    },
    chibi_sellme: {
      zh: {
        pageTitle: 'Chibi AI（Sell Me）— 24fps 透明動畫專屬工作台 (全部 10 支動作＋靜態圖庫)',
        title: 'Chibi AI（Sell Me）24fps 透明動畫專屬工作台',
        subtitle: 'Sell Me 社交電商＆短影音 AI 製作人 · 直播帶貨 · 開箱吃播 · 爆款腳本｜全部 10 支 Google Flow 24fps 無縫透明影片',
        role: 'Sell Me 社交電商＆爆款創作者 AI 助手 · 直播閃購 · 短影音 Vibes · B2C＋B2B 帶貨教練',
        bannerText: '<b>Chibi AI（Sell Me）獨立專屬動畫頁：</b>完整升級為 <b>10 支 Google Flow Omni 1.2 Flash 真 24fps 透明影片</b>（71 幀 · 480×640 · VP9 Alpha <code class="px-1 py-0.5 rounded bg-black/30 font-mono text-[11px]">.webm</code> ＋ 24fps 透明 <code class="px-1 py-0.5 rounded bg-black/30 font-mono text-[11px]">.webp</code>），與 Lala #63 / Olala #60 同等級零接縫規格，並完整收錄全部 Chibi 透明靜態圖、設定表與雙底色 QA 總表！',
        bannerBadge: 'CHIBI SELL ME · 10 支 24fps 真影片＋完整圖庫',
        tabLab: '🎬 Chibi 全部 10 支動畫測試台',
        tabSandbox: '🌐 Sell Me 創作者直播跑動模擬',
        tabLoops: '📦 全部 10 支影片＋靜態圖下載',
        panelHeading: '全部 10 支 Chibi 動畫',
        panelHint: '鍵盤 1–0 或 ← / → 快速切換',
        sbTitle: '🌐 點擊下方任意 Sell Me 創作者情境卡 — 看 Chibi 24fps 真影片跑過去並無縫切換動作！',
        sbSub: 'Chrome / Edge / Firefox 原生硬解透明 VP9 .webm，Safari / iOS 自動無縫降級 24fps 透明 .webp',
        sbSite: 'Sell Me — 泰國直播帶貨＆短影音社交電商',
        sbDefaultMsg: '點擊上方任意 Sell Me 情境卡，看 Chibi 以 24fps 真影片跑過去無縫切換爆款動作！',
        dlHeading: '📦 Chibi AI（Sell Me）完整透明影片與靜態圖包（10 支 .webm ＋ 10 支 .webp ＋ 全部靜態圖與設定表）',
        dlSub: '統一 480×640 裁切座標（71 幀 @ 24fps，2.96 秒無縫循環），另附白蘭地暖棕 #8D460E 與純黑 #09090b 雙 QA 驗收總表。',
        loopHeading: '🟠 Chibi AI（Sell Me）10 支 24fps 透明無縫影片',
        dlHubBtn: '⬇️ Chibi 基準圖 (.png)',
        dlQaBtn: '🔍 Chibi 暖棕/黑底 QA',
        siblingLabel: '切換至其他角色專屬頁：',
        siblingCta: '🟣 前往 Lala AI #63 專屬動畫頁（10 支動作）→'
      },
      en: {
        pageTitle: 'Chibi AI (Sell Me) — 24fps Transparent Motion Studio (All 10 Animations & Stills)',
        title: 'Chibi AI (Sell Me) 24fps Transparent Motion Studio',
        subtitle: 'Sell Me Social Commerce & Viral Creator Producer · LIVE Drops · Unboxing & Mukbang | All 10 Google Flow 24fps Loops',
        role: 'Sell Me Viral Creator AI Producer · Thai LIVE Flash Drops · Vibes Short Video · B2C + B2B Commerce',
        bannerText: '<b>Dedicated Chibi AI (Sell Me) Page:</b> Upgraded to <b>10 real Google Flow Omni 1.2 Flash 24fps transparent video loops</b> (71 frames · 480×640 · VP9 Alpha <code class="px-1 py-0.5 rounded bg-black/30 font-mono text-[11px]">.webm</code> + 24fps <code class="px-1 py-0.5 rounded bg-black/30 font-mono text-[11px]">.webp</code>) matching Lala #63 &amp; Olala #60 zero-pop quality, plus all Chibi pose stills, sprite sheets &amp; Cognac/Black QA proofs!',
        bannerBadge: 'CHIBI SELL ME · 10 × 24FPS LOOPS + FULL STILLS',
        tabLab: '🎬 All 10 Chibi Animations Lab',
        tabSandbox: '🌐 Sell Me Creator Live Sandbox',
        tabLoops: '📦 Download All 10 Videos & Stills',
        panelHeading: 'All 10 Chibi Animations',
        panelHint: 'Keys 1–0 or ← / → to switch',
        sbTitle: '🌐 Click any Sell Me creator scenario — watch Chibi sprint over seamlessly in 24fps transparent video!',
        sbSub: 'Native VP9 Alpha .webm on Chrome/Edge/Firefox with automatic 24fps transparent .webp fallback on Safari/iOS',
        sbSite: 'Sell Me — Thai LIVE Shopping & Viral Vibes Commerce',
        sbDefaultMsg: 'Click any scenario card above to watch Chibi sprint over and switch viral actions smoothly in 24fps!',
        dlHeading: '📦 Chibi AI (Sell Me) Production Video & Stills Pack (10 VP9 .webm + 10 24fps .webp + All Stills & Sheets)',
        dlSub: 'Unified 480×640 framing (71 frames @ 24fps, 2.96s seamless loops) plus decoded Cognac #8D460E & Black #09090b QA proofs.',
        loopHeading: '🟠 Chibi AI (Sell Me) — All 10 True 24fps Transparent Video Loops',
        dlHubBtn: '⬇️ Chibi Neutral (.png)',
        dlQaBtn: '🔍 Chibi QA Proof',
        siblingLabel: 'Open companion mascot pages:',
        siblingCta: '🟣 Open Lala AI #63 Dedicated Page (10 Animations) →'
      }
    }
  };

  const COMMON_I18N = {
    zh: {
      navPicker: '← 143 選角庫',
      navHub: '🎬 3角色入口',
      navLala: '🟣 Lala #63',
      navOlala: '🟢 Olala #60',
      navChibi: '🟠 Chibi (Sell Me)',
      tourOff: '▶ 依序連播 1→10',
      tourOn: '⏹ 停止依序連播',
      stressOff: '🔥 隨機換動作壓測',
      stressOn: '⏹ 隨機壓測中 (3.0s)',
      modeSmart: '⚡ 切換：智能平滑',
      modeSeam: '🔗 切換：嚴格尾幀 0% Pop',
      btnPause: '⏸ 暫停',
      btnPlay: '▶ 播放',
      flipBtn: '↔ 平滑轉身',
      speedLabel: '速度',
      bgBlack: '純黑',
      bgCognac: '暖棕',
      bgChecker: '透明格',
      bgWhite: '純白',
      prevBtn: '◀ 上一支',
      nextBtn: '下一支 ▶',
      curDlLabel: '下載目前動作：',
      dlEngineBtn: '⬇️ v3 引擎 (.js)',
      btnDlWebm: '⬇️ .webm',
      btnDlWebp: '⬇️ .webp',
      btnPreviewInLab: '▶ 測試'
    },
    en: {
      navPicker: '← 143 Picker',
      navHub: '🎬 Split Hub',
      navLala: '🟣 Lala #63',
      navOlala: '🟢 Olala #60',
      navChibi: '🟠 Chibi',
      tourOff: '▶ Auto-Play 1→10',
      tourOn: '⏹ Stop 1→10 Tour',
      stressOff: '🔥 Random Stress Test',
      stressOn: '⏹ Stress Testing (3.0s)',
      modeSmart: '⚡ Switch: Smart Blend',
      modeSeam: '🔗 Switch: Strict 0% Pop Seam',
      btnPause: '⏸ Pause',
      btnPlay: '▶ Play',
      flipBtn: '↔ Smooth Turn',
      speedLabel: 'Speed',
      bgBlack: 'Black',
      bgCognac: 'Cognac',
      bgChecker: 'Alpha',
      bgWhite: 'White',
      prevBtn: '◀ Prev',
      nextBtn: 'Next ▶',
      curDlLabel: 'Current loop:',
      dlEngineBtn: '⬇️ v3 Engine (.js)',
      btnDlWebm: '⬇️ .webm',
      btnDlWebp: '⬇️ .webp',
      btnPreviewInLab: '▶ Lab'
    }
  };

  const SANDBOX_SCENARIOS = {
    lala_63: [
      { targetX: 8,  move: 'walk', action: 'wave',      zh: '👋 進站歡迎',     en: '👋 Welcome',       msgZh: '嗨！歡迎來 ShopLand，告訴我你想找什麼風格，我馬上幫你挑！', msgEn: 'Hi! Tell me what style or occasion you are shopping for!' },
      { targetX: 40, move: 'walk', action: 'think',     zh: '🔍 AI 托腮比價',  en: '🔍 AI Search',    msgZh: '讓我想一下⋯正在比對全站正品與 LINE 專屬價！',               msgEn: 'Let me think... comparing authentic SKUs & instant prices!' },
      { targetX: 68, move: 'run',  action: 'shield',    zh: '🛡️ 阻擋假貨',     en: '🛡️ Scam Blocker', msgZh: '已啟動 Entrupy AI 防詐金盾，這家是 100% 認證正品！',         msgEn: 'Entrupy AI buyer protection active — 100% verified authentic!' },
      { targetX: 14, move: 'walk', action: 'appraise',  zh: '🔎 放大鏡鑑定',   en: '🔎 Appraise',     msgZh: '拍張照片給我，我幫你鑑定古董估價並開啟精品競標！',           msgEn: 'Snap a photo — I will appraise value & open live bidding!' },
      { targetX: 44, move: 'run',  action: 'celebrate', zh: '🛍️ 提袋慶祝省錢', en: '🛍️ B2B Savings',  msgZh: '太棒了！混搭達 5 箱解鎖 Tier 2 批發價，現省 40%！',          msgEn: 'Awesome! Mix & match unlocked Tier 2 wholesale — 40% off!' },
      { targetX: 68, move: 'walk', action: 'point',     zh: '👉 一鍵結帳',     en: '👉 PromptPay',    msgZh: '點這邊 1-Tap PromptPay QR，免跳頁直接安全結帳！',            msgEn: 'Tap right here for 1-tap PromptPay QR instant checkout!' }
    ],
    olala_60: [
      { targetX: 8,  move: 'run',  action: 'upload',   zh: '📄 丟 PDF 建檔',  en: '📄 Drop Brochure', msgZh: '把型錄或商品照拖進來，我幫你一筆筆自動建好中英文商品頁！',   msgEn: 'Drop your PDF or photo — I auto-build every TH/EN listing!' },
      { targetX: 40, move: 'walk', action: 'ok_wink',  zh: '😉 Shadow KYC',   en: '😉 Shadow KYC',    msgZh: 'LINE 一鍵登入就能開賣，DBD 與 FDA 審核交給我悄悄搞定！',     msgEn: '1-tap LINE sign-in to sell now — I handle KYC in background!' },
      { targetX: 68, move: 'walk', action: 'pricing',  zh: '📈 三階批發定價', en: '📈 B2B Pricing',   msgZh: '看這張成長圖！已幫你算好零售與 3 階批發毛利和箱重物流！',    msgEn: 'Look at that growth! 3-tier wholesale pricing & courier ready!' },
      { targetX: 14, move: 'walk', action: 'design',   zh: '🎨 一鍵換膚店面', en: '🎨 Store Themes',  msgZh: '精品風、咖啡廳風或動漫風？畫筆一點馬上幫你的小店換新裝！',   msgEn: 'Luxury, Café, or Anime? One brush tap updates your store!' },
      { targetX: 44, move: 'walk', action: 'talk',     zh: '🎧 耳麥 GTM 指導',en: '🎧 GTM Advisor',   msgZh: '根據市場熱搜 Top 10 數據，建議先從混箱體驗組切入新加坡買家！',msgEn: 'Based on Top 10 search trends, launch mix-cartons for ASEAN!' },
      { targetX: 68, move: 'run',  action: 'launch',   zh: '🚀 60秒商店上線', en: '🚀 Live in 60s!',  msgZh: '不到 60 秒商店正式開張！火箭升空迎接零售與 B2B 批發大單！',  msgEn: 'Store is LIVE in under 60 seconds! Ready for B2B orders!' }
    ],
    chibi_sellme: [
      { targetX: 8,  move: 'run', action: 'filming',   zh: '🎬 環燈自拍拍片', en: '🎬 Ring-Light Reel', msgZh: '補光燈就位！3 秒爆款開場白已寫好，準備開拍 Sell Me 短影音！', msgEn: 'Ring light ready! 3-sec viral hook locked — rolling Vibes reel!' },
      { targetX: 40, move: 'run', action: 'live',      zh: '📡 泰國直播帶貨', en: '📡 Thai LIVE Drop',  msgZh: '泰國網紅直播開播中！限時閃購價立省 27%，點購物袋立刻搶！',     msgEn: 'Thai influencer LIVE is ON AIR! Flash-drop price active — tap bag!' },
      { targetX: 68, move: 'run', action: 'unbox',     zh: '🎁 驚喜開箱測評', en: '🎁 Viral Unbox',     msgZh: '開箱星光閃耀！已自動掛上創作者分潤商品卡，觀眾一鍵下單！',     msgEn: 'Unboxing magic! Affiliate SKU tagged — viewers buy in 1 tap!' },
      { targetX: 14, move: 'run', action: 'mukbang',   zh: '🍜 起司拉麵吃播', en: '🍜 Ramen Mukbang',   msgZh: '香濃起司拉麵熱騰騰開吃！B2C 單包嚐鮮、B2B 整箱批發同步熱賣！', msgEn: 'Steaming cheese ramen live! Retail singles & B2B cartons flying!' },
      { targetX: 44, move: 'run', action: 'ideas',     zh: '💡 爆紅腳本靈感', en: '💡 Viral AI Hook',   msgZh: '靈感燈泡亮了！這支 15 秒反轉腳本最容易衝上 Going Viral 榜首！', msgEn: 'Eureka! This 15-sec hook script is built to hit #1 Going Viral!' },
      { targetX: 68, move: 'run', action: 'megaphone', zh: '📣 閃購大聲公衝單',en: '📣 Flash-Sale Hype', msgZh: '最後 60 秒閃購倒數！全場狂刷愛心、訂單爆衝中！',               msgEn: 'Final 60-sec flash countdown! Hearts surging & orders flying!' }
    ]
  };

  const CATALOG = window.ShopLandMascot.ACTION_CATALOG[CHAR_ID] || [];

  function safeGet(k, fb) { try { const v = localStorage.getItem(k); return v !== null ? v : fb; } catch (_) { return fb; } }
  function safeSet(k, v) { try { localStorage.setItem(k, v); } catch (_) {} }
  function getParam(name) { try { return new URLSearchParams(location.search).get(name); } catch (_) { return null; } }

  function initLang() {
    const p = getParam('lang');
    if (p === 'en' || p === 'zh') return p;
    const s = safeGet('shopland_ai_lang_v1', '');
    return (s === 'en' || s === 'zh') ? s : 'zh';
  }

  function initView() {
    const v = getParam('view');
    return (v === 'lab' || v === 'sandbox' || v === 'loops') ? v : 'lab';
  }

  function initBg() {
    const b = getParam('bg');
    if (b === 'black' || b === 'cognac' || b === 'checker' || b === 'white') return b;
    return IS_CHIBI ? 'cognac' : 'black';
  }

  function initAction() {
    const a = getParam('action');
    if (a && CATALOG.some((x) => x.id === a)) return a;
    if (cfg.defaultAction && CATALOG.some((x) => x.id === cfg.defaultAction)) return cfg.defaultAction;
    return (CATALOG[0] && CATALOG[0].id) ? CATALOG[0].id : 'idle';
  }

  const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  const initMeta = CHAR_I18N[CHAR_ID];

  const app = {
    lang: initLang(),
    view: initView(),
    bg: initBg(),
    speed: 1.0,
    facing: 1,
    switchMode: 'smart',
    paused: reducedMotionQuery.matches,
    autoMode: 'off', // 'off' | 'tour' | 'stress'
    autoTimer: null,
    loopsBuilt: false,
    sbX: 66,
    sbTargetX: 66,
    sbFinalAction: initAction(),
    sbMoving: false,
    sbMsgZh: initMeta.zh.sbDefaultMsg,
    sbMsgEn: initMeta.en.sbDefaultMsg
  };

  let mascot = null;
  let sbMascot = null;
  let lazyVideoObserver = null;

  const tChar = () => CHAR_I18N[CHAR_ID][app.lang];
  const tCommon = () => COMMON_I18N[app.lang];

  function makeMascot(canvasId, initialAction) {
    return new window.ShopLandMascot(document.getElementById(canvasId), {
      character: CHAR_ID,
      baseUrl: ASSETS_PREFIX + CHAR_ID + '/',
      initialAction: initialAction,
      frameW: 480,
      frameH: 640,
      speed: app.speed,
      switchMode: app.switchMode,
      blendDuration: 0.22
    });
  }

  function applyPauseState() {
    for (const m of [mascot, sbMascot]) {
      if (!m) continue;
      if (app.paused) m.stop();
      else m.start();
    }
    document.querySelectorAll('#viewLoops video').forEach((v) => {
      if (app.paused) v.pause();
      else if (app.view === 'loops') v.play().catch(() => {});
    });
  }

  function stopAutoPlayback() {
    app.autoMode = 'off';
    if (mascot && typeof mascot.setAutoTour === 'function') {
      mascot.setAutoTour(false);
    }
    if (app.autoTimer) {
      clearInterval(app.autoTimer);
      app.autoTimer = null;
    }
  }

  function startAutoPlayback(mode) {
    if (app.autoMode === mode) {
      stopAutoPlayback();
      renderStaticUI();
      return;
    }
    stopAutoPlayback();
    app.autoMode = mode;
    if (app.paused) {
      app.paused = false;
      applyPauseState();
    }

    if (mode === 'tour' && mascot && typeof mascot.setAutoTour === 'function') {
      // Video-clock-driven 1->10 auto-tour: fires strictly at exact F68-F70 neutral seam with Porter-Duff 'lighter'!
      mascot.setAutoTour(true, () => renderActionButtons());
      renderStaticUI();
      return;
    }

    const advance = () => {
      if (!mascot) return;
      const curId = mascot.pendingAction || mascot.action;
      const curIdx = Math.max(0, CATALOG.findIndex((a) => a.id === curId));
      let pickIdx = Math.floor(Math.random() * CATALOG.length);
      if (pickIdx === curIdx) pickIdx = (pickIdx + 1) % CATALOG.length;
      mascot.setAction(CATALOG[pickIdx].id);
      renderActionButtons();
    };

    if (mode === 'stress') advance();
    app.autoTimer = setInterval(advance, 2958);
    renderStaticUI();
  }

  function stepAction(delta) {
    if (!mascot) return;
    stopAutoPlayback();
    if (app.paused) {
      app.paused = false;
      applyPauseState();
    }
    const curId = mascot.pendingAction || mascot.action;
    const idx = Math.max(0, CATALOG.findIndex((a) => a.id === curId));
    const nextIdx = (idx + delta + CATALOG.length) % CATALOG.length;
    mascot.setAction(CATALOG[nextIdx].id);
    renderStaticUI();
  }

  function selectActionById(aid) {
    if (!mascot || !CATALOG.some((a) => a.id === aid)) return;
    stopAutoPlayback();
    if (app.paused) {
      app.paused = false;
      applyPauseState();
    }
    mascot.setAction(aid);
    renderStaticUI();
  }

  function renderActionButtons() {
    const cur = mascot ? (mascot.pendingAction || mascot.action) : initAction();
    const curItem = CATALOG.find((a) => a.id === cur) || CATALOG[0];
    const C = tCommon();

    document.getElementById('charActiveBadge').textContent = app.lang === 'zh' ? curItem.zh : curItem.en;
    document.getElementById('charUseCaption').textContent = app.lang === 'zh' ? curItem.useZh : curItem.useEn;

    const webmUrl = `${ASSETS_PREFIX}${CHAR_ID}/loops_webm/${CHAR_ID}_${curItem.id}.webm${CACHE_BUST}`;
    const webpUrl = `${ASSETS_PREFIX}${CHAR_ID}/loops_webp/${CHAR_ID}_${curItem.id}.webp${CACHE_BUST}`;
    const dlWebm = document.getElementById('curDlWebm');
    const dlWebp = document.getElementById('curDlWebp');
    if (dlWebm) {
      dlWebm.href = webmUrl;
      dlWebm.download = `${CHAR_ID}_${curItem.id}_24fps.webm`;
      dlWebm.textContent = C.btnDlWebm;
    }
    if (dlWebp) {
      dlWebp.href = webpUrl;
      dlWebp.download = `${CHAR_ID}_${curItem.id}_24fps.webp`;
      dlWebp.textContent = C.btnDlWebp;
    }

    document.getElementById('charActionBtns').innerHTML = CATALOG.map((a) => {
      const active = a.id === cur;
      return `<button type="button" data-action="${a.id}"
        class="act-btn text-left px-3 py-2.5 rounded-xl border text-xs transition cursor-pointer ${
          active ? TH.activeBtn : 'bg-zinc-900 text-zinc-200 border-zinc-800 hover:bg-zinc-800 hover:border-zinc-700'
        }">
        <div class="font-bold truncate">${app.lang === 'zh' ? a.zh : a.en}</div>
        <div class="text-[11px] ${active ? 'text-white/85' : 'text-zinc-400'} truncate mt-0.5">${app.lang === 'zh' ? a.useZh : a.useEn}</div>
      </button>`;
    }).join('');
  }

  function renderSandboxUI() {
    const L = tChar();
    document.getElementById('sbSiteName').textContent = L.sbSite;
    document.getElementById('sbBubbleName').textContent = IS_LALA ? 'Lala AI (#63)' : IS_CHIBI ? 'Chibi AI (Sell Me)' : 'Olala AI (#60)';
    document.getElementById('sbBubbleMsg').textContent = app.lang === 'zh' ? app.sbMsgZh : app.sbMsgEn;
    document.getElementById('sbBubble').style.borderColor = TH.bubbleHex;

    const cards = SANDBOX_SCENARIOS[CHAR_ID];
    document.getElementById('sbCardsGrid').innerHTML = cards.map((sc, idx) => `
      <button type="button" data-sc="${idx}" class="sb-card text-left p-3 rounded-xl border border-zinc-800 bg-zinc-900/90 ${TH.cardHover} transition cursor-pointer">
        <div class="text-xs font-bold text-white">${app.lang === 'zh' ? sc.zh : sc.en}</div>
        <div class="text-[11px] text-zinc-400 mt-1 line-clamp-2">${app.lang === 'zh' ? sc.msgZh : sc.msgEn}</div>
      </button>
    `).join('');
  }

  function attachLazyMediaFallback() {
    if (lazyVideoObserver) { lazyVideoObserver.disconnect(); lazyVideoObserver = null; }
    const supportsNativeLazy = Object.hasOwn(HTMLMediaElement.prototype, 'loading');
    if (supportsNativeLazy) return;

    lazyVideoObserver = new IntersectionObserver((entries, obs) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const v = entry.target;
        if (v.dataset.src) {
          v.src = v.dataset.src;
          delete v.dataset.src;
          v.preload = 'metadata';
          v.load();
          if (!app.paused) v.play().catch(() => {});
        }
        obs.unobserve(v);
      }
    }, { rootMargin: '200px 0px' });

    document.querySelectorAll('#viewLoops video[data-src]').forEach((v) => lazyVideoObserver.observe(v));
  }

  function renderLoopsGrid() {
    app.loopsBuilt = true;
    const L = tChar();
    const C = tCommon();
    const useVp9 = window.ShopLandMascot.supportsVp9Alpha();
    const supportsNativeLazy = Object.hasOwn(HTMLMediaElement.prototype, 'loading');
    const neutralFile = IS_LALA ? 'Lala_63_neutral_480x640.png' : IS_CHIBI ? 'Chibi_SellMe_neutral_480x640.png' : 'Olala_60_neutral_480x640.png';

    document.getElementById('engineDownloadWrap').innerHTML = `
      <a href="${ASSETS_PREFIX}shopland-mascot-engine.js${CACHE_BUST}" download="shopland-mascot-engine.js" class="px-3 py-1.5 rounded-lg font-bold ${TH.dlPrimary}">${C.dlEngineBtn}</a>
      <a href="${ASSETS_PREFIX}${CHAR_ID}/frames/hub_neutral.png${CACHE_BUST}" download="${neutralFile}" class="px-3 py-1.5 rounded-lg font-semibold border border-zinc-700 bg-zinc-950 text-zinc-200 hover:bg-zinc-800">${L.dlHubBtn}</a>
      <a href="${ASSETS_PREFIX}video_v3/qa_proofs/MASTER_QA_${CHAR_ID}.png${CACHE_BUST}" target="_blank" rel="noopener" class="px-3 py-1.5 rounded-lg font-semibold border ${TH.qaBtn}">${L.dlQaBtn}</a>
      ${IS_CHIBI ? `<a href="${ASSETS_PREFIX}chibi_sellme/loops_webm/chibi_sellme_continuous.webm${CACHE_BUST}" download="chibi_sellme_all10_continuous_24fps.webm" class="px-3 py-1.5 rounded-lg font-bold border border-amber-400/60 bg-amber-500/20 text-amber-200 hover:bg-amber-500/30">🎬 All-10 Continuous Reel (.webm)</a>` : ''}
      ${IS_CHIBI ? `<a href="${ASSETS_PREFIX}video_v3/qa_proofs/MASTER_QA_chibi_sellme_cognac.png${CACHE_BUST}" target="_blank" rel="noopener" class="px-3 py-1.5 rounded-lg font-semibold border border-amber-500/40 bg-[#8D460E]/60 text-amber-100 hover:bg-[#8D460E]">🎨 Cognac QA</a>` : ''}
      ${IS_CHIBI ? `<a href="${ASSETS_PREFIX}video_v3/anchors/chibi_sellme_anchor_9x16_greenscreen.png${CACHE_BUST}" download="chibi_sellme_anchor_9x16_greenscreen.png" class="px-3 py-1.5 rounded-lg font-semibold border border-zinc-700 bg-zinc-950 text-zinc-200 hover:bg-zinc-800">⬇️ 9:16 Anchor</a>` : ''}
    `;

    const posterUrl = `${ASSETS_PREFIX}${CHAR_ID}/frames/hub_neutral.png${CACHE_BUST}`;
    document.getElementById('loopGridChar').innerHTML = CATALOG.map((a) => {
      const webmUrl = `${ASSETS_PREFIX}${CHAR_ID}/loops_webm/${CHAR_ID}_${a.id}.webm${CACHE_BUST}`;
      const webpUrl = `${ASSETS_PREFIX}${CHAR_ID}/loops_webp/${CHAR_ID}_${a.id}.webp${CACHE_BUST}`;
      const previewEl = useVp9
        ? `<video loading="lazy" preload="${supportsNativeLazy ? 'metadata' : 'none'}" ${app.paused ? '' : 'autoplay'} loop muted playsinline width="480" height="640" poster="${posterUrl}" ${supportsNativeLazy ? `src="${webmUrl}"` : `data-src="${webmUrl}"`} aria-hidden="true" class="w-full h-48 object-contain"></video>`
        : `<img src="${webpUrl}" alt="${a.en}" width="480" height="640" loading="lazy" class="w-full h-48 object-contain" />`;
      return `
        <div class="rounded-2xl border border-zinc-800 bg-zinc-900 overflow-hidden flex flex-col">
          <div class="bg-[#09090b] p-2 flex items-center justify-center">${previewEl}</div>
          <div class="p-2.5 space-y-2 border-t border-zinc-800">
            <div>
              <div class="text-xs font-bold text-white truncate">${app.lang === 'zh' ? a.zh : a.en}</div>
              <div class="text-[11px] text-zinc-400 truncate mt-0.5">${app.lang === 'zh' ? a.useZh : a.useEn}</div>
            </div>
            <div class="flex gap-1">
              <a href="${webmUrl}" download="${CHAR_ID}_${a.id}_24fps.webm" class="flex-1 py-1 rounded-lg text-[11px] font-bold text-center ${TH.dlPrimary}">${C.btnDlWebm}</a>
              <a href="${webpUrl}" download="${CHAR_ID}_${a.id}_24fps.webp" class="flex-1 py-1 rounded-lg text-[11px] font-semibold text-center border border-zinc-700 text-zinc-200 hover:bg-zinc-800">${C.btnDlWebp}</a>
              <button type="button" data-jumplab="${a.id}" class="px-2 py-1 rounded-lg text-[11px] font-semibold border border-zinc-700 ${TH.accentText} hover:bg-zinc-800 cursor-pointer">${C.btnPreviewInLab}</button>
            </div>
          </div>
        </div>
      `;
    }).join('');

    if (useVp9) attachLazyMediaFallback();
  }

  function renderStaticUI() {
    const L = tChar();
    const C = tCommon();
    document.documentElement.lang = app.lang === 'en' ? 'en' : 'zh-Hant';
    document.title = L.pageTitle;

    document.getElementById('uiTitle').textContent = L.title;
    document.getElementById('uiSubtitle').textContent = L.subtitle;
    document.getElementById('uiNavPicker').textContent = C.navPicker;
    document.getElementById('uiNavHub').textContent = C.navHub;
    document.getElementById('uiNavLala').textContent = C.navLala;
    document.getElementById('uiNavOlala').textContent = C.navOlala;
    const navChibiEl = document.getElementById('uiNavChibi');
    if (navChibiEl) navChibiEl.textContent = C.navChibi;

    document.getElementById('uiTabLab').textContent = L.tabLab;
    document.getElementById('uiTabSandbox').textContent = L.tabSandbox;
    document.getElementById('uiTabLoops').textContent = L.tabLoops;

    document.getElementById('btnSwitchMode').textContent = app.switchMode === 'seam' ? C.modeSeam : C.modeSmart;
    document.getElementById('btnPlayPause').textContent = app.paused ? C.btnPlay : C.btnPause;
    document.getElementById('btnFlipFacing').textContent = C.flipBtn;
    document.getElementById('uiSpeedLabel').textContent = C.speedLabel;
    document.getElementById('uiBgBlack').textContent = C.bgBlack;
    const bgCogEl = document.getElementById('uiBgCognac');
    if (bgCogEl) bgCogEl.textContent = C.bgCognac;
    document.getElementById('uiBgChecker').textContent = C.bgChecker;
    document.getElementById('uiBgWhite').textContent = C.bgWhite;

    document.getElementById('uiBannerText').innerHTML = L.bannerText;
    document.getElementById('uiBannerBadge').textContent = L.bannerBadge;
    document.getElementById('uiCharRole').textContent = L.role;
    document.getElementById('uiPanelHeading').textContent = L.panelHeading;
    document.getElementById('uiPanelHint').textContent = L.panelHint;
    document.getElementById('btnPrevAction').textContent = C.prevBtn;
    document.getElementById('btnNextAction').textContent = C.nextBtn;
    document.getElementById('uiCurDlLabel').textContent = C.curDlLabel;

    document.getElementById('uiPanelDlEngine').textContent = C.dlEngineBtn;
    document.getElementById('uiPanelDlHub').textContent = L.dlHubBtn;
    document.getElementById('uiPanelDlQa').textContent = L.dlQaBtn;
    document.getElementById('uiSiblingLabel').textContent = L.siblingLabel;
    document.getElementById('uiSiblingCta').textContent = L.siblingCta;

    document.getElementById('uiSbTitle').textContent = L.sbTitle;
    document.getElementById('uiSbSub').textContent = L.sbSub;
    document.getElementById('uiDlHeading').textContent = L.dlHeading;
    document.getElementById('uiDlSub').textContent = L.dlSub;
    document.getElementById('uiLoopHeading').textContent = L.loopHeading;

    const fmtTag = window.ShopLandMascot.supportsVp9Alpha()
      ? '24fps VP9 Alpha WebM · 480×640'
      : '24fps Transparent WebP · 480×640';
    document.getElementById('charFormatTag').textContent = fmtTag;

    document.getElementById('langBtnZh').className = `px-2.5 py-1 rounded-md font-bold transition cursor-pointer ${app.lang === 'zh' ? TH.pillActive : 'text-zinc-400 hover:text-white'}`;
    document.getElementById('langBtnEn').className = `px-2.5 py-1 rounded-md font-bold transition cursor-pointer ${app.lang === 'en' ? TH.pillActive : 'text-zinc-400 hover:text-white'}`;

    const tourBtn = document.getElementById('btnTourMode');
    tourBtn.textContent = app.autoMode === 'tour' ? C.tourOn : C.tourOff;
    tourBtn.className = `px-3 py-1.5 rounded-lg font-bold border transition cursor-pointer ${
      app.autoMode === 'tour' ? 'bg-amber-600 text-white border-amber-500 animate-pulse' : TH.primaryBtn
    }`;

    const sBtn = document.getElementById('btnStressTest');
    sBtn.textContent = app.autoMode === 'stress' ? C.stressOn : C.stressOff;
    sBtn.className = `px-2.5 py-1.5 rounded-lg font-semibold border transition cursor-pointer ${
      app.autoMode === 'stress' ? 'bg-rose-600 text-white border-rose-500 animate-pulse' : 'border-zinc-700 bg-zinc-900 text-zinc-200 hover:bg-zinc-800'
    }`;

    document.querySelectorAll('.view-btn').forEach((b) => {
      const active = b.dataset.view === app.view;
      b.className = `view-btn shrink-0 px-3 py-1.5 rounded-lg text-xs font-semibold border transition cursor-pointer ${
        active ? TH.tabActive : 'bg-zinc-900 text-zinc-200 border-zinc-800 hover:bg-zinc-800'
      }`;
    });

    document.getElementById('viewLab').classList.toggle('hidden', app.view !== 'lab');
    document.getElementById('viewSandbox').classList.toggle('hidden', app.view !== 'sandbox');
    document.getElementById('viewLoops').classList.toggle('hidden', app.view !== 'loops');
    document.getElementById('labControls').classList.toggle('hidden', app.view !== 'lab');

    document.querySelectorAll('.bg-btn').forEach((b) => {
      const active = b.dataset.bg === app.bg;
      b.className = `bg-btn px-2 py-1 rounded-md cursor-pointer font-semibold ${active ? TH.pillActive : 'text-zinc-400 hover:text-white'}`;
    });
    document.querySelectorAll('.stage-wrap').forEach((el) => {
      el.classList.remove('bg-[#09090b]', 'bg-[#8D460E]', 'bg-checker', 'bg-white');
      el.classList.add(app.bg === 'white' ? 'bg-white' : app.bg === 'checker' ? 'bg-checker' : app.bg === 'cognac' ? 'bg-[#8D460E]' : 'bg-[#09090b]');
    });

    renderActionButtons();
    renderSandboxUI();
    if (app.view === 'loops' || app.loopsBuilt) {
      renderLoopsGrid();
    }
  }

  let sbLastTs = performance.now();
  function uiTick(now) {
    const dt = Math.min(0.05, (now - sbLastTs) / 1000);
    sbLastTs = now;
    if (mascot) {
      document.getElementById('charStatusMeter').textContent = mascot.getStatusText();
    }

    if (app.view === 'sandbox' && sbMascot) {
      const dx = app.sbTargetX - app.sbX;
      if (Math.abs(dx) > 0.6) {
        const speedPct = sbMascot.action === 'run' ? 36 : 22;
        const step = Math.sign(dx) * Math.min(Math.abs(dx), speedPct * dt);
        app.sbX += step;
        sbMascot.setFacing(dx > 0 ? -1 : 1);
        document.getElementById('sbActorWrap').style.left = app.sbX.toFixed(2) + '%';
      } else if (app.sbMoving) {
        app.sbMoving = false;
        sbMascot.setFacing(1);
        sbMascot.setAction(app.sbFinalAction);
      }
      document.getElementById('sbStateLabel').textContent = `${sbMascot.action.toUpperCase()} · ${sbMascot.getStatusText()}`;
    }
    requestAnimationFrame(uiTick);
  }

  // Event wiring
  document.getElementById('langBtnZh').addEventListener('click', () => { app.lang = 'zh'; safeSet('shopland_ai_lang_v1', 'zh'); renderStaticUI(); });
  document.getElementById('langBtnEn').addEventListener('click', () => { app.lang = 'en'; safeSet('shopland_ai_lang_v1', 'en'); renderStaticUI(); });

  document.querySelectorAll('.view-btn').forEach((b) => {
    b.addEventListener('click', () => {
      app.view = b.dataset.view;
      renderStaticUI();
      if (app.view === 'loops' && !app.paused) {
        document.querySelectorAll('#viewLoops video').forEach((v) => v.play().catch(() => {}));
      }
    });
  });

  document.getElementById('btnTourMode').addEventListener('click', () => startAutoPlayback('tour'));
  document.getElementById('btnStressTest').addEventListener('click', () => startAutoPlayback('stress'));
  document.getElementById('btnPrevAction').addEventListener('click', () => stepAction(-1));
  document.getElementById('btnNextAction').addEventListener('click', () => stepAction(1));

  document.getElementById('btnSwitchMode').addEventListener('click', () => {
    app.switchMode = app.switchMode === 'smart' ? 'seam' : 'smart';
    if (mascot) mascot.setSwitchMode(app.switchMode);
    if (sbMascot) sbMascot.setSwitchMode(app.switchMode);
    renderStaticUI();
  });

  document.getElementById('btnPlayPause').addEventListener('click', () => {
    app.paused = !app.paused;
    applyPauseState();
    renderStaticUI();
  });

  document.getElementById('btnFlipFacing').addEventListener('click', () => {
    app.facing = -app.facing;
    if (mascot) mascot.setFacing(app.facing);
  });

  document.getElementById('speedSlider').addEventListener('input', (e) => {
    app.speed = parseFloat(e.target.value);
    document.getElementById('speedVal').textContent = app.speed.toFixed(1) + 'x';
    if (mascot) mascot.setSpeed(app.speed);
    if (sbMascot) sbMascot.setSpeed(app.speed);
  });

  document.querySelectorAll('.bg-btn').forEach((b) => {
    b.addEventListener('click', () => { app.bg = b.dataset.bg; renderStaticUI(); });
  });

  document.getElementById('charActionBtns').addEventListener('click', (e) => {
    const btn = e.target.closest('.act-btn');
    if (!btn) return;
    selectActionById(btn.dataset.action);
  });

  document.getElementById('sbCardsGrid').addEventListener('click', (e) => {
    const card = e.target.closest('.sb-card');
    if (!card || !sbMascot) return;
    if (app.paused) { app.paused = false; applyPauseState(); }
    const sc = SANDBOX_SCENARIOS[CHAR_ID][Number(card.dataset.sc)];
    app.sbMsgZh = sc.msgZh;
    app.sbMsgEn = sc.msgEn;
    app.sbTargetX = sc.targetX;
    app.sbFinalAction = sc.action;
    if (Math.abs(app.sbTargetX - app.sbX) > 2) {
      app.sbMoving = true;
      sbMascot.setAction(sc.move);
    } else {
      app.sbMoving = false;
      sbMascot.setAction(sc.action);
    }
    renderSandboxUI();
  });

  document.getElementById('viewLoops').addEventListener('click', (e) => {
    const jb = e.target.closest('[data-jumplab]');
    if (!jb) return;
    app.view = 'lab';
    selectActionById(jb.dataset.jumplab);
  });

  // Keyboard shortcuts for fast animation inspection in Lab view
  document.addEventListener('keydown', (e) => {
    if (app.view !== 'lab') return;
    const tag = (e.target && e.target.tagName) ? e.target.tagName.toLowerCase() : '';
    if (tag === 'input' || tag === 'textarea' || tag === 'select') return;
    if (e.key === 'ArrowRight') { e.preventDefault(); stepAction(1); }
    else if (e.key === 'ArrowLeft') { e.preventDefault(); stepAction(-1); }
    else if (e.key === ' ') {
      e.preventDefault();
      app.paused = !app.paused;
      applyPauseState();
      renderStaticUI();
    } else if (/^[0-9]$/.test(e.key)) {
      const idx = e.key === '0' ? 9 : Number(e.key) - 1;
      if (CATALOG[idx]) selectActionById(CATALOG[idx].id);
    }
  });

  reducedMotionQuery.addEventListener('change', (ev) => {
    app.paused = ev.matches;
    applyPauseState();
    renderStaticUI();
  });

  (async function boot() {
    const startAction = initAction();
    mascot = makeMascot('mascotCanvas', startAction);
    sbMascot = makeMascot('sbCanvas', IS_CHIBI ? 'filming' : 'idle');
    renderStaticUI();
    await Promise.all([mascot.ready, sbMascot.ready]);
    if (!app.paused) {
      mascot.start();
      sbMascot.start();
    }
    document.getElementById('sbActorWrap').style.left = app.sbX + '%';
    renderStaticUI();
    requestAnimationFrame(uiTick);
  })();
})();
