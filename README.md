# 🌾 可愛農村互動履歷（更新版）

解壓縮後直接開啟 `resume/index.html`，無需安裝依賴。

## 本次更新
- 首頁滿版地圖，移除外框。點擊小狗、魚、鴨子、樹木、風車、花朵都有動畫及合成音效。
- 履歷增加圓形照片框。將照片放在 `resume/assets/profile.jpg`（請自行建立 assets 資料夾）即可顯示。
- 技能樹使用葉片形狀連結；證照分數直接顯示。
- 新增地鼠快閃、農場記憶王、花園澆水，共五款遊戲。

## 替換內容
- `resume.html`：個人簡介、證照、聯絡資料。
- `js/resume.js`：學經歷時間軸。
- `js/art.js`：畫作名稱、創作時間、說明。
- `skill-*.html`：作品與影片。把 `.video` 的占位內容替換為 YouTube iframe。
- `css/farm-lobby.css`：地圖方格與物件位置；`js/farm-lobby.js`：互動行為。
- `js/common.js`：內建 Web Audio 合成音樂與音效。曲目及音量儲存於 localStorage。

注意：履歷內容、作品資料均為示範占位，並非真實個人資料。跨頁音樂因瀏覽器自動播放限制需要重新點擊播放。
