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
  "shogi": "將棋 将棋 日本將棋 日本将棋 詰將棋 诘将棋 棋譜 棋谱 打入 升變 升变 6級AI P2P shogi japanese chess tsumeshogi 将棋 쇼기 cờ tướng nhật โชงิ",
  "spot-report": "spot report Spot Report 現場回報 现场回报 現場レポート 현장 리포트",
  "shelf-pick": "shelf pick ShelfPick 貨架補貨條 货架补货条 棚スキャン補充表 진열대 보충표",
  "align-dial": "align dial Align Dial Align Dial 視覺精度日測 Align Dial 视觉精度日测 Align Dial 視覚精度テスト Align Dial 시각 정밀도",
  "desk-stand": "desk stand Desk Stand 極簡立牌印製 极简立牌印制 卓上スタンド印刷 탁상 스탠드 인쇄",
  "dot-year": "dot year Dot Year 一格一記 365 點陣牆 一格一记 365 点阵墙 ドットイヤー 365 도트 이어 365",
  "brain-pulse": "brain pulse Brain Pulse 60 秒專注體溫計 60 秒专注体温计 60秒集中度チェック 60초 집중도 체크",
  "wash-label": "wash label Can I Dry It? 這件能烘嗎？ 这件能烘吗？ これ乾燥機OK？ 건조기 돌려도 될까?",
  "tilt-charades": "tilt charades Tilt Charades 歪頭有戲 歪头有戏 おでこでジェスチャー 이마 맞추기",
  "remote-guide": "remote guide Grandma's Remote Guide 阿嬤的遙控器 奶奶的遥控器 おばあちゃんのリモコン図解 할머니 리모컨 안내 카드",
  "sight-read": "sight read Sight Read 靜心視譜 静心视谱 譜読み練習 악보 읽기",
  "life-dial": "life dial Life Dial 生活神算 暮らしの目盛り 생활 눈금 퀴즈",
  "make-ten": "make ten Make 10 Grid 湊十消除 凑十消除 メイク10グリッド 텐 메이킹 그리드",
  "block-zen": "block zen Block Zen 原木無重力方塊 原木无重力方块 ウッドブロック禅 우드 블록 젠",
  "one-stroke": "one stroke One-Stroke Path 一筆清場 一笔清场 一筆パズル 한붓그리기",
  "ray-mirror": "ray mirror Ray Mirror 極簡光束 极简光束 レイミラー 레이 미러",
  "high-low-stage": "high low stage High-Low Stage 高低翻倍局 ハイ＆ロー 하이로우 스테이지",
  "table-mines": "table mines Table Mines 黑金掃雷 黑金扫雷 テーブル地雷ゲーム 테이블 지뢰",
  "sand-sort": "sand sort Sand Sort 無印磨砂色層歸位 磨砂色层归位 すりガラス砂ソート 간유리 모래 정렬",
  "slide-wood": "slide wood Slide Wood 木質滑塊出庫 木质滑块出库 木製スライドパズル 우드 슬라이드",
  "blackbox-bomb": "blackbox bomb Blackbox Bomb 黑盒子定時炸彈 黑盒子定时炸弹 シークレット時限爆弾 시크릿 시한폭탄",
  "schulte-chain": "schulte chain Schulte Chain 舒爾特方格與無限接龍 舒尔特方格与无限接龙 シュルテ表・無限チェーン 슐테 테이블 체인",
  "blind-tempo": "blind tempo Blind Tempo 盲時紙帶 盲时纸带 ブラインド・テンポ 블라인드 템포",
  "labor-receipt": "labor receipt Labor Receipt 零上傳勞報單 零上传劳务报酬单 報酬領収書作成 노무보수 영수증 TW",
  "secret-scale": "secret scale Secret Scale 秘密刻度 ひみつの目盛り 비밀 눈금",
  "chat-blur": "chat blur Chat Blur Stitch 對話打碼拼長圖 对话打码拼长图 トークぼかし結合 채팅 모자이크 이어붙이기",
  "blind-arrow": "blind arrow Blind Arrow 暗箭難防 暗箭难防 ブラインド・アロー 블라인드 애로우",
  "stand-up-crowd": "stand up crowd Stand Up Crowd 全場站起來 全场站起来 みんなで起立 다 같이 일어서",
  "still-here": "still here Still Here? 哪張還在？ 哪张还在？ どれが残ってる？ 뭐가 남았나요?",
  "stage-buzzer": "stage buzzer Stage Buzzer 綜藝搶答控場台 综艺抢答控场台 早押しブザー 퀴즈 부저",
  "list-match": "list match List Match 名單對帳器 名单对账器 リスト照合 명단 대조기",
  "cart-split": "cart split Cart Split 拆單算券機 拆单算券机 注文分割クーポン計算 주문 분할 쿠폰 계산기",
  "world-words": "world words World Words 世界微光詞 世界微光词 世界の微光のことば 세계의 미광 단어",
  "net-fold": "net fold Net Fold Workshop 展開圖折紙工坊 展开图折纸工坊 展開図おりがみ工房 전개도 접기 공방",
  "pocket-radio": "pocket radio Pocket Radio 掌心老收音機 掌心老收音机 ポケットラジオ 포켓 라디오",
  "dictation-box": "dictation box Dictation Box 國英聽寫考官 国英听写考官 書き取りテスト 받아쓰기 시험기",
  "screen-ruler": "screen ruler Screen Ruler 貼屏尺寸比對尺 贴屏尺寸比对尺 画面定規 화면 자",
  "pixel-peel": "pixel peel Pixel Peel 像素剝離 像素剥离 ピクセルピール 픽셀 필",
  "letter-shards": "letter shards Letter Shards 書信斷片 书信断片 書簡の断片 서간의 조각들",
  "column-math": "column math Column Math Pad 直式位值算術墊 竖式位值算术垫 筆算ノート 세로셈 공책",
  "flip-score": "flip score Flip Score 翻頁計分牌 翻页计分牌 フリップスコアボード 플립 점수판",
  "atelier-notes": "atelier notes Atelier Notes 畫室手記 画室手记 アトリエ手記 아틀리에 수기",
  "times-grid": "times grid Times Grid 九九乘法點陣盤 九九乘法点阵盘 九九ドット盤 구구단 점판",
  "time-dial": "time dial Time Dial 撥撥認時鐘 拨拨认时钟 とけいのれんしゅう 시계 읽기 연습",
  "recorder-board": "recorder board Soprano Recorder Chart 高音直笛指法板 高音竖笛指法板 ソプラノリコーダー運指表 소프라노 리코더 운지표",
  "angle-bench": "angle bench Angle Bench 壓克力幾何量角台 亚克力几何量角台 分度器ベンチ 각도기 벤치",
  "warm-cup": "warm cup Warm Cup 溫著一杯茶 温着一杯茶 あたたかい一杯 따뜻한 한 잔",
  "frac-slice": "frac slice Fraction Slice 分數磁吸切分盤 分数磁吸切分盘 分数マグネット盤 분수 자석 원판",
  "offline-answering": "offline answering Offline Answering 離線答錄機 离线答录机 オフライン留守電 오프라인 자동응답기",
  "prism-letter": "prism letter Prism Letter 借一道光 光の便箋 빛의 편지",
  "nature-heuristics": "nature heuristics Nature Heuristics 自然演算法 自然算法 自然のアルゴリズム 자연의 알고리즘",
  "sky-swatch": "sky swatch Sky Swatch 此刻窗外色票 此刻窗外色卡 窓辺の空スウォッチ 창밖 하늘 색표",
  "balance-beam": "balance beam Brass Balance 黃銅天平代數 黄铜天平代数 真鍮てんびん代数 황동 저울 대수",
  "daily-cut": "daily cut Daily Cut 一刀兩半 一刀两半 ひと太刀 한 칼 나누기",
  "off-duty-slip": "off duty slip Off-Duty Slip 今日免責單 今日免责单 今日のお休み票 오늘의 면제표",
  "chess-clock": "chess clock Chess Clock 雙人棋鐘 双人棋钟 対局時計 대국 시계",
  "zh-convert": "zh convert Chinese Converter 簡繁轉換 简繁转换 簡体・繁体変換 간체·번체 변환",
  "delay-mirror": "delay mirror Delay Mirror 延遲鏡子 延迟镜子 ディレイミラー 지연 거울",
  "emboss-label": "emboss label Emboss Label 輪轉凸字標籤機 轮转凸字标签机 エンボスラベルメーカー 엠보싱 라벨기",
  "voxel-view": "voxel view Voxel View 積木三視圖 积木三视图 つみき三面図 쌓기나무 투상도",
  "tone-wheel": "tone wheel Tone Wheel 飛輪掃頻調諧器 飞轮扫频调谐器 フライホイール発振器 플라이휠 톤 튜너",
  "teleprompter": "teleprompter Teleprompter 簡報提詞機 演示提词器 プロンプター 프롬프터",
  "pan-scale": "pan scale Pan Scale 烤模尺寸疊合盤 烤模尺寸叠合盘 型サイズ比較 팬 크기 비교",
  "volvelle": "volvelle Volvelle 圓盤滑尺換算盤 圆盘滑尺换算盘 円盤計算尺 원형 계산자",
  "serendipity-log": "serendipity log Serendipity Log 岔路誌 岔路志 寄り道記録帖 우연의 기록",
  "incense-timer": "incense timer Incense Timer 一炷香 お香タイマー 향 타이머",
  "pocket-tape": "pocket tape Pocket Tape 百靈磁帶錄音機 百灵磁带录音机 ポケットテープ録音機 포켓 테이프 녹음기",
  "swatch-fan": "swatch fan Swatch Fan 扇形色票卡 扇形カラーチップ 부채꼴 컬러 스와치",
  "screen-check": "screen check Screen Check 螢幕檢驗燈板 屏幕检验灯板 画面チェック灯板 화면 점검 라이트",
  "jp-invoice-calc": "jp invoice calc Japan Withholding + Invoice Calc 日本源泉10.21%與發票試算 日本源泉10.21%与发票计算器 源泉10.21%＆インボイス速算 일본 원천징수 10.21%・인보이스 계산기 JP",
  "iching-coins": "iching coins I Ching Coins 龜殼六爻原文 龟壳六爻原文 六爻古銭・周易原文 육효 동전 주역 원문",
  "sand-glass": "sand glass Hourglass 實體沙漏 实体沙漏 砂時計 모래시계",
  "us-plan-showdown": "us plan showdown US Health Plan Showdown 美國健保 HDHP+HSA vs PPO 試算 美国医保 HDHP+HSA vs PPO 对比 米国医療保険 HDHP+HSA vs PPO 比較 미국 건강보험 HDHP+HSA vs PPO 비교 US",
  "stage-cue": "stage cue Stage Cue 演講提示燈牌 演讲提示灯牌 ステージキュー 무대 신호등",
  "breath-halo": "breath halo Breath Halo 呼吸節奏光暈 呼吸节奏光晕 呼吸ガイド 호흡 가이드",
  "bingo-cage": "bingo cage Bingo Cage 搖獎籠賓果 摇奖笼宾果 ビンゴケージ 빙고 케이지",
  "mental-bullets": "mental bullets Mental Bullets 思維子彈 思维子弹 思考の弾丸 사고의 탄환",
  "quiz-buzzer": "quiz buzzer Quiz Buzzer 四區實體搶答鈴 四区实体抢答铃 早押しブザー 퀴즈 부저",
  "pocket-kalimba": "pocket kalimba Pocket Kalimba 口袋拇指琴 ポケットカリンバ 포켓 칼림바",
  "sand-frame": "sand frame Sand Frame 液態流沙畫框 液态流沙画框 流砂アートフレーム 모래 그림 액자",
  "sun-compass": "sun compass Sun Compass 看房採光羅盤 看房采光罗盘 日照コンパス 채광 나침반",
  "finish-together": "finish together Finish Together 同步廚房計時器 同步厨房计时器 同時仕上げタイマー 동시 완성 타이머",
  "face-to-face": "face to face Face to Face 雙面溝通石板 双面沟通石板 対面ボード 대면 보드",
  "screw-mat": "screw mat Screw Mat 拆機螺絲記憶墊 拆机螺丝记忆垫 ネジ記憶マット 나사 기억 매트",
  "change-tray": "change tray Change Tray 擺攤找零托盤 摆摊找零托盘 お釣りトレイ 거스름돈 트레이",
  "auto-echo": "auto echo Auto Echo 自動跟讀復讀機 自动跟读复读机 自動復唱機 자동 따라말하기",
  "one-verse": "one verse One Verse 一句古詩 一句古诗 一句の古詩 한 구절 고시",
  "lock-check": "lock check Lock Check 出門咔噠板 出门咔哒板 外出スイッチ板 외출 스위치판",
  "equal-tape": "equal tape Equal Tape 捲尺等距打孔尺 卷尺等距打孔尺 等間隔テープ定規 등간격 줄자",
  "freeze-glass": "freeze glass Freeze Glass 穩定定格閱讀鏡 稳定定格阅读镜 静止ルーペ 정지 돋보기",
  "clapperboard": "clapperboard Clapperboard 電影場記板 电影场记板 カチンコ 클래퍼보드",
  "neg-loupe": "neg loupe Negative Loupe 底片正像觀片鏡 底片正像观片镜 ネガルーペ 네거티브 루페",
  "chip-tray": "chip tray Chip Tray 桌上公用籌碼盒 桌上公用筹码盒 チップトレイ 칩 트레이",
  "recipe-scale": "recipe scale Recipe Scale 倍數食譜卡 倍数食谱卡 レシピ倍率カード 레시피 배율 카드",
  "camera-lucida": "camera lucida Camera Lucida 光學描圖鏡 光学描图镜 光学描図鏡 광학 스케치 미러",
  "filter-tag": "filter tag Filter Tag 耗材褪色貼 耗材褪色贴 消耗品ラベル 소모품 교체 스티커",
  "reframe-ask": "reframe ask Reframe Ask 換個問法 换个问法 問いの角度 질문 바꾸기",
  "qr-maker": "qr maker QR Maker QR Code 產生器 QR 码生成器 QRコード作成 QR 코드 생성기",
  "backgammon": "backgammon Backgammon 雙陸棋 双陆棋 バックギャモン 백개먼",
  "backgammon-master": "backgammon master Backgammon Master 雙陸棋特級大師 双陆棋特级大师 バックギャモンマスター 백개먼 마스터",
  "beat-echo": "beat echo Beat Echo 雙指節奏回聲機 双指节奏回声机 ビートエコー ドラム練習 비트 에코 리듬 드럼",
  "belote": "belote Belote + Coinche Classic 貝洛特撲克（法式 32 張） 贝洛特扑克（法式 32 张） ベロート＆コワンシュ 벨로트 + 코앵슈",
  "blind-ten": "blind ten Blind Ten 盲數十秒 盲数十秒 ブラインド10秒 블라인드 10초",
  "bp-logbook": "bp logbook BP Logbook 血壓大字簿 血压大字簿 血圧大文字ノート 큰 글씨 혈압 수첩",
  "canasta": "canasta Canasta Classic 卡納斯塔 卡纳斯塔 カナスタ 카나스타",
  "cheat": "cheat Cheat Bluff Poker 吹牛撲克 吹牛扑克 ダウト トランプ 치트 블러프 포커",
  "daifugo": "daifugo Daifugo President 大富豪／總統 大富豪／总统 大富豪（大貧民） 대부호 (프레지던트)",
  "day-clock": "day clock Day Clock 日夜桌邊日曆鐘 日夜桌边日历钟 昼夜がわかる卓上日めくり時計 주야 구분 탁상 달력 시계",
  "dodge-99": "dodge 99 Dodge 99 極限閃避 99 极限闪避 99 ドッジ 99 닷지 99",
  "dots-and-boxes": "dots and boxes Dots and Boxes 點格棋 点格棋 ドット＆ボックス 도트 앤 박스",
  "durak": "durak Durak Card Game 杜拉克攻防撲克 杜拉克攻防扑克 ドゥラーク 두라크 카드 게임",
  "five-card-draw": "five card draw Five-Card Draw Poker 五張換牌撲克 五张换牌扑克 ファイブカード・ドロー 파이브 카드 드로우",
  "five-card-stud": "five card stud Five-Card Stud Poker 五張梭哈 五张梭哈 ファイブカード・スタッド 파이브 카드 스터드",
  "go-9x9": "go 9x9 9×9 Go 9×9 圍棋 9×9 围棋 9路囲碁 9×9 바둑",
  "go-9x9-master": "go 9x9 master 9×9 Go Master 9×9 圍棋大師 9×9 围棋大师 9路囲碁マスター 9×9 바둑 마스터",
  "handsfree-log": "handsfree log HandsfreeLog 免動手點交拍 免动手点交拍 ハンズフリー検品カメラ 핸즈프리 인수인계 카메라",
  "hive": "hive Hive 昆蟲棋 昆虫棋 ハイヴ 하이브",
  "hongkong-mahjong": "hongkong mahjong Hong Kong Mahjong 香港／廣東麻將 香港／广东麻将 香港麻雀 홍콩 마작",
  "jp-rent-audit": "jp rent audit Japan Rent Audit 日本租屋初期費用檢查 日本租房初期费用核查 賃貸初期費用監査機 일본 월세 초기비용 점검 JP",
  "jp-rirekisho": "jp rirekisho JIS Resume (Japan) 日本履歷表 (JIS) 日本简历 (JIS) JIS 履歴書作成 일본 이력서 (JIS) JP",
  "jp-taikyo-check": "jp taikyo check Japan Move-Out Check 日本退租原狀回復折舊試算 日本退租原状恢复折旧测算 退去原状回復チェッカー 일본 퇴거 원상회복 감가상각 계산기 JP",
  "nine-mens-morris": "nine mens morris Nine Men's Morris 九子直棋 ナイン・メンズ・モリス 나인 멘스 모리스",
  "oh-hell": "oh hell Oh Hell Classic 哦！地獄 哦！地狱 オー・ヘル 오 헬",
  "old-maid": "old maid Old Maid Classic 抽鬼牌 ババ抜き 도둑잡기",
  "pitch-snipe": "pitch snipe Pitch Snipe 吉他弦盲調音對決 吉他弦盲调音对决 弦音スナイプ 기타 줄 블라인드 조율",
  "pocket-omr": "pocket omr PocketOMR 口袋閱卷雷達 口袋阅卷雷达 ポケット採点OMR 포켓 채점 OMR",
  "pyramid-solitaire": "pyramid solitaire Pyramid Solitaire Classic 金字塔接龍 金字塔接龙 ピラミッドソリティア 피라미드 솔리테어",
  "beam-daily": "beam daily Beam Daily 折光每日 ビームデイリー 빔 데일리 Rayon du Jour Licht Rätsel Rayo Diario beta 試作 Beam Daily — Place mirrors and beam-splitting prisms to mix RGB light into target gems. Daily puzzle and custom URL builder.",
  "blackjack": "blackjack Blackjack 二十一點 二十一点 ブラックジャック 블랙잭 Blackjack (21) Blackjack (17+4) Blackjack (Veintiuna) Blackjack — free casual 1–4 seat table game vs dealer with exact basic strategy and finite-deck EV engine, Hi-Lo card counter, 1–8 deck shoe",
  "bridge": "bridge Contract Bridge 合約橋牌 合约桥牌 コントラクトブリッジ 컨트랙트 브리지 Bridge Contrat Kontrakt-Bridge Bridge de Contrato Contract Bridge — 4-player 2v2 partnership trick-taking classic with SAYC bidding, opening lead and dummy reveal, Duplicate/Mini-Bridge/Rubb",
  "brim-drop": "brim drop BRIM — Water Tension Game 極限張力 BRIM 极限张力 BRIM 극한 장력 BRIM BRIM — Tension de l’Eau BRIM — Wasserspannung BRIM — Tensión del Agua beta 試作 BRIM — Hold to drop water, cancel waves in the trough, push surface tension to 99.8%, and pass the brim cup URL to friends.",
  "code-defuse": "code defuse Code Defuse 零連線拆彈 零连线拆弹 オフライン爆弾解除 오프라인 폭탄 해체 Code Désamorçage Code-Entschärfung Código de Desactivación Code Defuse — Zero-server 2-phone cooperative bomb defusal synced purely by a 4-character deterministic seed.",
  "color-wild": "color wild Color Wild Cards 狂野色牌 カラーワイルド 컬러 와일드 Couleur Sauvage Farbenwild Color Salvaje Color Wild — original 108-card color-and-action shedding card game with colorblind geometric shapes, stacking, 7-0 swap/rotate, Jump-In, Las",
  "crazy-eights": "crazy eights Crazy Eights Classic 瘋狂八點 疯狂八点 クレイジーエイト 크레이지 에잇 Le Huit Américain Verrückte Acht Ochos Locos Crazy Eights Classic — 2–4 player shedding card game with Classic and Action variants (2/J/Q/♠Q), suit-void tracker, Lv.1–6 CRN AI, real-tim",
  "cribbage": "cribbage Cribbage Classic 克里比奇 クリベッジ 크리비지 Cribbage Classique Cribbage Klassisch Cribbage Clásico Cribbage Classic — 2-player 121-hole pegging card game with pure SVG cribbage board, exact 46-card discard AI (Lv.1–6), Muggins and 5-card v",
  "doc-cam": "doc cam Doc Camera 文件相機 文档相机 書類カメラ 문서 카메라 Caméra document Dokumentkamera Cámara de documentos Doc Camera — a calm, minimalist document camera for phones and tablets. Capture, flatten, enhance, and save JPGs straight to your photos.",
  "doodle-relay": "doodle relay Doodle Relay — 10-Stroke Drawing Game 限筆畫縮時你畫我猜 限笔画延时你画我猜 10ストロークお絵描きリレー 10획 타임랩스 그림 릴레이 Doodle Relay — Dessin en 10 traits Doodle Relay — 10-Strich-Malspiel Doodle Relay — Dibuja en 10 trazos beta 試作 Doodle Relay — Draw any prompt in at most 10 strokes; pack the animated 2x replay into a tiny URL hash for friends to guess and counter-draw",
  "door-note": "door note Door Note 門縫時光信 门缝时光信 ドアメモ 문틈 편지 Mot sous la porte Türnotiz Nota de puerta beta 試作 Door Note — leave a quiet 1–3 sentence note under someone",
  "dou-dizhu": "dou dizhu Dou Dizhu Classic 鬥地主 斗地主 闘地主 투지주 Dou Dizhu Classique Dou Dizhu Klassisch Dou Dizhu Clásico Dou Dizhu Classic — 3-player 54-card 1v2 climbing card game with Classic Bidding and Grab-Landlord modes, doubling, Spring/Anti-Spring, Lv.1",
  "echo-ring": "echo ring ECHO RING 迴響之環 回响之环 エコーリング 에코 링 ECHO RING — Anneau d'Écho ECHO RING — Echoring ECHO RING — Anillo de Eco ECHO RING — Spin concentric neon rings to bounce the melody ball, shatter gold arcs, and play music with every ricochet.",
  "euchre": "euchre Euchre Classic 尤克牌 ユーカー 유커 Euchre Classique Euchre Klassisch Euchre Clásico Euchre Classic — 4-player 2v2 partnership 24-card trump trick-taking game with Right/Left Bowers, Going Alone, Stick the Dealer, Canadian Lo",
  "fold-clap": "fold clap FOLD CLAP — Paper Fold Puzzle FOLD 摺紙 — 對摺拍殺益智 FOLD 折纸 — 对折拍杀益智 FOLD CLAP — 折り紙パズル FOLD CLAP — 종이접기 퍼즐 FOLD CLAP — Puzzle de pliage FOLD CLAP — Faltpuzzle FOLD CLAP — Rompecabezas de papel FOLD CLAP — Fold the 6×6 paper grid to smash colliding ink dots in a minimalist offline puzzle.",
  "freecell": "freecell FreeCell Solitaire 新接龍 空当接龙 フリーセル 프리셀 FreeCell Solitär Carta Blanca FreeCell — classic single-player card game with bit-exact Microsoft deals (#1–#32000), Supermove drag and smart click, daily challenge QR ra",
  "gin-rummy": "gin rummy Gin Rummy Classic 金拉米 ジン・ラミー 진 러미 Gin Rami Classique Gin Rommé Klassik Gin Rummy Clásico Gin Rummy Classic — iconic 2-player card game with exact optimal meld solver, chained layoff engine, Lv.1–6 AI, live card tracker, real-time",
  "hearts": "hearts Hearts Classic 拱豬・傷心小棧 拱猪・红心大战 ハーツ 하츠 Dame de Pique Herz-Dame Corazones Hearts and Gong Zhu — classic 4-player trick-taking card game with Classic Hearts, Omnibus, Taiwan Gong Zhu variants, Lv.1–6 AI, real-time e",
  "hex": "hex Hex 六貫棋 六贯棋 ヘックス 헥스 Jeu de Hex Hex-Spiel Juego Hex Hex — a calm, minimal offline strategy board game with 7x7, 9x9, and 11x11 boards, Pie Rule swap, 6-level MCTS+RAVE AI, study mode, endgame ",
  "hex-master": "hex master Hex Master 六貫棋大師 六贯棋大师 ヘックスマスター 헥스 마스터 Maître de Hex Hex-Meister Maestro Hex Hex Master — the GPL-3.0 Grandmaster edition of Hex featuring calibrated L1–L5 MCTS+RAVE AI, Lv.6 HexHex 18-layer AlphaZero CNN, study mode,",
  "hot-word": "hot word Hot Word 傳話炸彈 传话炸弹 ホットワード爆弾 폭탄 말하기 Bombe à Mots Wortbombe Bomba Verbal Hot Word — zero-setup pass-the-phone party bomb game with a hidden accelerating heartbeat timer and 120 bilingual prompts.",
  "ink-stone": "ink stone Ink Stone 端溪研墨 端渓磨墨 단계 벼루 Pierre à encre Tuschestein Tintero de piedra beta 試作 Ink Stone — a quiet, wordless Duanxi inkstone for tactile water dripping and ink grinding, offline and private.",
  "last-sliver": "last sliver Last Sliver 斷崖一刀 断崖一刀 ラスト・スライバー 라스트 슬라이버 LAST SLIVER — Slice your floating island; the heavier half plunges. Time near-exploding bombs to inflate your island back.",
  "mcr-mahjong": "mcr mahjong Guobiao Mahjong (MCR 81-Fan) 國標麻將（81番競技） 国标麻将（81番竞技） 国標麻雀（81役競技） 국표 마작 (81역 경기) Mahjong Guobiao (MCR 81) Guobiao-Mahjong (81 Fächer) Guobiao Mahjong (MCR 81-Fan Competition Rules) — 144-tile mahjong with full 81-fan exact scoring, 8-point minimum win, Lv.1–6 AI, shanten an",
  "music-strip": "music strip Music Strip 手搖紙帶音樂盒 手摇纸带音乐盒 手回しオルゴール 종이 오르골 Boîte à musique Spieluhr Caja musical beta 試作 Music Strip — a quiet hand-cranked punched paper music box with Web Audio brass comb chimes and shareable URL links.",
  "ninety-nine": "ninety nine Ninety-Nine Card Game 九九撲克 九九扑克 ナインティナイン 나인티나인 카드 Jeu du 99 Neunundneunzig Noventa y Nueve Ninety-Nine — classic 2–6 player party survival card game with Taiwan and Western rules, smart Lv.1–6 AI, key-card tracker, real-time evalua",
  "omaha": "omaha Omaha Poker 奧馬哈撲克 奥马哈扑克 オマハポーカー 오마하 포커 Poker Omaha Póker Omaha Omaha Poker — free casual 2–6 player Pot-Limit Omaha (PLO), PLO Hi-Lo 8-or-Better, No-Limit, Limit and 5-Card PLO with strict 2+3 evaluator ",
  "orbit-golf": "orbit golf Orbit Golf 微軌道引力高爾夫 微轨道引力高尔夫 オービット・ゴルフ 오빗 골프 Golf Orbital Gravitationsgolf Orbit Golf — One-thumb gravitational slingshot golf around planets with daily 3-hole seeds and URL ghost trajectory challenges.",
  "owe-you-one": "owe you one Owe You One 欠你一次 貸し一枚 한 번 신세 Je te dois une Ich schuld dir was Te debo una beta 試作 Owe You One — a playful vintage IOU slip. Pick a gentle preset, stamp your personal seal, share via URL hash, and let them tear off the clai",
  "quarto": "quarto Quarto · 4×4 Strategy Quarto 四屬性棋 Quarto 四属性棋 クアルト (Quarto) 콰르토 (Quarto) Quarto · 4×4 Quarto — offline-ready 4×4 four-attribute strategy board game with exact-endgame Bitboard AI, optional 2×2 variant, study puzzles, endgame s",
  "quick-quote": "quick quote Quick Quote 報價請款單 报价请款单 かんたん見積書 간편 견적서 Devis Rapide Schnell-Angebot Presupuesto Rápido Quick Quote — a clean, offline-first quote and invoice pad for phones, tablets, and desktops.",
  "riichi-mahjong": "riichi mahjong Japanese Riichi Mahjong 日本立直麻將 日本立直麻将 立直麻雀（リーチ麻雀） 일본 리치 마작 Mahjong Riichi Japonais Japanisches Riichi-Mahjong Mahjong Riichi Japonés Japanese Riichi Mahjong — 136-tile authentic riichi mahjong with pure SVG tiles, aka dora, strict furiten, exact yaku/fu high-point scoring,",
  "rummy-500": "rummy 500 Rummy 500 Classic 拉米 500 ラミー 500 러미 500 Rami 500 Classique Rummy 500 Klassik Rummy 500 Clásico Rummy 500 Classic — 2–4 player family card game featuring the iconic fan-spread deep discard pickup, layoff scoring attribution, optional 54",
  "secret-ballot": "secret ballot Secret Ballot 匿名投票 無記名投票 비밀투표 Vote Secret Geheime Wahl Voto Secreto Secret Ballot — pass-and-vote anonymous voting on one device. No server, no sign-in, blind tally until reveal, works offline.",
  "sevens": "sevens Sevens Classic 排七 七並べ 세븐스 (7놓기) Dominos (7) Siebener-Spiel Sietes (Fan Tan) Sevens Classic (Fan Tan / 排七) — 3–4 player blocking and cover strategy card game with 4 suit lanes centered on 7, Lv.1–6 AI, 4×13 card track",
  "shogi-master": "shogi master Shogi Master 將棋大師 将棋大师 将棋マスター 쇼기 마스터 Maître de Shogi Shogi Meister Maestro de Shogi Shogi Master — offline Japanese Chess powered by Grandmaster-strength YaneuraOu NNUE WebAssembly with MultiPV evaluation, classic study, Tsu",
  "sichuan-mahjong": "sichuan mahjong Sichuan Bloody Battle Mahjong 四川血戰到底麻將 四川血战到底麻将 四川血戦到底麻雀 사천 혈전도저 마작 Mahjong du Sichuan Blutiges Sichuan-Mahjong Mahjong de Sichuan Sichuan Bloody Battle Mahjong — 108-tile pure suited mahjong with Swap-Three, Dingque void suit, Wind and Rain kong payouts, Multi-Ron, Lv.1",
  "skat": "skat Skat Classic 斯卡特 スカート 스카트 Skat Classique Skat Klassisch Skat Clásico Skat Classic — Germany’s classic 3-player 32-card 1v2 trick-taking game with official ISPA Reizen bidding, Suit/Grand/Null games, Spitzen mu",
  "solitaire": "solitaire Klondike Solitaire 經典接龍 经典接龙 クロンダイク 솔리테어 Solitaire Klondike Klondike Solitär Solitario Klondike Klondike Solitaire — classic single-player card game with smooth click and drag controls, guaranteed winnable deals, daily challenge sharing",
  "sos-card": "sos card Emergency & Home Card 急診鎖屏與回家地標卡 急诊锁屏与回家地标卡 緊急医療・帰宅カード 응급 의료·귀가 카드 Carte urgence et retour Notfall- & Heimwegkarte Tarjeta médica y hogar beta 試作 Emergency and Home Card — 100% offline senior medical ID, 9:19.5 lock screen generator, 300dpi foldable wallet card, and large-print taxi dr",
  "spades": "spades Spades Classic 黑桃王 スペード 스페이드 Atout Pique Pik-Stich Picas Spades Classic — 4-player 2v2 partnership trick-taking card game with Nil, Blind Nil, Sandbags, optional Joker-Joker-Deuce-Deuce (JJDD), Lv.",
  "spider-solitaire": "spider solitaire Spider Solitaire Classic 連環新接龍 蜘蛛纸牌 スパイダーソリティア 스파이더 솔리테어 Spider Solitaire Classique Spider Solitär Solitario Spider Spider Solitaire Classic — full 104-card double deck, 1/2/4 suits, smart tap and same-suit run drag, unlimited undo/forward, fair Lv.1–6 hin",
  "split-clash": "split clash Split Clash 雙人桌角搶按 双人桌角抢按 スプリットクラッシュ 스플릿 클래시 Split Clash : Duel Éclair Split Clash: Duell Split Clash: Duelo Rápido Split Clash — Two-player face-to-face split-screen reaction duel on one phone with 5 rapid micro-games and a who-buys-drinks poster.",
  "stratego": "stratego Stratego · Tactical Board Game 陸軍棋 Stratego 陆军棋 Stratego ストラテゴ 스트라테고 Stratego · Jeu de Stratégie Stratego · Strategiespiel Stratego · Juego de Estrategia Stratego — anti-cheat two-player tactical board game with Bayesian AI, SHA-256 commit-reveal P2P, study library, and endgame setup.",
  "taiwan-mahjong": "taiwan mahjong Taiwan 16-Tile Mahjong 台灣 16 張麻將 台湾 16 张麻将 台湾16枚麻雀 대만 16장 마작 Mahjong de Taïwan (16 tuiles) Taiwan-Mahjong (16 Steine) Mahjong de Taiwán (16 fichas) Taiwan 16-Tile Mahjong — classic 4-player mahjong with pure SVG tiles, Lv.1–6 AI, exact shanten and defense evaluation, 144-tile Mental Poke",
  "teen-patti": "teen patti Teen Patti Classic 印度三張牌・炸金花 印度三张牌・炸金花 ティーンパッティ三枚ポーカー 틴파티 3장 포커 Teen Patti Classique Teen Patti Klassik Teen Patti Clásico Teen Patti Classic and Zha Jin Hua — free casual 2–6 player 3-card poker featuring Blind vs Seen betting, Indian Teen Patti and Chinese Zha ",
  "ten-and-half": "ten and half Ten and a Half Classic 十點半 十点半 十点半 (テン・アンド・ハーフ) 텐 앤 하프 (십점반) Dix et Demi Classique Zehneinhalb Klassik Diez y Medio Clásico Ten and a Half Classic (十點半) — free casual 1–4 seat Taiwan New Year card game vs banker (fixed or rotating!) with exact finite-shoe DP EV en",
  "text-diff": "text diff Text Diff 字句抓漏 字句比对 文章比較 텍스트 비교 Comparer des textes Textvergleich Comparar textos 字句抓漏（text-diff）— 專為非工程師設計的純本機、零上傳中文合約與文件差異比對工具，紅綠螢光標出字句增刪，自動抽出金額、日期與百分比異動。",
  "tractor": "tractor Tractor 80-Points 升級拖拉機 升级拖拉机 トラクター80分 트랙터 80점 Tracteur 80 Points Traktor 80 Punkte Tractor 80 Puntos Tractor 80-Points (Shengji / Tuolaji) — Classic 4-player double-deck 108-card 2v2 partnership trick-taking game with trump bidding, burying ",
  "tripeaks-solitaire": "tripeaks solitaire TriPeaks Solitaire Classic 三峰接龍 三峰接龙 トライピークス 트라이픽스 솔리테어 TriPeaks Solitaire TriPeaks-Solitär Solitario TriPeaks TriPeaks Solitaire Classic — clear all three peaks by chaining cards ±1 rank (with A↔K wrap). Guaranteed winning deals, daily QR race, Open ",
  "twenty-four": "twenty four 24 Point Card Game 二十四點 二十四点 24ゲーム（トランプ計算） 24점 카드 게임 Jeu des 24 Points 24-Punkte-Kartenspiel Juego del 24 24 Point Card Game — combine 4 playing cards with + − × ÷ to make 24 using exact rational fraction math. Lv.1–6 grading and VS AI timed race",
  "ultimate-ttt": "ultimate ttt Ultimate Tic-Tac-Toe 終極井字棋 终极井字棋 スーパー○×ゲーム 얼티밋 틱택토 Morpion ultime Ultimatives Tic-Tac-Toe Tres en raya definitivo Ultimate Tic-Tac-Toe — a calm, offline 9×9 nested Tic-Tac-Toe game with 6-level Bitboard PVS AI, move evaluation, classic study, endgame set",
  "wind-chime": "wind chime Iron Wind Chime 鐵風鈴短冊 铁风铃短册 鉄風鈴と短冊 철 풍경 Carillon de fer Eisen-Windspiel Campana de viento beta 試作 Iron Wind Chime — a cast-iron furin and plain washi slip with WebAudio harmonics, gentle physics, and private URL-hash greetings.",
  "chinese-checkers": "chinese checkers Chinese Checkers 1v1 中國跳棋 中国跳棋 ダイヤモンドゲーム 중국 체커 (다이아몬드 게임) Dames Chinoises 1v1 Sternhalma 1v1 Damas Chinas 1v1 Chinese Checkers 1v1 — a calm, minimal offline hexagram strategy game with 6-level AI, Fast-Pace and Anti-Blockade variants, jump-chain anim",
  "clear-loupe": "clear loupe Clear Loupe 無誤觸定格放大尺 防误触定格放大尺 かんたん静止拡大鏡 큰글씨 정지 확대경 clear loupe magnifier zoom freeze anti-shake medicine label expiry date fine print senior elderly high contrast yellow on black offline zero upload 放大鏡 定格放大尺 藥盒 效期 長輩 高對比 防手震 放大镜 静止放大镜 薬箱 賞味期限 拡大鏡 확대경 정지 돋보기 lupa beta 試作",
  "simple-calculator": "simple calculator Simple Calculator 買菜紙帶大字計算機 买菜纸带大字计算器 見やすい紙テープ電卓 큰 글씨 종이테이프 계산기 simple calculator paper tape grocery large digits senior voice readout undo ac double confirm offline 買菜 紙帶 大字 計算機 語音 復原 清除 菜市場 買菜計算機 买菜 纸带 大字 计算器 紙テープ 電卓 종이테이프 계산기 calculadora beta 試作",
  "safe-lock-check": "safe lock check Safe Lock Check 出門睡前巡檢鏡 出门睡前巡检镜 戸締まり・火の元チェック 외출·취침 전 안전 점검 safe lock check checklist gas stove front door lock appliances keys reassuring photo midnight reset senior forgetful dementia elderly offline 出門 睡前 巡檢鏡 瓦斯 門鎖 電鍋 鑰匙 定心照 半夜歸零 獨居 長輩 健忘 出门 睡前 巡检 门锁 ガス 火の元 戸締まり 외출 안전 점검",
  "us-183-test": "us 183 test IRS 183-Day & Visa Clock 美國 183 天稅務居民與簽證時鐘 美国 183 天税务居民与签证时钟 米国183日税務居住者・ビザ計算 미국 183일 세법상 거주자 비자 시계 substantial presence test F-1 OPT 90-day H-1B 60-day grace period US",
  "us-ss-breakeven": "us ss breakeven Social Security Breakeven 美國社安金領取年齡損益試算 美国社安金领取年龄损益测算 米国社会保障年金 損益分岐計算 미국 사회보장연금 손익분기 계산 62 67 FRA 70 spousal survivor retirement US",
  "de-sepa-qr": "de sepa qr SEPA GiroCode 德國 SEPA GiroCode 轉帳 QR 產生器 德国 SEPA GiroCode 转账 QR 生成器 ドイツ SEPA GiroCode QR 作成 독일 SEPA GiroCode QR 생성기 EPC069-12 IBAN BIC EUR Überweisung DE",
  "de-kuendigung": "de kuendigung DIN 5008 Cancellation Kündigung 德國 DIN 5008 解約信產生器 德国 DIN 5008 解约信生成器 ドイツ DIN 5008 解約書作成 독일 DIN 5008 해지 통지서 BGB TKG VVG window envelope Fensterbrief DE",
  "de-nebenkosten-check": "de nebenkosten check Nebenkosten-Prüfer 德國租屋雜費帳單檢查器 德国租房杂费账单核查器 ドイツ管理費精算チェッカー 독일 관리비 정산 점검기 Nebenkostenabrechnung BGB 556 BetrKV Widerspruch objection DE",
  "uk-flight-uk261": "uk flight uk261 UK261 Flight Claim Letter 英國 UK261 航班延誤索賠信 英国 UK261 航班延误索赔信 英国UK261 航空便遅延補償レター 영국 UK261 항공편 지연 보상 청구서 EU261 compensation 220 350 520 airline refund GB UK",
  "fr-preavis-lettre": "fr preavis lettre France Lease Notice 法國租約解約通知信 法国租约解约通知信 フランス賃貸解約通知書 프랑스 임대차 해지 통지서 Préavis Zone Tendue Loi Alur LRAR bail FR",
  "tw-roc-date": "tw roc date Taiwan ROC Year School Age 台灣民國年與學齡換算 台湾民国年与学龄换算 台湾民国年・学年換算 대만 민국 연도 학령 변환 民國 西元 虛歲 實歲 入學 畢業 TW",
  "fr-rupture-conv": "fr rupture conv French Severance Calc 法國合意解約資遣費試算 法国合意解约遣散费测算 フランス合意退職金計算 프랑스 합의 퇴직금 계산기 Rupture Conventionnelle DREETS indemnité FR",
  "ca-pr-citizenship": "ca pr citizenship Canada PR Citizenship Days 加拿大楓葉卡與入籍天數 加拿大枫叶卡与入籍天数 カナダPR・市民権滞在日数 캐나다 영주권 시민권 체류일수 730 1095 physical presence IRCC CA",
  "jp-income-wall": "jp income wall Japan Income Wall Calculator 日本年收之壁試算 日本年收入之壁测算 年収の壁 103万 106万 130万 150万 手取り シフト 일본 연소득의 벽 계산기 part-time tax social insurance JP",
  "jp-furusato": "jp furusato Furusato Cap 5-City 日本故鄉納稅上限與5自治體追蹤 日本故乡纳税上限与5自治体追踪 ふるさと納税 控除上限 ワンストップ特例 5自治体 일본 고향납세 한도 추적기 JP",
  "jp-post-size": "jp post size JP Post Mercari Shipping 日本郵局與 Mercari 運費尺規 日本邮局与 Mercari 运费尺规 日本郵便 メルカリ 送料サイズ比較 일본 우체국 메르카리 배송비 비교 クリックポスト ネコポス ゆうパケット JP",
  "jp-wareki-lens": "jp wareki lens Japan Wareki School Yakudoshi Ruler 日本和曆學齡與厄年尺規 日本和历学龄与厄年尺规 和暦 西暦 早見表 卒業年 厄年 昭和 平成 令和 일본 연호 학년 액년 변환기 JP",
  "jp-med-cap": "jp med cap Japan Medical Cap Tax Log 日本高額療養費上限與醫療費帳本 日本高额疗养费上限与医疗费账本 高額療養費制度 医療費控除 10万円 交通費 일본 고액요양비 의료비 공제 장부 JP",
  "us-mileage-log": "us mileage log IRS Mileage Log Zero-GPS Tax Logbook 美國 IRS 零定位里程報稅帳本 美国 IRS 零定位里程报税账本 米国IRS走行距離控除ログ 미국 IRS 주행거리 세금 공제 장부 standard mileage deduction CSV US",
  "us-ship-box": "us ship box DIM Weight Checker 美國包裹材積重與 USPS 均一箱比對 美国包裹体积重与 USPS 均一箱比对 米国容積重量計算 USPSフラットレート 미국 배송 부피무게 계산기 UPS FedEx USPS 139 166 Flat Rate US",
  "de-kleinunternehmer": "de kleinunternehmer §19 Rechner UStG 德國小規模營業人 §19 免稅額與發票 德国小规模营业人 §19 免税额与发票 ドイツ小規模事業者 §19 UStG 請求書 독일 소규모 사업자 §19 부가세 면제 계산기 25k 100k EUR SEPA QR DE",
  "de-minijob-midijob": "de minijob midijob Minijob Midijob Net Calc 德國 Minijob 與 Midijob 實領薪資試算 德国 Minijob 与 Midijob 实领薪资测算 ドイツ Minijob・Midijob 手取り計算 독일 미니잡 미디잡 실수령 계산기 556 603 EUR Gleitzone Übergangsbereich DE",
  "de-elterngeld": "de elterngeld Elterngeld Basis Plus 德國育兒津貼 Elterngeld 方案比較 德国育儿津贴 Elterngeld 方案比较 ドイツ育児手当 Elterngeld 比較 독일 육아수당 엘테른겔트 비교 Basiselterngeld ElterngeldPlus Partnerschaftsbonus 12+2 DE",
  "de-mietminderung": "de mietminderung Rent Defect Notice Germany 德國租屋瑕疵與減租通知信 德国租房瑕疵与减租通知信 ドイツ賃貸瑕疵・家賃減額通知書 독일 임대 하자 월세 감액 통지서 BGB 536c Mängelanzeige DIN 5008 DE",
  "de-steuerklasse": "de steuerklasse Steuerklasse III/V IV/IV 德國夫妻稅級 III/V 與 IV/IV 試算 德国夫妻税级 III/V 与 IV/IV 测算 ドイツ夫婦税クラス III/V vs IV/IV 독일 부부 세금등급 III/V IV/IV 비교 Faktorverfahren Lohnsteuer DE",
  "de-rundfunk-check": "de rundfunk check WG Broadcast Fee Rundfunkbeitrag GEZ 德國合租廣電費分攤與減免檢查 德国合租广电费分摊与减免核查 ドイツWG放送受信料割り勘・免除 독일 WG 방송수신료 분담 면제 계산기 18.36 BAföG DE",
  "de-pfand-porto": "de pfand porto Post DHL Porto 德國郵政與 DHL 運費尺規 德国邮政与 DHL 运费尺规 ドイツ郵便・DHL 送料サイズ検索 독일 우체국 DHL 배송비 계산기 Standardbrief Großbrief Päckchen Paket 31.5 kg DE",
  "uk-100k-trap": "uk 100k trap Tax Trap Childcare 英國 10 萬鎊稅務陷阱與托育補助試算 英国 10 万镑税务陷阱与托育补助测算 英国£100k税の罠・保育補助計算 영국 £100k 세금 함정 보육 보조 계산 salary sacrifice pension ANI 60% marginal rate GB UK",
  "uk-sdlt-calc": "uk sdlt calc UK Stamp Duty SDLT LBTT LTT 英國房產印花稅試算 英国房产印花税测算 英国不動産印紙税計算 영국 부동산 인지세 계산기 England Scotland Wales first-time buyer GB UK",
  "uk-section21-notice": "uk section21 notice Notice to Quit Tenant Notice Compliance Check 英國退租通知信與房東合規檢查 英国退租通知信与房东合规核查 英国賃貸解約通知・コンプライアンス確認 영국 임대 해지 통지서 집주인 법규 점검 Gas Safety EPC deposit GB UK",
  "uk-ir35-rate": "uk ir35 rate UK IR35 Rate Inside Outside Umbrella Limited Company 英國 IR35 承攬日薪實領試算 英国 IR35 承揽日薪实领测算 英国IR35フリーランス日給手取り計算 영국 IR35 프리랜서 일당 실수령 계산기 contractor day rate GB UK",
  "uk-student-loan": "uk student loan UK Student Loan Write-Off Plan 1 2 4 5 Postgrad 英國學貸免除與提前還款模擬 英国学贷免除与提前还款模拟 英国学生ローン免除・繰上返済シミュレーター 영국 학자금 대출 탕감 상환 시뮬레이터 PAYE GB UK",
  "uk-royalmail-size": "uk royalmail size Royal Mail Size Rate Finder 英國皇家郵政尺寸與郵資速查 英国皇家邮政尺寸与邮资速查 英国ロイヤルメール郵便サイズ料金 영국 로열메일 우편 규격 요금 Letter 5mm Large Letter 25mm Small Medium Parcel GB UK",
  "uk-state-pension-ni": "uk state pension ni UK State Pension NI Top-Up Calc 英國國民保險 NI 補繳年資回本試算 英国国民保险 NI 补缴年资回本测算 英国国民年金NI追納回収計算 영국 국민연금 NI 추가납부 회수 계산 Class 3 35-year GB UK",
  "uk-isa-split": "uk isa split ISA LISA Allowance 英國 £20k ISA 與 LISA 免稅額度規劃 英国 £20k ISA 与 LISA 免税额度规划 英国£20k ISA・LISA非課税枠配分 영국 £20k ISA LISA 비과세 한도 배분 Cash Stocks Shares Lifetime 4000 5 April GB UK",
  "kr-card-25": "kr card 25 Korea Card 25% Optimizer 韓國年末清算刷卡 25% 門檻試算 韩国年末清算刷卡 25% 门槛测算 韓国年末調整カード25%最適化 연말정산 카드 25% 황금비율 계산기 신용카드 15% 체크카드 30% 전통시장 대중교통 40% KR",
  "kr-salary-net": "kr salary net Korea Net Salary 韓國薪資實領與四大保險試算 韩国薪资实领与四大保险测算 韓国給与手取り・4大保険計算 연봉 실수령액 4대보험 계산기 국민연금 건강보험 장기요양 고용보험 소득세 식대 20만원 KR",
  "jp-noshi-guide": "jp noshi guide goshugi koden mizuhiki daiji kanji 日本紅白包與大字漢字速查 日本红白包与大字汉字速查 ご祝儀 香典 熨斗袋 水引 大字 縦書き 일본 축의금 부의금 노시봉투 JP",
  "kr-brokerage-fee": "kr brokerage fee Korea Brokerage Fee Cap 복비 부동산 중개보수 상한 韓國不動產仲介費上限試算 韩国房产中介费上限测算 韓国不動産仲介手数料上限 매매 전세 월세 VAT KR",
  "kr-jeonse-guard": "kr jeonse guard 깡통전세 안전점검 Korea Jeonse Safety Guard 韓國全租房押金風險檢查 韩国全租房押金风险核查 韓国チョンセ詐欺安全診断 HUG 126% mortgage KR",
  "kr-severance-calc": "kr severance calc 퇴직금 주휴수당 검산기 Korea Severance Holiday Pay 韓國退職金與週休津貼試算 韩国退职金与周休津贴测算 韓国退職金・週休手当計算 15h KR",
  "kr-wolse-convert": "kr wolse convert 전월세 전환율 Korea Jeonse Wolse Converter 韓國全租與月租換算試算 韩国全租与月租换算测算 韓国チョンセ・ウォルセ換算率 KR",
  "tw-labor-audit": "tw labor audit TW Labor Audit 台灣勞基法加班費特休資遣費試算 台湾劳基法加班费特休资遣费测算 台湾労働基準法 残業代・有給・退職金 대만 근로기준법 연장근로 연차 퇴직금 TW",
  "tw-legal-letter": "tw legal letter Taiwan Legal Letter 20x10 台灣郵局存證信函產生器 台湾邮局存证信函生成器 台湾内容証明郵便 20x10 대만 내용증명 우편 20x10 A4 TW",
  "uk-deposit-check": "uk deposit check UK Deposit Cap Auditor 英國租屋押金上限與保護檢查 英国租房押金上限与保护核查 英国賃貸敷金上限チェッカー 영국 임대 보증금 상한 점검 5-week 6-week Tenant Fees Act 2019 GB UK",
  "us-1099-tax": "us 1099 tax 1099 Tax Splitter 美國 1099 季度預繳稅試算 美国 1099 季度预缴税测算 米国1099四半期予定納税計算 미국 1099 분기별 추정세 계산기 15.3% Safe Harbor 1040-ES US",
  "us-deposit-law": "us deposit law 50-State Deposit Return Law 美國 50 州租屋押金退還期限與催討信 美国 50 州租房押金退还期限与催讨信 米国50州敷金返還期限・請求書 미국 50개 주 보증금 반환 법령 청구서 Demand Letter US",
  "us-medbill-shield": "us medbill shield Hospital Bill 501r Shield 美國醫院帳單 501(r) 減免與申訴信 美国医院账单 501(r) 减免与申诉信 米国病院請求書 501(r) 減免・異議申立 미국 병원비 501(r) 감면 이의신청 Charity Care FPL CPT No Surprises Act US",
  "us-ot-audit": "us ot audit FLSA State Overtime Audit 美國 FLSA 與各州加班費稽核 美国 FLSA 与各州加班费核查 米国FLSA・州別残業代監査 미국 FLSA 주별 초과근무 수당 점검 California 8h 12h meal penalty tip credit US",
  "us-w2-vs-1099": "us w2 vs 1099 W-2 vs 1099 True Rate Calc 美國 W-2 與 1099 真實時薪換算 美国 W-2 与 1099 真实时薪换算 米国W-2対1099実質時給比較 미국 W-2 vs 1099 실질 시급 비교 FICA PTO 401k S-Corp US",
  "kr-annual-leave": "kr annual leave Korea Annual Leave Calc 근로기준법 연차 일수 미사용 수당 계산기 韓國年假天數與未休津貼試算 韩国年假天数与未休津贴测算 韓国年次有給日数・買取代金計算 KR",
  "kr-age-man": "kr age man Korea Man-Nai Legal Age Slider 만 나이 연 나이 한국 나이 띠 韓國滿歲與年歲滑桿對照 韩国满岁与年岁滑杆对照 韓国満年齢・年年齢・数え年比較 KR",
  "kr-delivery-box": "kr delivery box Korea Parcel Rate Finder 반값택배 알뜰택배 우체국 택배 요금 韓國超商半價與郵局快遞比價 韩国便利店半价与邮局快递比价 韓国コンビニ半額・郵便局宅配比較 GS25 CU KR",
  "kr-gift-tax": "kr gift tax KR 10-Yr Gift Tax Calc 증여세 10년 공제 한도 계산기 韓國 10 年贈與稅免稅額試算 韩国 10 年赠与税免税额测算 韓国10年贈与税非課税枠計算 6억 5천만 2천만 혼인 출산 1억 KR",
  "bill-split": "bill split Bill Split 聚餐拆帳神器 聚餐分账神器 割り勘アプリ 더치페이 정산기 dining delivery group hangout itemized minimal transfers"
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


const isBetaEntry = entry => Boolean(entry?.querySelector?.('[data-beta]'));
const REGIONS = ['TW','JP','US','DE','GB','KR','FR','CA','AU','SG','HK','NL','CH','ES','IT','NZ','BR','ID'];
const REGION_NAMES = {
  en:     {label:'Regional', all:'All', TW:'Taiwan', JP:'Japan', US:'USA', DE:'Germany', GB:'UK', KR:'Korea', FR:'France', CA:'Canada', AU:'Australia', SG:'Singapore', HK:'Hong Kong', NL:'Netherlands', CH:'Switzerland', ES:'Spain', IT:'Italy', NZ:'New Zealand', BR:'Brazil', ID:'Indonesia'},
  'zh-TW':{label:'各國特化', all:'全部', TW:'台灣', JP:'日本', US:'美國', DE:'德國', GB:'英國', KR:'韓國', FR:'法國', CA:'加拿大', AU:'澳洲', SG:'新加坡', HK:'香港', NL:'荷蘭', CH:'瑞士', ES:'西班牙', IT:'義大利', NZ:'紐西蘭', BR:'巴西', ID:'印尼'},
  'zh-CN':{label:'各国特化', all:'全部', TW:'台湾', JP:'日本', US:'美国', DE:'德国', GB:'英国', KR:'韩国', FR:'法国', CA:'加拿大', AU:'澳大利亚', SG:'新加坡', HK:'香港', NL:'荷兰', CH:'瑞士', ES:'西班牙', IT:'意大利', NZ:'新西兰', BR:'巴西', ID:'印度尼西亚'},
  ja:     {label:'地域特化', all:'すべて', TW:'台湾', JP:'日本', US:'米国', DE:'ドイツ', GB:'英国', KR:'韓国', FR:'フランス', CA:'カナダ', AU:'豪州', SG:'シンガポール', HK:'香港', NL:'オランダ', CH:'スイス', ES:'スペイン', IT:'イタリア', NZ:'NZ', BR:'ブラジル', ID:'インドネシア'},
  ko:     {label:'지역 특화', all:'전체', TW:'대만', JP:'일본', US:'미국', DE:'독일', GB:'영국', KR:'한국', FR:'프랑스', CA:'캐나다', AU:'호주', SG:'싱가포르', HK:'홍콩', NL:'네덜란드', CH:'스위스', ES:'스페인', IT:'이탈리아', NZ:'뉴질랜드', BR:'브라질', ID:'인도네시아'},
  es:     {label:'Regional', all:'Todos', TW:'Taiwán', JP:'Japón', US:'EE. UU.', DE:'Alemania', GB:'R. U.', KR:'Corea', FR:'Francia', CA:'Canadá', AU:'Australia', SG:'Singapur', HK:'Hong Kong', NL:'Países Bajos', CH:'Suiza', ES:'España', IT:'Italia', NZ:'N. Zelanda', BR:'Brasil', ID:'Indonesia'},
  pt:     {label:'Regional', all:'Todos', TW:'Taiwan', JP:'Japão', US:'EUA', DE:'Alemanha', GB:'R. U.', KR:'Coreia', FR:'França', CA:'Canadá', AU:'Austrália', SG:'Singapura', HK:'Hong Kong', NL:'Holanda', CH:'Suíça', ES:'Espanha', IT:'Itália', NZ:'N. Zelândia', BR:'Brasil', ID:'Indonésia'},
  fr:     {label:'Régional', all:'Tous', TW:'Taïwan', JP:'Japon', US:'USA', DE:'Allemagne', GB:'R.-U.', KR:'Corée', FR:'France', CA:'Canada', AU:'Australie', SG:'Singapour', HK:'Hong Kong', NL:'Pays-Bas', CH:'Suisse', ES:'Espagne', IT:'Italie', NZ:'N.-Zélande', BR:'Brésil', ID:'Indonésie'},
  de:     {label:'Regional', all:'Alle', TW:'Taiwan', JP:'Japan', US:'USA', DE:'Deutschland', GB:'UK', KR:'Korea', FR:'Frankreich', CA:'Kanada', AU:'Australien', SG:'Singapur', HK:'Hongkong', NL:'Niederlande', CH:'Schweiz', ES:'Spanien', IT:'Italien', NZ:'Neuseeland', BR:'Brasilien', ID:'Indonesien'},
  it:     {label:'Regionale', all:'Tutti', TW:'Taiwan', JP:'Giappone', US:'USA', DE:'Germania', GB:'Regno Unito', KR:'Corea', FR:'Francia', CA:'Canada', AU:'Australia', SG:'Singapore', HK:'Hong Kong', NL:'Paesi Bassi', CH:'Svizzera', ES:'Spagna', IT:'Italia', NZ:'N. Zelanda', BR:'Brasile', ID:'Indonesia'},
  ru:     {label:'Регионы', all:'Все', TW:'Тайвань', JP:'Япония', US:'США', DE:'Германия', GB:'Великобритания', KR:'Корея', FR:'Франция', CA:'Канада', AU:'Австралия', SG:'Сингапур', HK:'Гонконг', NL:'Нидерланды', CH:'Швейцария', ES:'Испания', IT:'Италия', NZ:'Н. Зеландия', BR:'Бразилия', ID:'Индонезия'},
  tr:     {label:'Bölgesel', all:'Tümü', TW:'Tayvan', JP:'Japonya', US:'ABD', DE:'Almanya', GB:'BK', KR:'Kore', FR:'Fransa', CA:'Kanada', AU:'Avustralya', SG:'Singapur', HK:'Hong Kong', NL:'Hollanda', CH:'İsviçre', ES:'İspanya', IT:'İtalya', NZ:'Y. Zelanda', BR:'Brezilya', ID:'Endonezya'},
  ar:     {label:'إقليمي', all:'الكل', TW:'تايوان', JP:'اليابان', US:'أمريكا', DE:'ألمانيا', GB:'بريطانيا', KR:'كوريا', FR:'فرنسا', CA:'كندا', AU:'أستراليا', SG:'سنغافورة', HK:'هونغ كونغ', NL:'هولندا', CH:'سويسرا', ES:'إسبانيا', IT:'إيطاليا', NZ:'نيوزيلندا', BR:'البرازيل', ID:'إندونيسيا'},
  hi:     {label:'क्षेत्रीय', all:'सभी', TW:'ताइवान', JP:'जापान', US:'अमेरिका', DE:'जर्मनी', GB:'यूके', KR:'कोरिया', FR:'फ़्रांस', CA:'कनाडा', AU:'ऑस्ट्रेलिया', SG:'सिंगापुर', HK:'हांगकांग', NL:'नीदरलैंड', CH:'स्विट्ज़रलैंड', ES:'स्पेन', IT:'इटली', NZ:'न्यूज़ीलैंड', BR:'ब्राज़ील', ID:'इंडोनेशिया'},
  bn:     {label:'আঞ্চলিক', all:'সব', TW:'তাইওয়ান', JP:'জাপান', US:'যুক্তরাষ্ট্র', DE:'জার্মানি', GB:'যুক্তরাজ্য', KR:'কোরিয়া', FR:'ফ্রান্স', CA:'কানাডা', AU:'অস্ট্রেলিয়া', SG:'সিঙ্গাপুর', HK:'হংকং', NL:'নেদারল্যান্ডস', CH:'সুইজারল্যান্ড', ES:'স্পেন', IT:'ইতালি', NZ:'নিউজিল্যান্ড', BR:'ব্রাজিল', ID:'ইন্দোনেশিয়া'},
  id:     {label:'Regional', all:'Semua', TW:'Taiwan', JP:'Jepang', US:'AS', DE:'Jerman', GB:'Inggris', KR:'Korea', FR:'Prancis', CA:'Kanada', AU:'Australia', SG:'Singapura', HK:'Hong Kong', NL:'Belanda', CH:'Swiss', ES:'Spanyol', IT:'Italia', NZ:'Selandia Baru', BR:'Brasil', ID:'Indonesia'},
  vi:     {label:'Khu vực', all:'Tất cả', TW:'Đài Loan', JP:'Nhật Bản', US:'Mỹ', DE:'Đức', GB:'Anh', KR:'Hàn Quốc', FR:'Pháp', CA:'Canada', AU:'Úc', SG:'Singapore', HK:'Hồng Kông', NL:'Hà Lan', CH:'Thụy Sĩ', ES:'Tây Ban Nha', IT:'Ý', NZ:'New Zealand', BR:'Brazil', ID:'Indonesia'},
  th:     {label:'เฉพาะประเทศ', all:'ทั้งหมด', TW:'ไต้หวัน', JP:'ญี่ปุ่น', US:'สหรัฐฯ', DE:'เยอรมนี', GB:'สหราชอาณาจักร', KR:'เกาหลีใต้', FR:'ฝรั่งเศส', CA:'แคนาดา', AU:'ออสเตรเลีย', SG:'สิงคโปร์', HK:'ฮ่องกง', NL:'เนเธอร์แลนด์', CH:'สวิตเซอร์แลนด์', ES:'สเปน', IT:'อิตาลี', NZ:'นิวซีแลนด์', BR:'บราซิล', ID:'อินโดนีเซีย'}
};
const LANG_PREFERRED_REGIONS = {
  'zh-TW':['TW','HK'], 'zh-CN':['HK','SG','TW'], ja:['JP'], ko:['KR'],
  de:['DE','CH'], fr:['FR','CH','CA'], es:['ES'], it:['IT','CH'],
  pt:['BR'], id:['ID'], en:['US','GB','CA','AU','NZ','SG']
};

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

const TAGS = ["board","master-ai","mahjong","cards","puzzle","party","pdf","photo","study","time","music","finance","law","measure","care","utility","regional"];

const FEATURED_GROUPS = [
  { key: 'board', slugs: ['xiangqi-master','chess-master','go-19x19-master','shogi-master','othello-master','gomoku-master','dark-chess','battleship'] },
  { key: 'cards', slugs: ['taiwan-mahjong','riichi-mahjong','hongkong-mahjong','big-two','texas-holdem','dou-dizhu'] },
  { key: 'daily', slugs: ['note-paper','clock','timer','calculator','focus-clock','countdown','big-text-board','print-sheet','same-frame','fill-light','find-me','dice'] },
  { key: 'craft', slugs: ['typing-studio','mental-math','sound-meter','tuner'] }
];

const FEATURED_I18N = {
  en:     { title:'Featured stable releases', jump:'Explore all {n}', explore:'Explore all tools', hideBeta:'Stable only', regionalSummary:'Regional tools ({n} · {c} regions)', lanes:{ board:'Board & Grandmaster AI', cards:'Mahjong & Card Classics', daily:'Everyday Essentials', craft:'Study, Measure & Music' } },
  'zh-TW':{ title:'精選正式版代表作', jump:'探索全部 {n} 款', explore:'探索全部工具', hideBeta:'僅看正式版', regionalSummary:'各國特化工具（{n} 款 · {c} 國）', lanes:{ board:'棋類大師旗艦', cards:'麻將與撲克代表', daily:'高頻精品日常工具', craft:'學習・測量・音樂' } },
  'zh-CN':{ title:'精选正式版代表作', jump:'探索全部 {n} 款', explore:'探索全部工具', hideBeta:'仅看正式版', regionalSummary:'各国特化工具（{n} 款 · {c} 国）', lanes:{ board:'棋类大师旗舰', cards:'麻将与扑克代表', daily:'高频精品日常工具', craft:'学习・测量・音乐' } },
  ja:     { title:'厳選・正式版コレクション', jump:'全 {n} 件を見る', explore:'すべてのツール', hideBeta:'正式版のみ', regionalSummary:'地域特化ツール（{n} 件・{c} 地域）', lanes:{ board:'ボードゲーム＆最強AI', cards:'麻雀＆トランプ定番', daily:'毎日の定番ツール', craft:'学習・計測・音楽' } },
  ko:     { title:'엄선된 정식 버전', jump:'전체 {n}개 보기', explore:'전체 도구 탐색', hideBeta:'정식 버전만', regionalSummary:'지역 특화 도구 ({n}개 · {c}개국)', lanes:{ board:'보드게임 & 마스터 AI', cards:'마작 & 카드 대표작', daily:'일상 필수 도구', craft:'학습·측정·음악' } },
  es:     { title:'Destacados estables', jump:'Ver las {n} apps', explore:'Explorar todas', hideBeta:'Solo estables', regionalSummary:'Herramientas regionales ({n} · {c} países)', lanes:{ board:'Juegos de mesa e IA', cards:'Mahjong y cartas', daily:'Esenciales diarios', craft:'Estudio, medida y música' } },
  pt:     { title:'Destaques estáveis', jump:'Explorar {n} apps', explore:'Explorar tudo', hideBeta:'Só estáveis', regionalSummary:'Ferramentas regionais ({n} · {c} países)', lanes:{ board:'Tabuleiro e IA Mestre', cards:'Mahjong e cartas', daily:'Essenciais do dia', craft:'Estudo, medida e música' } },
  fr:     { title:'Sélection stable', jump:'Voir les {n} outils', explore:'Tout explorer', hideBeta:'Stables uniquement', regionalSummary:'Outils régionaux ({n} · {c} pays)', lanes:{ board:'Jeux de plateau & IA', cards:'Mahjong & cartes', daily:'Essentiels quotidiens', craft:'Étude, mesure & musique' } },
  de:     { title:'Ausgewählte Vollversionen', jump:'Alle {n} ansehen', explore:'Alle Tools entdecken', hideBeta:'Nur stabil', regionalSummary:'Regionale Tools ({n} · {c} Länder)', lanes:{ board:'Brettspiele & Meister-KI', cards:'Mahjong & Karten', daily:'Alltags-Klassiker', craft:'Lernen, Messen & Musik' } },
  it:     { title:'Selezionati stabili', jump:'Esplora tutti ({n})', explore:'Esplora tutti', hideBeta:'Solo stabili', regionalSummary:'Strumenti regionali ({n} · {c} paesi)', lanes:{ board:'Giochi da tavolo e IA', cards:'Mahjong e carte', daily:'Essenziali quotidiani', craft:'Studio, misura e musica' } },
  ru:     { title:'Избранные стабильные', jump:'Все {n} инстр.', explore:'Все инструменты', hideBeta:'Без Beta', regionalSummary:'Региональные ({n} · {c} стран)', lanes:{ board:'Настольные и ИИ', cards:'Маджонг и карты', daily:'На каждый день', craft:'Учёба, замеры и музыка' } },
  tr:     { title:'Öne çıkan kararlı sürümler', jump:'Tüm {n} araç', explore:'Tüm araçları keşfet', hideBeta:'Yalnızca kararlı', regionalSummary:'Bölgesel araçlar ({n} · {c} ülke)', lanes:{ board:'Masa oyunları ve YZ', cards:'Mahjong ve kartlar', daily:'Günlük temel araçlar', craft:'Çalışma, ölçüm ve müzik' } },
  ar:     { title:'إصدارات مستقرة مختارة', jump:'استكشف الكل ({n})', explore:'استكشف جميع الأدوات', hideBeta:'المستقرة فقط', regionalSummary:'أدوات إقليمية ({n} · {c} دولة)', lanes:{ board:'ألعاب الطاولة والذكاء', cards:'ماجونغ وورق', daily:'أساسيات يومية', craft:'دراسة وقياس وموسيقى' } },
  hi:     { title:'चुनिंदा स्थिर संस्करण', jump:'सभी {n} देखें', explore:'सभी टूल देखें', hideBeta:'केवल स्थिर', regionalSummary:'क्षेत्रीय टूल ({n} · {c} देश)', lanes:{ board:'बोर्ड गेम और AI', cards:'माहजोंग और कार्ड', daily:'दैनिक आवश्यक टूल', craft:'अध्ययन, माप और संगीत' } },
  bn:     { title:'নির্বাচিত স্থিতিশীল সংস্করণ', jump:'সব {n}টি দেখুন', explore:'সব টুল দেখুন', hideBeta:'শুধু স্থিতিশীল', regionalSummary:'আঞ্চলিক টুল ({n}টি · {c} দেশ)', lanes:{ board:'বোর্ড গেম ও AI', cards:'মাহজং ও তাস', daily:'দৈনন্দিন প্রয়োজনীয়', craft:'পড়াশোনা, পরিমাপ ও সংগীত' } },
  id:     { title:'Pilihan versi stabil', jump:'Lihat semua {n}', explore:'Jelajahi semua alat', hideBeta:'Stabil saja', regionalSummary:'Alat regional ({n} · {c} negara)', lanes:{ board:'Papan & AI Master', cards:'Mahjong & kartu', daily:'Alat harian utama', craft:'Belajar, ukur & musik' } },
  vi:     { title:'Bản chính thức nổi bật', jump:'Xem tất cả {n}', explore:'Khám phá tất cả', hideBeta:'Chỉ bản chính thức', regionalSummary:'Công cụ theo khu vực ({n} · {c} quốc gia)', lanes:{ board:'Cờ bàn & AI Đại sư', cards:'Mạt chược & bài', daily:'Tiện ích hằng ngày', craft:'Học tập, đo đạc & nhạc' } },
  th:     { title:'รุ่นเสถียรคัดสรร', jump:'ดูทั้งหมด {n} รายการ', explore:'สำรวจเครื่องมือทั้งหมด', hideBeta:'เฉพาะรุ่นเสถียร', regionalSummary:'เครื่องมือเฉพาะประเทศ ({n} · {c} ประเทศ)', lanes:{ board:'เกมกระดานและ AI ระดับเซียน', cards:'ไพ่นกกระจอกและไพ่', daily:'เครื่องมือประจำวัน', craft:'การเรียน วัดขนาด และดนตรี' } }
};
const TAG_NAMES = {
  "en": {
    "label": "Tags",
    "clear": "Clear",
    "picks": "TaiOne’s Picks",
    "board": "Board Games",
    "master-ai": "Master AI",
    "mahjong": "Mahjong",
    "cards": "Cards & Poker",
    "puzzle": "Puzzle & Daily",
    "party": "Party",
    "pdf": "PDF & Docs",
    "photo": "Photo & Camera",
    "study": "Typing & Study",
    "time": "Time & Focus",
    "music": "Music",
    "finance": "Money & Tax",
    "law": "Rent & Work Law",
    "measure": "Measure & Ship",
    "care": "Health & Senior",
    "utility": "Everyday",
    "regional": "Regional"
  },
  "zh-TW": {
    "label": "功能標籤",
    "clear": "清除",
    "picks": "作者推薦",
    "board": "棋類",
    "master-ai": "人類天花板 AI",
    "mahjong": "麻將",
    "cards": "撲克與紙牌",
    "puzzle": "益智與每日",
    "party": "聚會破冰",
    "pdf": "PDF 與文件",
    "photo": "相機與修圖",
    "study": "打字與學習",
    "time": "時間與專注",
    "music": "音樂與節奏",
    "finance": "理財與算帳",
    "law": "租屋與職場法規",
    "measure": "測量與寄件",
    "care": "健康與長輩照護",
    "utility": "日常實用",
    "regional": "各國專用"
  },
  "zh-CN": {
    "label": "功能标签",
    "clear": "清除",
    "picks": "作者推荐",
    "board": "棋类",
    "master-ai": "人类天花板 AI",
    "mahjong": "麻将",
    "cards": "扑克与纸牌",
    "puzzle": "益智与每日",
    "party": "聚会破冰",
    "pdf": "PDF 与文档",
    "photo": "相机与修图",
    "study": "打字与学习",
    "time": "时间与专注",
    "music": "音乐与节奏",
    "finance": "理财与算账",
    "law": "租房与职场法规",
    "measure": "测量与寄件",
    "care": "健康与长辈照护",
    "utility": "日常实用",
    "regional": "各国专用"
  },
  "ja": {
    "label": "タグ",
    "clear": "クリア",
    "picks": "作者おすすめ",
    "board": "ボードゲーム",
    "master-ai": "最強AI",
    "mahjong": "麻雀",
    "cards": "トランプ・カード",
    "puzzle": "パズル・毎日",
    "party": "パーティー",
    "pdf": "PDF・書類",
    "photo": "カメラ・画像",
    "study": "学習・タイピング",
    "time": "時間・集中",
    "music": "音楽・リズム",
    "finance": "お金・税金",
    "law": "賃貸・労務法規",
    "measure": "計測・送料",
    "care": "健康・シニア",
    "utility": "日常ツール",
    "regional": "国別専用"
  },
  "ko": {
    "label": "태그",
    "clear": "초기화",
    "picks": "제작자 추천",
    "board": "보드게임",
    "master-ai": "최강 AI",
    "mahjong": "마작",
    "cards": "카드·포커",
    "puzzle": "퍼즐·데일리",
    "party": "파티",
    "pdf": "PDF·문서",
    "photo": "카메라·사진",
    "study": "타이핑·학습",
    "time": "시간·집중",
    "music": "음악·리듬",
    "finance": "금융·세금",
    "law": "임대·노무 법규",
    "measure": "측정·배송",
    "care": "건강·시니어",
    "utility": "일상 도구",
    "regional": "국가별 전용"
  },
  "es": {
    "label": "Etiquetas",
    "clear": "Limpiar",
    "picks": "Selección del autor",
    "board": "Juegos de mesa",
    "master-ai": "IA Maestra",
    "mahjong": "Mahjong",
    "cards": "Cartas y póker",
    "puzzle": "Puzles",
    "party": "Fiesta",
    "pdf": "PDF y Docs",
    "photo": "Foto y Cámara",
    "study": "Estudio",
    "time": "Tiempo y Enfoque",
    "music": "Música",
    "finance": "Finanzas e impuestos",
    "law": "Alquiler y trabajo",
    "measure": "Medición y envío",
    "care": "Salud y mayores",
    "utility": "Cotidiano",
    "regional": "Por país"
  },
  "pt": {
    "label": "Tags",
    "clear": "Limpar",
    "picks": "Escolhas do autor",
    "board": "Tabuleiro",
    "master-ai": "IA Mestra",
    "mahjong": "Mahjong",
    "cards": "Cartas e pôquer",
    "puzzle": "Quebra-cabeças",
    "party": "Festa",
    "pdf": "PDF e Docs",
    "photo": "Foto e Câmera",
    "study": "Estudo",
    "time": "Tempo e Foco",
    "music": "Música",
    "finance": "Finanças e impostos",
    "law": "Aluguel e trabalho",
    "measure": "Medição e frete",
    "care": "Saúde e idosos",
    "utility": "Dia a dia",
    "regional": "Por país"
  },
  "fr": {
    "label": "Tags",
    "clear": "Effacer",
    "picks": "Choix de l’auteur",
    "board": "Jeux de plateau",
    "master-ai": "IA Maître",
    "mahjong": "Mahjong",
    "cards": "Cartes et poker",
    "puzzle": "Casse-tête",
    "party": "Soirée",
    "pdf": "PDF & Docs",
    "photo": "Photo & Caméra",
    "study": "Étude",
    "time": "Temps & Focus",
    "music": "Musique",
    "finance": "Finances & impôts",
    "law": "Loyer & travail",
    "measure": "Mesure & colis",
    "care": "Santé & seniors",
    "utility": "Quotidien",
    "regional": "Par pays"
  },
  "de": {
    "label": "Tags",
    "clear": "Zurücksetzen",
    "picks": "Autoren-Tipps",
    "board": "Brettspiele",
    "master-ai": "Meister-KI",
    "mahjong": "Mahjong",
    "cards": "Karten & Poker",
    "puzzle": "Rätsel",
    "party": "Party",
    "pdf": "PDF & Docs",
    "photo": "Foto & Kamera",
    "study": "Lernen",
    "time": "Zeit & Fokus",
    "music": "Musik",
    "finance": "Finanzen & Steuern",
    "law": "Miete & Arbeitsrecht",
    "measure": "Messen & Porto",
    "care": "Gesundheit & Pflege",
    "utility": "Alltag",
    "regional": "Länderspezifisch"
  },
  "it": {
    "label": "Tag",
    "clear": "Pulisci",
    "picks": "Scelti dall’autore",
    "board": "Giochi da tavolo",
    "master-ai": "IA Maestro",
    "mahjong": "Mahjong",
    "cards": "Carte e poker",
    "puzzle": "Rompicapo",
    "party": "Festa",
    "pdf": "PDF e Docs",
    "photo": "Foto e Camera",
    "study": "Studio",
    "time": "Tempo e Focus",
    "music": "Musica",
    "finance": "Finanza e tasse",
    "law": "Affitto e lavoro",
    "measure": "Misure e spedizioni",
    "care": "Salute e anziani",
    "utility": "Quotidiano",
    "regional": "Per paese"
  },
  "ru": {
    "label": "Теги",
    "clear": "Сброс",
    "picks": "Выбор автора",
    "board": "Настольные",
    "master-ai": "Мастер ИИ",
    "mahjong": "Маджонг",
    "cards": "Карты и покер",
    "puzzle": "Головоломки",
    "party": "Вечеринка",
    "pdf": "PDF и Доки",
    "photo": "Фото",
    "study": "Учёба",
    "time": "Время и Фокус",
    "music": "Музыка",
    "finance": "Финансы и налоги",
    "law": "Аренда и труд",
    "measure": "Замеры и почта",
    "care": "Здоровье и забота",
    "utility": "Повседневные",
    "regional": "По странам"
  },
  "tr": {
    "label": "Etiketler",
    "clear": "Temizle",
    "picks": "Yazarın Seçimi",
    "board": "Masa Oyunları",
    "master-ai": "Usta YZ",
    "mahjong": "Mahjong",
    "cards": "Kart ve Poker",
    "puzzle": "Bulmaca",
    "party": "Parti",
    "pdf": "PDF & Belge",
    "photo": "Fotoğraf",
    "study": "Eğitim",
    "time": "Zaman & Odak",
    "music": "Müzik",
    "finance": "Finans ve Vergi",
    "law": "Kira ve İş Hukuku",
    "measure": "Ölçüm ve Kargo",
    "care": "Sağlık ve Yaşlı",
    "utility": "Günlük",
    "regional": "Ülkeye Özel"
  },
  "ar": {
    "label": "الوسوم",
    "clear": "مسح",
    "picks": "مختارات المؤلف",
    "board": "ألعاب الطاولة",
    "master-ai": "ذكاء فائق",
    "mahjong": "ماجونغ",
    "cards": "ورق وبوكر",
    "puzzle": "ألغاز",
    "party": "حفلات",
    "pdf": "PDF ومستندات",
    "photo": "تصوير وصور",
    "study": "تعلم وكتابة",
    "time": "وقت وتركيز",
    "music": "موسيقى",
    "finance": "مال وضرائب",
    "law": "إيجار وعمل",
    "measure": "قياس وشحن",
    "care": "صحة ورعاية",
    "utility": "يومية",
    "regional": "حسب الدولة"
  },
  "hi": {
    "label": "टैग",
    "clear": "साफ़ करें",
    "picks": "लेखक की पसंद",
    "board": "बोर्ड गेम",
    "master-ai": "मास्टर AI",
    "mahjong": "माहजोंग",
    "cards": "कार्ड व पोकर",
    "puzzle": "पहेली",
    "party": "पार्टी",
    "pdf": "PDF व दस्तावेज़",
    "photo": "कैमरा व फ़ोटो",
    "study": "अध्ययन",
    "time": "समय व फ़ोकस",
    "music": "संगीत",
    "finance": "वित्त व कर",
    "law": "किराया व श्रम कानून",
    "measure": "माप व शिपिंग",
    "care": "स्वास्थ्य व देखभाल",
    "utility": "दैनिक",
    "regional": "देश-विशिष्ट"
  },
  "bn": {
    "label": "ট্যাগ",
    "clear": "মুছুন",
    "picks": "লেখকের পছন্দ",
    "board": "বোর্ড গেম",
    "master-ai": "মাস্টার AI",
    "mahjong": "মাহজং",
    "cards": "কার্ড ও পোকার",
    "puzzle": "পাজল",
    "party": "পার্টি",
    "pdf": "PDF ও ডক্স",
    "photo": "ক্যামেরা ও ছবি",
    "study": "পড়াশোনা",
    "time": "সময় ও ফোকাস",
    "music": "সংগীত",
    "finance": "অর্থ ও কর",
    "law": "ভাড়া ও শ্রম আইন",
    "measure": "পরিমাপ ও শিপ",
    "care": "স্বাস্থ্য ও যত্ন",
    "utility": "দৈনন্দিন",
    "regional": "দেশভিত্তিক"
  },
  "id": {
    "label": "Tag",
    "clear": "Hapus",
    "picks": "Pilihan Penulis",
    "board": "Papan",
    "master-ai": "AI Master",
    "mahjong": "Mahjong",
    "cards": "Kartu & Poker",
    "puzzle": "Teka-teki",
    "party": "Pesta",
    "pdf": "PDF & Dok",
    "photo": "Foto & Kamera",
    "study": "Belajar",
    "time": "Waktu & Fokus",
    "music": "Musik",
    "finance": "Keuangan & Pajak",
    "law": "Sewa & Kerja",
    "measure": "Ukur & Ongkir",
    "care": "Kesehatan & Lansia",
    "utility": "Harian",
    "regional": "Khusus Negara"
  },
  "vi": {
    "label": "Thẻ",
    "clear": "Xóa",
    "picks": "Tác giả khuyên dùng",
    "board": "Cờ bàn",
    "master-ai": "AI Đại sư",
    "mahjong": "Mạt chược",
    "cards": "Bài & Poker",
    "puzzle": "Giải đố",
    "party": "Tiệc tùng",
    "pdf": "PDF & Tài liệu",
    "photo": "Ảnh & Camera",
    "study": "Học tập",
    "time": "Thời gian",
    "music": "Âm nhạc",
    "finance": "Tài chính & Thuế",
    "law": "Thuê nhà & Lao động",
    "measure": "Đo & Cước gửi",
    "care": "Sức khỏe & Người già",
    "utility": "Hàng ngày",
    "regional": "Theo quốc gia"
  },
  "th": {
    "label": "แท็ก",
    "clear": "ล้าง",
    "picks": "ผู้เขียนแนะนำ",
    "board": "เกมกระดาน",
    "master-ai": "AI ระดับเซียน",
    "mahjong": "ไพ่นกกระจอก",
    "cards": "ไพ่และโป๊กเกอร์",
    "puzzle": "ปริศนา",
    "party": "ปาร์ตี้",
    "pdf": "PDF และเอกสาร",
    "photo": "กล้องและภาพ",
    "study": "การเรียน",
    "time": "เวลาและโฟกัส",
    "music": "ดนตรี",
    "finance": "การเงินและภาษี",
    "law": "เช่าบ้านและแรงงาน",
    "measure": "วัดขนาดและค่าส่ง",
    "care": "สุขภาพและผู้สูงอายุ",
    "utility": "ทั่วไป",
    "regional": "เฉพาะประเทศ"
  }
};

const TAG_SETS = {
  picks: new Set(["typing-studio","xiangqi-master","chess-master","note-paper","mental-math","big-text-board","find-me","dice"]),
  board: new Set(["xiangqi","xiangqi-master","chess","chess-master","othello","othello-master","gomoku","gomoku-master","connect-four","battleship","amazons","checkers","dark-chess","go-19x19","go-19x19-master","go-9x9","go-9x9-master","mancala","quoridor","shogi","shogi-master","backgammon","backgammon-master","dots-and-boxes","hive","nine-mens-morris","hex","hex-master","quarto","stratego","ultimate-ttt","chinese-checkers","chess-clock"]),
  mahjong: new Set(["taiwan-mahjong","riichi-mahjong","hongkong-mahjong","mcr-mahjong","sichuan-mahjong"]),
  cards: new Set(["big-two","texas-holdem","omaha","pick-red","chinese-poker","belote","canasta","cheat","daifugo","durak","five-card-draw","five-card-stud","oh-hell","old-maid","pyramid-solitaire","blackjack","bridge","color-wild","crazy-eights","cribbage","dou-dizhu","euchre","freecell","gin-rummy","hearts","ninety-nine","rummy-500","sevens","skat","solitaire","spades","spider-solitaire","teen-patti","ten-and-half","tractor","tripeaks-solitaire","twenty-four","chip-tray"]),
  puzzle: new Set(["chroma-daily","word-guess-daily","sudoku-zen","beam-daily","fold-clap","daily-cut","brim-drop","orbit-golf","last-sliver","dodge-99","make-ten","block-zen","one-stroke","ray-mirror","table-mines","sand-sort","slide-wood","schulte-chain","brain-pulse","still-here","align-dial","pixel-peel","nature-heuristics","mental-bullets","ear-wordle","echo-ring","pitch-snipe","twenty-four","freecell","solitaire","spider-solitaire","pyramid-solitaire","tripeaks-solitaire","mental-math","letter-shards","net-fold","voxel-view"]),
  party: new Set(["rock-paper-scissors","liars-dice","dice","drinks","lucky-top","stage-draw","sync-check","undercover-pass","finger-roulette","tilt-charades","high-low-stage","blackbox-bomb","blind-arrow","stand-up-crowd","stage-buzzer","flip-score","bingo-cage","quiz-buzzer","split-clash","code-defuse","doodle-relay","hot-word","secret-ballot","blind-ten","stage-cue","iching-coins","scrolling-text","chip-tray","big-text-board","face-to-face","bill-split"]),
  pdf: new Set(["pdf-forge","sign-local","print-sheet","doc-cam","quick-quote","resume-craft","jp-rirekisho","text-diff","watermark-shield","labor-receipt","desk-stand","list-match","de-kuendigung","de-nebenkosten-check","de-kleinunternehmer","de-mietminderung","uk-flight-uk261","uk-section21-notice","uk-deposit-check","fr-preavis-lettre","tw-legal-letter","us-deposit-law","us-medbill-shield","sos-card","parcel-board","spot-report","off-duty-slip","owe-you-one","emboss-label"]),
  photo: new Set(["same-frame","snap-polish","batch-pix","film-carousel","id-photo-crop","night-light","fill-light","lightbox","chat-blur","sky-swatch","delay-mirror","swatch-fan","screen-check","neg-loupe","camera-lucida","personal-color","handsfree-log","doc-cam","print-sheet","watermark-shield","clapperboard","booth-caliper","pin-guide","meter-pair","pulse-read","clear-loupe","freeze-glass"]),
  study: new Set(["typing-studio","typing-test-zh","typing-test-en","flash-deck","mask-study","mental-math","dictation-box","pocket-omr","world-words","letter-shards","prism-letter","zh-convert","one-verse","column-math","times-grid","frac-slice","balance-beam","time-dial","net-fold","voxel-view","atelier-notes","recorder-board","sight-read","ear-wordle","auto-echo","teleprompter","nature-heuristics","schulte-chain","brain-pulse","mental-bullets","reframe-ask","serendipity-log","note-paper","twenty-four","uk-student-loan","jp-noshi-guide","angle-bench"]),
  time: new Set(["clock","countdown","timer","focus-clock","stopwatch","simple-stopwatch","hiit-tabata","snap-urgency","dot-year","life-dial","incense-timer","sand-glass","day-clock","finish-together","breath-halo","warm-cup","ink-stone","sand-frame","us-183-test","tw-roc-date","ca-pr-citizenship","jp-wareki-lens","kr-annual-leave","kr-age-man","chess-clock","sound-nest","night-light","blind-tempo","blind-ten","off-duty-slip","stage-cue","de-elterngeld","uk-isa-split","us-1099-tax","us-ot-audit","fr-rupture-conv","jp-furusato","pill-relay","cycle-private"]),
  music: new Set(["tempo","tuner","ear-wordle","sound-nest","sight-read","blind-tempo","pocket-radio","tone-wheel","pocket-kalimba","auto-echo","beat-echo","echo-ring","music-strip","wind-chime","pitch-snipe","recorder-board"]),
  finance: new Set(["calculator","simple-calculator","counter","trip-tax","bill-split","cart-split","fire-planner","mortgage-lab","tax-radar","labor-receipt","change-tray","quick-quote","owe-you-one","chip-tray","jp-invoice-calc","jp-income-wall","jp-furusato","jp-med-cap","us-plan-showdown","us-ss-breakeven","us-mileage-log","us-1099-tax","us-w2-vs-1099","de-sepa-qr","de-kleinunternehmer","de-minijob-midijob","de-elterngeld","de-steuerklasse","de-rundfunk-check","uk-100k-trap","uk-sdlt-calc","uk-ir35-rate","uk-student-loan","uk-state-pension-ni","uk-isa-split","kr-card-25","kr-salary-net","kr-brokerage-fee","kr-wolse-convert","kr-gift-tax"]),
  law: new Set(["rent-power","labor-receipt","jp-rent-audit","jp-taikyo-check","jp-rirekisho","us-183-test","us-deposit-law","us-medbill-shield","us-ot-audit","de-kuendigung","de-nebenkosten-check","de-mietminderung","de-minijob-midijob","de-elterngeld","uk-flight-uk261","uk-section21-notice","uk-deposit-check","uk-ir35-rate","fr-preavis-lettre","fr-rupture-conv","ca-pr-citizenship","kr-jeonse-guard","kr-severance-calc","kr-annual-leave","kr-brokerage-fee","tw-labor-audit","tw-legal-letter","text-diff","sign-local"]),
  measure: new Set(["find-me","clinometer","sound-meter","booth-caliper","pulse-read","meter-pair","pin-guide","screen-ruler","angle-bench","volvelle","pocket-tape","sun-compass","screw-mat","equal-tape","pan-scale","recipe-scale","jp-post-size","us-ship-box","de-pfand-porto","uk-royalmail-size","kr-delivery-box","align-dial","still-here"]),
  care: new Set(["big-text-board","face-to-face","remote-guide","sos-card","pill-relay","bp-logbook","cycle-private","lock-check","safe-lock-check","clear-loupe","freeze-glass","simple-stopwatch","simple-calculator","day-clock","jp-med-cap","us-medbill-shield","breath-halo"]),
  utility: new Set(["note-paper","scrolling-text","qr-maker","zh-convert","parcel-board","spot-report","list-match","desk-stand","emboss-label","teleprompter","off-duty-slip","door-note","offline-answering","shelf-pick","wash-label","filter-tag","screen-check","night-light","handsfree-log","secret-scale","life-dial","snap-urgency","jp-noshi-guide","tw-roc-date","jp-wareki-lens","kr-age-man","de-sepa-qr","de-rundfunk-check"])
};
const CAT_FALLBACK = {
  twoPlayer:'board', cardGames:'cards', partyGames:'party', puzzles:'puzzle',
  mathTools:'finance', writingTools:'pdf', timeTools:'time', typingTools:'study',
  lights:'photo', measures:'measure', music:'music', fun:'care', other:'utility'
};
function computeTags(slug, region) {
  const out = [];
  if (TAG_SETS.board.has(slug)) out.push('board');
  if (slug.endsWith('-master')) out.push('master-ai');
  for (const tag of TAGS) {
    if (tag === 'board' || tag === 'master-ai' || tag === 'regional') continue;
    if (TAG_SETS[tag]?.has(slug)) out.push(tag);
  }
  if (region) out.push('regional');
  if (!out.length) out.push(CAT_FALLBACK[directoryCategory(slug)] || 'utility');
  return out;
}

function readInitialTags() {
  if (typeof location === 'undefined') return new Set();
  const search = location.search || '';
  const fromQuery = typeof URLSearchParams === 'function'
    ? new URLSearchParams(search).get('tag')
    : (search.match(/(?:^\?|&)tag=([^&]+)/i) || [])[1];
  const fromHash = ((location.hash || '').match(/(?:^|[#&])tag=([^&]+)/i) || [])[1];
  const raw = decodeURIComponent(fromQuery || fromHash || '');
  return new Set(raw.split(',').map(s => s.trim().toLowerCase()).filter(t => TAGS.includes(t)));
}
let activeTags = readInitialTags();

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

// Build Featured Official Showcase + Explore bar + compact tag filter bar.
const entryTags = new Map();
const entryBySlug = new Map();
for (const entry of entries) {
  const slug = new URL(entry.href).pathname.split('/')[1];
  entryBySlug.set(slug, entry);
  entryTags.set(entry, computeTags(slug, (entry.dataset.region || '').toUpperCase()));
}

const hideBetaKey = 'webApps.view.hideBeta';
let hideBeta = false;
try { hideBeta = localStorage.getItem(hideBetaKey) === '1'; } catch {}

const featuredSection = document.createElement('section');
featuredSection.id = 'featured';
featuredSection.className = 'featured-section';
const featuredHead = document.createElement('div');
featuredHead.className = 'featured-head';
const featuredTitle = document.createElement('h2');
featuredTitle.id = 'featuredTitle';
const featuredCount = document.createElement('span');
featuredCount.className = 'featured-count';
const featuredTitleWrap = document.createElement('div');
featuredTitleWrap.className = 'featured-title-wrap';
featuredTitleWrap.append(featuredTitle, featuredCount);
const featuredJump = document.createElement('button');
featuredJump.type = 'button';
featuredJump.id = 'featuredJump';
featuredJump.className = 'featured-jump';
featuredJump.onclick = () => {
  document.getElementById('exploreAll')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
};
featuredHead.append(featuredTitleWrap, featuredJump);
featuredSection.append(featuredHead);

const featuredCards = [];
const featuredLaneHeadings = new Map();
for (const group of FEATURED_GROUPS) {
  const validSlugs = group.slugs.filter(slug => {
    const origin = entryBySlug.get(slug);
    return origin && !isBetaEntry(origin);
  });
  if (!validSlugs.length) continue;
  const lane = document.createElement('div');
  lane.className = 'featured-lane';
  const laneHeading = document.createElement('h3');
  laneHeading.className = 'featured-lane-title';
  const laneLabel = document.createElement('span');
  const laneNum = document.createElement('small');
  laneNum.textContent = String(validSlugs.length);
  laneHeading.append(laneLabel, laneNum);
  featuredLaneHeadings.set(group.key, laneLabel);
  const grid = document.createElement('div');
  grid.className = 'featured-grid';
  for (const slug of validSlugs) {
    const origin = entryBySlug.get(slug);
    const tone = [...origin.classList].find(c => c !== 'entry') || 'forest';
    const card = document.createElement('a');
    card.className = 'featured-card ' + tone;
    card.setAttribute('href', origin.href);
    card.dataset.slug = slug;
    const tile = origin.querySelector('.tile')?.cloneNode(true);
    const body = document.createElement('span');
    body.className = 'featured-body';
    const strong = document.createElement('strong');
    const small = document.createElement('small');
    body.append(strong, small);
    const ver = document.createElement('code');
    ver.dir = 'ltr';
    ver.textContent = origin.querySelector('code')?.textContent || '';
    const arrow = origin.querySelector('.arrow')?.cloneNode(true);
    if (tile) card.append(tile);
    card.append(body, ver);
    if (arrow) card.append(arrow);
    selectableLink(card);
    guardLinkGesture(card);
    const record = event => {
      if (event.defaultPrevented || event.button > 1) return;
      view.recordVisit(slug);
    };
    card.addEventListener('click', record);
    card.addEventListener('auxclick', record);
    grid.append(card);
    featuredCards.push({ slug, origin, card, strong, small, ver });
  }
  lane.append(laneHeading, grid);
  featuredSection.append(lane);
}
featuredCount.textContent = String(featuredCards.length);

const exploreBar = document.createElement('div');
exploreBar.id = 'exploreAll';
exploreBar.className = 'explore-bar';
const exploreLeft = document.createElement('div');
exploreLeft.className = 'explore-title-wrap';
const exploreTitle = document.createElement('h2');
exploreTitle.id = 'exploreTitle';
const exploreCount = document.createElement('span');
exploreCount.id = 'exploreCount';
exploreCount.className = 'explore-count';
exploreLeft.append(exploreTitle, exploreCount);
const hideBetaBtn = document.createElement('button');
hideBetaBtn.type = 'button';
hideBetaBtn.id = 'hideBetaToggle';
hideBetaBtn.className = 'stable-toggle';
hideBetaBtn.setAttribute('aria-pressed', String(hideBeta));
hideBetaBtn.onclick = () => {
  hideBeta = !hideBeta;
  hideBetaBtn.setAttribute('aria-pressed', String(hideBeta));
  try { localStorage.setItem(hideBetaKey, hideBeta ? '1' : '0'); } catch {}
  syncRegionUI();
  syncTagUI();
  filter();
};
exploreBar.append(exploreLeft, hideBetaBtn);

const tagBar = document.createElement('div');
tagBar.id = 'tagBar';
tagBar.className = 'tag-bar';
const tagLabelEl = document.createElement('span');
tagLabelEl.className = 'tag-label';
tagBar.append(tagLabelEl);
const tagButtons = new Map();
function syncTagURL() {
  if (typeof location === 'undefined' || location.protocol === 'file:') return;
  const url = new URL(location.href);
  if (activeTags.size) url.searchParams.set('tag', [...activeTags].join(','));
  else url.searchParams.delete('tag');
  if (/tag=/i.test(url.hash)) url.hash = '';
  history.replaceState(null, '', url);
}
for (const tag of TAGS) {
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'tag-pill';
  btn.dataset.tag = tag;
  btn.onclick = () => {
    if (activeTags.has(tag)) {
      activeTags.delete(tag);
      if (tag === 'regional') {
        activeRegion = '';
        if (typeof location !== 'undefined' && location.protocol !== 'file:') {
          const url = new URL(location.href);
          url.searchParams.delete('region');
          if (/region=/i.test(url.hash)) url.hash = '';
          history.replaceState(null, '', url);
        }
      }
    } else {
      activeTags.add(tag);
    }
    syncTagURL();
    syncRegionUI();
    syncTagUI();
    filter();
  };
  tagBar.append(btn);
  tagButtons.set(tag, btn);
}
const tagClearBtn = document.createElement('button');
tagClearBtn.type = 'button';
tagClearBtn.className = 'tag-clear';
tagClearBtn.hidden = true;
tagClearBtn.onclick = () => {
  activeTags.clear();
  activeRegion = '';
  syncTagURL();
  if (typeof location !== 'undefined' && location.protocol !== 'file:') {
    const url = new URL(location.href);
    url.searchParams.delete('region');
    if (/region=/i.test(url.hash)) url.hash = '';
    history.replaceState(null, '', url);
  }
  syncRegionUI();
  syncTagUI();
  filter();
};
tagBar.append(tagClearBtn);

// Expandable country sub-bar (only visible when 'regional' tag or ?region= is active).
const regionSubBar = document.createElement('div');
regionSubBar.id = 'regionSubBar';
regionSubBar.className = 'region-sub-bar';
regionSubBar.hidden = true;
const regionSubButtons = new Map();
function makeRegionSubPill(code) {
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'region-pill';
  btn.dataset.region = code;
  btn.onclick = () => {
    activeRegion = activeRegion === code ? '' : code;
    if (activeRegion) activeTags.add('regional');
    if (typeof location !== 'undefined' && location.protocol !== 'file:') {
      const url = new URL(location.href);
      if (activeRegion) url.searchParams.set('region', activeRegion);
      else url.searchParams.delete('region');
      if (/region=/i.test(url.hash)) url.hash = '';
      history.replaceState(null, '', url);
    }
    syncTagURL();
    syncRegionUI();
    syncTagUI();
    filter();
  };
  regionSubBar.append(btn);
  regionSubButtons.set(code, btn);
}
makeRegionSubPill('');
for (const code of REGIONS) makeRegionSubPill(code);
document.querySelector('.tools')?.after(featuredSection, exploreBar, tagBar, regionSubBar);

// Device preference badges (only for tools with clear hardware/screen preference) & compact filter.
const DEVICE_SETS = {
  mobile: new Set(['same-frame','doc-cam','clinometer','sound-meter','find-me','sun-compass','finger-roulette','dice','liars-dice','tilt-charades','undercover-pass','hot-word','blackbox-bomb','split-clash','fill-light','night-light','clear-loupe','freeze-glass','neg-loupe','camera-lucida','booth-caliper','pulse-read','meter-pair','pin-guide','handsfree-log','pocket-omr','tax-radar','big-text-board','face-to-face','scrolling-text','sos-card','screen-ruler','equal-tape','delay-mirror']),
  desktop: new Set(['typing-studio','typing-test-zh','typing-test-en']),
  large: new Set(['go-19x19','go-19x19-master','xiangqi-master','chess-master','shogi-master','othello-master','gomoku-master','hex-master','backgammon-master','lightbox','note-paper','pdf-forge','print-sheet','sign-local','resume-craft','jp-rirekisho','tw-legal-letter','batch-pix','snap-polish','text-diff','fire-planner','mortgage-lab'])
};
const deviceOf = slug => DEVICE_SETS.desktop.has(slug) ? 'desktop' : DEVICE_SETS.mobile.has(slug) ? 'mobile' : DEVICE_SETS.large.has(slug) ? 'large' : '';
const DEVICE_LABELS = {
  en:     {aria:'Filter by device', all:'All devices', phone:'Phone-friendly', tablet:'Tablet & PC', mobileOnly:'Phone-only', mobile:'Best on phone', desktop:'Keyboard / PC', large:'Tablet / PC better'},
  'zh-TW':{aria:'依裝置篩選', all:'全裝置', phone:'手機好用', tablet:'平板／電腦', mobileOnly:'手機專屬', mobile:'最適合手機', desktop:'建議電腦', large:'平板／電腦更佳'},
  'zh-CN':{aria:'按设备筛选', all:'全设备', phone:'手机好用', tablet:'平板／电脑', mobileOnly:'手机专属', mobile:'最适合手机', desktop:'建议电脑', large:'平板／电脑更佳'},
  ja:     {aria:'端末で絞り込み', all:'全端末', phone:'スマホ向け', tablet:'タブレット・PC', mobileOnly:'スマホ専用', mobile:'スマホ最適', desktop:'PCキーボード推奨', large:'大画面推奨'},
  ko:     {aria:'기기별 필터', all:'모든 기기', phone:'모바일 추천', tablet:'태블릿·PC', mobileOnly:'모바일 전용', mobile:'모바일 최적', desktop:'PC 키보드 권장', large:'큰 화면 권장'},
  es:     {aria:'Filtrar por dispositivo', all:'Todos los dispositivos', phone:'Para móvil', tablet:'Tablet y PC', mobileOnly:'Solo móvil', mobile:'Mejor en móvil', desktop:'Teclado / PC', large:'Mejor en tablet/PC'},
  pt:     {aria:'Filtrar por dispositivo', all:'Todos os dispositivos', phone:'Para celular', tablet:'Tablet e PC', mobileOnly:'Só celular', mobile:'Melhor no celular', desktop:'Teclado / PC', large:'Melhor em tablet/PC'},
  fr:     {aria:'Filtrer par appareil', all:'Tous appareils', phone:'Mobile OK', tablet:'Tablette & PC', mobileOnly:'Mobile uniquement', mobile:'Idéal sur mobile', desktop:'Clavier / PC', large:'Mieux sur grand écran'},
  de:     {aria:'Nach Gerät filtern', all:'Alle Geräte', phone:'Mobil-freundlich', tablet:'Tablet & PC', mobileOnly:'Nur Smartphone', mobile:'Ideal am Handy', desktop:'Tastatur / PC', large:'Besser am Tablet/PC'},
  it:     {aria:'Filtra per dispositivo', all:'Tutti i dispositivi', phone:'Da telefono', tablet:'Tablet e PC', mobileOnly:'Solo telefono', mobile:'Meglio su telefono', desktop:'Tastiera / PC', large:'Meglio su tablet/PC'},
  ru:     {aria:'Фильтр по устройству', all:'Все устройства', phone:'Для телефона', tablet:'Планшет и ПК', mobileOnly:'Только телефон', mobile:'Лучше на телефоне', desktop:'Клавиатура / ПК', large:'Лучше на большом экране'},
  tr:     {aria:'Cihaza göre filtrele', all:'Tüm cihazlar', phone:'Mobil uyumlu', tablet:'Tablet ve PC', mobileOnly:'Yalnızca mobil', mobile:'Telefonda en iyi', desktop:'Klavye / PC', large:'Büyük ekranda daha iyi'},
  ar:     {aria:'تصفية حسب الجهاز', all:'كل الأجهزة', phone:'مناسب للهاتف', tablet:'لوحي وكمبيوتر', mobileOnly:'للهاتف فقط', mobile:'الأفضل للهاتف', desktop:'لوحة مفاتيح / كمبيوتر', large:'أفضل على شاشة كبيرة'},
  hi:     {aria:'डिवाइस फ़िल्टर', all:'सभी डिवाइस', phone:'फ़ोन के अनुकूल', tablet:'टैबलेट और PC', mobileOnly:'केवल फ़ोन', mobile:'फ़ोन पर श्रेष्ठ', desktop:'कीबोर्ड / PC', large:'बड़ी स्क्रीन बेहतर'},
  bn:     {aria:'ডিভাইস ফিল্টার', all:'সব ডিভাইস', phone:'ফোনের উপযোগী', tablet:'ট্যাবলেট ও PC', mobileOnly:'শুধু ফোন', mobile:'ফোনে সেরা', desktop:'কীবোর্ড / PC', large:'বড় স্ক্রিনে ভালো'},
  id:     {aria:'Filter perangkat', all:'Semua perangkat', phone:'Ramah ponsel', tablet:'Tablet & PC', mobileOnly:'Khusus ponsel', mobile:'Terbaik di ponsel', desktop:'Keyboard / PC', large:'Lebih baik di layar besar'},
  vi:     {aria:'Lọc theo thiết bị', all:'Mọi thiết bị', phone:'Dùng tốt trên ĐT', tablet:'Máy tính bảng & PC', mobileOnly:'Chuyên cho ĐT', mobile:'Tốt nhất trên ĐT', desktop:'Bàn phím / PC', large:'Đẹp hơn trên màn lớn'},
  th:     {aria:'กรองตามอุปกรณ์', all:'ทุกอุปกรณ์', phone:'ใช้ดีบนมือถือ', tablet:'แท็บเล็ตและคอม', mobileOnly:'เฉพาะมือถือ', mobile:'เหมาะกับมือถือ', desktop:'แนะนำคีย์บอร์ด/คอม', large:'จอใหญ่สะดวกกว่า'}
};
const DEVICE_MODES = ['all','phone','tablet','mobileOnly'];
function readInitialDevice() {
  if (typeof location === 'undefined') return 'all';
  const search = location.search || '';
  const raw = typeof URLSearchParams === 'function'
    ? new URLSearchParams(search).get('device')
    : (search.match(/(?:^\?|&)device=([A-Za-z]+)(?:&|$)/i) || [])[1];
  return DEVICE_MODES.includes(raw) ? raw : 'all';
}
let activeDevice = readInitialDevice();
const deviceMatches = dev => {
  if (activeDevice === 'phone') return dev !== 'desktop';
  if (activeDevice === 'tablet') return dev !== 'mobile';
  if (activeDevice === 'mobileOnly') return dev === 'mobile';
  return true;
};
let deviceSelect;
const orderingBox = document.querySelector('.ordering');
if (orderingBox && typeof document.createElement === 'function') {
  deviceSelect = document.createElement('select');
  deviceSelect.id = 'deviceFilter';
  for (const m of DEVICE_MODES) deviceSelect.add(new Option('', m));
  deviceSelect.value = activeDevice;
  deviceSelect.onchange = () => {
    activeDevice = deviceSelect.value;
    if (typeof location !== 'undefined' && location.protocol !== 'file:') {
      const url = new URL(location.href);
      if (activeDevice !== 'all') url.searchParams.set('device', activeDevice);
      else url.searchParams.delete('device');
      history.replaceState(null, '', url);
    }
    syncRegionUI();
    syncTagUI();
    filter();
  };
  orderingBox.prepend(deviceSelect);
}
function syncDeviceUI() {
  if (!deviceSelect) return;
  const lang = document.documentElement.lang || 'en';
  const labels = DEVICE_LABELS[lang] || DEVICE_LABELS.en;
  deviceSelect.setAttribute('aria-label', labels.aria);
  for (const opt of deviceSelect.options) opt.textContent = labels[opt.value] || opt.value;
  deviceSelect.value = activeDevice;
}

function syncTagUI() {
  const lang = document.documentElement.lang || 'en';
  const labels = TAG_NAMES[lang] || TAG_NAMES.en;
  tagLabelEl.textContent = labels.label;
  tagClearBtn.textContent = '× ' + labels.clear;
  tagClearBtn.hidden = activeTags.size === 0 && !activeRegion;
  const counts = Object.fromEntries(TAGS.map(t => [t, 0]));
  for (const entry of entries) {
    if (hideBeta && isBetaEntry(entry)) continue;
    const r = (entry.dataset.region || '').toUpperCase();
    if (activeRegion && r !== activeRegion) continue;
    const slug = new URL(entry.href).pathname.split('/')[1];
    if (!deviceMatches(deviceOf(slug))) continue;
    const tags = entryTags.get(entry) || [];
    let matchesActive = true;
    for (const active of activeTags) {
      if (!tags.includes(active)) { matchesActive = false; break; }
    }
    if (!matchesActive) continue;
    for (const tag of tags) counts[tag]++;
  }
  for (const [tag, btn] of tagButtons) {
    const on = activeTags.has(tag);
    const count = counts[tag] || 0;
    btn.setAttribute('aria-pressed', String(on));
    btn.classList.toggle('is-empty', !on && count === 0);
    btn.innerHTML = `${labels[tag]} <small>${count}</small>`;
  }
}

function syncRegionUI() {
  const lang = document.documentElement.lang || 'en';
  const labels = REGION_NAMES[lang] || REGION_NAMES.en;
  const showSub = activeTags.has('regional') || !!activeRegion;
  regionSubBar.hidden = !showSub;
  const preferred = LANG_PREFERRED_REGIONS[lang] || [];
  if (showSub) {
    const counts = Object.fromEntries(REGIONS.map(r => [r, 0]));
    let totalReg = 0;
    for (const entry of entries) {
      if (hideBeta && isBetaEntry(entry)) continue;
      const r = (entry.dataset.region || '').toUpperCase();
      if (!r || !Object.hasOwn(counts, r)) continue;
      const slug = new URL(entry.href).pathname.split('/')[1];
      if (!deviceMatches(deviceOf(slug))) continue;
      const tags = entryTags.get(entry) || [];
      let ok = true;
      for (const t of activeTags) if (!tags.includes(t)) { ok = false; break; }
      if (!ok) continue;
      counts[r]++;
      totalReg++;
    }
    const orderedCodes = ['', ...preferred.filter(r => REGIONS.includes(r)), ...REGIONS.filter(r => !preferred.includes(r))];
    for (const code of orderedCodes) {
      const btn = regionSubButtons.get(code);
      if (!btn) continue;
      regionSubBar.append(btn);
      btn.setAttribute('aria-pressed', String(activeRegion === code));
      if (!code) {
        btn.hidden = false;
        btn.innerHTML = `${labels.all} <small>${totalReg}</small>`;
      } else {
        btn.hidden = counts[code] === 0 && activeRegion !== code;
        btn.innerHTML = `<span class="region-code" dir="ltr">${code}</span> ${labels[code] || code} <small>${counts[code]}</small>`;
      }
    }
  }
  for (const entry of entries) {
    const r = (entry.dataset.region || '').toUpperCase();
    const row = entry.parentElement;
    if (row) row.classList.toggle('region-deprioritized', !activeRegion && !!r && !preferred.includes(r));
  }
}

const view = directoryView(document.querySelector('nav'),'webApps.view.','category',{
  shouldExpandRegional: () => Boolean(query.value.trim() || activeRegion || activeTags.has('regional')),
  regionalSummary: (n, c, code) => {
    const fi = FEATURED_I18N[code] || FEATURED_I18N.en;
    return fi.regionalSummary.replace('{n}', n).replace('{c}', c);
  },
  regionHeading: (regionCode, code) => {
    const labels = REGION_NAMES[code] || REGION_NAMES.en;
    return `${regionCode} · ${labels[regionCode] || regionCode}`;
  },
  onModeChange: () => syncFeaturedVisibility()
});

function syncFeaturedVisibility() {
  const browsingDefault = view.getMode() === 'category' && !query.value.trim() &&
    activeTags.size === 0 && !activeRegion && activeDevice === 'all' && !hideBeta;
  featuredSection.hidden = !browsingDefault || featuredCards.length === 0;
}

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
  const device = deviceOf(id);
  const tags = entryTags.get(entry) || [];
  const beta = isBetaEntry(entry);
  // Keep names in the document for the initial translation, before grouping.
  entry.before(row);
  row.append(star,entry,copyButton(entry));
  return {row,star,id,region,device,tags,beta,date,name,entry,i,created:Date.parse(date.dataset.created),modified:Date.parse(date.dateTime)};
}), (item,group) => {
  if (hideBeta && item.beta) return false;
  if (activeRegion && item.region !== activeRegion) return false;
  if (!deviceMatches(item.device)) return false;
  for (const t of activeTags) if (!item.tags.includes(t)) return false;
  const lang = document.documentElement.lang || 'en';
  const tNames = TAG_NAMES[lang] || TAG_NAMES.en;
  const tagWords = item.tags.map(t => t + ' ' + (tNames[t] || '') + ' ' + (TAG_NAMES.en[t] || '')).join(' ');
  const text = [item.name(), messages.en['app'+item.i], item.id, item.region, tagWords, item.beta ? 'beta' : '', group, searchTerms[item.id],
    item.entry.querySelector('small').textContent, messages.en['summary'+item.i],
    item.entry.href, item.entry.querySelector('code').textContent];
  return matchesSearch(text,query.value);
});

window.addEventListener('hashchange', () => {
  let changed = false;
  const nextRegion = readInitialRegion();
  if (nextRegion !== activeRegion) { activeRegion = nextRegion; changed = true; }
  const nextTags = readInitialTags();
  if (nextTags.size !== activeTags.size || [...nextTags].some(t => !activeTags.has(t))) {
    activeTags = nextTags;
    changed = true;
  }
  if (changed) { syncRegionUI(); syncTagUI(); filter(); }
});

function filter() {
  const total = view.filter();
  el('total').textContent = total;
  exploreCount.textContent = String(total);
  el('empty').hidden = !!total;
  el('reset').hidden = !query.value;
  syncFeaturedVisibility();
}
query.oninput = filter;
el('reset').onclick = () => { query.value=''; filter(); query.focus(); };
window.addEventListener('pageshow',filter);

function translate() {
  const code = choice || detectLanguage(navigator.languages, navigator.language);
  const t = messages[code];
  const fi = FEATURED_I18N[code] || FEATURED_I18N.en;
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
  featuredTitle.textContent = fi.title;
  featuredJump.textContent = fi.jump.replace('{n}', entries.length) + ' ↓';
  exploreTitle.textContent = fi.explore;
  hideBetaBtn.textContent = fi.hideBeta;
  for (const [key, labelEl] of featuredLaneHeadings) labelEl.textContent = fi.lanes[key] || key;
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
    if (isBetaEntry(entry)) {
      const strong = entry.querySelector('strong');
      let beta = strong.querySelector('.beta-badge');
      if (!beta) {
        beta = document.createElement('span');
        beta.className = 'beta-badge';
        beta.setAttribute('dir', 'ltr');
        strong.append(beta);
      }
      beta.textContent = 'Beta';
    }
    const slug = new URL(entry.href).pathname.split('/')[1];
    const nameWrap = entry.querySelector('.name');
    const tags = entryTags.get(entry) || [];
    if (nameWrap && tags.length) {
      let chips = nameWrap.querySelector('.tag-chips');
      if (!chips) {
        chips = document.createElement('span');
        chips.className = 'tag-chips';
        chips.setAttribute('aria-hidden', 'true');
        nameWrap.append(chips);
      }
      const tLabels = TAG_NAMES[code] || TAG_NAMES.en;
      const dLabels = DEVICE_LABELS[code] || DEVICE_LABELS.en;
      chips.textContent = '';
      for (const tag of tags.slice(0, 3)) {
        const chip = document.createElement('span');
        chip.className = 'tag-chip';
        chip.textContent = tLabels[tag] || tag;
        chips.append(chip);
      }
      const dev = deviceOf(slug);
      if (dev && dLabels[dev]) {
        const dChip = document.createElement('span');
        dChip.className = 'tag-chip device-chip';
        dChip.textContent = dLabels[dev];
        chips.append(dChip);
      }
    }
  }
  for (const item of featuredCards) {
    const titleKey = item.origin.querySelector('strong')?.dataset.text;
    const sumKey = item.origin.querySelector('small')?.dataset.text;
    item.strong.textContent = (titleKey && t[titleKey]) || item.origin.querySelector('strong')?.textContent || item.slug;
    item.small.textContent = (sumKey && t[sumKey]) || item.origin.querySelector('small')?.textContent || '';
    item.card.setAttribute('href', directoryURL(item.origin.href, code));
  }
  syncDeviceUI();
  syncRegionUI();
  syncTagUI();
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
