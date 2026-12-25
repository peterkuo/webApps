'use strict';

const el = id => document.getElementById(id);
const storageKey = 'webApps.language';
const language = el('language');
const dialog = document.querySelector('dialog');
let choice = matchLanguage(new URLSearchParams(location.search).get('lang'));
try { choice ||= matchLanguage(localStorage.getItem(storageKey)); } catch {}
el('version').textContent = RELEASE;
language.add(new Option('', 'auto'));
for (const [code, text] of Object.entries(messages)) language.add(new Option(text.name,code));

const searchTerms = {
  "pin-guide": "圖釘 母子 雙鏡 指令卡 放大鏡 準星 線色 拆裝 逆序 裝回 電箱 路由器 勘誤 微距 離線 零上傳 图钉 双镜 放大镜 线色 逆序 装回 勘误 pin guide overview macro loupe wire color reverse reassembly wiring card line",
  'snap-urgency': '拍拍急迫卡 急迫 死線 截止 帳單 超商 三段式 條碼 電費 信用卡 停車 效期 藥袋 碎紙 行事曆 鬧鐘 提醒 零上傳 離線 账单 条码 碎纸 日历 闹钟 snap urgency deadline bill barcode code 39 code39 ics valarm calendar alarm shredder sandbox zero upload offline beta 請求書 バーコード 마감 바코드',
  'pill-relay': '藥格 藥丸 針筒 吃藥 鬧鐘 看護 雙語 長輩 防呆 接力 QR pill medication medicine syringe caregiver elderly SOP ICS alarm relay',
  "meter-pair": "抄錶 抄表 雙影帳 双影账 電錶 水錶 瓦斯錶 电表 水表 燃气表 租屋 對帳 对账 房東 房客 0.1 紅字 遮罩 疊影 雙期 圖卡 零OCR 離線 meter pair utility electric water gas landlord tenant reading overlay strip line card offline beta 検針 계량기",
  "pulse-read": "機台 脈搏 破字 修復 七段 顯示器 冰櫃 電子錶 故障燈 閃燈 波形 方波 診斷 頻閃 PWM LED LCD 連閃 診斷卡 LINE 维修 机台 闪烁 故障灯 波形 破字 修复 pulse read pwm repair 7-segment flicker oscilloscope blink fault led square wave diagnostic png",
  "parcel-board": "包裹 管理室 社區 宅配 速遞 催領 看板 馬賽克 零個資 交接 換班 條碼 冷藏 物业 前台 快递 催领 马赛克 零隐私 条码 parcel board mailroom building desk pickup reminder mosaic zero pii line handoff encrypted barcode shelf 宅配 マンション 택배 경비실",
  "same-frame": "相機 拍照 構圖 疊圖 交換 旅遊 取景 合照 相机 拍照 构图 叠图 camera photo framing overlay match background",
  "clock": "桌上型 鐘錶 鐘表 辉光管 輝光管 桌面 時間 时间 desk time watch",
  "timer": "十鍵 六下 倒數計時 鬧鐘 倒計時 計時 煮飯 闹钟 烹饪 alarm cooking countdown",
  "calculator": "計算器 百分比 折扣 計算 计算器 百分数 四則運算 計算紀錄 背景 底圖 照片 相片 透明度 自訂 按鍵音 音效 錄音 声音 录音 壁纸 透明 键盘 discount percentage history photo background wallpaper transparency record recording audio sound effects 録音 効果音 녹음 grabar gravar enregistrer Aufnahme registrare запись kayıt تسجيل रिकॉर्ड রেকর্ড rekam ghi âm บันทึกเสียง",
  "note-paper": "橡皮擦 密技 筆記 手寫 隨手寫 便签 笔记 手写 草稿 白板 memo handwriting sketch",
  "scrolling-text": "多機拼接 接機 機場 迎接 演唱會 應援 舉牌 字幕 拼接 接机 演唱会 应援 LED banner marquee airport pickup concert aeropuerto 空港 迎え 공항",
  "night-light": "床頭 睡眠 助眠 床头 nightlight sleep",
  "fill-light": "自拍 化妝 夜拍 視訊 補光 美妝 拍照 化妆 夜景 视频 自拍照 selfie makeup night photography video lighting maquillaje maquillage schminken trucco maquiagem макияж makyaj 自撮り メイク 夜景 셀카 화장 مكياج मेकअप মেকআপ rias trang điểm แต่งหน้า",
  "lightbox": "臨摹 描紅 畫畫 绘画 临摹 tracing drawing",
  "find-me": "找人 集合 地點 定位 方向 位置 找车 尋車 寻人 GPS meeting location find friends rendez-vous",
  "clinometer": "斜度 傾斜 角度 水平尺 倾斜 tilt slope angle",
  "sound-meter": "分貝 分贝 噪音 噪聲 噪声 音量 聲音 db decibels noise décibels decibelios dezibel decibéis децибел デシベル 데시벨 ديسيبل เดซิเบล",
  "tempo": "節奏 拍子 練琴 节奏 练琴 BPM rhythm beat",
  "tuner": "樂器 吉他 音準 音高 调音 音准 guitar pitch tuning",
  "big-text-board": "重聽長輩 放大 接機 舉牌 溝通 聽障 對話 長輩 接机 举牌 沟通 听障 airport pickup sign large text accessibility aeropuerto 空港 공항",
  "typing-studio": "注音 ㄅㄆㄇ 鍵盤 盲打 指法 打字 键盘 zhuyin bopomofo keyboard touch typing",
  "typing-test-zh": "防背題 中打 中文輸入 中文输入 typing Chinese CPM",
  "typing-test-en": "防背題 英打 英文輸入 英文输入 typing English WPM",
  "stopwatch": "碼表 秒錶 秒表 碼錶 跑步 分段 计时 码表 laps split stopwatch",
  "simple-stopwatch": "簡易碼錶 簡易碼表 極簡碼錶 碼表 秒錶 秒表 碼錶 長輩 简单 码表 stopwatch",
  "mental-math": "心算練習 自定難度 數學 算術 口算 数学 算术 arithmetic math quiz",
  "dice": "骰子 色子 骰寶 桌遊 桌游 roll dice",
  "drinks": "喝水 珍奶 奶茶 啤酒 飲料 饮料 bubble tea beer",
  "counter": "大按鍵 加一 +1 人數 次數 點名 人数 次数 tally count",
  "lucky-top": "抽籤 運氣 運勢 抽签 运气 祝福 fortune luck",
  "countdown": "倒數日 紀念日 倒數 生日 倒计时 纪念日 countdown days anniversary birthday",
  "focus-clock": "讀書 番茄鐘 番茄工作法 白噪音 环境音 番茄钟 專心 pomodoro study focus",
  "xiangqi": "象棋 中國象棋 中国象棋 殘局 残局 棋譜 棋谱 紅方 黑方 電腦 AI xiangqi chinese chess endgame pgn fen シャンチー 중국장기 cờ tướng หมากรุกจีน",
  "xiangqi-master": "象棋大師 象棋大师 特級大師 特级大师 人類天花板 人类天花板 中國象棋 中国象棋 殘局 残局 棋譜 棋谱 GPL WASM NNUE Pikafish xiangqi master grandmaster chinese chess endgame pgn fen シャンチーマスター 중국장기 마스터 cờ tướng đại sư เซียนหมากรุกจีน",
  "chess": "西洋棋 國際象棋 国际象棋 殘局 残局 棋譜 棋谱 名局 電腦 AI P2P chess endgame pgn fen study チェス 체스 cờ vua หมากรุกสากล",
  "chess-master": "西洋棋大師 國際象棋大師 国际象棋大师 特級大師 特级大师 Stockfish NNUE WASM GPL chess master grandmaster 3400 ELO チェスマスター 체스 마스터",
  "rock-paper-scissors": "猜拳 剪刀石頭布 剪刀石头布 防作弊 防慢出 SHA-256 QR P2P 觀戰 观战 rps rock paper scissors janken じゃんけん 가위바위보",
  "othello": "黑白棋 奧賽羅棋 奥赛罗棋 翻轉棋 翻转棋 蘋果棋 苹果棋 殘局 残局 名局 棋譜 棋谱 位元棋盤 bitboard othello reversi リバーシ オセロ 오델로 cờ lật โอเทลโล่",
  "othello-master": "黑白棋大師 黑白棋大师 奧賽羅大師 奥赛罗大师 世界冠軍 世界冠军 Egaroucid WASM GPL othello master reversi オセロマスター 오델로 마스터",
  "gomoku": "五子棋 連珠 连珠 禁手 無禁手 无禁手 VCF 算殺 算杀 殘局 残局 名局 gomoku renju five in a row 五目並べ 오목 cờ caro โกโมกุ",
  "gomoku-master": "五子棋大師 五子棋大师 連珠大師 连珠大师 世界冠軍 世界冠军 Rapfi Mix9svq NNUE WASM GPL gomoku master renju 五目並べマスター 오목 마스터",
  "connect-four": "四子棋 四子連珠 四子连珠 49-bit bitboard 殘局 残局 名局 connect four connect 4 四目並べ 사목 puissance 4 vier gewinnt",
  "battleship": "海戰棋 海战棋 戰艦 战舰 防作弊 SHA-256 貝氏 贝氏 Bayesian 悔棋 練習題 练习题 P2P battleship naval battle バトルシップ 해전게임",
  "stage-draw": "抽獎 抽籤 摸彩 尾牙 大螢幕 投影 補抽 交換禮物 抽签 摸彩箱 抽奖 大屏 补抽 raffle lucky draw stage projector giveaway 抽選 くじ引き 추첨 뽑기",
  "chroma-daily": "調色 配色 色彩 色感 色票 色差 記憶 每日挑戰 调色 配色 色彩 色差 记忆 每日挑战 color palette pantone ciede2000 delta e wordle poster memory hue saturation カラー 色当て カラーテスト 색상 색감 색차",
  "snap-polish": "截圖 美化 打碼 馬賽克 模糊 標註 紅框 步驟 EXIF 去敏 截图 美化 打码 马赛克 模糊 标注 screenshot redact mosaic blur pixelate exif strip annotate callout macos frame スクショ モザイク ぼかし 注釈 스크린샷 모자이크 블러 캡처",
  "trip-tax": "旅遊 分帳 退稅 免稅 匯率 刷卡 回饋 唐吉訶德 藥妝 日本 自由行 結算 最小轉帳 旅游 分账 退税 免税 汇率 返现 药妆 结算 travel split expense bill tax free refund cashback fx jpy krw eur usd donki line 旅行 割り勘 免税 還元 ドンキ 여행 정산 면세 환율",
  "sign-local": "PDF 簽名 簽署 透明印章 紅章 印章 去背 蓋章 合約 勞務報酬單 離線 签名 签署 透明印章 红章 去背 盖章 合同 离线 sign signature stamp seal transparent red ink contract invoice offline pdf ハンコ 印鑑 署名 透過 도장 서명 투명",
  "sync-check": "心電感應 默契 測驗 光譜 情侶 閨蜜 死黨 盲猜 限動 IG 吐槽 反殺 零後端 心电感应 默契 测验 光谱 情侣 闺蜜 盲猜 快拍 吐槽 反杀 telepathy sync spectrum quiz url hash couple bestie roast ig story serverless 以心伝心 クイズ 텔레파시 퀴즈",
  "mask-study": "紅膜 挖空 膠帶 暗記 紅膜濾鏡 講義 筆記 拍照 背誦 國考 生物 民法 考前 離線 红膜 挖空 胶带 暗记 讲义 笔记 背诵 akashito red sheet masking tape study quiz notes photo exam biology law offline 暗記 赤シート テープ 암기 빨간셀로판 가림막",
  "amazons": "亞馬遜棋 亚马逊棋 領地 领地 皇后 射箭 首手交換 首手交换 Pie Rule 殘局 残局 打譜 打谱 名局 圍殺 围杀 10x10 8x8 6x6 P2P amazons game of the amazons territory queen arrow アマゾンズ 아마존스 cờ amazon หมากแอมะซอน",
  "batch-pix": "圖片 壓縮 裁切 浮水印 批次 百張 瘦身 轉檔 打包 ZIP WebP JPEG PNG 蝦皮 IG 貼文 限動 Reels YouTube TinyPNG 離線 零上傳 图片 压缩 裁剪 水印 批量 离线 batch compress resize crop watermark zip local image shrink optimizer 一括圧縮 일괄 압축",
  "undercover-pass": "誰是臥底 臥底 派對 桌遊 一機 傳玩 防偷窺 長按 投票 處決 影帝 限動 IG 夜市 喝酒 谁是卧底 卧底 派对 桌游 一机 防偷窥 投票 undercover pass spy party game pass and play hold to peek boba drinking game mvp poster アンダーカバー ライアー 게임 infiltré maulwurf infiltrato шпион",
  "rent-power": "租屋 電費 台電 累進 級距 房東 溢收 珍奶 2024 2025 新制 平均電價 分租套房 共用總錶 對帳圖卡 LINE Threads Dcard 租房 电费 房东 阶梯 rentpower rent power taipower electricity bill utility auditor taiwan kwh 賃貸 電気代 전기요금",
  "ear-wordle": "聽音 猜旋律 音感 絕對音感 相對音感 鋼琴 電鋼琴 每日挑戰 聽力 視唱 練耳 听音 猜旋律 音感 钢琴 电钢琴 练耳 earwordle ear wordle melody pitch piano solfege do re mi c4 wordle ear training music quiz 音当て 耳コピ 멜로디 청음",
  "flash-deck": "閃卡 記憶卡 單字卡 單詞卡 背單字 間隔重複 SM-2 翻卡 四選一 配對 消消樂 朗讀 離線 免費 闪卡 单词卡 背单词 翻卡 flashcard flashcards deck quizlet anki spaced repetition sm2 match quiz tts 単語カード フラッシュカード 暗記 플래시카드 단어장",
  "finger-roulette": "指尖命運輪盤 指尖轮盘 多指 觸控 抽籤 誰買單 買單 喝酒 真心話 大冒險 外送 分隊 派對 酒吧 桌遊 破冰 離線 finger roulette multi touch party picker who pays drinks teams neon",
  "pdf-forge": "PDF 合併 合并 拆分 抽頁 抽页 旋轉 旋转 頁碼 页码 浮水印 水印 零上傳 零上传 本機 本地 圖片轉PDF 图片转PDF merge split reorder rotate extract watermark page number offline local zero upload pdf-lib 結合 並べ替え 병합 분할",
  "film-carousel": "EXIF 膠片 相框 胶片 徠卡 徕卡 富士 拍立得 暗房 輪播 轮播 無縫 无缝 切片 IG Instagram 4:5 1080x1350 film frame carousel slicer leica polaroid darkroom fujifilm ricoh フィルム 枠 カルーセル 필름 프레임",
  "sound-nest": "白噪音 混音台 環境音 雨聲 棕色噪音 粉紅噪音 森林 微風 頌缽 助眠 睡眠定時 漸弱 讀書 專注 台北雨夜 深夜寫程式 辦公室隔音 離線 零音檔 白噪音混音台 环境音 雨声 专注 助眠 睡眠定时 white noise ambient mixer soundscape brown noise pink noise rain wind warm hum drone singing bowl sleep timer focus study coding webaudio dsp offline ホワイトノイズ 環境音 雨音 백색소음 환경음 빗소리",
  "print-sheet": "影印台紙 影印 證件 身分證 健保卡 存摺 收據 發票 報帳 A4 1:1 實尺寸 浮水印 防盜 黑白影印 大頭照 4x6 2吋 超商 ibon FamiPort 零上傳 離線 复印台纸 证件 身份证 收据 发票 水印 证件照 print sheet id card receipt passbook passport photo a4 4x6 watermark photocopy pdf offline 印刷レイアウト 身分証 領収書 証明写真 인쇄 배치지 신분증 영수증 증명사진",
  "big-two": "大老二 老二 撲克 撲克牌 台灣 鋤大地 锄大地 香港 殘局 牌譜 P2P 加密 AI 離線 四人 big two big2 pusoy dos capsa banting poker cards climbing mental poker sra offline ビッグ2 빅 투",
  "checkers": "西洋跳棋 國際跳棋 国际跳棋 吃子 連跳 连跳 王棋 checkers draughts 8x8 AI P2P チェッカー 체커 cờ đam หมากฮอส",
  "dark-chess": "台灣暗棋 台湾暗棋 暗棋 翻棋 半盤象棋 半盘象棋 炮翻山 連吃 连吃 盲棋 dark chess banqi taiwanese chess 暗駒 장기",
  "go-19x19": "圍棋 围棋 19路 19x19 手談 手谈 打譜 打谱 死活 劫 貼目 贴目 數子 数子 go baduk weiqi 囲碁 바둑 cờ vây หมากล้อม",
  "go-19x19-master": "圍棋大師 围棋大师 19路 19x19 特級大師 特级大师 KataGo WASM NNUE AI 勝率 胜率 目差 死活 棋譜 go master baduk weiqi 囲碁マスター 바둑 마스터",
  "liars-dice": "吹牛骰 吹牛 骰盅 防作弊 SHA-256 派對 派对 聚會 聚会 喝酒 桌遊 桌游 P2P QR liars dice perudo bluff dice commit reveal ブラフ ライアーズダイス",
  "mancala": "播棋 寶石棋 宝石棋 非洲棋 卡拉棋 6級AI 殘局 残局 名局 P2P mancala kalah oware sowing board game マンカラ 만칼라 ô ăn quan หมากหลุม",
  "quoridor": "步步為營 步步为营 圍牆棋 围墙棋 迷宮棋 迷宫棋 桌遊 桌游 6級AI P2P quoridor wall maze abstract strategy コリドール 쿼리도",
  "personal-color": "四季個人色彩 個人色彩 色彩診斷 冷暖皮 四季型 春夏秋冬 暖亮 冷柔 暖深 冷豔 色布 金銀 飾品 測驗 色票 卡 零上傳 本機 離線 个人色彩 色彩诊断 冷暖皮 金银 测试 personal color draping undertone spring summer autumn winter gold silver quiz palette card png パーソナルカラー 퍼스널컬러 colorimetría armocromia",
  "id-photo-crop": "證件照 大頭照 半身照 護照 美簽 日簽 申根 身分證 1吋 2吋 35x45 4x6 沖洗 排版 300DPI 超商 去背 白底 藍底 紅底 亮度 色溫 零上傳 離線 证件照 护照 美签 日签 裁剪 冲印 排版 id photo passport visa crop 2x2 4x6 print sheet 300dpi background offline 証明写真 パスポート 증명사진 여권",
  "resume-craft": "履歷 履歷工坊 履歷產生器 履歷表 求職 自傳 工作經歷 ATS A4 PDF 無浮水印 免費 離線 JSON 匯出 備份 简历 简历工坊 简历生成器 求职 无水印 离线 resume craft cv builder maker ats a4 pdf export json backup free no watermark offline 履歴書 職務経歴書 이력서 생성기 cv erstellen",
  "watermark-shield": "浮水印 證件浮水印 防盜 身分證 護照 合約 租屋 簽約 信用卡 入職 批次 ZIP 離線 斷網 零上傳 EXIF 清除 水印 证件水印 防盗 身份证 护照 合同 watermark shield id passport contract anti-theft batch offline exif 透かし 워터마크",
  "word-guess-daily": "每日五字猜詞 五字猜詞 猜詞 猜單字 英文猜詞 無限練習 每日挑戰 色盲 連勝 戰績 離線 無廣告 每日五字猜词 猜词 猜单词 wordle word guess daily 5 letter puzzle practice streak colorblind emoji share offline free",
  "hiit-tabata": "間歇計時 Tabata HIIT EMOM 7分鐘徒手 健身計時 運動計時 倒數 衝刺 休息 防休眠 3-2-1-GO 提示音 離線 零廣告 免訂閱 URL分享 间歇计时 健身计时 运动计时 workout interval timer bodyweight wake lock web audio custom shareable offline ad-free タバタ 타바타 temporizador",
  "fire-planner": "財務自由 蒙地卡羅 退休 提領率 4%法則 股災 順序風險 實質購買力 通膨 財務規劃 财务自由 蒙特卡洛 退休 提领率 通胀 fire planner projectionlab monte carlo retirement swr 4 percent rule coast lean fat fire sequence of returns ファイア モンテカルロ 資産運用 은퇴 몬테카를로",
  "mortgage-lab": "房貸 房貸試算 房貸精算室 攤還 本息平均 本金平均 寬限期 提前還款 提前還本 升息 壓力測試 ETF 淨資產 匯出 CSV 零廣告 離線 房贷 摊还 宽限期 提前还款 等额本息 等额本金 mortgage loan amortization grace period early repayment prepay vs etf csv offline ad-free 住宅ローン 繰り上げ返済 주택담보대출 중도상환",
  "texas-holdem": "德州撲克 德撲 德州扑克 撲克牌 撲克 邊池 短牌 無限注 底池限注 勝率 底池賠率 翻牌 轉牌 河牌 單挑 離線 texas holdem poker no limit pot limit short deck 6+ side pot equity pot odds heads up mental poker sra offline free テキサスホールデム 텍사스 홀덤 póker pôquer холдем",
  "cycle-private": "經期 月經 生理期 排卵 易孕期 私密 日曆 備份 加密 PIN 提醒 经期 月经 排卵 易孕 私密 日历 零云端 零雲端 period cycle ovulation fertility calendar private zero cloud offline encrypted json backup ics reminder pin lock 生理日 カレンダー 排卵 妊活 생리 캘린더 배란",
  "sudoku-zen": "數獨 純淨數獨 邏輯教練 筆記 候選數 唯一解 悔棋 護眼 大字 長輩 零廣告 離線 数独 纯净数独 逻辑教练 笔记 唯一解 悔棋 护眼 大字 零广告 离线 sudoku zen logic coach pencil marks notes unique solution undo high contrast dark mode ad-free offline 数独 ナンプレ 스도쿠 سودوكو सुडोकू",
  "booth-caliper": "名片即卡尺 名片 卡尺 樣品 樣本 展場 業務 報價 估價 規格卡 透視 校正 量測 毫米 mm vcard vcf ics 交期 離線 零上傳 booth caliper homography business card quote spec sheet 90x54 名片量测 报价 规格卡 离线",
  "tax-radar": "統編雷達 統編 發票 電子發票 雙碼 報帳 零用金 重複請款 跨期 漏打統編 打錯統編 CSV Excel 退件 圖卡 離線 零上傳 统编雷达 发票 电子发票 双码 报账 重复请款 tax radar taiwan einvoice invoice qr dual qr expense receipt csv",
  "shogi": "將棋 将棋 日本將棋 日本将棋 詰將棋 诘将棋 棋譜 棋谱 打入 升變 升变 6級AI P2P shogi japanese chess tsumeshogi 将棋 쇼기 cờ tướng nhật โชงิ"
};

function matchesSearch(fields, query) {
  const fold = text => text.normalize('NFKC').toLowerCase();
  const haystack = fold(fields.join(' '));
  return fold(query).trim().split(/\s+/).every(word => haystack.includes(word));
}

function shareURL(href) {
  const url = new URL(href);
  url.searchParams.delete('from');
  url.searchParams.delete('__launch');
  return url.href;
}

let copyTimer;
function copyButton(entry) {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'copy';
  button.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="8" y="8" width="12" height="13" rx="2"/><path d="M15 5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2"/></svg>';
  button.onclick = async () => {
    const address = shareURL(entry.href);
    const labels = messages[document.documentElement.lang];
    try {
      await navigator.clipboard.writeText(address);
    } catch {
      // File previews and restricted clipboard contexts still allow manual copy.
      window.prompt(labels.copyLink, address);
      return;
    }
    const status = el('copyStatus');
    status.textContent = labels.copied+' · '+entry.querySelector('strong').textContent;
    clearTimeout(copyTimer);
    copyTimer = setTimeout(() => { status.textContent = ''; }, 2000);
  };
  return button;
}


const REGIONS = ['JP','US','DE','GB','KR','TW','FR','CA'];
const REGION_FLAGS = {JP:'🇯🇵',US:'🇺🇸',DE:'🇩🇪',GB:'🇬🇧',KR:'🇰🇷',TW:'🇹🇼',FR:'🇫🇷',CA:'🇨🇦'};
const REGION_NAMES = {
  en:     {label:'Regional', all:'All', JP:'Japan', US:'USA', DE:'Germany', GB:'UK', KR:'Korea', TW:'Taiwan', FR:'France', CA:'Canada'},
  'zh-TW':{label:'各國特化', all:'全部', JP:'日本', US:'美國', DE:'德國', GB:'英國', KR:'韓國', TW:'台灣', FR:'法國', CA:'加拿大'},
  'zh-CN':{label:'各国特化', all:'全部', JP:'日本', US:'美国', DE:'德国', GB:'英国', KR:'韩国', TW:'台湾', FR:'法国', CA:'加拿大'},
  ja:     {label:'地域特化', all:'すべて', JP:'日本', US:'米国', DE:'ドイツ', GB:'英国', KR:'韓国', TW:'台湾', FR:'フランス', CA:'カナダ'},
  ko:     {label:'지역 특화', all:'전체', JP:'일본', US:'미국', DE:'독일', GB:'영국', KR:'한국', TW:'대만', FR:'프랑스', CA:'캐나다'},
  de:     {label:'Regional', all:'Alle', JP:'Japan', US:'USA', DE:'Deutschland', GB:'UK', KR:'Korea', TW:'Taiwan', FR:'Frankreich', CA:'Kanada'},
  fr:     {label:'Régional', all:'Tous', JP:'Japon', US:'USA', DE:'Allemagne', GB:'R.-U.', KR:'Corée', TW:'Taïwan', FR:'France', CA:'Canada'}
};
const LANG_PREFERRED_REGIONS = {'zh-TW':['TW'], ja:['JP'], ko:['KR'], de:['DE'], fr:['FR','CA'], en:['US','GB','CA']};

function readInitialRegion() {
  if (typeof location === 'undefined') return '';
  const search = location.search || '';
  const fromQuery = typeof URLSearchParams === 'function'
    ? new URLSearchParams(search).get('region')
    : (search.match(/(?:^\?|&)region=([A-Za-z]{2})(?:&|$)/i) || [])[1];
  const fromHash = ((location.hash || '').match(/(?:^|[#&])region=([A-Za-z]{2})(?:&|$)/i) || [])[1];
  const raw = (fromQuery || fromHash || '').toUpperCase();
  return REGIONS.includes(raw) ? raw : '';
}
let activeRegion = readInitialRegion();

const query = el('query');
// Keep the whole native link for keyboard, context menu and new-tab actions.
const entries = [...document.querySelectorAll('a.entry')];
entries.forEach((entry,i)=>{
  const name=entry.querySelector('strong');
  name.id='tool-'+i;
  // The shared publisher may append a new entry before its copy is ready.
  const detail=entry.querySelector('small');
  if (!detail.dataset.text) {
    detail.removeAttribute('dir');
    detail.dataset.text = directoryCategory(new URL(entry.href).pathname.split('/')[1]);
  }
  detail.id='description-'+i;
  entry.setAttribute('aria-labelledby',name.id);
  entry.setAttribute('aria-describedby',detail.id);
  selectFromEdges(entry,name,entry.querySelector('code'),detail);
  guardLinkGesture(entry);
});
for (const link of document.links) selectableLink(link);

// Build 8-country regional directory filter bar (JP/US/DE/GB/KR/TW/FR/CA).
const regionCounts = Object.fromEntries(REGIONS.map(r => [r, 0]));
for (const entry of entries) {
  const r = (entry.dataset.region || '').toUpperCase();
  if (r && Object.hasOwn(regionCounts, r)) regionCounts[r]++;
}
const regionBar = document.createElement('div');
regionBar.id = 'regionBar';
regionBar.className = 'region-bar';
const regionLabelEl = document.createElement('span');
regionLabelEl.className = 'region-label';
regionBar.append(regionLabelEl);
const regionButtons = new Map();
function makeRegionPill(code) {
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'region-pill';
  btn.dataset.region = code;
  btn.onclick = () => {
    activeRegion = activeRegion === code ? '' : code;
    if (location.protocol !== 'file:') {
      const url = new URL(location.href);
      if (activeRegion) url.searchParams.set('region', activeRegion);
      else url.searchParams.delete('region');
      if (/region=/i.test(url.hash)) url.hash = '';
      history.replaceState(null, '', url);
    }
    syncRegionUI();
    filter();
  };
  regionBar.append(btn);
  regionButtons.set(code, btn);
}
makeRegionPill('');
for (const code of REGIONS) makeRegionPill(code);
document.querySelector('.tools')?.after(regionBar);

function syncRegionUI() {
  const lang = document.documentElement.lang || 'en';
  const labels = REGION_NAMES[lang] || REGION_NAMES.en;
  regionLabelEl.textContent = labels.label;
  for (const [code, btn] of regionButtons) {
    btn.setAttribute('aria-pressed', String(activeRegion === code));
    if (!code) {
      btn.textContent = labels.all;
    } else {
      const count = regionCounts[code] || 0;
      btn.innerHTML = `${REGION_FLAGS[code]} ${labels[code]} <small>${count}</small>`;
    }
  }
  const preferred = LANG_PREFERRED_REGIONS[lang] || [];
  for (const entry of entries) {
    const r = (entry.dataset.region || '').toUpperCase();
    const row = entry.parentElement;
    if (row) row.classList.toggle('region-deprioritized', !activeRegion && !!r && !preferred.includes(r));
  }
}

const view = directoryView(document.querySelector('nav'),'webApps.view.','category');
view.setItems(entries.map((entry,i) => {
  const row = document.createElement('div');
  row.className = 'listing';
  const star = document.createElement('button');
  star.className = 'star';
  star.type = 'button';
  const date = entry.querySelector('time');
  const name = () => entry.querySelector('strong').textContent;
  const id = new URL(entry.href).pathname.split('/')[1];
  const region = (entry.dataset.region || '').toUpperCase();
  // Keep names in the document for the initial translation, before grouping.
  entry.before(row);
  row.append(star,entry,copyButton(entry));
  return {row,star,id,region,date,name,entry,i,created:Date.parse(date.dataset.created),modified:Date.parse(date.dateTime)};
}), (item,group) => {
  if (activeRegion && item.region !== activeRegion) return false;
  const text = [item.name(), messages.en['app'+item.i], item.id, item.region, group, searchTerms[item.id],
    item.entry.querySelector('small').textContent, messages.en['summary'+item.i],
    item.entry.href, item.entry.querySelector('code').textContent];
  return matchesSearch(text,query.value);
});

window.addEventListener('hashchange', () => {
  const next = readInitialRegion();
  if (next !== activeRegion) { activeRegion = next; syncRegionUI(); filter(); }
});

function filter() {
  const total = view.filter();
  el('total').textContent = total;
  el('empty').hidden = !!total;
  el('reset').hidden = !query.value;
}
query.oninput = filter;
el('reset').onclick = () => { query.value=''; filter(); query.focus(); };
window.addEventListener('pageshow',filter);

function translate() {
  const code = choice || detectLanguage(navigator.languages, navigator.language);
  const t = messages[code];
  document.documentElement.lang = code;
  updateInstallName(code);
  document.documentElement.dir = code === 'ar' ? 'rtl' : 'ltr';
  query.placeholder = t.search;
  query.setAttribute('aria-label',t.search);
  language.options[0].textContent = t.auto;
  language.value = choice || 'auto';
  for (const id of ['language','help','close']) el(id).setAttribute('aria-label',t[id]);
  for (const node of document.querySelectorAll('[data-text]')) node.textContent = t[node.dataset.text];
  const spirit = document.querySelector('.hero-spirit');
  if (spirit && spirit.textContent) {
    const raw = spirit.textContent;
    spirit.textContent = '';
    for (const part of raw.split(/\b(Token|Time|Thought)\b/)) {
      if (part === 'Token' || part === 'Time' || part === 'Thought') {
        const mark = document.createElement('span');
        mark.className = 'ttt';
        mark.textContent = 'T';
        spirit.append(mark, part.slice(1));
      } else if (part) {
        spirit.append(part);
      }
    }
  }
  for (const entry of entries) {
    const button=entry.parentNode.querySelector('.copy');
    button.title=t.copyLink;
    button.setAttribute('aria-label',t.copyLink+' · '+entry.querySelector('strong').textContent);
    const destination = directoryURL(entry.href,code);
    entry.setAttribute('href',destination);
    const region = (entry.dataset.region || '').toUpperCase();
    if (region) {
      const strong = entry.querySelector('strong');
      let badge = strong.querySelector('.region-badge');
      if (!badge) {
        badge = document.createElement('span');
        badge.className = 'region-badge';
        badge.setAttribute('dir', 'ltr');
        strong.append(badge);
      }
      badge.textContent = region;
    }
  }
  syncRegionUI();
  view.translate(code,t);
  filter();
}
language.onchange = () => {
  choice = matchLanguage(language.value);
  try {
    if (choice) localStorage.setItem(storageKey, choice);
    else localStorage.removeItem(storageKey);
  } catch {}
  if (location.protocol !== 'file:') {
    const url = new URL(location.href);
    url.searchParams.delete('lang');
    history.replaceState(null,'',url);
  }
  translate();
};
window.addEventListener('languagechange',()=>{ if (!choice) translate(); });
el('help').onclick = () => dialog.showModal();
translate();
