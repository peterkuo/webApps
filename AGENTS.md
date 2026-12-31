# webApps 專案規則

公關接手、發布與中斷恢復請先讀[公關發布操作手冊](docs/PR-OPERATIONS.md)。

公關開工必讀[《Web App 公關憲法》R2](docs/PR-CONSTITUTION.md)。依同層 webapp-kit/docs/PRODUCT-STORY.md，以 `node ../webapp-kit/tools/product-story.mjs list` 接件。按正式 SHA 核對已授權公開的故事與實測，獨立核銷。不得把私人交接、設計範本或機器路徑提交到本站。

此為獨立的 GitHub Pages Web App。先讀全域指示指定的共用庫，或相鄰的 ../webapp-kit/AGENTS.md 及其共用章節。無法存取時，讀 [完整規則快照](docs/WEBAPP-RULES.md)。本專案的具體例外優先。用繁體中文溝通。

- 先查 README.md、docs/HANDOFF.md、docs/RIGHTS.md 和 Git 工作區。保留既有修改。新偏好依共用流程維護，不在多個專案重複改寫。
- 修改後執行 `node tools/offline.mjs`、`node --test tools/verify.mjs` 及產品測試，確認離線檔與來源同步。用 `node tools/preview.mjs` 預覽。按階段本機存檔。
- 收到明確「存檔並發布」才依共用流程發布。確認該 App 的 GitHub 目的地、隱私、授權與 Pages 設定，乾淨的 main 使用 `node tools/publish.mjs`，不可跳過版本更新。另行等待 Pages 部署並核對線上版號及離線檔。

## 本專案特有需求

- 已確認公開的 peterkuo/webApps 由 main 根目錄發布至 https://peterkuo.github.io/webApps/ 。只發布已公開的 App 名稱、正式網址及公開版號。保留本機 webApps.html 為獨立測試工具，禁止直接複製到此儲存庫。
- 公開版每個工具一個靜態連結，預設不向其他 App 發送請求。核對版號只讀公開檔案。本清單在一般分頁與安裝版都會於開啟、回到前景或恢復連線時自動更新目錄並保留搜尋和語言。問號可立即檢查。清單不代為更新工具。各工具的一般分頁開啟或重載時自動查版，安裝版在工具問號內手動更新，下載的 HTML 保持固定。加入新站時核對大小寫、正式版號、各語言名稱與離線版。

- 新收錄依共用 R240 和 docs/KNOWLEDGE.md 的 v237 章節，在已授權的新列建立後執行 node tools/offline.mjs 自動歸位，提交前確認 node tools/place-apps.mjs --check。勿以歸位代替發布或核銷。
