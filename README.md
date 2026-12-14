# resume# 🌾 可愛農村大廳個人履歷網站（Cute Farm Lobby Resume）

這是一個結合「可愛農村大廳主頁」與「個人履歷／繪圖／小遊戲」的多分頁互動網站原型。目前場景與物件先以方格與內建音效占位，方便後續替換成自繪插畫、音效與作品內容。

---

## 📁 資料夾與檔案結構

```text
cute-farm-lobby/
├── index.html                  # 可愛農村大廳主頁
├── resume.html                 # 履歷分頁（自傳、水平學經歷拉桿、技能樹、證照）
├── art.html                    # 繪圖分頁
├── games.html                  # 遊戲分頁（小遊戲總覽）
│
├── skill-web-ui.html           # 技能分頁 1：可愛網頁與互動介面作品 + YouTube 影片
├── skill-illustration.html     # 技能分頁 2：角色與場景插畫作品 + YouTube 影片
│
├── game-star.html              # 試玩遊戲 1：接星星小遊戲
├── game-match.html             # 試玩遊戲 2：可愛農村翻牌配對小遊戲
│
├── css/
│   ├── common.css              # 共用頂部 Bar、BGM 與音量控制、卡片與按鈕樣式
│   ├── farm-lobby.css          # 農村大廳分層方格、河流、搖樹/落葉與風車轉動動畫
│   ├── resume.css              # 履歷水平拉桿時間軸、技能樹與證照樣式
│   ├── skill-page.css          # 技能作品介紹分頁共用樣式（含 YouTube 影片框）
│   ├── art.css                 # 繪圖畫廊與燈箱彈窗樣式
│   ├── game-star.css           # 接星星遊戲專屬樣式
│   └── game-match.css          # 翻牌配對遊戲專屬樣式
│
└── js/
    ├── common.js               # 頂部 Bar 渲染、跨頁 BGM 播放/曲目切換/音量控制
    ├── farm-lobby.js           # 點擊樹木搖晃/落葉/音效、點擊風車轉動/音效
    ├── resume.js               # 水平拉桿時間軸、技能樹連結與證照成績顯示
    ├── art.js                  # 畫作點擊介紹彈窗
    ├── game-star.js            # 接星星遊戲計時、生成星星與計分邏輯
    └── game-match.js           # 翻牌配對洗牌、翻牌比對與步數/完成判定邏輯
```

---

## 🧩 各分頁與核心功能說明

### 1. 共用頂部導覽與背景音樂 Bar（`css/common.css`、`js/common.js`）
- 顯示於各分頁上方，提供快速切換主頁與各大分頁的導覽按鈕。
- 內建背景音樂（BGM）播放／暫停、曲目選擇與音量滑桿，並透過 `localStorage` 保存音樂與音量設定。

### 2. 農村大廳主頁（`index.html`、`css/farm-lobby.css`、`js/farm-lobby.js`）
- **分層場景設計**（避免使用超大張 GIF）：
  - **底圖層**：預留農村背景（目前以方格替代）。
  - **河流層**：獨立水流層（目前以方格與流動動畫替代）。
  - **專區入口層**：提供「履歷分頁」、「繪圖分頁」、「遊戲分頁」入口方格，上方標示專區名稱。
  - **互動物件層**：
    - **樹木**：點擊後搖晃、飄落葉片並播放樹葉音效。
    - **風車**：點擊後葉片轉動並播放轉動音效。

### 3. 履歷分頁與各技能專屬分頁（`resume.html`、`skill-web-ui.html`、`skill-illustration.html`、`css/resume.css`、`css/skill-page.css`、`js/resume.js`）
- **自傳區**：展示個人簡介與創作理念。
- **水平拉桿學經歷時間軸**：可拖曳水平拉桿或點擊節點，切換不同時期的「讀書／打工／上班」紀錄。
- **技能樹**：每個技能對應各自的獨立 HTML 分頁（如 `skill-web-ui.html`、`skill-illustration.html`），內含相關作品說明與 YouTube 介紹影片嵌入框。
- **證照與測驗成績**：滑鼠 Hover 或點擊證照卡片時，在下方文字框顯示分數與補充說明，不另開作品分頁。

### 4. 繪圖分頁（`art.html`、`css/art.css`、`js/art.js`）
- 以畫作卡片展示作品（目前以方格占位），點擊任一畫作會開啟介紹彈窗，顯示創作時間與靈感說明。

### 5. 遊戲分頁與獨立小遊戲分頁（`games.html`、`game-star.html`、`game-match.html`、`css/game-star.css`、`css/game-match.css`、`js/game-star.js`、`js/game-match.js`）
- **遊戲總覽（`games.html`）**：列出各款小遊戲的獨立分頁入口。
- **接星星小遊戲（`game-star.html`）**：20 秒限時點擊隨機出現的星星累積分數。
- **農村翻牌配對（`game-match.html`）**：翻開卡片找出 6 組相同農村／可愛圖案，計算翻牌步數。

---

## 🛠️ 後續替換素材方向

1. **替換圖片**：將大廳底圖、河流層、專區方格、繪圖作品方格與樹木／風車物件替換為自繪圖檔（建議搭配透明背景 PNG/WebP）。
2. **替換音效與 BGM**：在 `js/common.js` 與 `js/farm-lobby.js` 中，將內建 Web Audio 音效／旋律替換為自己的音檔。
3. **擴充分頁與作品**：新增技能時建立對應的 `skill-*.html`；新增小遊戲時建立獨立的 `game-*.html`、`css/game-*.css` 與 `js/game-*.js`，並在 `games.html` 加入入口。