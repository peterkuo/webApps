# 公開清單維護

## About 雙語專稿

工具列入 tools/build-showcase.mjs 的 editorialGuides 後，英文與繁中頁都要有對應 slug 的 editorial-guide 標記。重建只更新共用入口與制式介紹，遇到缺稿或標記不符應先查明原因，避免用制式頁覆寫專稿。

## 領域與參考關係

```knowledge-links
{"app":"webApps","domain":"多語工具目錄","secondary":["搜尋","離線瀏覽"],"families":[],"links":[]}
```

收錄依據為各工具的公開網址、正式版號與公開內容。清單自有的名稱、說明、分類與搜尋詞由目錄維護，不能從工具版號推定這些內容有變動。

- 同步既有列時，逐項比對公開版號、更新時間與離線清單，確認其他列和 18 語文案保持原樣。
- 首次收錄時，核對正式網址的大小寫、地區、Beta 標記、分類、搜尋結果、介紹頁和 18 語名稱及短說明。
- 目錄連結指向獨立網站。清單更新不改動各工具，已下載的單檔保留下載當時的內容。

## 公關接手指南｜工具目錄分類與排序（v234 起）

目標是讓人找到一款工具後，順手看見可替代、可比較或下一步會用到的工具。每款在預設清單只放一次。功能標籤可跨類，族群、裝置及地區用於篩選，正式版與 Beta 共用同一套位置。

### 如何決定位置

1. 先讀已發布的產品故事、簡介及實際用途。用「使用者現在想做什麼」選主分類。同時符合多類時，選最直接完成主任務的地方，其他用途用有實證的標籤補足。例如大字對話板主要展示文字，也可從長輩照護找到。
2. 依遊戲娛樂、學習創作、辦公生產力、日常生活、身心陪伴、金錢制度排列。這六區是編排依據，第一階段不加導覽層。23 個通用分類之後接各國專用。子分類用相鄰的連續區段表達，少量工具不加小標題。
3. 同系列優先於版本和上架時間。棋種內依一般、大師、妙手排列。圍棋按棋盤大小分段。麻將和紙牌分開，接龍放在紙牌尾端。多語盲打旁放中英文打字，碼表旁放極簡碼表。
4. 沒有系列時先放替代品，再按操作流程排列。例如補光與拍攝、修圖、遮罩、分享輸出。避免所有新款都排到類尾或日常實用。
5. 地區限定產品依實際適用地區歸位，沿用語系偏好的國家排列。國內依薪資與職場、稅務、退休投資與福利、租屋購屋、交通寄件、在地手續等需求相鄰放置。依當地制度調整，無項目略過。以 data-region 為準，例如英國代碼 GB，網址可能以 uk- 開頭。
6. 名稱、日期、收藏與最近使用有自己的排序，勿覆蓋。依標籤瀏覽允許重複，標籤內仍按主分類和相鄰順序排列。搜尋與篩選應保留所在模式的順序。

### 新增和維護

- 在 directory-view.js 的 browseGroups 以空格分隔 slug，物件內的通用分類順序和各列 slug 順序即展示順序。地區鍵為 region_ 加大寫代碼。新增時選定左右鄰居再插入，改名或下架同步更新。純版號更新不移位。
- directoryGroups 仍供既有分類資料、標籤回退與 About 建置使用。新增產品須照原流程登記。只調目錄順序時不重建 About，不以其他工作副本整檔覆蓋。app.js 的 TAG_SETS 管理跨類標籤。標題沿用 TAG_NAMES 或 browseLabelKeys 和 browseLabels 的 18 語翻譯。新增主分類要同步補齊。
- 執行 node tools/offline.mjs 和 node --test tools/verify.mjs tools/*.test.mjs。確認路徑全集一致、無重覆、地區正確、同系列順序、語系標題與離線檔。用瀏覽器抽看分類、搜尋、依標籤及切換排序。發布前核對差異範圍，部署後比對正式版號、腳本和離線檔。
- 以上為第一階段編排原則。新增改由下方 R240 流程自動處理，人工調位時仍依上述原則。

## v235 探索與篩選

- 分類導覽只跳到目前有結果的區段，不改篩選。1280px 起用側欄，較窄用下拉選單。國家入口沿用地區抽屜。非分組排序不顯示沒有目標的跳轉。
- 點主題展開功能標籤，切換主題保留已選項。多標籤取交集，族群和地區分開選。清除標籤後停留探索區，保留搜尋、裝置與正式版設定。
- app.js 的 topicTags 對應六主題，topicLabels 每語依序放六主題、跳轉與妙手系列名稱。browseTags 取第一階段分類，多用途標籤維護於 TAG_SETS。妙手用 -brilliant 後綴。新增標籤同步 TAGS、翻譯和主題，避免漏列。搜尋、族群、地區與裝置的交集數量要與結果相符。
- 驗收包含鍵盤焦點、手機窄版、RTL、搜尋後的數量、跨主題取消、清除後位置、國家跳轉與離線版。

## v236 各國專用雙向瀏覽

- 依國家或地區先選所在地，再看當地可用的用途。依用途先選任務，再看有工具的地區。兩者共用一份資料。切換方向保留選擇，第一欄換值後只清除已不相容的第二欄。選全部即可移除該欄限制。例：?purpose=vat&region=IE 或 ?purpose=post。
- 在 app.js 的 regionalUses 按實際功能登記完整 slug。不要用國碼前綴猜地區，地區取自 index.html 的 data-region。每款地區工具至少一個用途，同一用途不可重複。跨任務可複選，例如丹麥預告期同時供租屋、工作使用。結果以產品計數，用途數不可直接加總。
- 新用途同步 purposeKeys 與 purposeNames。各語前三欄為兩個方向與全部用途，後續依 purposeKeys 對齊。舊版下方地區選擇器僅供一般瀏覽，啟用雙向篩選時不可再次限制地區。保留裝置、搜尋、族群、Beta 和其他標籤條件。
- 上架重建離線檔並跑 tools/verify.mjs。檢查正反路徑、切換後無效組合、清除、手機、RTL 和深層連結。版號更新不需要重新指定用途。

## v237 新收錄自動歸位（共用 R240）

1. 研發於新案的 tools/directory-placement.json 留公開提示。只填 slug 可依既有分類、系列與識別字推定。品牌名或跨領域工具建議直接寫 category，地區限定產品寫 regional、region 和 purposes。提示只讀已交付且對得上 origin/main 的提交。無可信資料時不用未發布工作樹。
2. 授權新收錄完成 index.html 列、語系、版號等資料後，持鎖執行 node tools/offline.mjs。發布器另有相同補漏檢查。沒有未定位列便跳過，普通升版不呼叫共用工具。有缺列位時自動呼叫同層 webapp-kit/tools/directory-placement.mjs，交給 tools/place-apps.mjs 計算。單獨取出的清單庫沒有共用工具時，僅依清單現有資料推定。不要在離線的獨立副本假定已讀到產品提示。
3. 新列依序補 directoryGroups、browseGroups、對應標籤及 regionalUses。保留既有相對順序、名稱、版本、文案、精選和 About。歸位只處理已插入的列，不授權上架、建立新列、改寫產品、重建 About 或核銷。現有產品想移位需另行編輯，重投不會覆蓋。
4. node tools/place-apps.mjs --check 唯讀，有待歸位或無法判定時非零結束。明確提供資料可用 --input 檔案或 --input -，接受單件、陣列或 entries 陣列物件。不要提交私人交接或暫存輸入。修正錯誤後重跑，並執行 node --test tools/verify.mjs tools/*.test.mjs。正式驗收後再核銷。

### 分類提示

- category 鍵：board mahjong cards puzzle party typing study music photo notes pdf present data security time plan measure utility care calm quotes calc finance regional。實際名稱和順序依 directory-view.js。一般版用原始 slug，大師版與妙手版分別加 -master、-brilliant；series 指主款 slug，variant 可用 standard、master、brilliant。自訂系列可用 after 或 before 指定同類相鄰項。互斥、越類及循環錨點都會阻擋。
- tags 填 app.js 的 TAG_SETS 功能鍵，不能指定 picks。由主類別自動提供的標籤可省略。地區以 HTML 的 data-region 為準，同時核對提示。purposes 見 v236 與 app.js 的 purposeKeys，首項決定優先相鄰的用途。新地區須先有語系和國家登記。
- 範例：`{"slug":"example-master","category":"board","series":"example","variant":"master"}`、`{"slug":"ie-example","category":"regional","region":"IE","purposes":["vat","business"]}`。
- 介面原則：族群與地區屬獨立入口，固定在可展開的功能標籤上方，用人群和地球圖示、不同形狀及展開狀態區別。切換主題不移動入口。族群篩選的地區列不被舊國家選擇器隱藏。
