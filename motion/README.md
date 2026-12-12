# ShopLand AI 動態助理 20 套無縫循環動作系統（Lala AI #63 × Olala AI #60）

本資料夾收錄定案角色 **Lala AI (`#63`)** 與 **Olala AI (`#60`)** 的完整分層骨骼動畫系統、**20 支去背透明無縫 Loop 動畫（`.webp`）**、**20 張透明精靈圖表（Sprite Sheets）**，以及可直接嵌入 ShopLand 網站的零跳動（Zero-Pop）60 FPS 動畫引擎 [`shopland-mascot-engine.js`](./shopland-mascot-engine.js)。

- **公開即時預覽＆下載網址**：`https://theofongpet.github.io/shopland-ai-picker/motion.html`（英文版 `?lang=en`）

---

## 🎯 核心技術：為什麼切換任意動作都不會 Pop（跳一下）？

1. **數學閉合週期 Loop（Zero Loop Seam）**
   所有 20 套動作皆由週期諧波函數（`phase ∈ [0, 1)`, `sin(2πp)`, `cos(2πp)`）驅動，保證 `pose(0) === pose(1)` 完全重合，無限循環完全不會跳幀。
2. **即時骨骼平滑混合狀態機（0.28s Cross-Fade）**
   呼叫 `mascot.setAction(nextAction)` 時（就算正跳在半空中或跑到一半），引擎會即時快照當前所有骨骼角度、身體擠壓拉伸、面向角度、馬尾彈簧物理與道具透明度／縮放，在 **0.28 秒**內以三次平滑曲線（`smoothstep`）過渡到下一個動作，**徹底根除任何動作切換 Pop／瞬移感**。
3. **純黑／純白雙背景零白邊去背**
   所有分層部位與道具皆經過外圍 Flood-Fill 與反白邊去色（Ink Decontamination）處理，貼在 ShopLand 深黑主題或亮白頁面皆無白暈。

---

## 🎬 20 套專屬動作清單（各 10 套）

### 🟣 Lala AI (`lala_63`) — 買家購物＆LINE 客服、防詐、古董鑑定、B2B 批發
| # | Action ID | 動作名稱 | ShopLand 網站使用情境 |
| :- | :--- | :--- | :--- |
| 1 | `idle` | 待機呼吸＆眨眼 | 頁面角落待機懸浮 |
| 2 | `wave` | 熱情招手歡迎 | 首次進站／LINE 開場歡迎 |
| 3 | `walk` | 巡場散步移動 | 商品架間自然巡場走動 |
| 4 | `run` | 急忙跑去報好康 | 衝向即期特賣（Outlet）／限時折扣 |
| 5 | `point` | 指向商品＆結帳 | 引導推薦卡片或 1-Tap PromptPay QR |
| 6 | `talk` | AI 多語語音對話 | Web / LINE 穿搭推薦與即時回覆 |
| 7 | `think` | AI 搜尋比價思考 | AI 語意搜尋與跨境翻譯比價中 |
| 8 | `shield` | 防詐金盾正品守護 | Entrupy AI 防詐阻擋與正品保證 |
| 9 | `appraise` | 古董＆二手鑑定 | 古董拍賣估價與二手精品真偽檢視 |
| 10 | `celebrate` | 滿箱批發省錢慶祝 | B2B 混箱達標／結帳完成慶祝 |

### 🟢 Olala AI (`olala_60`) — 60 秒極速開店、定價與 GTM 賣家顧問
| # | Action ID | 動作名稱 | ShopLand 網站使用情境 |
| :- | :--- | :--- | :--- |
| 1 | `idle` | 待機呼吸＆耳麥 | 賣家中心角落待命懸浮（青光耳麥呼吸） |
| 2 | `ok_wink` | 招牌眨眼比 OK | 60 秒完成設定／Shadow KYC 審核通過 |
| 3 | `walk` | 輕快巡店移動 | 引導賣家切換開店設定步驟 |
| 4 | `run` | 60 秒極速開店衝刺 | 舉金色碼錶衝刺，強化「60 秒開店」賣點 |
| 5 | `point` | 指向功能教學引導 | 指向「拖曳型錄 PDF」或發布按鈕 |
| 6 | `talk` | 耳麥語音開店指導 | GTM 策略、市場調研與語音客服指導 |
| 7 | `upload` | PDF 型錄自動建檔 | 自動解析 PDF／照片並批次建置中英 SKU |
| 8 | `pricing` | 三階批發智能定價 | 自動計算零售／B2B 批發階梯價與箱重物流 |
| 9 | `design` | 一鍵換膚店面設計 | 切換精品／咖啡廳／動漫等客製店面模板 |
| 10 | `launch` | 開店成功火箭慶祝 | 商店正式上線／接到首筆批發訂單慶祝 |

---

## 💻 快速嵌入網站（React / Next.js / HTML，5 行完成零 Pop 互動）

```html
<canvas id="lala" width="360" height="450"></canvas>
<script src="/ai_assistants_motion/shopland-mascot-engine.js"></script>
<script>
  fetch('/ai_assistants_motion/lala_63/rig.json')
    .then(r => r.json())
    .then(async (rig) => {
      const lala = new ShopLandMascot(document.getElementById('lala'), {
        character: 'lala_63',
        rig,
        assetsBaseUrl: '/ai_assistants_motion/lala_63/parts/',
        blendDuration: 0.28 // 0.28 秒平滑混合轉場，零 Pop！
      });
      await lala.ready;
      lala.start();

      // 隨時任意切換動作 — 絕不跳幀！
      lala.setAction('wave');
      setTimeout(() => lala.setAction('shield'), 2500);
      setTimeout(() => lala.setAction('celebrate'), 5000);
    });
</script>
```

## 📁 檔案結構
- `shopland-mascot-engine.js` — 零相依 60 FPS 2D 骨骼動畫引擎
- `index.html` — 離線互動測試與下載總覽頁
- `lala_63/` & `olala_60/`：
  - `rig.json` — 骨骼軸心與臉部座標設定檔
  - `animations.json` — 10 套動作週期與 Sprite Sheet 資訊
  - `parts/*.png` — 透明去背分層身體部位與專屬道具 PNG
  - `loops_webp/*.webp` — 10 支透明去背無縫循環動圖（`400×500`）
  - `spritesheets/*_sheet.png` — 10 張 `6×4`（24 幀）透明精靈圖表
