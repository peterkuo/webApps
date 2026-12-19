# webApps 接手紀錄

## 手動更新與頂端檢查

公開清單收錄 20 款工具，增加分圈碼錶、簡易碼錶和心算練習，README 同列正式站與原始碼。首次成功快取後，僅在問號內按「檢查更新並安裝」才查版。

Edge 模擬手機、平板直橫向與安全區，測過重開、復線不換版、更新失敗保留原版，以及安裝後斷網重開。仍需在 iPhone、iPad 的 Safari 和主畫面實測頂端清晰度及工具列伸縮，Android 手機和平板 Chrome 亦待實機確認。

2026-12-18 首版 v001。已確認公開的 [peterkuo/webApps](https://github.com/peterkuo/webApps) 使用 main 根目錄發布至 [清單](https://peterkuo.github.io/webApps/)。英文 About 與 Website 已設定，未啟用統計或設定 Search Console。網站地圖含自動入口及 18 語系。

## 兩種用途

- 電腦關機時，手機仍能使用本清單的 20 個公開站。index.html 只列已確認的正式網址。app.js 負責搜尋與切換語言。site.js 在使用者按下「核對版號」後，讀取 16 份版號檔及四個內嵌版號。核對日期為快照時間，查詢結果只留在這個頁面。檢查失敗的項目以破折號顯示。
- 本機共用 webApps.html 的登記已完成。測試或發布後在共用庫執行 `node tools/catalog.mjs --refresh`。本機清單保留開發連結與差異篩選。公開版不列出自己。新增 App 後另行確認正式站、更新公開清單與各語言名稱，兩份清單分開維護。
- 已同步共用規範。預設不自動更新，只有在「？」說明內按「檢查更新並安裝」才會更新本清單。快取依網站路徑隔離，保留搜尋進度。各 App 獨立管理版本。離線 HTML 為固定版本。

## 驗收

建置、預覽及發布指令見 README，授權見 docs/RIGHTS.md。9 項 Node 測試通過。Windows Edge 模擬手機和平板直橫向及桌面，檢查版面、18 語系切換、搜尋、開啟說明時不查版、首版 17 個公開結果、手動更新顯示最新、Ctrl+S、斷網重開及單獨 file:// 瀏覽。實機 iPhone、iPad Safari、Android 手機及平板 Chrome 的主畫面啟動、安全區與頂端清晰度、macOS ⌘S 及母語校對尚待驗收。
