# 公關發布操作手冊

適用於 [peterkuo/webApps](https://github.com/peterkuo/webApps) 的 main 分支與[公開清單](https://peterkuo.github.io/webApps/)。從接手到交回按下列順序操作。文件、舊回條與範例均不授予發布權。

## 1. 接手先決定工作範圍

範例須分段執行，填入經核實的變數。每一步檢查錯誤與原生指令的 $LASTEXITCODE，失敗不往下跑。

先記錄本次真人授權的目標、可修改內容、可否推送、排除項與停工指示。只有盤點權時做到第 3 節，回報候選與缺件。沒有合格項就停。既有的全站體檢、其他批次及未完成草稿不隨接手恢復。

- 研發負責產品內容、測試與版本。GH 發布員負責新品首發、產品部署及投遞。公關負責公開目錄、About、收錄驗收及核銷。產品上線與收錄各自需要授權。
- 依工作區 START-HERE.md、AGENTS.md 及正式 webapp-kit 的 AGENTS.md、publishing.md、docs/LIFECYCLE.md、docs/PRODUCT-STORY.md 查當前規則。核對原問題 ID、真人定案、適用版本及可沿用證據。交接有衝突先停該件。
- 本庫讀 [AGENTS](../AGENTS.md)、[README](../README.md)、[交接](HANDOFF.md)、[維護知識](KNOWLEDGE.md)、[素材授權](RIGHTS.md) 與[公關憲法](PR-CONSTITUTION.md)。編輯品質以憲法全文為準。禁止公開私人交接、審查報告、帳號資訊、機器路徑及鎖憑證。

## 2. 分清工作區、發布副本與鎖

以下用 PowerShell。從正式工作區根目錄執行第一段。正式工具庫負責跨窗口協調。發布器按相對位置找相鄰工具庫，隔離副本可能看到另一份資料庫。先比對兩者版本和工具介面。

~~~powershell
$priorToken = $env:WEBAPP_LOCK_TOKEN
$mainToken = $copyToken = $null
$root = (Get-Location).Path
$kit = Join-Path $root 'webapp-kit'
$repo = Join-Path $root 'webApps'
node "$kit/tools/lock.mjs" status
Set-Location -LiteralPath $repo
git rev-parse --show-toplevel
git status -sb
git remote get-url --push --all origin
git log -1 --oneline
git ls-remote origin refs/heads/main
~~~

1. 核對根目錄、大小寫、唯一推送目的地及分支。正在檢視他人工作時只讀。工作區有修改、落後、分歧或有人施工時，不對它執行建置、切分支、stash、清理、重設或覆蓋。
2. 向本機交接查目前核准的隔離發布副本，將 $repo 改為實際路徑，重新執行上面的目錄及 Git 檢查。需要另建時，從官方 main 複製到全新空白父目錄下的 webApps，旁邊須有相容的 webapp-kit。勿複製他人的工作樹、鎖或佇列資料庫。不能確定權威來源就先停寫。
3. 在專用副本執行以下檢查。工作樹含暫存區及未追蹤檔須乾淨，main、HEAD、origin/main、遠端 main 必須相符。記下發布前完整 SHA，不以資料夾名或版號推測。已有本案未推提交時依第 7 節恢復。

~~~powershell
git fetch origin main
git status --porcelain
git branch --show-current
git rev-parse HEAD origin/main
$before = git rev-parse HEAD
$adjacent = (Resolve-Path ../webapp-kit).Path
node "$adjacent/tools/lock.mjs" status
~~~

手動寫入先按現行派工規則登記預算及批次，再取得正式協調鎖。若相鄰工具庫使用獨立鎖，再依序取得副本鎖。每次只執行適用的命令，確認成功後才繼續。鎖值只留目前程序，不得寫入手冊、提交或回報。第二把失敗先交回第一把。等待上游前釋鎖。

~~~powershell
node "$kit/tools/lock.mjs" acquire webApps PR 'directory publication' 0
# 僅當兩套鎖確實獨立
node "$adjacent/tools/lock.mjs" acquire webApps PR 'directory publication' 0
~~~

將本次租約的 token 安全存入對應變數 $mainToken、$copyToken。執行發布器時 WEBAPP_LOCK_TOKEN 用相鄰庫有效的租約。只有一套時用 $mainToken。長作業按租約以同一庫的 lock.mjs touch 更新。不可強行回收別人的鎖。

## 3. 只讀對帳

~~~powershell
node "$kit/tools/directory-queue.mjs" list --all
node "$kit/tools/product-story.mjs" list
~~~

用腳本按授權 slug 篩選。每款記下原單號、來源庫、slug、正式 URL、version、完整 SHA、修改時間、狀態、批次及是否有後續投遞。並比對正式目錄和離線版，找出漏投、已收錄但版號落後、內容相同而未結案的項目。

- 查產品遠端 main、交付回條、適用的 Verify、Pages 部署與實際線上檔案。下列命令中的 $id 是已核實的 owner/repo，$sha 是交付完整提交。部署清單選該 SHA 的 github-pages 記錄，將編號帶入 $deployment。缺少工作流程須明列，不能填通過。
- 以 git show 讀已確認提交的版本、入口、離線檔、語言及授權資料。逐檔比對正式 URL 的內容，查詢字串可帶 release=完整SHA 避免舊快取。檔名按該產品核實。相同版號不同 SHA 不得混用。未經公開授權、疑似夾帶私人檔案或高風險阻擋未解除，只停該件。
- 隔離投遞先比正式佇列。缺單時在授權內使用下列 enqueue 補送已核實的原交付。若有較新單、processing、hasNext 或其他批次占用，先保留並查明。原單與正式單分別記錄，不照搬數字 ID。

~~~powershell
git ls-remote "https://github.com/$id.git" refs/heads/main
gh run list -R $id --commit $sha --json databaseId,name,status,conclusion,headSha
gh api "repos/$id/deployments?environment=github-pages&sha=$sha"
gh api "repos/$id/deployments/$deployment/statuses"
# 下行只限核實後補投，變數來自同一交付
node "$kit/tools/directory-queue.mjs" enqueue $slug --version $version --sha $sha --url $url --modified $modified
~~~

## 4. 選一條發布路徑

### A. R023 既有列純升版

只適用已收錄、名稱及文案不變、正式工具庫指向正確乾淨目錄的情況。先查正式工具庫選中的實際工作區。若指向其他 AI 正在編輯的目錄，禁止在那裡 flush，改走 B 的隔離手動合批。

~~~powershell
# $approved 是本次逐款核實過的資料列陣列
$names = @($approved | ForEach-Object { $_.folder } | Sort-Object -Unique)
if (!$names.Count -or @($names | Where-Object { $_ -notmatch '^[A-Za-z0-9][A-Za-z0-9_.-]*$' }).Count) { throw 'Check approved names' }
$apps = $names -join ','
node "$kit/tools/directory-queue.mjs" flush --dry-run --apps $apps
~~~

空白範圍可能選到全部。dry-run 僅列候選。逐項比對單號、範圍、版本並重查 SHA。完全一致、具發布權且可用正式庫時才單獨執行下行。不要預設加入 --include-failed。工具會管理寫入鎖，已持有時只傳同庫有效 token。

~~~powershell
node "$kit/tools/directory-queue.mjs" flush --apps $apps
~~~

讀最後一行 JSON 與逐項結果，核對部署、正式站、Local 和佇列。已自動發布或核銷者跳過重複動作，直接做第 6 節對帳。新上架不可混入此路徑。

### B. R040 新收錄、編輯變更或隔離合批

- 逐款建立明確白名單。先用已發布清單做基準，依正式 SHA 讀取產品 tools/directory-names.json、可用的 tools/directory-placement.json 及公開資料。參考共用 tools/public-directory.mjs 的 updateListing，先在副本預覽差異。既有列保留人工名稱、排序、標籤、簡介、精選及建立時間，純升版只更新交付欄位。
- 新列核對唯一 URL、slug、版號、Beta、地區、18 語名稱與一句話 summaryN、搜尋別名、分類、系列、用途及意見回饋入口。依 KNOWLEDGE 的 R240 檢查自動歸位結果。自動歸位只處理已插入的列。
- 依 tools/guide-regions.json 與 tools/guide-languages.json 核對英文、繁中及必要地區專稿。檢查兩處語言路由、索引、分享卡、sitemap、授權、離線連結。僅產生本批所需檔案，避免全量重建覆蓋他人專稿。
- SEO 參考 [多語盲打](../about/zh-tw/typing-studio/)、[台灣薪資](../about/zh-tw/tw-labor-audit/)、[日本履歷表](../about/ja/jp-rirekisho/)、[美國健保](../about/us-plan-showdown/)。從實際需求、例子和限制寫起。核對唯一 H1、標題、摘要、canonical、互返 hreflang、分享標記、結構化資料、產品與介紹互連。法規試算按現行 R274 核對依據，缺件不新增宣稱。沿用已驗證的證據，勿承諾 Google 收錄或排名。
- 產品故事按當次已發布 SHA 讀 docs/PRODUCT-STORY.md。故事未變不重寫。新宣稱、重大改寫或疑義先確認。故事待辦另外結案。

## 5. 手動合批的測試、提交與發布

在已取鎖的發布副本操作。每條命令分開確認結束碼，非零立即停下查原因。純文件維護跳過產品投遞和收錄操作。若建置帶出無關變化，先隔離原因，不把它們夾入提交。

~~~powershell
node tools/offline.mjs
node tools/place-apps.mjs --check
node --test tools/verify.mjs tools/*.test.mjs
git status --short
git diff --stat
git diff --check
~~~

有畫面變更再依瀏覽器規範預覽桌機與手機、搜尋、分類、語言、About、複製連結及離線行為。用腳本比較前後全部 slug、網址、筆數和各語系變更鍵。預期筆數等於原唯一筆數加核准新增數。不要寫死歷史總數。

~~~powershell
# $files 是逐檔審過的相對檔名陣列，$message 是本次提交說明
if (!$files.Count) { throw 'Missing file list' }
git add -- $files
git diff --cached --name-status
git diff --cached --check
~~~

確認暫存區恰等於白名單，無其他修改，才繼續。推送前重查兩端 main、鎖和交付 SHA，任一變動就重新對帳。下行發布器會封存、升版、測試、提交並推送，不另手改版號。

~~~powershell
git commit -m $message -- $files
git status -sb
git ls-remote origin refs/heads/main
$env:WEBAPP_LOCK_TOKEN = $mainToken
if ($copyToken) { $env:WEBAPP_LOCK_TOKEN = $copyToken }
node tools/publish.mjs
git rev-parse HEAD
git ls-remote origin refs/heads/main
~~~

正式發布器依 R044 在推送後處理 sitemap。讀取 sitemap-sync 的 ok、state、sha 與 added。沒有新列通常為 unchanged，勿額外觸發主站。

## 6. 正式驗收與核銷

1. 用第 3 節查詢命令換成 peterkuo/webApps 和發布後的完整 SHA。Verify、Actions、部署與 HTTP 內容分開記錄。必要流程缺失查原因。部署成功後比對正式首頁、version.js、offline.html 和變更資源，逐項比對實際公開內容與該 SHA。核對所有目標連結、版本、唯一筆數、受影響語系和新頁可達性。
2. 重新讀正式佇列，單號、slug、SHA、版號與原交付必須仍相同。已 done 不重做。手動合批僅核銷自己處理且已驗收的單，無批次的 pending 逐筆處理。processing 只可使用本次取得的 batchId 並帶 --batch。遇 hasNext 或換版先重新查核。不可把本次結果套到新單。
3. 每筆結果保留 batchId、folder、version、sha、deployment、directory、directorySha、directoryVersion、directoryDeployment、checkedAt。兩個部署編號分屬產品與清單，時間用 ISO 格式。下例 $result 是已核對的單筆結果物件，$queueId 是正式單號。確認 shell 正確傳遞 JSON。若環境不能保留引號，改用同庫 directory-queue.mjs 匯出的 ack([id], {result})。讀回 updated、skipped 和最終狀態。

~~~powershell
$resultJson = $result | ConvertTo-Json -Compress
node "$kit/tools/directory-queue.mjs" ack $queueId --result $resultJson
node "$kit/tools/directory-queue.mjs" list --all
~~~

隔離副本原單另依授權核對結案，兩邊都要留下對應依據。故事已審閱且必要變更已正式驗收，才用產品完整 SHA 執行下行。文件維護、純版號同步都不代結故事。

~~~powershell
node "$kit/tools/product-story.mjs" ack $slug $sha
~~~

## 7. 中斷、回退與交回

| 現象 | 接手動作 |
|---|---|
| 他人正寫入、鎖衝突、遠端前進 | 保留修改與原始 SHA。停止推送，從最新乾淨基線重新套用本案差異，重新驗收。 |
| 建置或推送失敗 | 比較工作樹、暫存區、本機提交和遠端。遠端未變才續辦尚未完成的階段。不得強推或直接刪除未提交工作。 |
| 已推送但 Pages 未完成 | 查同 SHA 工作流程與部署，待正式內容一致才結案。不要為等快取重複升版。 |
| sitemap-sync 為 pending | 保留已推提交。依 R044 以原完整 SHA 和推送前 SHA 續跑下行，確認仍是目標版本。不要再發布產品。 |
| 內容正確但單未結 | 重查原單及正式內容，只補缺少的核銷。若已變更，保留新單。 |
| 正式站出現回歸 | 停止擴批，記錄受影響 URL、版本及重現條件。在授權內做針對性修復提交，經正常發布器發布新版本，保留歷史。 |

~~~powershell
# 僅限已授權的 R044 續跑，工作目錄為 webApps
node "$adjacent/tools/sitemap-sync.mjs" --after-directory $directorySha $before
~~~

成功、失敗及暫停都要交回本次持有的鎖。以下僅執行本次取得的項目，$note 只寫公開安全的簡短結果。若原有環境值，恢復原值。依規交回額度。

~~~powershell
if ($copyToken) { node "$adjacent/tools/lock.mjs" release $copyToken $note }
if ($mainToken) { node "$kit/tools/lock.mjs" release $mainToken $note }
$env:WEBAPP_LOCK_TOKEN = $priorToken
git status -sb
~~~

本機交接記錄工作副本位置、工具來源、原單與批次、測試證據路徑、未結原因及下一步。對外回報清單前後版本、完整 SHA、Actions、部署、正式 URL、增量、核銷與例外。僅將可公開且可長期沿用的知識寫回本庫。

### 可複製的接手提示

> 你接手 webApps 公關。先讀 docs/PR-OPERATIONS.md，核對本次授權、正式工具庫、最新發布副本和他人修改。按我這次指定的範圍逐款對帳，保留不相關的工作。只有本次明確授權發布才合批 Git 與 GitHub Pages，驗證正式站及離線版後按項核銷。回報版本、提交、部署、處理名單及未結原因。
