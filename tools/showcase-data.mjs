// Curated bilingual (en / zh-TW) product showcase copy for TaiOne webApps.
// Keys match the public URL slug under https://peterkuo.github.io/<slug>/.
// Any newly added app not listed here automatically falls back to locales.js + category defaults.

export const SHOWCASE = {
  'pulse-read': {
    en: {
      headline: 'Turn your phone camera into a zero-upload optical instrument for flickering digits and fault LEDs.',
      problem: [
        ['Freezer, AC, and meter 7-segment screens look broken on camera due to PWM flicker', 'Captures 10 ROI frames in 0.2s, aligns hand-shake via 1D ZNCC, and fuses with Temporal Max/Min without OCR guessing'],
        ['Recording 30MB videos of blinking fault LEDs just to ask technicians what went wrong is slow and messy', 'Samples 1–3 dual-ring LED probes for 4s, cancels ambient flicker, and outputs a ~50KB square-wave diagnostic PNG']
      ],
      highlights: [
        'Deterministic 1D projection alignment + Temporal Max (LED) / Min (LCD) digit repair',
        'Dual-ring 32x32px ambient subtraction cancels fluorescent flicker on up to 3 fault LEDs',
        'Instant 30–80KB PNG diagnostic cards, copyable text summary, and interactive Demo simulator'
      ],
      scenarios: ['Reading PWM-flickering freezer, HVAC, or digital meter numbers clearly on camera', 'Capturing multi-flash machine error codes as square-wave cards for LINE troubleshooting', 'Explaining intermittent alarm LED behavior remotely without recording videos'],
      keywords: 'PulseRead, PWM flicker repair, 7-segment display, fault LED oscilloscope, blink code, diagnostic PNG, offline web app, TaiOne',
      faq: ['Does PulseRead use AI/OCR or upload camera frames?', 'No. All processing uses deterministic local physics (Temporal Max/Min and dual-ring subtraction). Zero frames leave your device, and no video files are saved.']
    },
    'zh-TW': {
      headline: '真正把手機鏡頭變成零上傳光學儀器：0.2 秒修補 PWM 破字、4 秒免錄影畫出故障燈亮滅方波。',
      problem: [
        ['冰櫃、冷氣或電子錶的七段螢幕因 PWM 頻閃，用手機一拍就缺筆破字', '0.2 秒連抓 10 幀極小 ROI，以 1D 投影互相關對齊手震位移，再用 Temporal Max/Min 疊幀補齊，不做易猜錯的 OCR'],
        ['拍機台故障燈要錄 30MB 影片傳 LINE，師傅還得反覆重看數連閃幾下', '點選 1～3 顆故障燈取樣 4 秒，外環自動扣除日光燈頻閃，秒出 30–80KB 亮滅方波診斷 PNG 圖卡']
      ],
      highlights: [
        '1D 投影 ZNCC 手震對齊＋亮字 LED Max / 暗字 LCD Min 雙極性疊幀修復',
        '32×32px 雙環背景參考環扣環境光頻閃，自動辨識連閃碼（如連閃 3 下）、頻率與佔空比',
        '內建免相機即時光學模擬器（Demo），桌機與無實物時也能完整體驗並輸出 50KB 診斷卡'
      ],
      scenarios: ['冰櫃、冷氣控制器與儀表板七段螢幕清晰存證', '機台／UPS／家電異常警報燈連閃碼截圖報修傳 LINE', '值班交接免錄影，直接貼上亮滅方波圖卡與文字摘要'],
      keywords: '機台脈搏與破字修復鏡, PulseRead, PWM 破字, 七段顯示器, 故障燈, 閃燈頻率, 方波, 連閃碼, 離線工具, 免費無廣告, TaiOne',
      faq: ['會上傳照片或影片到雲端嗎？', '完全不會。所有運算 100% 留在本機瀏覽器進行，不錄影、不進相簿、無外部 API，也可下載 offline.html 離線單檔。']
    }
  },
  'parcel-board': {
    en: {
      headline: 'Zero-upload parcel desk check-in with irreversible label mosaic and zero-PII LINE pickup boards.',
      problem: [
        ['Older buildings manage parcels with paper logs or risky phone photos full of resident names and numbers', 'Scan barcode, irreversibly mosaic names & phones on-device, and purge photos on pickup or after 30 days'],
        ['Posting parcel lists in group chats risks leaking personal data', 'Generates a clean PNG card showing only floor/unit, shelf zone, count, and signal lamps']
      ],
      highlights: [
        'Irreversible Canvas pixel mosaic overwrites recipient names and phones before saving',
        'Zero-PII board projection structurally strips names, phones, tracking codes, notes, and photos',
        'PBKDF2 + AES-GCM-256 encrypted JSON shift handoff and 30-day automatic photo purge'
      ],
      scenarios: ['Community building front-desk parcel management without subscription software', 'Daily LINE group pickup reminder cards with zero resident PII', 'Night-to-day shift handoff using encrypted local JSON backups'],
      keywords: 'parcel board, mailroom tracker, building front desk, zero PII pickup board, label mosaic, offline web app, TaiOne',
      faq: ['Does ParcelBoard upload parcel photos or resident information?', 'Never. All thumbnails and records stay 100% inside local IndexedDB, and the exported reminder card contains only units, shelves, counts, and status lamps.']
    },
    'zh-TW': {
      headline: '老舊社區管理室免買系統救星：掃條碼拍外觀一鍵馬賽克，秒吐零個資 LINE 催領燈號看板。',
      problem: [
        ['紙本登記翻找慢、用手機拍面單又怕住戶姓名電話留在相簿或外流', '本機掃條碼拍外觀縮圖＋一鍵不可逆像素馬賽克姓名電話，領取當下立即焚毀影像'],
        ['在社區 LINE 群組貼催領名單最怕露出住戶個資與完整單號', '圖卡結構上只取樓層戶別、貨架區、件數與紅黃綠燈號，徹底零個資']
      ],
      highlights: [
        'Canvas 實體像素覆寫馬賽克，入庫僅存扁平縮圖、絕不保留原圖',
        '內建 30 天自動焚毀舊影像引擎與手機號碼誤填攔截警語',
        '支援 AES-GCM 256 加密換班交接包 JSON 與免相機示範模式'
      ],
      scenarios: ['免訂閱費的中小型社區管理室包裹入庫與領取', '每日一鍵吐出 LINE 群組零個資催領燈號看板圖卡', '早晚班人員以加密 JSON 交接包安全移交待領清單'],
      keywords: '管室速遞哨, 社區管理室, 包裹管理, 催領看板, 零個資, 馬賽克, 加密交接, 離線工具, 免費無廣告, TaiOne',
      faq: ['包裹照片和住戶個資真的不會上傳嗎？', '完全不會。所有打碼縮圖與紀錄皆 100% 留在本機 IndexedDB，領取即焚毀影像且滿 30 天自動清理，催領圖卡也結構性排除姓名、電話、單號與照片。']
    }
  },
  'clock': {
    en: {
      headline: 'Turn any spare screen into a calm, distraction-free desk clock.',
      problem: [
        ['Phone screens dim or clutter your desk with notifications', 'Full-screen faces designed to stay readable across the room'],
        ['Clock apps bombard you with ads or subscriptions', 'Zero ads, zero sign-up, and runs 100% offline in one HTML file']
      ],
      highlights: [
        'Multiple clean clock faces tailored for desks, nightstands, and monitors',
        'High-contrast typography readable from meters away',
        'Saves as a single portable HTML file for offline kiosks or old tablets'
      ],
      scenarios: ['Reviving an old iPad as a desk clock', 'Keeping time visible during exams or meetings', 'Minimalist bedside or studio display'],
      keywords: 'free online desk clock, fullscreen clock, offline web clock, minimalist clock, TaiOne',
      faq: ['Can I keep it running on an old tablet without internet?', 'Yes. Open it once online to install to the Home Screen, or press Ctrl+S to save a standalone offline HTML file that works forever without Wi-Fi.']
    },
    'zh-TW': {
      headline: '把任何閒置手機、平板或電腦螢幕，變成最耐看的桌面時鐘。',
      problem: [
        ['時鐘 App 充滿廣告、彈窗，或被通知干擾視線', '全螢幕純淨錶面，遠遠看依然清晰不刺眼'],
        ['想把舊 iPad 當桌上時鐘卻不能裝新 App', '開瀏覽器就能跑，還能存成離線單檔永久使用']
      ],
      highlights: [
        '多款精選簡約錶面，桌機、平板與手機自動適配比例',
        '高對比大字設計，開會、讀書、教室遠看都一目了然',
        '支援 Ctrl+S 單檔離線保存，沒網路也能穩穩報時'
      ],
      scenarios: ['舊平板／舊手機復活成桌面時鐘', '讀書、考試、會議室計時看板', '極簡床頭與工作桌擺設'],
      keywords: '線上桌面時鐘, 全螢幕時鐘, 免費無廣告時鐘, 離線時鐘, TaiOne',
      faq: ['舊平板沒有網路也能當桌面時鐘嗎？', '可以！連網開啟一次並加到主畫面，或直接下載離線單檔 HTML，之後完全斷網也能當成專屬桌面時鐘。']
    }
  },
  'timer': {
    en: {
      headline: 'Ten number keys. Start a countdown in six taps or fewer.',
      problem: [
        ['Scroll-wheel pickers are slow and fiddly when cooking or studying', 'Direct 0–9 keypad entry just like a microwave — tap and go'],
        ['Browser timers break when you lose Wi-Fi', 'Runs locally in your browser and saves as an offline HTML file']
      ],
      highlights: [
        'Instant microwave-style keypad: type 3-0-0 and start a 3-minute timer immediately',
        'Clear audio alert and huge remaining-time display',
        'Zero ads, zero tracking, works on phones, tablets, and desktops'
      ],
      scenarios: ['Cooking and pour-over coffee timing', 'Quick classroom quizzes and group discussions', 'Short workout or stretching intervals'],
      keywords: 'free online timer, fast countdown timer, microwave keypad timer, offline timer, TaiOne',
      faq: ['Why a number keypad instead of spinning wheels?', 'Spinning three separate wheels for hours, minutes, and seconds wastes time. With ten number keys you can start any countdown in under two seconds.']
    },
    'zh-TW': {
      headline: '十個數字鍵，六下以內就能開始倒數的極速計時器。',
      problem: [
        ['手機內建滾輪選分選秒太慢，煮菜手忙腳亂時很難滑', '像微波爐一樣直接按數字鍵，按完秒開始倒數'],
        ['網頁計時器廣告一堆、斷網就打不開', '純本地執行、零廣告，還可下載成單一離線檔']
      ],
      highlights: [
        '直覺十鍵輸入：直接輸入時間數字，最多 6 下就能啟動',
        '超大字體剩餘時間與清晰提醒音，遠看也不漏接',
        '跨手機、平板、電腦即開即用，不需登入任何帳號'
      ],
      scenarios: ['手沖咖啡、泡麵、烘焙廚房計時', '課堂小組討論與限時測驗', '快速午休與拉筋伸展倒數'],
      keywords: '線上計時器, 快速倒數計時器, 免費無廣告計時器, 離線計時器, TaiOne',
      faq: ['為什麼不用滾輪而用十個數字鍵？', '滾輪需要滑動對準分與秒，數字鍵像微波爐面板一樣直覺，兩秒內就能啟動倒數。']
    }
  },
  'calculator': {
    en: {
      headline: 'Big keys, your own background photo, and a satisfying sound for every tap.',
      problem: [
        ['Tiny cramped calculator buttons cause constant mis-taps', 'Generous, high-contrast keys with adjustable transparency'],
        ['Default calculators feel cold and lifeless', 'Use your own favorite photo as the backdrop without uploading it anywhere']
      ],
      highlights: [
        'Large, easy-to-hit keys for phones, tablets, and touchscreens',
        'Pick any local photo as your background with adjustable key transparency',
        'Optional crisp key sound feedback; 100% local and private'
      ],
      scenarios: ['Everyday shopping and bill splitting', 'Comfortable large-key calculator for parents and seniors', 'Personalized desk calculator on a tablet'],
      keywords: 'free online calculator, big button calculator, custom background calculator, offline calculator, TaiOne',
      faq: ['Is my background photo uploaded to any server?', 'Never. Your photo stays 100% inside your local browser storage and never leaves your device.']
    },
    'zh-TW': {
      headline: '大按鍵、可換自己喜歡的照片當底圖，每按一下都有療癒音效。',
      problem: [
        ['手機計算機按鍵太小，算帳常按錯鄰近數字', '放大版清晰按鍵，視覺與手感都更不容易誤觸'],
        ['市面計算機 App 廣告多又冰冷', '零廣告、可自訂本機背景照片與按鍵透明度，照片絕不上傳']
      ],
      highlights: [
        '寬大好按的數字鍵盤，手機與平板單手也能輕鬆操作',
        '自由放上家人、寵物或風景照片當背景，並微調按鍵透明度',
        '支援按鍵音效回饋，完全免費且可離線保存使用'
      ],
      scenarios: ['日常記帳、菜市場算帳與聚餐分帳', '給長輩使用的大字大按鍵計算機', '打造專屬風格的平板桌面計算機'],
      keywords: '線上計算機, 大按鍵計算機, 自訂背景計算機, 免費無廣告計算機, TaiOne',
      faq: ['我選的背景照片會被上傳到網路嗎？', '完全不會！所有圖片與計算都只在你的裝置本地處理，不會上傳任何資料。']
    }
  },
  'note-paper': {
    en: {
      headline: 'A clean digital sketchpad — with a clever hidden eraser waiting to be found.',
      problem: [
        ['Note apps force accounts, folders, and sync prompts just to jot down a quick sketch', 'Opens straight to a blank sheet ready for finger, stylus, or mouse'],
        ['Cluttered toolbars steal half the screen on phones', 'Minimal canvas with a playful hidden eraser for effortless corrections']
      ],
      highlights: [
        'Instant blank canvas for handwriting, diagrams, and quick math scratchwork',
        'Smooth touch, Apple Pencil, stylus, and mouse drawing support',
        'Works 100% offline with zero cloud lock-in'
      ],
      scenarios: ['Explaining an idea or map sketch to someone across the table', 'Scratch paper for math problems or phone numbers', 'Quick kid-friendly drawing pad offline'],
      keywords: 'free online sketchpad, handwriting notepad, offline drawing pad, browser whiteboard, TaiOne',
      faq: ['Does Notepad require an account or cloud sync?', 'No. It opens instantly with zero login and runs entirely offline in your browser.']
    },
    'zh-TW': {
      headline: '打開就能畫、就能寫的手寫便箋——還藏著一個等你發現的橡皮擦。',
      problem: [
        ['只是想隨手寫個字或畫草圖，筆記軟體卻要登入、開資料夾', '點開直接是一張乾淨的紙，手指、觸控筆、滑鼠馬上寫'],
        ['複雜工具列佔滿手機螢幕', '極簡留白介面，加上藏在細節裡的巧思橡皮擦']
      ],
      highlights: [
        '秒開即寫的數位便條紙，畫示意圖、算草稿、寫筆記都順手',
        '流暢支援手機觸控、平板手寫筆與電腦滑鼠',
        '100% 本地離線運行，不怕筆記被傳上不明伺服器'
      ],
      scenarios: ['跟朋友當面畫路線圖或解釋概念', '學生算數學、記電話號碼的隨手草稿紙', '搭車沒網路時給小朋友當畫板'],
      keywords: '線上便條紙, 手寫便箋, 免費網頁畫板, 離線塗鴉板, TaiOne',
      faq: ['手寫便箋需要註冊或連網嗎？', '完全不用！打開瀏覽器即可書寫，也能下載離線單檔永久保存。']
    }
  },
  'scrolling-text': {
    en: {
      headline: 'Line up multiple phones side by side to form one giant scrolling LED banner.',
      problem: [
        ['Single-phone banner apps look tiny in concerts, airports, or crowds', 'Syncs multiple phones together into one continuous wide scrolling message'],
        ['LED marquee apps lock fonts and colors behind paywalls', 'Completely free, ad-free, and works offline in any browser']
      ],
      highlights: [
        'Multi-phone sync mode turns 2, 3, or more phones into one seamless banner',
        'Crisp high-contrast scrolling text readable from across a venue',
        'Instant browser launch — friends can join without installing any app'
      ],
      scenarios: ['Concert cheering and fan banners with friends', 'Airport pickup signs that stand out instantly', 'Shopfront or event booth announcements'],
      keywords: 'scrolling text banner, multi-phone LED sign, concert banner web app, free marquee text, TaiOne',
      faq: ['Do my friends need to install an app to link phones together?', 'No! Everyone simply opens the same browser page — no App Store download or account required.']
    },
    'zh-TW': {
      headline: '把好幾支手機排成一列，串成一條超長同步跑馬燈！',
      problem: [
        ['一支手機字太小，在演唱會或接機現場根本看不清楚', '支援多支手機並排串聯，讓大字橫跨多台螢幕連續滾動'],
        ['跑馬燈 App 動不動跳廣告、改個顏色還要付費', '完全免費、無廣告，朋友不用裝 App 開網頁就能一起排']
      ],
      highlights: [
        '獨創多機並排串聯模式，2 支、3 支以上手機合體成巨型應援牆',
        '高對比清晰大字，遠距離或暗處依然醒目',
        '免安裝、無廣告，也可單機離線當接機牌或攤位看板'
      ],
      scenarios: ['演唱會、球賽跟朋友並排舉超長應援字', '機場、高鐵站醒目接機舉牌', '市集攤位、活動現場即時公告'],
      keywords: '手機跑馬燈, 多機同步跑馬燈, 演唱會應援燈牌, 免費接機跑馬燈, TaiOne',
      faq: ['跟朋友串聯多支手機需要下載 App 嗎？', '不需要！大家直接用手機瀏覽器打開網頁就能一起使用，跨 iPhone 與 Android 皆可。']
    }
  },
  'night-light': {
    en: {
      headline: 'A gentle bedside night light with warm colors and an automatic sleep timer.',
      problem: [
        ['Hotel rooms or unfamiliar bedrooms are pitch dark at night', 'Turns your phone or tablet into a soft, eye-friendly ambient glow'],
        ['Leaving a screen on all night drains battery', 'Built-in sleep timer gently turns off after you fall asleep']
      ],
      highlights: [
        'Warm, low-glare color presets tuned for nighttime comfort',
        'Simple sleep timer so you never worry about leaving it on',
        'Zero ads, zero popups, works completely offline on trips'
      ],
      scenarios: ['Travel and hotel stays without a bedside lamp', 'Nighttime parenting, nursing, or checking on kids', 'Calming warm ambient light before sleep'],
      keywords: 'screen night light, bedside lamp web app, sleep timer night light, free offline night light, TaiOne',
      faq: ['Will an ad suddenly flash bright white while I am sleeping?', 'Never. TaiOne tools have zero ads and zero popups, so the screen stays calm and predictable.']
    },
    'zh-TW': {
      headline: '柔和不刺眼的螢幕小夜燈，還能設定定時安心入睡。',
      problem: [
        ['出差住飯店或半夜起床太暗，開房間大燈又太刺眼', '手機一秒變成溫暖柔和的床頭小夜燈'],
        ['怕開整晚耗電，或免費 App 突然跳出刺眼白底廣告', '內建睡眠定時關閉，且永遠零廣告、不亂跳視窗']
      ],
      highlights: [
        '多款護眼暖色調與亮度微調，夜晚使用溫和不打擾睡意',
        '貼心睡眠定時功能，安心入睡後自動熄燈',
        '支援離線使用，出國搭機、露營、住飯店隨開隨用'
      ],
      scenarios: ['出差旅遊飯店床頭照明', '半夜育兒餵奶、巡視孩子不驚醒家人', '睡前放鬆的柔和氛圍燈'],
      keywords: '螢幕小夜燈, 手機床頭燈, 定時小夜燈, 免費無廣告小夜燈, TaiOne',
      faq: ['睡到一半會不會跳出白底廣告閃到眼睛？', '絕不會。本工具完全無廣告、無推播，並可離線獨立運作。']
    }
  },
  'fill-light': {
    en: {
      headline: 'Studio-style screen fill light for selfies, video calls, and tabletop photos.',
      problem: [
        ['Dim cafes and backlit rooms ruin selfies and video calls', 'Adjust screen color temperature and brightness to flatter any skin tone'],
        ['Carrying a physical LED ring light everywhere is bulky', 'Your phone or tablet screen becomes an instant portable softbox']
      ],
      highlights: [
        'Smooth color temperature (warm to cool) and brightness controls',
        'Even, diffused screen illumination that acts like a mini softbox',
        'Works offline with zero ads or camera permissions required'
      ],
      scenarios: ['Better lighting on Zoom, Meet, or Teams video calls', 'Selfies and portrait fill in dim restaurants', 'Food, product, and macro photography side-lighting'],
      keywords: 'screen fill light, selfie light web app, video call lighting, portable softbox screen, TaiOne',
      faq: ['Does Fill Light require camera access?', 'No. It simply turns your screen into a customizable soft light source with zero permissions needed.']
    },
    'zh-TW': {
      headline: '隨時隨地的口袋補光燈——自拍、視訊會議、拍美食都能調出好氣色。',
      problem: [
        ['餐廳昏暗或視訊開會背光，臉色看起來暗沉蠟黃', '自由滑動調整色溫（暖光到冷白光）與亮度，瞬間提亮氣色'],
        ['不想出門還要多帶一顆實體補光燈', '把手機或平板螢幕變成均勻柔和的隨身柔光箱']
      ],
      highlights: [
        '無段式色溫與亮度調整，暖調、自然光、冷白光一滑到位',
        '大面積柔和發光，比手機閃光燈更自然不死白',
        '免權限、零廣告、可離線，備用手機秒變專業副燈'
      ],
      scenarios: ['居家視訊會議、線上簡報補臉光', '暗處自拍、朋友聚餐拍人像補光', '拍美食、模型、手作小物側打柔光'],
      keywords: '螢幕補光燈, 自拍補光, 視訊會議補光, 免費補光燈網頁, TaiOne',
      faq: ['補光燈需要開啟相機權限嗎？', '不需要！它純粹將螢幕變成可調色溫與亮度的柔光面，零權限、零上傳。']
    }
  },
  'lightbox': {
    en: {
      headline: 'Lock any reference image on screen and trace it directly onto paper.',
      problem: [
        ['Tracing off a tablet screen fails because your hand keeps zooming or shifting the picture', 'One-tap screen lock freezes the image in place so you can rest paper and draw freely'],
        ['Physical LED tracing pads cost money and take up desk space', 'Your existing iPad or phone becomes a bright tracing lightbox in seconds']
      ],
      highlights: [
        'Pinch to scale and position your image, then lock touch input completely',
        'Max-brightness backlit mode shines clearly through drawing or calligraphy paper',
        '100% local — your reference images never leave your device'
      ],
      scenarios: ['Learning drawing, anime line art, and botanical illustration', 'Calligraphy, lettering, and embroidery pattern transfer', 'Kids practicing strokes and shapes on paper'],
      keywords: 'online tracing lightbox, tablet tracing pad, lock image for tracing, free drawing lightbox, TaiOne',
      faq: ['How do I unlock the screen after tracing?', 'Follow the clear unlock gesture shown on screen — accidental palm touches while drawing will never shift your artwork.']
    },
    'zh-TW': {
      headline: '把圖片鎖定在螢幕上不亂跑，平板與手機秒變專業描圖燈箱！',
      problem: [
        ['墊張紙在平板上描圖，手一碰到螢幕圖片就跑位或縮放', '一鍵鎖定畫面與縮放比例，手掌靠著紙張安心描繪'],
        ['偶爾想練畫或轉印圖案，不想特地買實體 LED 拷貝台', '現有的 iPad 或手機瞬間變成高亮度描圖燈箱']
      ],
      highlights: [
        '支援圖片縮放、旋轉定位後一鍵防誤觸鎖定',
        '高亮度背光模式，墊上描圖紙或一般畫紙都清晰透光',
        '圖片全程本地讀取不上傳，免費無廣告且可離線使用'
      ],
      scenarios: ['插畫線稿描繪、漫畫與動漫臨摹練習', '書法字帖、手作刺繡與印章圖案轉印', '親子共畫與兒童筆順描紅'],
      keywords: '線上描圖燈箱, 平板拷貝台, 臨摹燈箱, 螢幕鎖定描圖, TaiOne',
      faq: ['我選來描圖的照片會上傳雲端嗎？', '不會！所有圖片都在你的裝置瀏覽器本地載入，完全保護隱私。']
    }
  },
  'find-me': {
    en: {
      headline: 'Find friends in a crowd with a simple orange arrow — no account, no map app.',
      problem: [
        ['Sharing a spot at festivals, parks, or trips usually requires adding friends on chat/map apps', 'Send one link or QR code; your friend follows a giant orange compass arrow and live distance'],
        ['Heavy map apps struggle on weak signal and track your location history', 'Works offline once cached, stores zero location history on any server']
      ],
      highlights: [
        'Share current GPS spot or paste any Google/Apple Maps link as a meeting point',
        'Big, unmistakable orange arrow points straight toward the destination with live distance',
        'Coordinates stay inside the URL fragment or QR code — zero backend tracking'
      ],
      scenarios: ['Reuniting at music festivals, night markets, and huge parks', 'Remembering where you parked your car or scooter', 'Guiding family or travelers to a meeting point without logins'],
      keywords: 'meetup compass, find friend arrow, offline GPS compass, share location QR no app, TaiOne',
      faq: ['Does Meetup Compass track my location on a server?', 'No. Shared coordinates live only inside the link fragment or QR code you send, and everything runs locally on your phone.']
    },
    'zh-TW': {
      headline: '不用加好友、不用開地圖 App——靠一根橘色大箭頭在人海中找朋友。',
      problem: [
        ['在音樂祭、夜市或出國旅遊跟朋友走散，看地圖東南西北轉半天還是找不到', '傳一個位置連結或掃 QR Code，畫面直接出現大箭頭指著對方方向與直線距離'],
        ['一般定位 App 要註冊帳號，還會把行蹤留在雲端伺服器', '免帳號、免後端伺服器，座標只存在你分享的連結或離線 QR 裡']
      ],
      highlights: [
        '支援定位目前位置，也能貼上 Google / Apple 地圖網址預先約好集合點',
        '超大橘色方向箭頭＋即時直線距離，對不擅長看地圖的人超友善',
        '內建 QR Code 掃描與離線使用能力，斷網也能點對點交換座標'
      ],
      scenarios: ['音樂祭、跨年晚會、大公園與夜市找走散的朋友', '記住自己把車停在哪裡（停車位導引）', '帶長輩或團員出遊設定集合點'],
      keywords: '集合指南針, 定位尋人箭頭, 免裝App找朋友, 離線GPS指南針, TaiOne',
      faq: ['它會把我的定位上傳到伺服器追蹤嗎？', '完全不會！位置資訊只存在你分享給朋友的網址片段或 QR Code 中，沒有任何伺服器紀錄。']
    }
  },
  'clinometer': {
    en: {
      headline: 'Turn your phone into a precision bubble level and tilt meter.',
      problem: [
        ['Hanging a picture frame or leveling a desk when you have no physical spirit level', 'Instant bubble level and degree readout right in your mobile browser'],
        ['App Store level apps are loaded with intrusive full-screen ads', 'Zero ads, instant load, works offline anytime']
      ],
      highlights: [
        'Dual-axis tabletop bubble level plus edge-angle tilt measurement',
        'Clear numeric angle readout alongside visual level feedback',
        'Zero installation, zero ads, works offline as a saved HTML file'
      ],
      scenarios: ['Hanging picture frames, shelves, and TV mounts straight', 'Leveling tables, tripods, washing machines, and 3D printers', 'Checking ramp slopes or DIY woodworking angles'],
      keywords: 'online bubble level, phone spirit level, clinometer web app, free tilt meter, TaiOne',
      faq: ['Does it work on both iPhone and Android?', 'Yes. Allow device motion/orientation access when prompted and lay your phone flat or along an edge.']
    },
    'zh-TW': {
      headline: '手機平放桌面，立刻變身高精度水平儀與坡度傾角計。',
      problem: [
        ['掛畫框、調書桌或架腳架時，手邊剛好沒有實體水平尺', '打開手機瀏覽器就能測水平氣泡與精確傾斜角度'],
        ['下載水平儀 App 打開先看 5 秒全螢幕廣告', '免安裝、零廣告，一秒開啟就能量']
      ],
      highlights: [
        '直覺氣泡水平顯示搭配即時角度數字讀數',
        '支援平面雙軸校平與側邊傾斜測量',
        '免費開源、免裝 App，加到主畫面斷網也能用'
      ],
      scenarios: ['掛畫框、安裝層板、調整電視壁掛架', '校平書桌、相機腳架、洗衣機與 3D 列印機', 'DIY 木工與居家修繕測角度'],
      keywords: '手機水平儀, 線上氣泡水平尺, 傾角儀, 免費水平儀網頁, TaiOne',
      faq: ['iPhone 和 Android 都能用嗎？', '都可以！在手機瀏覽器開啟並允許感測器權限即可即時量測。']
    }
  },
  'sound-meter': {
    en: {
      headline: 'Compare ambient noise levels live with your device microphone — 100% locally.',
      problem: [
        ['Wondering how loud a cafe, classroom, or neighbor noise really is', 'Real-time relative decibel meter and visual level history in your browser'],
        ['Worried a sound app might record or upload your audio', 'Microphone audio is processed purely in memory and never recorded or transmitted']
      ],
      highlights: [
        'Live noise gauge with peak and average comparison',
        '100% local Web Audio processing — zero recording, zero uploads',
        'Instant browser launch with no ads or account walls'
      ],
      scenarios: ['Checking classroom or study room noise levels', 'Comparing appliance, fan, or AC loudness', 'Quick acoustic checks before recording podcasts or meetings'],
      keywords: 'online sound meter, decibel meter web app, microphone noise checker, free dB meter, TaiOne',
      faq: ['Does Sound Meter record or upload my voice?', 'Never. Audio stays exclusively inside your browser’s local Web Audio analyzer and is discarded immediately.']
    },
    'zh-TW': {
      headline: '用麥克風即時比較環境音量與分貝變化——絕不錄音、絕不上傳。',
      problem: [
        ['想知道教室、咖啡廳、冷氣或環境噪音到底有多大聲', '即時顯示相對音量曲線與高低比較，一目了然'],
        ['擔心免費分貝計 App 偷偷錄音或蒐集隱私', '所有聲音僅在瀏覽器記憶體即時分析，不錄音、不存檔、不上傳']
      ],
      highlights: [
        '即時音量指針與動態變化呈現，輕鬆比較不同環境噪度',
        '100% 本地 Web Audio 運算，完整守護麥克風隱私',
        '免安裝、無廣告，手機與電腦皆可快速使用'
      ],
      scenarios: ['教室、自習室與會議室音量管理', '比較電扇、冷氣、空氣清淨機運轉聲大小', '錄製 Podcast 或開會前快速測試環境安靜度'],
      keywords: '線上音量計, 手機分貝計, 噪音測試網頁, 免費分貝計, TaiOne',
      faq: ['音量計會錄下我的聲音或上傳網路嗎？', '絕對不會！音訊只在瀏覽器本地即時計算數值，不會錄製也不會傳輸任何聲音檔案。']
    }
  },
  'tempo': {
    en: {
      headline: 'Rock-solid web metronome with crisp audio clicks and silent visual flashes.',
      problem: [
        ['Many web metronomes drift out of tempo under browser load', 'Precision Web Audio scheduling keeps every beat locked on time'],
        ['Practicing silently in shared spaces or loud stages', 'Switch seamlessly between audible clicks and visual beat flashes']
      ],
      highlights: [
        'Accurate BPM control and time signatures with accented downbeats',
        'Visual flash mode for silent practice or noisy rehearsal rooms',
        'Zero ads, zero latency jitter, and works 100% offline'
      ],
      scenarios: ['Daily piano, guitar, drums, and violin practice', 'Group rehearsals and rhythm training', 'Keeping steady cadence for running or rehab exercises'],
      keywords: 'free online metronome, accurate web metronome, visual flash metronome, offline BPM tempo, TaiOne',
      faq: ['Can I use the metronome offline in a practice room with no Wi-Fi?', 'Yes! Add it to your Home Screen or save the standalone offline HTML file to use anywhere without signal.']
    },
    'zh-TW': {
      headline: '穩準不飄拍的免費節拍器，支援清脆拍點聲與靜音閃光模式。',
      problem: [
        ['很多網頁節拍器打著打著就會飄拍卡頓', '採用高精度 Web Audio 排程，每一拍都穩準到位'],
        ['在安靜場所或吵雜練團室聽不清滴答聲', '支援視覺閃光提示，靜音也能精準抓拍']
      ],
      highlights: [
        '精準 BPM 調整與拍號重音設定，練琴打拍最順手',
        '聲音點擊與螢幕閃光雙模式，隨時切換不打擾他人',
        '免安裝、零廣告，琴房沒網路也能離線穩定使用'
      ],
      scenarios: ['鋼琴、吉他、爵士鼓、弦樂日常練拍', '樂團合奏與音樂課節奏訓練', '跑步步頻與復健韻律計拍'],
      keywords: '線上節拍器, 免費精準節拍器, 練琴節拍器, 離線 BPM 節拍器, TaiOne',
      faq: ['琴房收不到網路也能用這個節拍器嗎？', '可以！加到手機主畫面或下載離線 HTML 檔，完全斷網也能穩準打拍。']
    }
  },
  'tuner': {
    en: {
      headline: 'Play a note and see instantly if you are sharp, flat, or dead in tune.',
      problem: [
        ['Clip-on tuners run out of battery right before practice or a gig', 'Instant chromatic browser tuner using your phone or laptop mic'],
        ['Tuner apps lock basic instruments behind subscriptions', 'Completely free, zero ads, and processes audio 100% locally']
      ],
      highlights: [
        'Fast real-time pitch detection showing exact note and sharp/flat offset',
        'Works with guitar, ukulele, violin, bass, wind instruments, and vocals',
        '100% offline-capable and private — audio never leaves your device'
      ],
      scenarios: ['Quick guitar and ukulele tuning anywhere', 'Violin, cello, and wind instrument intonation practice', 'Vocal pitch checking for singers and choirs'],
      keywords: 'free online tuner, chromatic guitar tuner, ukulele tuner web app, offline instrument tuner, TaiOne',
      faq: ['Does it work for ukulele, violin, and vocals — not just guitar?', 'Yes! It detects pitch chromatically across instruments and human voice, showing whether you are sharp or flat.']
    },
    'zh-TW': {
      headline: '撥一條弦或唱一個音，立刻看懂偏高、偏低還是準在音上。',
      problem: [
        ['練團或上台前才發現夾式調音器沒電或忘記帶', '打開手機瀏覽器收音，一秒變身十二平均律調音器'],
        ['調音 App 充滿廣告，甚至連基本功能都要訂閱解鎖', '永遠免費、無廣告，音訊全程本地運算絕不上傳']
      ],
      highlights: [
        '即時高靈敏音高偵測，清楚標示音名與偏高／偏低幅度',
        '適用吉他、烏克麗麗、小提琴、貝斯、管樂與人聲練唱',
        '免安裝、支援離線使用，帶去哪裡都能隨時調音'
      ],
      scenarios: ['吉他與烏克麗麗快速調弦', '弦樂與管樂音準練習', '合唱團與聲樂發聲定音檢查'],
      keywords: '線上調音器, 免費吉他調音器, 烏克麗麗調音, 離線調音器, TaiOne',
      faq: ['除了吉他以外，烏克麗麗或小提琴也能用嗎？', '都可以！它支援全音階偵測，任何樂器與人聲都能即時顯示音高準度。']
    }
  },
  'big-text-board': {
    en: {
      headline: 'Text automatically grows to fill the screen — making conversations with hard-of-hearing loved ones effortless.',
      problem: [
        ['Shouting across a noisy room or repeating yourself to older adults with hearing loss is exhausting', 'Type or dictate a sentence and watch it scale up to giant, crystal-clear type automatically'],
        ['Typing notes in messaging apps leaves tiny text and clutters chat history', 'Built specifically for face-to-face display, with frequent phrases and a one-tap privacy mode']
      ],
      highlights: [
        'Auto-fitting giant typography fills the entire phone or tablet screen',
        'Save frequent phrases & recent history, or enable “Don’t save conversations” for total privacy',
        'Works 100% offline in 18 languages — ideal for hospitals, clinics, and noisy venues'
      ],
      scenarios: ['Talking warmly with older adults or loved ones with hearing loss', 'Communicating clearly at hospitals, pharmacies, or clinics', 'Showing addresses, orders, or messages in noisy cafes and airports'],
      keywords: 'big text display app, hearing loss communication tool, large text board for seniors, free offline accessibility app, TaiOne',
      faq: ['Can I use Big Text Board on a shared device without leaving private conversations behind?', 'Yes! Turn on “Don’t save conversations” in the help menu to hide history and stop recording new messages.']
    },
    'zh-TW': {
      headline: '文字自動撐滿整個螢幕，讓跟聽力退化的長輩對話變得輕鬆又溫柔。',
      problem: [
        ['跟聽力不好的阿公阿嬤說話得一直大喊，既費力又怕聽起來像在兇人', '打字或用語音輸入，字體自動放大撐滿整個手機／平板螢幕，長輩一眼看清'],
        ['用記事本或 LINE 打字給長輩看，字太小又容易留下一堆雜亂紀錄', '專為面對面溝通設計，內建常用短語，還有一鍵「不保存對話」隱私模式']
      ],
      highlights: [
        '智慧滿版大字排版，無論長短句都自動縮放到最舒適易讀的尺寸',
        '支援常用句星號收藏、快速清除與 6 秒復原，更支援隱私無痕模式',
        '免費、零廣告、18 國語言，醫院診間沒有網路也能離線開啟'
      ],
      scenarios: ['陪高齡長輩、聽障親友日常聊天與看醫生', '在吵雜餐廳、市場、機場面對面溝通', '出國旅遊把翻譯好的大字直接拿給對方看'],
      keywords: '大字對話板, 長輩溝通大字報, 聽障輔助工具, 免費手機大字看板, TaiOne',
      faq: ['如果是在診所或共用平板上使用，會留下私人對話紀錄嗎？', '不會！點開「? → 不保存對話」就會隱藏歷史並停止記錄新訊息，保護雙方隱私。']
    }
  },
  'typing-studio': {
    "en": {
      "headline": "Teaching Zhuyin on an English keyboard? Students can follow the on-screen hands and practise on a physical keyboard without switching input methods.",
      "problem": [
        [
          "The keys have no Zhuyin labels.",
          "Open the Zhuyin layout with English instructions. Match the highlighted key to the finger shown on screen."
        ],
        [
          "You have one lesson and a room full of shared computers.",
          "Share the practice link through your class website. Students can start without accounts. Try the link on a school computer before class."
        ]
      ],
      "highlights": [
        "Choose the keyboard layout separately from the interface language. Switch to English or Korean practice without changing the instructions.",
        "The next exercises adapt to errors and slower keystrokes. Customise finger assignments to suit the learner.",
        "Share a homework link and check several result codes together. The checksum helps detect copying errors."
      ],
      "scenarios": [
        "Start with the F and J bumps. Ask students to find each key by touch before looking down.",
        "Print a Zhuyin chart for a family using a laptop with English keycaps.",
        "On a phone? Save this guide and open the practice link on a computer with a physical keyboard."
      ],
      "keywords": "Zhuyin keyboard practice, Bopomofo finger chart, typing lessons for Mandarin classes, Typing Studio",
      "faq": [
        "Does this teach Chinese character selection?",
        "The exercises teach physical key positions. Choosing Chinese characters in an input method is a separate skill."
      ]
    },
    "zh-TW": {
      "headline": "第一次帶全班練注音？把練習連結貼到班級網站，學生用電腦和實體鍵盤，跟著畫面上的雙手找鍵位。免註冊，沒有廣告。",
      "problem": [
        [
          "鍵帽上沒有注音，學生不知道該按哪裡。",
          "畫面會標出下一個鍵和建議使用的手指。練習鍵位時，不必切換系統輸入法。"
        ],
        [
          "機房網路不穩，擔心課上到一半中斷。",
          "上課前先用學生電腦試開連結。若學校允許下載，先存好離線練習檔，再斷網試打一題。"
        ]
      ],
      "highlights": [
        "介面和練習鍵盤可分開選。用繁中介面練英打，也能用英文介面練台灣注音。",
        "練習會依錯誤和按得較慢的鍵調整出題。需要不同的手指分工時，可以逐鍵自訂指法。",
        "老師可分享作業連結，收回多筆附校驗的成績碼後一起批改。"
      ],
      "scenarios": [
        "第一次上課，先摸到 F 和 J 的凸點，再看螢幕練習雙手定位。",
        "家中只有英文鍵盤，也能對照可列印的指法圖練注音。",
        "正在用手機看教材？先收藏這一頁，回到電腦前再開始練習。"
      ],
      "keywords": "多語盲打, 注音鍵位練習, 國小電腦課教案, 注音指法圖, 英文鍵盤練注音",
      "faq": [
        "練注音需要先安裝輸入法嗎？",
        "練習鍵位不需要另外安裝注音輸入法。選字和組字仍要在實際輸入中文時另行練習。"
      ]
    }
  },
  'typing-test-zh': {
    en: {
      headline: 'Freshly generated Chinese passages that test real typing speed — not memorization.',
      problem: [
        ['Fixed typing passages let people memorize sentences instead of measuring real speed', 'Generates fresh Chinese passages every round for an honest WPM/CPM score'],
        ['Chinese typing test sites are cluttered with banners and slow logins', 'Opens straight to the test, ad-free and offline-ready']
      ],
      highlights: [
        'Freshly composed Chinese text every session to prevent rote memorization',
        'Clear speed and accuracy breakdown right after finishing',
        'Zero ads, zero login, works offline in any modern browser'
      ],
      scenarios: ['Self-testing real Chinese typing speed before exams or jobs', 'Classroom timed Chinese typing assessments', 'Daily 1-minute Chinese input warm-up'],
      keywords: 'Chinese typing test, free CPM speed test, Traditional Chinese typing, offline typing test, TaiOne',
      faq: ['Does it work with my favorite Chinese input method (Zhuyin, Cangjie, Pinyin)?', 'Yes! You type naturally with your system’s Chinese input method to measure your real-world speed.']
    },
    'zh-TW': {
      headline: '每次都是全新生成的中文文章，測出你最真實的中文打字速度。',
      problem: [
        ['固定文章練久了都在背內容，測不出真正的中打實力', '每次測驗重新生成自然中文段落，徹底排除背題誤差'],
        ['傳統中打測速網站版面雜亂、廣告多', '極簡專注介面、零廣告免登入，打開就能開測']
      ],
      highlights: [
        '動態生成全新中文測驗文本，怎麼測都不靠記憶灌水',
        '即時計算每分鐘字數（CPM）與正確率，弱點一目了然',
        '免費開源、支援離線保存，適合學校與個人長期追蹤進步'
      ],
      scenarios: ['公職／證照考試與求職前中打速度自測', '學校資訊課限時中文輸入測驗', '每日 1 分鐘中打提速暖身'],
      keywords: '中文打字測速, 免費中打測試, 注音打字速度, 倉頡測速, TaiOne',
      faq: ['可以用自己的注音、倉頡、嘸蝦米或拼音輸入法來測嗎？', '完全可以！直接使用你電腦原本的中文輸入法打字，測出最貼近日常工作的真實速度。']
    }
  },
  'typing-test-en': {
    en: {
      headline: 'Random English word streams that prevent memorization and pinpoint your weak keys.',
      problem: [
        ['Repeating the same paragraphs hides weak finger combinations', 'Unpredictable word sequences expose real accuracy bottlenecks'],
        ['Ad-heavy typing tests distract your eyes mid-sprint', 'Calm, distraction-free layout with instant restart and offline support']
      ],
      highlights: [
        'Randomized English vocabulary challenges real muscle memory',
        'Clean WPM, accuracy, and weak-spot feedback',
        'Ad-free, sign-up free, and runs offline in a single HTML file'
      ],
      scenarios: ['Measuring true English WPM for work or study', 'Pinpointing awkward keys and letter pairs to practice', 'Quick 60-second typing warm-ups'],
      keywords: 'English typing test, free WPM speed test, offline typing test, no ads typing test, TaiOne',
      faq: ['Do I need to create an account to take unlimited tests?', 'No. Take as many tests as you want with zero accounts, ads, or paywalls.']
    },
    'zh-TW': {
      headline: '隨機英文單字流測速——不靠背文章，精準揪出你的打字弱點鍵。',
      problem: [
        ['反覆打同一篇文章會掩蓋手指不順的盲區', '隨機單字組合考驗真實肌肉記憶，直接點出容易按錯的鍵位'],
        ['測速網頁廣告閃爍，害人分心打錯字', '純淨無干擾畫面，測完一鍵重來，還能離線使用']
      ],
      highlights: [
        '隨機高頻英文單字流，杜絕死背、測出真實 WPM',
        '清楚回報打字速度、正確率與卡頓弱點',
        '免登入、零廣告、可單檔離線保存'
      ],
      scenarios: ['求職、寫程式、英文檢定前自我測速', '找出打英文字最常按錯的鍵位加強', '每天 1 分鐘英打手感熱身'],
      keywords: '英文打字測速, 免費 WPM 測試, 英打速度檢定, 無廣告英打測速, TaiOne',
      faq: ['需要註冊帳號才能無限次測速嗎？', '完全不需要，打開就能無限次免費測驗，也不會收集你的輸入資料。']
    }
  },
  'stopwatch': {
    en: {
      headline: 'Record, compare, and review split lap times with zero clutter.',
      problem: [
        ['Tiny lap lists on phone stopwatches make comparing splits painful', 'Clean, readable split table built for instant comparison'],
        ['Web stopwatches pause or break when offline at tracks or gyms', 'Runs 100% locally in your browser even without signal']
      ],
      highlights: [
        'Fast Start, Lap, and Reset controls with crisp millisecond precision',
        'Easy-to-scan lap history to compare pacing across rounds',
        'Ad-free, offline-ready, works on phones, tablets, and laptops'
      ],
      scenarios: ['Track running, swimming, and cycling lap splits', 'Timing speeches, presentations, and lab experiments', 'Speedcubing and multi-round game timing'],
      keywords: 'lap stopwatch online, split timer web app, free offline stopwatch, track lap timer, TaiOne',
      faq: ['Does Lap Stopwatch work offline at an outdoor track?', 'Yes. Add it to your Home Screen or save the offline HTML file and it runs with zero internet.']
    },
    'zh-TW': {
      headline: '精準記錄並比較每一圈的分圈時間，操場、實驗室與簡報計時都好用。',
      problem: [
        ['一般碼錶分圈清單擠成一團，很難一眼比較哪一圈快、哪一圈慢', '清晰俐落的分圈紀錄表，每圈配速差異一目了然'],
        ['在操場或地下室沒訊號，線上碼錶就開不起來', '支援加到主畫面與離線單檔，完全斷網照常精準計時']
      ],
      highlights: [
        '毫秒級精準計時，開始、計圈、重設按鍵好按不誤觸',
        '清楚列出每圈分段與累計時間，方便事後檢討配速',
        '零廣告、免安裝，手機與電腦大螢幕都清晰好讀'
      ],
      scenarios: ['操場跑步、游泳、自行車分圈配速', '物理／化學實驗多階段計時與簡報分段控時', '魔術方塊與多回合競賽計時'],
      keywords: '分圈碼錶, 線上碼表, 免費計圈計時器, 離線碼錶, TaiOne',
      faq: ['去戶外操場沒網路也能用嗎？', '可以！加到手機主畫面或下載離線 HTML 檔，斷網也能穩定運作。']
    }
  },
  'simple-stopwatch': {
    en: {
      headline: 'Two big buttons. Nothing else in your way.',
      problem: [
        ['When you just need to time something fast, extra lap menus get in the way', 'Stripped back to two unmistakable buttons and huge digits'],
        ['Hard to tap accurately while exercising or holding equipment', 'Oversized touch targets you can hit without even looking closely']
      ],
      highlights: [
        'Ultra-minimal two-button interface: Start/Stop and Reset',
        'Giant legible numbers readable across a gym or classroom',
        'Zero ads, instant load, 100% offline capable'
      ],
      scenarios: ['Planks, workouts, and quick fitness timing', 'Board games, speeches, and classroom activities', 'Anyone who wants the simplest possible stopwatch'],
      keywords: 'simple stopwatch, big button stopwatch, minimalist online timer, free offline stopwatch, TaiOne',
      faq: ['How is Simple Stopwatch different from Lap Stopwatch?', 'Simple Stopwatch removes lap tables completely so you get the biggest possible digits and just two effortless buttons.']
    },
    'zh-TW': {
      headline: '只有兩個超大按鈕的極簡碼錶——專心計時，零多餘干擾。',
      problem: [
        ['只是想單純計時，太多分圈與進階設定反而礙手礙腳', '把畫面精簡到極致：超大數字＋兩個絕對不會按錯的大按鈕'],
        ['運動或拿著東西時很難瞄準小小按鈕', '超大觸控區，餘光一掃就能準確按下開始或停止']
      ],
      highlights: [
        '極致簡潔雙按鈕設計（開始／暫停與重設），完全免學習',
        '超清晰大字體，從健身墊或教室後方也能一眼看清',
        '免安裝、無廣告、支援離線單檔永久使用'
      ],
      scenarios: ['棒式撐體、跳繩與居家健身計時', '桌遊、演講、課堂小遊戲單純計時', '喜歡極簡、不想被複雜功能打擾的使用者'],
      keywords: '極簡碼錶, 大按鈕碼錶, 免費線上碼表, 離線簡易碼錶, TaiOne',
      faq: ['簡易碼錶和分圈碼錶差在哪裡？', '簡易碼錶刻意拿掉分圈列表，把全部空間留給超大數字與兩個大按鈕，適合追求極致純粹的計時需求。']
    }
  },
  'mental-math': {
    en: {
      headline: 'Sharpen your mental math and challenge friends to beat your exact score.',
      problem: [
        ['Math drill apps are packed with ads, paywalls, and childish clutter', 'Clean, fast arithmetic practice with customizable difficulty for kids and adults alike'],
        ['Practicing alone gets boring quickly', 'Share a challenge link so friends can race against your score']
      ],
      highlights: [
        'Flexible difficulty levels covering addition, subtraction, multiplication, and division',
        'Challenge friends to beat your score with instant replayability',
        '100% free, ad-free, and runs offline for schools and travel'
      ],
      scenarios: ['Elementary students building fast mental calculation fluency', 'Adults keeping their brain sharp during coffee breaks', 'Friendly family or classroom math score challenges'],
      keywords: 'mental math practice, free arithmetic game, math challenge web app, offline math drill, TaiOne',
      faq: ['Is Mental Math suitable for both kids and adults?', 'Yes! You can dial the difficulty from gentle elementary drills all the way up to fast multi-digit brain teasers.']
    },
    'zh-TW': {
      headline: '自由調整難度的心算練習，還能出題挑戰朋友打破你的紀錄！',
      problem: [
        ['心算 App 廣告多、關卡鎖付費，小朋友很容易誤點廣告', '完全免費零廣告，介面清爽專注，大人小孩都放心使用'],
        ['自己默默刷題很快失去動力', '內建分數挑戰機制，隨時找朋友或同學一較高下']
      ],
      highlights: [
        '加減乘除與多段難度自由調整，從入門到高速心算通通涵蓋',
        '即時反饋與分數挑戰，越算越有成就感',
        '免註冊、可離線，學校平板與長途搭車最佳腦力訓練'
      ],
      scenarios: ['國小學生日常加減乘除心算訓練', '上班族與銀髮族每天 3 分鐘活化大腦', '朋友聚會、親子同樂心算搶答挑戰'],
      keywords: '心算練習, 免費心算遊戲, 國小加減乘除練習, 離線算術遊戲, TaiOne',
      faq: ['大人和小朋友都適合玩嗎？', '適合！可以自由調整運算種類與數字難度，從小學生入門到大人高速挑戰都能找到最剛好的節奏。']
    }
  },
  'dice': {
    en: {
      headline: 'Shake your phone to roll 1 to 6 dice — no loose dice rolling off the table.',
      problem: [
        ['Missing dice ruins board game night or travel games', 'Roll 1 to 6 crisp dice instantly by shaking your phone or tapping'],
        ['Dice apps ask for weird permissions or blast video ads between rolls', 'Zero ads, zero tracking, instant offline rolls']
      ],
      highlights: [
        'Supports 1 to 6 dice with tactile shake-to-roll and tap-to-roll',
        'Crisp faces and automatic total calculation at a glance',
        'Works 100% offline — great for flights, camping, and road trips'
      ],
      scenarios: ['Board games, tabletop RPGs, and party drinking games', 'Travel and camping when physical dice are left behind', 'Quick classroom probability demonstrations'],
      keywords: 'online dice cup, shake to roll dice, free virtual dice, offline dice roller, TaiOne',
      faq: ['Can I roll dice on a computer without shaking?', 'Yes! Just tap or click to roll on desktops, laptops, and tablets.']
    },
    'zh-TW': {
      headline: '搖一搖手機就擲出 1 到 6 顆骰子——再也不怕骰子掉到桌底下！',
      problem: [
        ['玩桌遊、聚會玩吹牛時手邊剛好沒骰子，或骰子滾不見', '手機一搖就開擲，支援 1 到 6 顆骰子自由切換'],
        ['骰子 App 擲幾次就跳出全螢幕影片廣告超掃興', '永遠零廣告、免安裝，斷網露營搭機也能盡情搖']
      ],
      highlights: [
        '支援體感搖手機擲骰與點擊擲骰，手感俐落不卡頓',
        '1 到 6 顆骰子自由選擇，點數清晰好讀',
        '免費開源、100% 離線可用，隨時隨地開局'
      ],
      scenarios: ['派對聚會、吹牛遊戲與桌遊替代骰子', '露營、搭飛機、旅行輕裝玩遊戲', '數學課機率教學示範'],
      keywords: '線上骰盅, 搖手機擲骰子, 免費虛擬骰子, 離線骰盅, TaiOne',
      faq: ['電腦沒有體感搖晃也能用嗎？', '可以！在電腦或平板上直接點擊就能流暢擲骰。']
    }
  },
  'drinks': {
    en: {
      headline: 'Tilt your phone to sip a playful virtual drink right from the screen.',
      problem: [
        ['Want a quick lighthearted icebreaker or party gag without downloading bloated novelty apps', 'Open one link, pick a drink, and tilt your phone to pour and sip'],
        ['Novelty apps are notorious for ad spam and tracking', 'Pure, playful browser physics with zero ads and zero data collection']
      ],
      highlights: [
        'Responsive tilt physics lets liquid slosh and pour naturally as you tip your phone',
        'Fun variety of virtual drinks to switch in a tap',
        'Instant browser toy that works offline with zero ads'
      ],
      scenarios: ['Fun party icebreaker and laughs with friends', 'Entertaining kids safely with zero ad popups', 'Quick lighthearted desk break'],
      keywords: 'virtual drink web app, tilt phone drink simulator, fun browser toy, free offline novelty app, TaiOne',
      faq: ['Does it require installing anything from the App Store?', 'No! Open it directly in Safari or Chrome and tilt your phone to sip.']
    },
    'zh-TW': {
      headline: '傾斜手機就能喝一口螢幕裡的虛擬飲料——最療癒的聚會小玩具！',
      problem: [
        ['聚會想玩點輕鬆有趣的互動小玩具，卻不想下載滿是廣告的惡搞 App', '打開瀏覽器就能選杯飲料，傾斜手機看著液體傾倒暢飲'],
        ['給小朋友玩手機最怕誤點廣告連結', '純淨無廣告、不連外部追蹤，斷網也能安全玩']
      ],
      highlights: [
        '靈敏重力感測物理效果，傾斜角度決定液面晃動與飲用速度',
        '多款趣味飲品一鍵切換，隨時換口味',
        '免安裝、零廣告、可離線保存的純粹瀏覽器小彩蛋'
      ],
      scenarios: ['朋友聚餐、派對破冰搞笑互動', '零廣告安全逗小朋友開心的小玩具', '工作空檔放鬆一笑的趣味小品'],
      keywords: '手機喝飲料, 虛擬飲料杯, 趣味網頁小玩具, 免費無廣告趣味 App, TaiOne',
      faq: ['需要從商店下載 App 嗎？', '完全不用！直接用手機瀏覽器打開就能靠感測器傾斜暢飲。']
    }
  },
  'counter': {
    en: {
      headline: 'One big button. Every tap adds 1 — fast, tactile, and impossible to miss.',
      problem: [
        ['Losing track while counting reps, visitors, knitting stitches, or inventory', 'Giant full-screen tap target lets you count without staring at your screen'],
        ['Simple counter apps are bloated with ads and popups', 'Instant launch, zero ads, remembers your count locally']
      ],
      highlights: [
        'Oversized primary tap button prevents accidental misses',
        'Easy undo/subtract and reset controls tucked safely out of the way',
        'Works 100% offline with zero tracking or ads'
      ],
      scenarios: ['Counting event visitors, headcounts, and attendance', 'Tracking workout reps, laps, and meditation chants', 'Knitting rows, inventory checks, and scorekeeping'],
      keywords: 'online tally counter, click counter web app, free offline counter, big button counter, TaiOne',
      faq: ['Will my count disappear if I accidentally refresh the page?', 'Your count is saved locally in your browser storage so you will not lose track mid-count.']
    },
    'zh-TW': {
      headline: '一個超大按鈕，每按一下就加 1——盲按也不會漏計的極速計數器。',
      problem: [
        ['數人數、算運動次數、織毛線算針數時，一分心就忘記數到第幾個', '超大點擊區不用盯著螢幕看，憑手感就能穩定計數'],
        ['單純想計個數，App 卻跳出廣告打斷節奏', '零廣告、免安裝，本地自動記住目前數字不怕重整歸零']
      ],
      highlights: [
        '特大加一按鈕，單手盲按超順手、不怕按偏',
        '減一與歸零鍵安全區隔，避免誤觸毀掉整段紀錄',
        '完全免費、支援離線單檔，活動現場沒網路照樣穩穩數'
      ],
      scenarios: ['活動入場人數、點名與人流統計', '健身組數次數、跳繩與念佛計數', '編織行數、庫存盤點與比賽計分'],
      keywords: '線上計數器, 手機按壓計數器, 免費免費人數統計, 離線計數器, TaiOne',
      faq: ['不小心重整網頁，原本數的數字會不見嗎？', '不會！計數器會自動將目前數字保存在本機瀏覽器中，不怕意外中斷。']
    }
  },
  'lucky-top': {
    en: {
      headline: 'Give the top a spin and reveal a warm little wish for your day.',
      problem: [
        ['Need a tiny moment of delight or a lighthearted daily fortune without spammy horoscope sites', 'Spin a charming digital top for a calm, uplifting daily wish'],
        ['Fortune apps demand accounts and bombard you with notifications', 'Zero login, zero ads, pure whimsy right in your browser']
      ],
      highlights: [
        'Playful spinning-top motion that lands on a thoughtful daily wish',
        'Warm, calm design across 18 languages',
        'Works completely offline with zero ads or tracking'
      ],
      scenarios: ['A cheerful 10-second morning ritual', 'Sharing a fun daily wish with friends or coworkers', 'Lighthearted party or holiday fortune draw'],
      keywords: 'lucky spinning top, daily fortune web app, free digital wish spinner, TaiOne',
      faq: ['Does Lucky Spinning Top work offline?', 'Yes! Save it to your Home Screen or download the offline HTML file to spin anytime.']
    },
    'zh-TW': {
      headline: '轉一下幸運陀螺，為今天轉出一句溫柔的好運祝福。',
      problem: [
        ['每天想抽個小幸運，卻被運勢網站滿滿的彈跳廣告壞了心情', '轉動可愛的數位陀螺，用最純粹的方式收穫今日祝福'],
        ['不想為了抽張籤就註冊帳號或被推播打擾', '零登入、零廣告、18 國語言，點開就能轉']
      ],
      highlights: [
        '流暢生動的陀螺旋轉動畫，每次停下都是一份驚喜祝福',
        '溫暖治癒的視覺風格，支援 18 種語言',
        '免費開源、可離線保存，隨時隨地轉出好心情'
      ],
      scenarios: ['每天早上 10 秒開啟好心情的小儀式', '跟朋友、同事互相分享今日幸運祝福', '過年、節慶與聚會的輕鬆抽好運互動'],
      keywords: '幸運陀螺, 今日運勢抽籤, 免費祝福小工具, 趣味網頁抽籤, TaiOne',
      faq: ['沒有網路也能轉幸運陀螺嗎？', '可以！加到主畫面或下載離線單檔 HTML，隨時隨地都能轉。']
    }
  },
  'countdown': {
    en: {
      headline: 'See days left until what you are looking forward to — or days since a milestone.',
      problem: [
        ['Countdown apps charge subscriptions just to track more than two events', 'Track unlimited countdowns and anniversaries completely free'],
        ['Personal dates should not require uploading your life to a cloud account', 'All events stay 100% local on your own device']
      ],
      highlights: [
        'Supports both upcoming countdowns (days left) and past milestones (days since)',
        'Clean, calm cards that make important dates effortless to read',
        'Private local storage, zero ads, works completely offline'
      ],
      scenarios: ['Counting down to trips, weddings, exams, and retirements', 'Tracking anniversaries, baby age, or habit streaks', 'Keeping project deadlines visible without bloat'],
      keywords: 'free days countdown, anniversary tracker web app, offline countdown days, no login countdown, TaiOne',
      faq: ['Are my personal dates synced to any server?', 'No. All your events are stored exclusively in your local browser storage for total privacy.']
    },
    'zh-TW': {
      headline: '一眼看見距離期待的日子還有幾天，或是重要紀念日已經過了幾天。',
      problem: [
        ['倒數日 App 超過兩個事件就要付月費，還把私人日子上傳雲端', '無限事件完全免費，所有日期 100% 保存在你自己的裝置上'],
        ['界面花俏雜亂，反而看不清楚剩下幾天', '清爽卡片排版，倒數與正數紀念日一目了然']
      ],
      highlights: [
        '同時支援「倒數還有幾天」與「已經過了幾天」兩種計算模式',
        '零廣告、免註冊，隱私日期絕不離開你的手機或電腦',
        '支援離線單檔保存與 18 國語言'
      ],
      scenarios: ['出國旅行、考試、婚禮、連假倒數', '交往結婚紀念日、寶寶出生天數、戒菸習慣天數追蹤', '專案截止日與目標進度提醒'],
      keywords: '倒數日網頁, 免費紀念日計算, 天數倒數工具, 離線倒數日, TaiOne',
      faq: ['我記錄的紀念日和行程會上傳到雲端嗎？', '完全不會！所有資料都只存在你的本機瀏覽器，隱私完全掌握在自己手裡。']
    }
  },
  'focus-clock': {
    en: {
      headline: 'Alternate calm focus blocks and breaks while tracking your daily total.',
      problem: [
        ['Pomodoro apps nag you with accounts, streak guilt, and paywalled stats', 'Calm focus/break cycles with your daily total right on screen — zero accounts'],
        ['Losing track of how much deep work you actually finished today', 'Automatically tallies your completed focus time locally']
      ],
      highlights: [
        'Effortless focus and break alternation tuned for deep work and studying',
        'Tracks today’s total focused minutes privately in your browser',
        'Distraction-free design, zero ads, and works 100% offline'
      ],
      scenarios: ['Pomodoro study sessions for students and exam prep', 'Deep work blocks for coding, writing, and design', 'Keeping healthy break rhythms while working from home'],
      keywords: 'focus clock, free pomodoro timer, offline study timer, daily focus tracker, TaiOne',
      faq: ['Does Focus Clock work offline without losing today’s total?', 'Yes! Your preferences and daily focus total are stored locally in your browser and work completely offline.']
    },
    'zh-TW': {
      headline: '專注與休息自然交替，順手記下你今天累積了多少深度專注時間。',
      problem: [
        ['番茄鐘 App 動不動要登入、推付費訂閱，反而讓人分心', '免登入、零廣告，打開就能直接進入專注與休息節奏'],
        ['一整天忙完不知道自己到底專心了多久', '自動在本地累計今日總專注時數，給你最踏實的成就感']
      ],
      highlights: [
        '專注與休息自動交替切換，幫助維持高效節奏不過勞',
        '自動統計今日累積專注時間，資料只留在自己裝置裡',
        '極簡耐看、支援 18 語系與完全離線使用'
      ],
      scenarios: ['考前衝刺、論文寫作與圖書館讀書番茄鐘', '工程師寫程式、設計師創作的深度工作區塊', '居家辦公提醒定時起身休息'],
      keywords: '專注時鐘, 免費番茄鐘, 離線讀書計時器, 深度工作計時, TaiOne',
      faq: ['斷網讀書時，今日累積的專注時間還會記錄嗎？', '會！所有設定與今日專注總時數都保存在本機瀏覽器，完全不需網路。']
    }
  },
  'same-frame': {
    en: {
      headline: 'Take turns behind the camera and align the exact same framing with a faint ghost guide.',
      problem: [
        ['When two people take turns photographing each other at a scenic spot, the second photo is always crooked or framed differently', 'Overlays a faint 30% ghost of the first shot so the second person aligns the background effortlessly'],
        ['Photo-overlay apps charge subscriptions or upload your photos to the cloud', '100% local in your browser — photos never leave your phone and save directly as clean JPEGs']
      ],
      highlights: [
        'Adjustable semi-transparent ghost overlay (hold viewfinder to peek cleanly)',
        'Take unlimited shots per composition, review in-app, and save JPEGs or a ZIP',
        'Zero uploads, zero ads, works offline on iPhone, Android, and desktop webcams'
      ],
      scenarios: ['Couples and friends taking turns shooting matching travel photos', 'Before-and-after transformation, growth, or seasonal time-lapse shots', 'Consistent product or desk setup photos from the exact same angle'],
      keywords: 'same frame camera, ghost overlay camera web app, before after photo alignment, free offline camera guide, TaiOne',
      faq: ['Are my photos uploaded anywhere when using Same Frame?', 'Never! All camera frames and saved JPEGs stay strictly inside your device’s local browser storage until you save or share them.']
    },
    'zh-TW': {
      headline: '兩個人輪流幫對方拍，靠半透明殘影對齊背景，輕鬆拍出完美同框與前後對比照！',
      problem: [
        ['情侶或朋友出遊輪流幫對方拍，換手後構圖總是歪掉、大小比例全走樣', '畫面自動疊上第一張照片的 30% 半透明參考線，換人掌鏡也能秒速對齊背景'],
        ['市面疊影拍照 App 要付費訂閱，還擔心私房照被傳上雲端', '100% 在手機瀏覽器本地運算，零上傳、零廣告，直接存成乾淨 JPG 或 ZIP']
      ],
      highlights: [
        '可調透明度半透明參考圖（長按取景框可暫時隱藏檢視原畫面）',
        '同一組構圖不限張數連拍，拍完可批次挑選儲存 JPG 或打包 ZIP',
        '免裝 App、免登入、照片絕不上傳，支援離線與桌面鏡頭'
      ],
      scenarios: ['情侶、好友出遊輪流互拍「完美對稱同框照」', '減重、植栽、裝潢、四季風景的「同角度 Before / After」紀錄', '手作與商品攝影保持完全一致的拍攝角度'],
      keywords: '同框拍照, 疊影對齊相機, Before After 拍照對齊, 免費離線拍照輔助, TaiOne',
      faq: ['用同框拍照拍的照片會上傳到網路嗎？', '完全不會！所有照片都只保存在你手機本機的瀏覽器裡，絕不經過任何伺服器。']
    }
  },
  'xiangqi': {
    en: {
      headline: 'Play Chinese Chess (Xiangqi) offline against a 6-level AI with move evaluation and endgame setup.',
      problem: [
        ['Most Xiangqi apps are stuffed with ads, popups, and mandatory logins', 'Calm wood board, instant play, zero ads, and works 100% offline'],
        ['Wanting to study classic games or set up endgames without clunky desktop software', 'Built-in endgame editor, PGN/FEN import/export, and textbook board PNG sharing']
      ],
      highlights: [
        '6 calibrated AI levels from Beginner to Master, completely MIT open source',
        'Move evaluation arrows, undo/redo, swap sides, and custom endgame setup',
        'Share clean textbook board PNGs, offline endgame QR codes, and Ctrl+S standalone HTML'
      ],
      scenarios: ['Relaxing offline Chinese Chess on flights, trains, or commutes', 'Teaching kids and beginners with calm hints and undo', 'Setting up and sharing classic Xiangqi endgames with friends'],
      keywords: 'free online Xiangqi, Chinese Chess offline AI, Xiangqi endgame setup, no ads Chinese chess, TaiOne',
      faq: ['What is the difference between Xiangqi and Xiangqi Master?', 'Xiangqi is ultra-lightweight and MIT-licensed for instant loading; Xiangqi Master embeds the 3000+ ELO KuihuaFish NNUE WASM engine (GPL-3.0) for grandmaster-strength play.']
    },
    'zh-TW': {
      headline: '純淨木紋、零廣告的免費中國象棋——6 級 AI、局勢評估、名局打譜與自由擺殘局。',
      problem: [
        ['市面象棋 App 廣告多到瘋掉、每盤都要看影片，還要逼登入', '清爽護眼木紋棋盤，打開直接開下，零廣告、免註冊、完全離線'],
        ['想研究殘局或跟棋友分享盤面卻沒有好工具', '內建自由擺殘局、PGN/FEN 匯出入、教科書級盤面 PNG 與離線 QR 分享']
      ],
      highlights: [
        'L1–L6 六級校準 AI，搭配著法評估、悔棋、換邊與名局打譜',
        '支援自由擺殘局、拍照輔助轉 FEN、一鍵輸出乾淨殘局圖片分享',
        '超輕量 MIT 開源，Ctrl+S 可存成單一離線 HTML 檔永久珍藏'
      ],
      scenarios: ['搭飛機、搭高鐵斷網時輕鬆下一盤象棋', '長輩與初學者無壓力學象棋、隨時悔棋與提示', '棋友間擺殘局、匯出盤面圖片互相切磋'],
      keywords: '免費線上象棋, 離線中國象棋, 象棋殘局擺設, 無廣告象棋 AI, TaiOne',
      faq: ['「象棋」和「象棋大師」有什麼差別？', '輕量版「象棋」檔案極小、載入最快（MIT 授權）；「象棋大師」則內建 3000+ ELO 的 KuihuaFish NNUE 神經網路引擎（GPL-3.0），適合想挑戰人類天花板棋力的棋友。']
    }
  },
  'xiangqi-master': {
    en: {
      headline: 'Grandmaster 3000+ ELO Chinese Chess (KuihuaFish NNUE WASM) packed into one offline HTML file.',
      problem: [
        ['World-class Xiangqi engines normally require desktop installs or cloud servers', 'Runs KuihuaFish (Pikafish-derived) + CC0 NNUE natively in your browser via WebAssembly — zero server needed'],
        ['Hard to analyze deep variations and win probabilities on mobile', 'Native MultiPV evaluation arrows, calibrated WDL win-rate percentages, and single-piece search']
      ],
      highlights: [
        'Full-strength Level 6 Grandmaster (3000+ ELO) alongside familiar L1–L5 tiers',
        'Native MultiPV top-move arrows, WDL win probability, and single-piece searchmoves analysis',
        '100% offline — even exports as a ~7.2 MB standalone portable HTML file (GPL-3.0)'
      ],
      scenarios: ['Serious Xiangqi players analyzing games and endgames offline', 'Testing your skills against human-ceiling grandmaster AI on phone or tablet', 'Studying classic games with live NNUE win-rate evaluation'],
      keywords: 'Xiangqi Master, Pikafish WASM online, 3000 ELO Chinese Chess AI, offline NNUE Xiangqi, TaiOne',
      faq: ['Does Level 6 Grandmaster need an internet connection or server?', 'No! The entire KuihuaFish WebAssembly engine and NNUE neural network run 100% locally in your browser even in airplane mode.']
    },
    'zh-TW': {
      headline: '把 3000+ ELO 特級大師象棋引擎塞進一個離線檔案——搭飛機也能跟人類天花板對弈！',
      problem: [
        ['想用頂尖 NNUE 象棋引擎覆盤，通常得在電腦折騰安裝軟體或依賴雲端伺服器', '直接在瀏覽器透過 WebAssembly 本地執行 KuihuaFish（衍生自 Pikafish）＋ NNUE 神經網路，免裝免伺服器'],
        ['手機上很難看懂多分支變化與真實勝率評估', '原生支援 MultiPV 多路箭頭、校準 WDL 勝率百分比與單子精算分析']
      ],
      highlights: [
        'L1–L5 統一階梯＋L6 全火力特級大師（對標人類天花板 3000+ ELO）',
        '完整保留名局打譜、自由擺殘局、PGN/FEN 與教科書盤面圖片分享',
        '100% 離線執行，Ctrl+S 可存成約 7.2 MB 可攜式單檔 HTML（GPL-3.0 開源）'
      ],
      scenarios: ['進階棋友離線深度覆盤與殘局攻防分析', '隨時在手機／平板挑戰世界頂尖 AI 棋力', '搭配名局打譜即時觀察每一步的 NNUE 勝率變化'],
      keywords: '象棋大師, Pikafish 網頁版, 3000 ELO 象棋 AI, 離線 NNUE 象棋引擎, TaiOne',
      faq: ['第 6 級特級大師需要連網或靠雲端伺服器算棋嗎？', '完全不需要！整個 KuihuaFish WASM 引擎與神經網路都在你的裝置本地背景運算，開飛航模式一樣全速運作。']
    }
  },
  'chess': {
    en: {
      headline: 'Calm, ad-free offline Chess with 6 AI levels, 100 verified classic games, and endgame setup.',
      problem: [
        ['Major chess sites push subscriptions, popups, and require accounts just to play offline', 'Instant zero-login chess with a serene wood board and 100% offline play'],
        ['Beginners need friendly guidance without feeling overwhelmed', '6 clear difficulty tiers, interactive classic game replay, and clean move hints']
      ],
      highlights: [
        '6 calibrated AI levels with move evaluation, undo/redo, and side swapping',
        '100 engine-verified classic games & checkmate studies you can take over at any move',
        'Lightweight MIT open-source build with PGN/FEN, clean PNG board export, and offline HTML'
      ],
      scenarios: ['Casual offline chess on commutes, flights, and breaks', 'Learning famous games and checkmate patterns interactively', 'Setting up chess puzzles and sharing clean board images'],
      keywords: 'free offline chess, no ads online chess, chess classic games replay, MIT chess web app, TaiOne',
      faq: ['Should I choose Chess or Chess Master?', 'Pick Chess for ultra-fast lightweight play (MIT license); pick Chess Master when you want the 3400+ ELO Stockfish 19 Lite NNUE engine (GPL-3.0).']
    },
    'zh-TW': {
      headline: '無廣告、免登入的純淨離線西洋棋——6 級 AI、100 局引擎驗證名局與殘局擺設。',
      problem: [
        ['主流西洋棋網站不斷推銷付費會員，沒有網路就打不開', '純靜態免登入、零廣告，打開立刻對弈且 100% 離線可用'],
        ['想透過名局學殺法卻找不到好用的互動打譜介面', '內建 100 局引擎驗證經典名局與殺法，任何一步都能「從此接手」實戰']
      ],
      highlights: [
        'L1–L6 六級校準棋力、局勢評估箭頭、自由擺殘局與 PGN/FEN 匯出入',
        '100 局名局互動打譜，支援自動應著、隨時接手與回打譜',
        '超輕量 MIT 開源，一鍵輸出乾淨殘局圖與離線 QR Code'
      ],
      scenarios: ['通勤、搭機斷網隨時來一盤西洋棋', '透過 100 局經典名局與殺法自學西洋棋', '自由擺殘局並分享給棋友解題'],
      keywords: '免費西洋棋, 離線西洋棋, 西洋棋名局打譜, 無廣告西洋棋, TaiOne',
      faq: ['「西洋棋」和「西洋棋大師」怎麼選？', '日常輕鬆玩選輕量版「西洋棋」（載入極快、MIT 授權）；想用 Stockfish 19 深度覆盤或挑戰 3400+ ELO 選「西洋棋大師」（GPL-3.0）。']
    }
  },
  'chess-master': {
    en: {
      headline: 'Stockfish 19 Lite NNUE (3400+ ELO) running 100% offline in your browser — no server required.',
      problem: [
        ['Cloud Stockfish analysis eats subscriptions or stops working the moment you go offline', 'Single-threaded Stockfish 19 Lite WASM + NNUE runs directly in a browser Web Worker — zero server, zero COOP/COEP issues'],
        ['Mobile chess analysis tools are cluttered and slow', 'Clean MultiPV top-3 arrows, calibrated WDL win rates, and single-piece searchmoves']
      ],
      highlights: [
        '3400+ ELO Level 6 Grandmaster engine plus unified L1–L5 training tiers',
        'Progressive Fast / Deep / Full MultiPV evaluation with WDL win probabilities',
        'Includes 100 verified classic games, endgame editor, PGN/FEN, and standalone offline HTML (GPL-3.0)'
      ],
      scenarios: ['Club and tournament players analyzing PGN games offline', 'Deep opening & endgame prep on a plane or train', 'Studying 100 classic games with live Stockfish 19 NNUE evaluation'],
      keywords: 'Stockfish 19 online offline, Chess Master 3400 ELO, WASM NNUE chess engine, free offline Stockfish, TaiOne',
      faq: ['Does Stockfish 19 really run offline on an iPhone or Android phone?', 'Yes! It uses single-threaded WebAssembly without requiring SharedArrayBuffer, so it runs smoothly offline on phones, tablets, and desktops.']
    },
    'zh-TW': {
      headline: '內建 3400+ ELO Stockfish 19 Lite NNUE 引擎——免伺服器、手機斷網也能跑的西洋棋大師！',
      problem: [
        ['雲端 Stockfish 分析往往要付費訂閱，一斷網就不能覆盤', '單執行緒 Stockfish 19 Lite WASM + NNUE 直接在瀏覽器背景運算，免伺服器、手機平板皆順暢'],
        ['想看多分支深度評估與真實勝率卻被複雜介面勸退', '提供快速／深度／全力三檔 MultiPV 漸進評估與 WDL 勝率百分比']
      ],
      highlights: [
        '對標人類天花板（3400+ ELO）L6 特級大師，同時保留 L1–L5 親切階梯',
        '原生 MultiPV + WDL 評估箭頭與單子 searchmoves 精算',
        '完整包含 100 局名局打譜、殘局擺設、PGN/FEN 與 Ctrl+S 離線單檔（GPL-3.0）'
      ],
      scenarios: ['進階棋友離線覆盤與 PGN 深度分析', '搭飛機或無網路環境用 Stockfish 19 研究開局與殘局', '一邊看 100 局經典名局一邊用頂級引擎驗證著法'],
      keywords: '西洋棋大師, Stockfish 19 網頁版, 3400 ELO 離線西洋棋, WASM NNUE 西洋棋, TaiOne',
      faq: ['iPhone 或 Android 手機真的能離線跑 Stockfish 19 嗎？', '真的可以！它採用不需 SharedArrayBuffer 的單執行緒 WASM 技術，在手機、平板與電腦都能 100% 離線順跑。']
    }
  },
  'rock-paper-scissors': {
    en: {
      headline: 'No late throws. No changing moves. Cryptographic SHA-256 Rock Paper Scissors.',
      problem: [
        ['In real life or over chat, someone always throws a split-second late or changes their mind', 'Both players lock a SHA-256 + 128-bit nonce hash first; neither move reveals until both commitments arrive'],
        ['People forget what stakes or Best-of-N rules were agreed upon', 'Lock a mutual Match Agreement before round 1 and export a timestamped PNG Proof Card afterward']
      ],
      highlights: [
        'Real SHA-256 Commit-Reveal verification locally in both browsers — zero central game server',
        '1-tap Quick RPS or Formal Duel with Best-of-N, handicaps, timer, and up to 8 live spectators via QR',
        'Downloadable PNG Proof Card with locked stakes, round history, and hash verification; plus local 2P & offline AI'
      ],
      scenarios: ['Fairly deciding who pays for coffee, picks dinner, or does the dishes', 'Settling friendly bets remotely over chat with cryptographic proof', 'Group decisions with live spectators scanning one QR code'],
      keywords: 'anti-cheat rock paper scissors, SHA-256 commit reveal RPS, P2P QR rock paper scissors, fair online RPS, TaiOne',
      faq: ['How does it prevent someone from peeking or changing their move?', 'Each browser hashes your move with a 128-bit random nonce using SHA-256 and exchanges only the hash first. Moves are revealed only after both hashes are locked, then verified locally.']
    },
    'zh-TW': {
      headline: '不怕慢出、不怕反悔——用 SHA-256 密碼學公平決勝負的防作弊猜拳！',
      problem: [
        ['平常猜拳或線上猜拳，總有人慢半拍偷看、反悔耍賴', '雙方先以 SHA-256＋128-bit 隨機數加密鎖拳，兩邊都鎖定才同步開牌並本地驗算'],
        ['贏了之後對方裝傻忘記原本約好的賭注或幾戰幾勝', '開局前雙方確認「賽前協議」，賽後一鍵輸出含時間戳與雜湊驗證的 PNG 存證卡']
      ],
      highlights: [
        '純瀏覽器 P2P＋密碼學 Commit-Reveal，免帳號、免中央伺服器',
        '支援一鍵快拳、正式對決（讓分／平手規則／讀秒倒數）與最多 8 人掃 QR 即時觀戰',
        '賽後可存 PNG 存證卡，並內建同機雙人防偷看模式與離線 AI 練習'
      ],
      scenarios: ['公平決定誰請喝飲料、今晚吃什麼、誰洗碗', '跟遠端朋友打賭，用密碼學存證杜絕耍賴', '聚會多人掃同一個 QR Code 即時圍觀決鬥'],
      keywords: '防作弊猜拳, SHA-256 猜拳, 線上公平猜拳, QR Code P2P 猜拳, TaiOne',
      faq: ['它真的沒辦法偷看對方出什麼嗎？', '沒辦法！雙方出拳後會先加上 128-bit 隨機數做 SHA-256 雜湊交換，必須兩邊都鎖定後才會揭露原拳並由瀏覽器自動驗證雜湊是否相符。']
    }
  },
  'othello': {
    en: {
      headline: 'Calm, offline Othello (Reversi) with 6 AI levels, classic studies, and WebRTC P2P play.',
      problem: [
        ['Mobile Reversi apps interrupt every game with ads and lack analysis tools', 'Clean eye-friendly board themes, instant offline play, and zero ads'],
        ['Hard to learn corner control and endgame parity on your own', '14 classic opening & endgame studies, move evaluation, and custom board setup']
      ],
      highlights: [
        '6 calibrated AI levels with move evaluation, undo, and 4 eye-friendly board themes',
        '14 classic opening/endgame replays, custom endgame setup, and P2P online rooms via QR',
        'Lightweight MIT open-source build with Ctrl+S standalone offline HTML'
      ],
      scenarios: ['Quick tactical Reversi matches offline anytime', 'Learning Othello corner strategy with 14 classic studies', 'Playing head-to-head with a friend via QR code with no sign-up'],
      keywords: 'free online Othello, offline Reversi AI, P2P Othello QR, MIT Reversi web app, TaiOne',
      faq: ['What is the difference between Othello and Othello Master?', 'Othello is ultra-lightweight (MIT); Othello Master embeds the world-champion Egaroucid WebAssembly engine (GPL-3.0) with exact endgame solving.']
    },
    'zh-TW': {
      headline: '護眼零廣告的離線黑白棋——6 級 AI、14 局經典打譜、擺殘局與 P2P 線上對戰。',
      problem: [
        ['免費黑白棋 App 廣告滿屏，又缺少開局與殘局學習功能', '四款護眼盤面主題、免登入零廣告，完全離線流暢開局'],
        ['想找朋友遠端對弈卻得下載同一個軟體加好友', '內建 WebRTC P2P 線上房間與 QR Code，掃碼免帳號直接對戰與觀戰']
      ],
      highlights: [
        'L1–L6 六級棋力階梯、著法評估、14 局經典開局與殘局打譜',
        '支援自由擺殘局、線上 P2P 雙人對弈與乾淨盤面圖片分享',
        '極致輕量 MIT 開源，Ctrl+S 單檔離線保存永久可用'
      ],
      scenarios: ['隨時斷網來一盤爽快的黑白棋逆轉局', '研究搶角與奇偶性必勝殘局', '跟朋友免註冊掃 QR 線上對弈'],
      keywords: '免費黑白棋, 離線 Othello, 線上雙人黑白棋, 無廣告黑白棋, TaiOne',
      faq: ['「黑白棋」跟「黑白棋大師」有什麼不同？', '輕量版「黑白棋」載入極快（MIT 授權）；「黑白棋大師」內建世界冠軍級 Egaroucid WASM 引擎（GPL-3.0），殘局還能精確算透確切子差。']
    }
  },
  'othello-master': {
    en: {
      headline: 'World-champion Egaroucid WASM Othello engine with exact endgame solving — 100% offline.',
      problem: [
        ['Solving exact Othello endgames normally requires native desktop engines', 'Runs Egaroucid for Web (WASM + neural network + opening book) directly in your browser offline'],
        ['Guessing whether a move wins by +2 or loses by -4 in the final 16 moves', 'Evaluate shows exact predicted disc difference and calibrated win% for every legal move']
      ],
      highlights: [
        'World-champion-class Egaroucid WebAssembly engine with deep exact endgame solver',
        'Full legal-move evaluation showing exact disc difference (e.g., +4, -2) in endgames',
        'Includes 14 classic studies, P2P QR rooms, 4 themes, and standalone offline HTML (GPL-3.0)'
      ],
      scenarios: ['Competitive Othello players training exact endgame calculation', 'Reviewing games with world-champion disc-difference evaluation', 'Challenging an unbeatable offline Reversi master on flights'],
      keywords: 'Othello Master, Egaroucid WebAssembly online, exact Reversi endgame solver, offline Othello engine, TaiOne',
      faq: ['Can Othello Master solve endgames to exact disc count offline?', 'Yes! Egaroucid’s endgame solver runs locally in WebAssembly and displays exact disc-difference scores on every legal move.']
    },
    'zh-TW': {
      headline: '內建世界冠軍級 Egaroucid WASM 引擎與殘局精確解——手機也能離線算透黑白棋！',
      problem: [
        ['想算透黑白棋終盤確切勝敗子差，過去得在電腦裝專用軟體', '直接在瀏覽器離線跑 Egaroucid for Web（含開局庫、神經網路與超深殘局精確解）'],
        ['最後十幾步總是算不清到底會贏 2 子還是輸 4 子', '點一下「◎ 評估」直接標出每一個合法落點的精確子差（如 +4、-2）與勝率']
      ],
      highlights: [
        '世界冠軍級 Egaroucid WASM 引擎（L6 全火力＋殘局精確算透）',
        '全合法手即時子差評估＋同步備援引擎熱身零卡頓',
        '保留 14 局經典打譜、擺殘局、WebRTC 線上雙人對戰與離線單檔（GPL-3.0）'
      ],
      scenarios: ['進階黑白棋玩家訓練終盤精確計算力', '賽後覆盤檢視每一步的真實子差得失', '在沒有網路的旅途中挑戰世界冠軍級黑白棋 AI'],
      keywords: '黑白棋大師, Egaroucid 網頁版, 黑白棋殘局精確解, 離線世界冠軍黑白棋, TaiOne',
      faq: ['殘局真的能在手機瀏覽器離線精確算透嗎？', '可以！Egaroucid WASM 引擎全程在本地 Web Worker 執行，不需伺服器就能算透終盤精確子差。']
    }
  },
  'gomoku': {
    en: {
      headline: 'Clean offline 15×15 Gomoku & Renju with 6 AI levels, forbidden-move rules, and P2P rooms.',
      problem: [
        ['Casual Gomoku apps ignore Renju forbidden moves (3-3, 4-4, overline) or flood you with ads', 'Supports both Free-style and official Renju rules with zero ads and offline play'],
        ['Wanting to challenge a friend online without creating an account', 'Built-in WebRTC P2P room with QR code invite and live move log']
      ],
      highlights: [
        'Full 15×15 board supporting both Free-style and Renju forbidden-move enforcement',
        '6 calibrated AI tiers, interactive move log, undo, and PNG board sharing',
        'MIT open source, 18 languages, and portable offline HTML download'
      ],
      scenarios: ['Classic five-in-a-row battles offline anytime', 'Practicing Renju 3-3 / 4-4 forbidden-move tactics', 'Instant online Gomoku matches with friends via QR code'],
      keywords: 'free online Gomoku, offline Renju five in a row, P2P Gomoku QR, no ads Gomoku, TaiOne',
      faq: ['Does it support Renju forbidden moves for Black?', 'Yes! Switch between Free-style and Renju mode with full Overline, 4-4, and 3-3 enforcement.']
    },
    'zh-TW': {
      headline: '純淨離線 15×15 五子棋——支援無禁手與連珠禁手規則、6 級 AI 與 QR 線上對戰。',
      problem: [
        ['一般五子棋 App 廣告滿天飛，還常常不支援正式連珠禁手規則', '完整支援自由規則與連珠禁手（長連／四四／三三），零廣告且完全離線'],
        ['想跟朋友遠端下盤五子棋還得註冊帳號', '內建 WebRTC P2P 房間，掃個 QR Code 立刻開局']
      ],
      highlights: [
        '標準 15×15 棋盤，無禁手與連珠禁手一鍵切換',
        'L1–L6 六級 AI、可捲動棋譜紀錄、悔棋與乾淨盤面 PNG 分享',
        'MIT 開源、18 國語言，Ctrl+S 可下載離線單檔永久暢玩'
      ],
      scenarios: ['通勤、聚會隨時離線下五子棋', '熟悉正式連珠禁手規則與四三殺法', '跟朋友免登入掃碼線上對弈'],
      keywords: '免費五子棋, 離線五子棋, 連珠禁手五子棋, 線上雙人五子棋, TaiOne',
      faq: ['支援黑棋三三、四四、長連禁手嗎？', '支援！可自由切換「無禁手」與正式「連珠禁手」規則。']
    }
  },
  'gomoku-master': {
    en: {
      headline: 'World-champion Rapfi Mix9svq NNUE Gomoku & Renju engine — 100% offline in WebAssembly.',
      problem: [
        ['Top Gomoku AI (Rapfi) usually requires complex PC setups and GUI frontends', 'Single-threaded SIMD128 Rapfi Mix9svq NNUE runs right in your browser with zero setup'],
        ['Hard to spot deep VCF / VCT forced-win sequences by eye', 'Multi-PV Evaluate highlights top-3 moves with calibrated win% and forced-win badges']
      ],
      highlights: [
        'Dedicated Mix9svq NNUE neural networks for both Free-style and Renju rules',
        'Deep VCF/VCT search with Multi-PV top-3 recommendations and forced-win indicators',
        '100% offline WebAssembly + WebRTC P2P rooms + standalone portable HTML (GPL-3.0)'
      ],
      scenarios: ['Serious Gomoku & Renju players studying VCF/VCT forced wins', 'Challenging a world-champion-class NNUE engine offline', 'Analyzing games with top-3 Multi-PV move evaluations'],
      keywords: 'Gomoku Master, Rapfi NNUE WebAssembly, world champion Renju AI, offline VCF VCT Gomoku, TaiOne',
      faq: ['Does Gomoku Master include separate NNUE networks for Free-style and Renju?', 'Yes! Both rule sets are backed by dedicated Rapfi Mix9svq NNUE networks running locally in your browser.']
    },
    'zh-TW': {
      headline: '內建世界冠軍級 Rapfi Mix9svq NNUE 引擎——無禁手／連珠雙神經網路離線五子棋大師！',
      problem: [
        ['頂尖五子棋引擎 Rapfi 過去只能在電腦自行架設前端與權重檔', '內建單執行緒 SIMD128 Rapfi Mix9svq NNUE WebAssembly，免安裝、免伺服器直接在瀏覽器全速運作'],
        ['複雜的連續沖四（VCF）與連續活三（VCT）必勝算路很難憑肉眼看穿', '「◎ 評估」原生顯示前三佳著（Multi-PV）、校準勝率與必勝殺棋標記']
      ],
      highlights: [
        '無禁手與連珠禁手各配備專屬 Mix9svq NNUE 神經網路',
        '深度 VCF / VCT 算殺能力，L1–L6 六級棋力階梯完整覆蓋',
        '支援線上 WebRTC P2P 對戰、棋譜回顧與 Ctrl+S 離線單檔（GPL-3.0）'
      ],
      scenarios: ['進階五子棋與連珠玩家研究 VCF/VCT 必勝算路', '離線挑戰世界冠軍級 NNUE 五子棋 AI', '覆盤分析關鍵手的三佳著勝率差異'],
      keywords: '五子棋大師, Rapfi NNUE 網頁版, 離線連珠 AI, VCF VCT 五子棋引擎, TaiOne',
      faq: ['無禁手跟連珠禁手用的是同一個神經網路嗎？', '不是！兩套規則各自搭載對應訓練的 Rapfi Mix9svq NNUE 權重，確保兩邊都具備世界冠軍級判斷。']
    }
  },
  'connect-four': {
    en: {
      headline: 'Drop discs offline against a 6-level AI or duel a friend — zero ads, instant play.',
      problem: [
        ['Simple strategy games on app stores are buried under banner ads and energy timers', 'Crisp, fast Connect Four with zero ads, zero logins, and instant rematches'],
        ['Wanting a quick two-player game to share across the table or online', 'Play solo against calibrated AI, pass-and-play locally, or battle online via QR']
      ],
      highlights: [
        'Smooth disc-drop play with 6 calibrated AI levels from casual to razor-sharp',
        'Supports local 2-player, online P2P rooms, undo, and classic studies',
        '100% free, MIT open source, and downloadable as a single offline HTML file'
      ],
      scenarios: ['Quick 2-minute strategy matches on breaks or commutes', 'Fun family and parent-child tabletop rivalry', 'Sharpening tactical foresight and trap setting'],
      keywords: 'free online Connect Four, offline Four in a Row AI, 2 player Connect 4 no ads, TaiOne',
      faq: ['Can two people play on the same device or over the internet?', 'Yes! Play against 6 AI levels, share one screen locally, or scan a QR code for instant P2P play.']
    },
    'zh-TW': {
      headline: '免廣告秒開的離線四子棋——6 級 AI 挑戰、同機雙人與 QR 線上對決。',
      problem: [
        ['經典四子棋在手機商店裡常被塞滿廣告與體力限制', '零廣告、免註冊，點開一秒就能連下十盤'],
        ['跟朋友或小朋友想隨時來一局輕鬆又有深度的策略遊戲', '支援 6 級 AI、同機雙人與掃碼線上 P2P，老少咸宜']
      ],
      highlights: [
        '流暢落子手感，L1–L6 六級 AI 從新手到高手一次滿足',
        '內建名局研究、悔棋、盤面評估與乾淨截圖分享',
        'MIT 開源免費，支援 18 國語言與 Ctrl+S 離線單檔保存'
      ],
      scenarios: ['午休、通勤 2 分鐘快速動腦對決', '親子同樂、朋友聚會零門檻策略桌遊', '訓練預判陷阱與雙殺佈局能力'],
      keywords: '免費四子棋, 離線四子棋, Connect Four 網頁版, 雙人四子棋無廣告, TaiOne',
      faq: ['可以跟朋友同一台手機玩，或是各自用手機連線玩嗎？', '都可以！支援單人挑戰 6 級 AI、同機雙人對戰，也能開房掃 QR 線上對決。']
    }
  },
  'battleship': {
    en: {
      headline: 'Classic naval strategy Battleship — solo 6-level AI, local 2P, and P2P QR fleet battles.',
      problem: [
        ['Setting up plastic boards or dealing with ad-packed Battleship apps slows the fun', 'Instant fleet placement, crisp radar grid, and zero ads'],
        ['Wanting a fair remote match with a friend without signing up for a gaming account', 'Create a P2P room via QR code or play offline anytime']
      ],
      highlights: [
        'Classic fleet placement with smart 6-level AI opponent and tactical feedback',
        'Play offline solo or battle friends online via instant P2P rooms',
        'Free, MIT open source, 18 languages, and portable single-file offline HTML'
      ],
      scenarios: ['Nostalgic naval strategy matches on flights or road trips', 'Quick head-to-head duels with a friend via QR code', 'Teaching coordinate logic and deduction to kids'],
      keywords: 'free online Battleship, offline naval strategy game, P2P Battleship QR, no ads Battleship, TaiOne',
      faq: ['Can I play Battleship completely offline?', 'Yes! Open it once online to cache or download the standalone offline HTML file to battle the 6-level AI anywhere.']
    },
    'zh-TW': {
      headline: '經典海戰棋（擊沉戰艦）——零廣告離線 6 級 AI 與免帳號 QR 艦隊對決！',
      problem: [
        ['實體海戰棋攜帶麻煩，手機版又充滿廣告與強制註冊', '俐落雷達網格、快速佈艦、零廣告免登入直接開火'],
        ['想跟朋友遠端猜座標互相轟炸卻不想下載同一個遊戲 App', '開房傳連結或掃 QR Code 就能 P2P 連線對決']
      ],
      highlights: [
        '經典佈艦與猜點推理，搭配 L1–L6 六級聰明 AI 對手',
        '支援離線單人、線上 P2P 雙人對決與戰局紀錄',
        'MIT 開源免費、18 國語言，可單檔離線保存帶著走'
      ],
      scenarios: ['搭飛機、搭車無網路時的經典海戰推理', '跟朋友免註冊線上互轟艦隊', '陪孩子練習座標概念與邏輯推演'],
      keywords: '免費海戰棋, 離線擊沉戰艦, Battleship 網頁版, 雙人海戰棋, TaiOne',
      faq: ['沒有網路可以玩海戰棋嗎？', '可以！加到主畫面或下載離線 HTML 檔，隨時都能離線挑戰 6 級 AI 艦隊。']
    }
  },
  'stage-draw': {
    en: {
      headline: 'Zero-ad, fully offline big-screen raffle drawer — paste a list and draw immediately (Beta).',
      problem: [
        ['Party or classroom raffle sites are cluttered with ads, popups, and account walls', 'Paste your list and run a clean projector-ready draw with zero ads or login'],
        ['Privacy worries about uploading participant names to random web servers', 'Everything stays 100% in your local browser storage with downloadable offline HTML']
      ],
      highlights: [
        'Acrylic raffle box metaphor: drawn names are removed automatically with no repeats',
        'One-tap absentee redraw keeps a strikethrough record for full transparency',
        'Batch draw (1/2/3/5), optional prize label, Dark Stage mode, and Ctrl+S offline single file'
      ],
      scenarios: ['Year-end parties, team dinners, and gift exchanges', 'Classroom, workshop, and meetup prize draws', 'Offline venue projection with zero internet dependency'],
      keywords: 'free stage raffle draw, lucky draw web app, offline name picker, projector raffle, TaiOne',
      faq: ['Are participant names uploaded anywhere?', 'Never. Participant lists and draw history stay strictly in your browser’s local storage.']
    },
    'zh-TW': {
      headline: '零廣告、純離線的大螢幕投影抽獎器——貼上名單立即開抽，絕不重複（Beta）。',
      problem: [
        ['尾牙、班會或活動現場開抽獎網頁，卻滿屏廣告、彈窗或要求註冊登入', '貼上名單秒變乾淨投影舞台，零廣告、免帳號、不抖動版面'],
        ['擔心參與者姓名個資被上傳到不明伺服器', '名單與紀錄 100% 留在本機瀏覽器，支援下載單一離線 HTML 檔斷網照抽']
      ],
      highlights: [
        '壓克力摸彩箱概念：已抽出名單自動移出，即時顯示剩餘人數與進度',
        '缺席補抽保留原劃線紀錄且不放回籤箱，現場公信力一目了然',
        '支援單抽／連抽（1/2/3/5 位）、選填獎項、深色舞台模式與空白鍵抽獎'
      ],
      scenarios: ['公司尾牙、春酒、交換禮物大螢幕現場抽獎', '學校班會、講座、社團活動點名與抽獎', '沒有 Wi-Fi 或不方便連網的場地離線投影'],
      keywords: '大螢幕抽獎, 尾牙抽獎器, 免費無廣告抽獎, 離線隨機抽籤, 補抽, TaiOne',
      faq: ['參與者名單會被上傳到網路嗎？', '完全不會！所有名單與中獎紀錄都只存在你目前瀏覽器的本機儲存空間，不會上傳任何資料。']
    }
  },
  'chroma-daily': {
    en: {
      headline: 'A daily 5-color memory challenge scored with true CIEDE2000 color difference (Beta).',
      problem: [
        ['Simple RGB distance does not match how human eyes perceive color shifts', 'Uses true sRGB → CIELAB → CIEDE2000 (ΔE00) math with hue, saturation, and lightness tips'],
        ['Color games hide behind logins, ads, or server-side screenshot services', 'Instant play, zero ads, offline-ready, with client-side 1080×1350 PNG poster export']
      ],
      highlights: [
        'Daily deterministic 5-swatch seed (Mulberry32) shared worldwide, plus unlimited Practice Mode',
        '5-second memorize → blind mix on a touch-friendly 2D S/B pad & hue bar → dual-swatch reveal',
        'Copy spoiler-free Wordle-style results or download a museum-grade 1080×1350 PNG poster locally'
      ],
      scenarios: ['Daily 90-second warm-up for designers and artists', 'Testing color memory with friends on Threads, X, or Instagram', 'Offline color-perception practice on phones or tablets'],
      keywords: 'daily color game, color memory test, CIEDE2000, delta E, pantone game, offline color challenge, TaiOne',
      faq: ['Do I need an account to save my daily result?', 'No. Completed daily results stay strictly in your browser local storage, and you can replay or switch to Practice Mode anytime.']
    },
    'zh-TW': {
      headline: '全球同日 5 題的極簡色彩記憶挑戰，採真實 CIEDE2000 色差算分與海報匯出（Beta）。',
      problem: [
        ['一般調色遊戲只算 RGB 差距，不符合人眼真實感知', '完整實作 sRGB → D65 XYZ → CIELAB → CIEDE2000（ΔE00），並附色相／飽和／明度偏移診斷'],
        ['許多測驗要登入、看廣告或依賴後端生成分享圖', '打開 3 秒即玩、零廣告、離線單檔可用，前端直接匯出 1080×1350 PNG 海報']
      ],
      highlights: [
        'Mulberry32 日期種子讓全球玩家同日挑戰同一組 5 道經典記憶色，另設無限練習模式',
        '5 秒記憶 → 盲調（支援觸控拖曳與鍵盤方向鍵微調）→ 雙色票精準對決',
        '一鍵複製 Wordle 式不劇透戰績文字，或直接下載美術館風格 PNG 色票海報'
      ],
      scenarios: ['設計師、插畫師與攝影愛好者每天 90 秒色感暖身', '與朋友在 Threads、IG 限動比拚 ΔE 色差與毒舌評級', '通勤或離線時隨時練習色彩記憶'],
      keywords: '每日調色遊戲, 色感測試, 色彩記憶挑戰, CIEDE2000, 色差 ΔE, 色票海報, TaiOne',
      faq: ['完成每日 5 題後重整頁面會不會不見？', '不會！當日戰績只會保存在你自己的瀏覽器本機儲存空間，不上傳任何伺服器，也能隨時重新挑戰或切換練習模式。']
    }
  },
  'snap-polish': {
    en: {
      headline: 'Zero-server screenshot beautifier with irreversible pixel-level redaction and EXIF stripping (Beta).',
      problem: [
        ['Overlay blur tools leave original pixels or metadata recoverable', 'Overwrites Canvas pixels destructively via block-averaged mosaic and multi-pass downsample blur, stripping EXIF/GPS locally'],
        ['Cloud screenshot editors require logins, uploads, or paid watermarks', 'Instant 3-second workflow with Ctrl+V paste, Ctrl+C PNG copy, zero uploads, zero ads, and offline single-file support']
      ],
      highlights: [
        'True irreversible pixel mosaic and frosted blur plus red callout boxes and auto-numbering ① ② ③ step badges',
        '8 curated backgrounds (including true alpha transparency), padding/radius/shadow sliders, and optional macOS window chrome',
        'Built-in SaaS confidential demo image so you can test redacting and copying a crisp PNG immediately'
      ],
      scenarios: ['Redacting API keys, emails, and billing info before posting to Slack, Notion, or X', 'Framing technical documentation and changelog screenshots with numbered steps', 'Stripping camera EXIF and GPS coordinates privately inside your browser'],
      keywords: 'screenshot beautifier, pixel redaction, mosaic blur, strip exif online, macos frame, offline screenshot editor, TaiOne',
      faq: ['Are my screenshots uploaded to any server?', 'No. All image loading, EXIF stripping, pixel redaction, and PNG export run 100% locally inside your browser.']
    },
    'zh-TW': {
      headline: '零伺服器、3 秒上手的截圖美化與防還原真像素打碼工作站，自動剝離 EXIF/GPS（Beta）。',
      problem: [
        ['一般遮罩或 CSS 模糊打碼容易被還原，甚至洩漏原圖中繼資料', '採 Canvas 區塊均值馬賽克與雙次降採樣模糊直接覆寫底層像素，匯入匯出皆自動剝離 EXIF / GPS'],
        ['線上截圖美化工具常要求登入、上傳雲端或強制加浮水印', '開箱即用支援 Ctrl+V 貼上、Ctrl+C 複製 PNG，全程本機處理、零廣告且可下載離線單檔']
      ],
      highlights: [
        '防還原真像素馬賽克與毛玻璃模糊，搭配聚光紅框與 ① ② ③ 自動遞增步驟徽章，誤刪可一鍵復原',
        '8 組精選漸層背景（含真正 Alpha 透明 PNG）、留白／圓角／陰影滑桿與可編輯 macOS 視窗標題列',
        '內建虛構 SaaS 機密範例圖，打開網頁不用找圖就能立即體驗塗碼美化閉環'
      ],
      scenarios: ['貼到 Slack、Notion、GitHub 或社群前快速塗掉 API Key、信箱與帳單資料', '製作教學文章與產品更新截圖，加上 ① ② ③ 步驟徽章與極光外框', '在本機端安全剝離照片與截圖的 EXIF / GPS 定位資訊'],
      keywords: '截圖美化, 防還原打碼, 馬賽克工具, 模糊打碼, EXIF 清除, macOS 外框, 離線截圖工具, TaiOne',
      faq: ['截圖會被上傳到任何伺服器嗎？', '完全不會！載入、EXIF 淨化、真像素打碼與 PNG 匯出皆 100% 在你的瀏覽器本機完成，也不會存進 localStorage。']
    }
  },
  'trip-tax': {
    en: {
      headline: 'No-signup travel expense splitter with tax-free refund math, card cashback, and minimal transfers (Beta).',
      problem: [
        ['Split-bill apps ignore tax-free refunds and overseas credit card fees or cashback', 'Backs out tax-inclusive prices (÷1.10 / ÷1.08) and applies card fee vs cashback to show the true net TWD cost'],
        ['Cloud travel ledgers force logins or overwrite edits when friends open shared links', 'Zero sign-up, local-first storage, and #share= URL fragment snapshots that open strictly read-only']
      ],
      highlights: [
        'Preloaded Tokyo 5-Day sample trip so you can experience settlement in 3 seconds',
        'Don Quijote ¥5,500 tax-free radar with quick-add items and one-tap transfer into the expense form',
        'Greedy minimal-transfer algorithm with ±1 TWD rounding drift absorption, LINE export, and 18 languages'
      ],
      scenarios: ['Splitting group expenses and drugstore hauls on Japan, Korea, Europe, or US trips', 'Checking whether a Don Quijote basket has reached the ¥5,500 tax-free threshold', 'Sharing a read-only settlement summary in a LINE group chat without forcing sign-ups'],
      keywords: 'travel expense splitter, tax-free calculator, Japan ¥5500 tax free, card cashback calculator, minimal transfers, LINE settlement, TaiOne',
      faq: ['Do my friends need to sign up to view the settlement?', 'No. Copy the formatted LINE settlement message or send the #share= read-only snapshot link—no account or server required.']
    },
    'zh-TW': {
      headline: '免註冊旅遊分帳 × 退稅刷卡實價計算機，一鍵算出真實台幣淨價與最少轉帳（Beta）。',
      problem: [
        ['一般分帳 App 算不出藥妝退稅與海外刷卡手續費／回饋抵銷', '採含稅價回推（一般 ÷1.10、食品 ÷1.08）並套用刷卡淨回饋，即時拆解真實台幣淨價'],
        ['雲端帳本常要註冊登入，多人同時編輯連結還容易互相覆蓋', '零註冊本機保存，分享網址採 #share= 唯讀快照模式，點開即看絕不覆蓋衝突']
      ],
      highlights: [
        '開箱預載「東京 5 日自由行」範例帳本，3 秒立即體驗完整分帳與結算',
        '唐吉訶德 ¥5,500 退稅湊單雷達，達標轉綠燈並可一鍵整車帶入記帳',
        '貪婪最小現金流演算法自動吸收 ±1 元尾差，支援動態 2–10 人、LINE 結帳文與離線單檔'
      ],
      scenarios: ['日韓歐美自由行與好友一起分攤藥妝退稅、餐飲與車票費用', '在唐吉訶德或藥妝店結帳前快速湊滿 ¥5,500 免稅門檻', '旅行最後一天一鍵貼出 LINE 群組結帳清單與唯讀快照連結'],
      keywords: '旅遊分帳, 免註冊分帳, 日本退稅計算機, 唐吉訶德 5500, 海外刷卡回饋, 最少轉帳結算, LINE 分帳, TaiOne',
      faq: ['旅伴需要註冊帳號才能看結算嗎？', '完全不用！直接複製 LINE 結帳文字或傳送 #share= 唯讀快照網址即可開啟檢視，不經過任何雲端伺服器。']
    }
  },
  'sign-local': {
    en: {
      headline: '100% local offline PDF signing and photo-to-transparent stamp maker — zero uploads, instant PNG & PDF export (Beta).',
      problem: [
        ['Online PDF signers upload sensitive contracts and IDs to cloud servers', 'Runs entirely inside your browser via self-hosted pdf.js and Canvas with zero uploads or sign-ups'],
        ['Photos of red stamps on paper leave ugly gray shadows over contract lines', 'Redness-dominance pixel filter (R − max(G, B)) strips shadows and paper gray for crisp translucent ink']
      ],
      highlights: [
        'Smooth Bezier handwritten signature pad with black, blue, and stamp-red ink',
        'Live photo-to-transparent stamp studio with 90° rotation, grid verification, and blue/dark ink mode',
        'Multi-page PDF signing, one-click date & checkmark, saved stamps tray, and direct zero-dependency PDF/PNG export'
      ],
      scenarios: ['Signing freelance service agreements, NDAs, and invoices without uploading private files', 'Turning a stamped paper seal photo into a reusable transparent red stamp in seconds', 'Checking consent boxes and stamping today’s date on mobile or desktop offline'],
      keywords: 'local pdf signer, offline pdf signature, photo to transparent stamp, remove white background stamp, red seal extractor, TaiOne',
      faq: ['Are my PDFs or stamps ever uploaded to a server?', 'Never. PDF rendering, signature drawing, stamp background removal, and PNG/PDF export run 100% locally inside your browser.']
    },
    'zh-TW': {
      headline: '100% 本機離線 PDF 簽名＋拍照秒變透明紅章，合約零上傳立刻匯出（Beta）。',
      problem: [
        ['線上 PDF 簽名網站需要把敏感合約與印鑑上傳到雲端伺服器', '全程透過本機託管 pdf.js 與 Canvas 運算，免註冊、零上傳、斷網也能簽'],
        ['白紙印章拍照常有手影與紙張暗角，貼到合約格線上出現醜醜灰塊', '採用紅色主導度去背演算法（R − max(G, B)），抗陰影濾除灰底只留銳利半透明印泥']
      ],
      highlights: [
        '平滑貝茲曲線手寫簽名板，支援墨黑／藍墨／印泥紅與三段筆寬及自動透明裁邊',
        '內建含陰影白紙紅章範例、90° 旋轉、藍／黑章去背模式與即時格線驗證',
        '多頁 PDF 獨立記錄簽章位置、一鍵日期與勾選 ✓、本機簽章庫，並直接匯出標準 PDF / 高解析 PNG'
      ],
      scenarios: ['自由工作者與中小企業本機簽署勞務報酬單、保密條款與報價合約', '將實體公司章／個人章拍照 3 秒轉成可重複使用的透明紅印', '手機或平板離線幫文件打勾、壓今日日期並立刻匯出 PDF 寄送'],
      keywords: '本機 PDF 簽名, 離線簽名, 拍照透明印章, 印章去背, 紅章去背, 勞務報酬單簽章, 免費合約簽署, TaiOne',
      faq: ['合約 PDF 或印章照片會上傳到任何伺服器嗎？', '完全不會！所有解析、去背、合成與 PDF/PNG 匯出皆 100% 在你的瀏覽器本機端完成。']
    }
  },
  'sync-check': {
    en: {
      headline: 'Serverless URL telepathy spectrum quiz — pack 5 answers into a tiny link and export a 9:16 IG Story card (Beta).',
      problem: [
        ['Bestie and couple quizzes force logins, ads, and clunky 20-question forms', 'Bit-packs 5 continuous 0–100 spectrum answers into a tiny URL hash (#s=...) with zero backend'],
        ['Multiple-choice quizzes lack the hilarious "almost guessed it" tension', 'Overlapping spectrum bars pinpoint your best hit and biggest wreck with playful roasts and instant counter-quiz']
      ],
      highlights: [
        '35-bit Base64URL compression creates ultra-short shareable links (around 15–25 characters)',
        '3 built-in spicy packs (Couple, Bestie, Foodie) plus inline editing for custom questions',
        'Local 1080×1920 9:16 IG Story PNG export, copyable score recap, and one-tap role-swap counter-quiz'
      ],
      scenarios: ['Testing how well a partner or bestie really knows you over chat', 'Party icebreakers with instant overlapping spectrum reveals', 'Sharing dramatic 9:16 sync cards straight to Instagram Stories'],
      keywords: 'telepathy quiz, spectrum quiz, url hash quiz, bestie quiz, couple quiz, ig story card, serverless quiz, TaiOne',
      faq: ['Are my quiz answers or nickname uploaded anywhere?', 'Never. Everything is encoded strictly inside the URL fragment (#) and stays completely inside your browser.']
    },
    'zh-TW': {
      headline: '零後端 URL 心電感應光譜考卷——5 題答案壓進超短連結，30 秒揭曉默契並匯出 9:16 限動圖卡（Beta）。',
      problem: [
        ['網路默契測驗常要註冊、看一堆廣告，還得填完 20 題冗長選擇題', '把 5 題 0–100 光譜答案位元壓縮成超短網址片段（#s=...），免登入、零伺服器'],
        ['傳統四選一少了「差一點就猜中」的戲劇張力', '揭曉頁直接疊出雙色光譜對比與毒舌最準／最翻車評語，還能一鍵反殺出題']
      ],
      highlights: [
        '35-bit 位元壓縮成 6 碼 Base64URL，貼進 LINE / IG 不折行不破版；自訂題目自動改用 #c=',
        '內建情侶、閨蜜、吃貨 3 套高梗題包＋單題 ✏️ 即時自訂＋「化身好友 B 試玩」閉環',
        '純本機 Canvas 繪製 1080×1920 9:16 IG 限動 PNG 圖卡，支援 Safari 長按儲存與一鍵反殺換角色'
      ],
      scenarios: ['丟給另一半或死黨測試到底是靈魂伴侶還是塑料友情', '聚會破冰輪流盲猜彼此的奇葩生活怪癖', '匯出高對比深色 9:16 默契對比圖卡直發 IG 限動'],
      keywords: '心電感應, 默契測驗, 光譜考卷, 情侶測驗, 閨蜜測驗, IG 限動圖卡, 零後端測驗, TaiOne',
      faq: ['考卷答案或暱稱會上傳到任何伺服器嗎？', '完全不會！答案只壓縮在網址片段（#）中，不會傳送給伺服器也不會納入瀏覽統計。']
    }
  },
  amazons: {
    en: {
      headline: 'Calm, minimal Game of the Amazons with 10×10, 8×8, and 6×6 boards, optional Pie Rule, 6-level territory AI, study mode, endgame setup, and P2P.',
      problem: [
        ['Most Amazons apps lack balanced opening variants, endgame tools, or accurate territory evaluation', 'Supports 10×10 (4v4), 8×8 (4v4), and 6×6 (2v2) boards with optional Pie Rule swap, study puzzles, and interactive endgame setup'],
        ['Shallow demo AIs miss trapping tactics and give inconsistent win rates', 'Pure JavaScript engine with bidirectional Queen/King territory potential, exact separated-endgame move counting, PVS Alpha-Beta, and L1–L6 monotonic calibration']
      ],
      highlights: [
        'Full two-step play (move queen, shoot arrow—including back onto the starting square) with zero draws',
        'Calibrated L1–L6 AI, opponentLevel-adjusted evaluation, scrollable interactive move log, and .txt/code import & export',
        'Zero-server WebRTC P2P multiplayer with 4-digit room codes, QR scan, up to 8 spectators, and 18-language offline HTML support'
      ],
      scenarios: ['Playing relaxed or deep strategic territory battles solo against calibrated AI levels', 'Solving trapping puzzles or sharing custom endgame links with friends via QR code', 'Running pass-and-play or online 4-digit room matches on phones, tablets, and desktops'],
      keywords: 'Game of the Amazons, Amazons board game, territory strategy game, Pie Rule, endgame setup, offline board game, P2P, TaiOne',
      faq: ['Can an Amazon shoot an arrow back to the square it just moved from?', 'Yes. Once a queen leaves its starting square, that square immediately becomes empty and may be crossed or blocked by its own arrow.']
    },
    'zh-TW': {
      headline: '極簡離線亞馬遜棋——支援 10×10／8×8／6×6 棋盤、選用首手交換平衡、L1–L6 領地 AI、名局打譜、擺殘局與 P2P 連線對戰。',
      problem: [
        ['多數亞馬遜棋網頁缺乏完整殘局工具、打譜題庫與公平開局平衡', '預設標準 10×10（4v4），並支援 8×8、6×6 切換、選用首手交換平衡（Pie Rule）、題庫打譜與自由擺殘局'],
        ['一般示範型 AI 容易漏算圍殺且勝率評估失真', '純 JS 內建雙向 Queen/King 領地勢能、分離領地精確算步、PVS Alpha-Beta 與 Zobrist TT，L1–L6 皆通過單調分級校準']
      ],
      highlights: [
        '完整實作兩段操作（皇后直線移動＋射箭封鎖，允許射回原位），絕無和局、困斃即負',
        '可捲動互動棋譜、依對手實力換算勝率（opponentLevel）、盤面碼 AMZ 匯出／貼上匯入與二人電腦輔助',
        '免伺服器 WebRTC P2P 四碼開房＋QR 掃碼＋最多 8 人唯讀觀戰，支援 18 語系與單檔離線版'
      ],
      scenarios: ['通勤或休息時單人挑戰 L1–L6 分級領地 AI', '在名局打譜與圍殺題庫練習封口技巧，或擺殘局產生 QR 碼分享給棋友', '同機雙人或線上 4 碼開房對戰，隨時透過悔棋與評估檢討走法'],
      keywords: '亞馬遜棋, Game of the Amazons, 領地策略棋, 首手交換平衡, Pie Rule, 擺殘局, 名局打譜, P2P 對戰, 離線桌遊, TaiOne',
      faq: ['皇后移動後可以把箭射回剛離開的原位嗎？', '可以！皇后離開後原位立刻視為空格，本回合射箭可以穿過或直接封鎖剛離開的原位。']
    }
  },
  'flash-deck': {
    en: {
      headline: 'A minimalist, paywall-free flashcard box you can open in one second and build in three.',
      problem: [
        ['Flashcard apps lock quizzes, match games, and spaced repetition behind monthly subscriptions', '100% free with zero ads, zero paywalls, and no account required'],
        ['Adding cards one by one through bloated forms feels exhausting', 'Paste any comma, Tab, or colon separated list to build a deck immediately']
      ],
      highlights: [
        'Smooth 3D card flipping with simplified SM-2 scheduling (Again 1m / Good 1d / Easy 4d)',
        'Unlimited 4-Choice Quiz with combo tracking and timed Pair Match elimination game',
        'Native Web Speech pronunciation, JSON backup/restore, and zero-backend #deck= link sharing'
      ],
      scenarios: ['TOEIC, TOEFL, JLPT, or daily vocabulary drills on a commute', 'Turning class notes into a quiz deck in 3 seconds', 'Sharing study decks with classmates via a single link without servers'],
      keywords: 'free flashcard app, no paywall quizlet alternative, offline flashcards, SM-2 spaced repetition, 3D flip cards, pair match, TaiOne',
      faq: ['Do I need an account or subscription to use quizzes and pair match?', 'Never. Every study mode, unlimited card creation, voice pronunciation, JSON backup, and link sharing are 100% free and stay locally in your browser.']
    },
    'zh-TW': {
      headline: '免註冊、無付費牆的極簡記憶閃卡盒——點開 1 秒開刷、貼上文字 3 秒建牌組。',
      problem: [
        ['背單字 App 把測驗、配對遊戲與記憶曲線通通鎖在付費訂閱牆後面', '100% 免費、零廣告、無登入牆，三大刷題模式無限制一鍵切換'],
        ['傳統逐卡填表單建卡太耗時，複雜的間隔重複參數也讓人卻步', '貼上逗號／Tab／冒號分隔的多行文字就能秒建牌組，內建直覺三鍵 SM-2']
      ],
      highlights: [
        '擬真 3D 翻卡與簡化版 SM-2 三鍵排程（忘記 1 分鐘／模糊 1 天／熟練 4 天）',
        '無限制四選一測驗（即時連擊與正確率）與計時配對消消樂',
        '瀏覽器原生語音朗讀、一鍵 JSON 備份還原與免後端 #deck= 分享連結'
      ],
      scenarios: ['通勤時複習多益／托福高頻單字或日本旅遊短句', '上課筆記直接複製貼上，3 秒變成考前四選一測驗', '透過一條連結直接把整副單字牌組分享給同學'],
      keywords: '免費記憶閃卡, 無付費牆 Quizlet 替代, 離線單字卡, SM-2 間隔重複, 3D 翻卡, 配對消消樂, 四選一測驗, TaiOne',
      faq: ['需要註冊帳號或付費才能使用測驗和配對模式嗎？', '完全不用！所有刷題模式、無限建卡、語音朗讀、JSON 備份與連結分享全部免費，且資料只存在你的裝置上。']
    }
  },
  'finger-roulette': {
    en: {
      headline: 'A multi-touch neon party picker that decides who pays, drinks, or joins which team in 3 seconds.',
      problem: [
        ['Group decisions at dinner or game night drag on forever or require downloading an ad-filled app', 'Open one link, put 2–5 fingers on the screen, and lock in a fair result in 3 seconds with zero ads'],
        ['Most finger-picker tools break silently on desktop or when a 6th finger touches an iPhone', 'Clearly shows the 5-finger iPhone hardware cap and includes desktop mouse simulation plus a 1-click 4-player demo']
      ],
      highlights: [
        'True multi-touch (up to 5 fingers) with Pick 1, Pick 2, and 2 Teams modes backed by crypto.getRandomValues()',
        'Accelerating 3-second heartbeat drum and explosion chord synthesized locally with Web Audio — zero MP3 downloads',
        '4 instant party topics (Who Pays?, Who Drinks?, Truth or Dare, Who Gets Food?), 18 languages, and 100% offline HTML'
      ],
      scenarios: ['Deciding who pays the bill or grabs takeout in seconds', 'Picking players for Truth or Dare or drinking games', 'Splitting friends into Cyan vs. Pink teams at board-game nights'],
      keywords: 'finger roulette, multi-touch finger picker, who pays app, party picker, random team splitter, offline party game, TaiOne',
      faq: ['Why is the limit 5 fingers?', 'iPhone displays and iOS Safari support up to 5 simultaneous touch points. Finger Roulette shows this cap openly and alerts gently on a 6th touch instead of failing silently.']
    },
    'zh-TW': {
      headline: '打開網址把手機放桌中央——2～5 人同時壓上螢幕，3 秒霓虹心跳鎖定誰買單、誰喝酒或自動分隊（Beta）。',
      problem: [
        ['聚餐、酒吧、桌遊要決定誰買單或怎麼分隊，還要下載塞滿廣告的 App', '免安裝零廣告，2～5 人手指壓上螢幕 3 秒內公平揭曉'],
        ['一般多指抽籤網頁在電腦不能試玩，iPhone 超過 5 指還會靜默失效', '常駐揭露 iPhone 5 指硬體上限，第 6 指溫柔提醒，電腦版支援滑鼠點擊與一鍵模擬 4 人']
      ],
      highlights: [
        '真多指觸控支援抽 1 人、抽 2 人與自動分 2 隊（藍粉霓虹光束串聯），採無偏差亂數洗牌',
        '3 秒加速心跳低音鼓點與鎖定爆裂和弦皆由 Web Audio 即時合成，零外部音檔、100% 離線',
        '內建 4 大聚會主題大字標題（誰買單／誰喝這杯／真心話大冒險／誰去拿外送）與 18 國語言'
      ],
      scenarios: ['聚餐結帳 3 秒決定誰買單或誰去拿外送', '酒吧破冰與真心話大冒險快速鎖定天選之人', '桌遊之夜把朋友隨機分成藍隊 vs 粉隊'],
      keywords: '指尖命運輪盤, 多指抽籤, 誰買單, 喝酒遊戲, 聚會破冰, 隨機分隊, 離線小遊戲, TaiOne',
      faq: ['為什麼最多支援 5 根手指？', 'iPhone 螢幕與 iOS Safari 的硬體上限為 5 點同時觸控。為了跨裝置一致體驗並避免靜默失效，工具會明確標示 5 指上限並在超過時提示。']
    }
  },
  'pdf-forge': {
    en: {
      headline: 'Zero-upload local PDF workbench — merge, reorder, rotate, extract, number, and watermark PDFs offline (Beta).',
      problem: [
        ['Online PDF sites force you to upload sensitive contracts, payslips, and ID scans to unknown servers', 'Powered by self-hosted pdf-lib and PDF.js strictly in browser memory — 0 KB uploaded, works in airplane mode'],
        ['Free tiers impose strict file caps, pop-up ads, and lossy rasterizing that breaks selectable text', 'Copies imported PDF pages losslessly with vector text & links intact, plus crisp CJK watermark stamps with no huge font downloads']
      ],
      highlights: [
        'Drag cards (or tap ‹ › on mobile) to reorder across multiple PDFs and JPG/PNG/WebP images',
        'Single-page or batch 90° rotation, Undo safety net (20 steps / Ctrl+Z), and one-click extract of selected pages',
        'Live rotation-aware page numbers, diagonal ASCII/CJK watermarks, and standalone offline HTML with PDF engines embedded'
      ],
      scenarios: ['Combining proposals and quotation annexes before sending to clients', 'Extracting only signed pages or removing internal memo pages locally', 'Bundling receipt photos and ID scans into a watermarked PDF offline'],
      keywords: 'local pdf merger, offline pdf organizer, zero upload pdf workbench, split pdf extract pages, watermark pdf browser, image to pdf, TaiOne',
      faq: ['Do my PDFs ever leave my computer or phone?', 'Never. Parsing, thumbnails, reordering, rotation, numbering, watermarking, and PDF export run 100% locally in browser memory.']
    },
    'zh-TW': {
      headline: '100% 本機零上傳 PDF 工作台——無損合併、拖曳重排、旋轉、抽頁拆分、加頁碼與斜向浮水印（Beta）。',
      problem: [
        ['線上 PDF 網站需要將合約、薪資單、身分證件等敏感檔案上傳到雲端伺服器', '全程透過本機內建 pdf-lib 與 PDF.js 於瀏覽器記憶體運算，0 KB 上傳、飛航模式照常運作'],
        ['免費版常有頁數限制、彈窗廣告，或轉成圖片導致文字無法選取', '原 PDF 頁面採向量無損複製保留文字與連結，中文浮水印採高解析透明圖章免下載龐大字型']
      ],
      highlights: [
        '多檔拖曳重排（手機內建 ‹ › 鍵調序），並支援 JPG / PNG / WebP 圖片直接轉 A4 頁',
        '單頁與批次旋轉 90°、刪除附 20 步復原（Ctrl/⌘+Z），一鍵僅匯出勾選頁拆分',
        '旋轉感知底端頁碼、即時斜向防盜浮水印，另可下載內嵌雙引擎的離線單檔 HTML'
      ],
      scenarios: ['合併提案簡報與報價附件後直接寄送客戶', '抽出特定簽核頁或移除內部備註頁，敏感文件絕不外流', '將報帳收據與證件照片本機轉成含浮水印的 PDF'],
      keywords: '本機 PDF 合併, 離線 PDF 整理, 零上傳 PDF, PDF 拆分抽頁, PDF 浮水印, PDF 加頁碼, 圖片轉 PDF, TaiOne',
      faq: ['匯入的 PDF 或圖片會上傳到伺服器嗎？', '完全不會！所有解析、縮圖渲染、重排、旋轉、浮水印與匯出皆在瀏覽器本機記憶體完成。']
    }
  },
  'film-carousel': {
    en: {
      headline: '100% browser-local EXIF archival film frame studio and seamless IG 4:5 carousel slicer (Beta).',
      problem: [
        ['Instagram crops wide-angle shots and manual EXIF white frames take too long to design one by one', 'Four curated darkroom frames and 2-/3-slide seamless IG 4:5 canvases render instantly right in the browser'],
        ['Web framing apps require logins, compress originals, or upload raw photos to third-party servers', 'Auto-reads JPEG APP1 EXIF locally, omits GPS from frames, strips metadata on Canvas export, and outputs lossless PNGs']
      ],
      highlights: [
        'Preloaded with 3 procedural wide-angle film sample scenes so you can explore every style in 0 seconds',
        'Auto-parses JPEG camera model, focal length, aperture, shutter, and ISO locally with live editing',
        'Direct canvas horizontal drag panning plus a realistic scroll-snap IG phone swipe simulator before export'
      ],
      scenarios: ['Framing Fujifilm, Leica, or Ricoh travel photos with clean archival typography', 'Slicing wide landscapes into seamless 1080×1350 Instagram carousel posts', 'Previewing cut boundaries so faces never land on slide seams'],
      keywords: 'EXIF frame generator, film frame photo border, Leica white frame, Instagram seamless carousel slicer, 4:5 panorama splitter, offline photo framing, TaiOne',
      faq: ['Are my uploaded photos sent to a server?', 'Never. Decoding, EXIF parsing, framing, slicing, and PNG export run 100% locally in your browser. GPS coordinates are never printed onto frames.']
    },
    'zh-TW': {
      headline: '100% 瀏覽器本地運算的 EXIF 膠片展覽相框與 IG 4:5 無縫跨頁輪播切片工作台（Beta）。',
      problem: [
        ['橫幅大片發上 IG 容易被裁切壓縮，逐張手做 EXIF 白框又太耗時間', '內建 4 款高質感展覽相框與 2 頁／3 頁無縫 4:5 切片畫布，一鍵即時排版預覽'],
        ['修圖 App 常需登入訂閱、壓縮畫質，或把原圖上傳到外部伺服器', '純前端自動讀取 JPEG EXIF（絕不印出 GPS），Canvas 重繪剝離原中繼資料並匯出無損 PNG']
      ],
      highlights: [
        '開箱預載 3 張程序生成日系寬幅範例圖，0 秒點開即可試玩所有相框與滑動效果',
        '支援點擊上傳、拖曳與貼上（Ctrl+V / ⌘V）照片，本機自動帶入相機、焦段、光圈、快門與 ISO',
        '畫布直接左右拖曳避開人物壓線，內建模擬 IG 手機左右滑動預覽與單張／批次 PNG 匯出'
      ],
      scenarios: ['為富士、徠卡、理光等街拍旅遊照加上極簡展覽白框與 EXIF', '將寬幅風景照切成 2 頁或 3 頁 1080×1350 無縫輪播貼文', '匯出前直接在手機模擬框驗收跨頁銜接手感'],
      keywords: 'EXIF 相框, 膠片相框, 徠卡白框, IG 無縫輪播切片, 4:5 跨頁切圖, 攝影排版工具, 免費免上傳, TaiOne',
      faq: ['上傳的照片會被送到伺服器嗎？', '完全不會。照片解碼、EXIF 讀取、套框切片與 PNG 匯出全程在你的瀏覽器本地完成，預設也不會印出 GPS 座標。']
    }
  },
  'print-sheet': {
    en: {
      headline: 'Zero-upload 1:1 A4 & 4×6 layout sheet for ID cards, receipts, and passport photos with watermark and PDF export.',
      problem: [
        ['Aligning front and back of an ID card or multiple receipts to exact 1:1 A4 size on a phone is frustrating, and free web tools upload sensitive IDs to servers', 'Runs 100% locally in your browser with true millimeter slots (85.6×54 mm) and outputs a 300 DPI print-ready PDF directly'],
        ['Printing 2-inch passport photos at kiosks costs a lot when you only need a single 4×6 sheet', 'Upload 1 portrait to automatically tile 8 standard 35×45 mm photos onto a 4×6 sheet ready for convenience-store printing']
      ],
      highlights: [
        '4 physical-scale templates: ID Front & Back, ID + Passbook, 4 Receipts, and 4×6 8-up ID Photos',
        'One-tap diagonal anti-misuse watermark with quick presets and crisp B&W Photocopy mode',
        'Zero external libraries, zero uploads—photos stay in memory only and clear automatically on reload'
      ],
      scenarios: ['Printing front/back ID cards and bankbook covers for insurance, banking, or visa applications', 'Combining 4 expense receipts onto one A4 PDF for reimbursement', 'Tiling 8 standard 2-inch photos on a 4×6 sheet for low-cost convenience-store photo printing'],
      keywords: 'ID card A4 layout, print ID front and back 1:1, receipt A4 collage PDF, 4x6 passport photo sheet, offline watermark PDF, zero upload ID print, TaiOne',
      faq: ['Are my ID card or receipt photos uploaded or saved anywhere?', 'Never. All layout, watermarking, and PDF generation run strictly inside your browser memory and vanish as soon as you reload or close the page.']
    },
    'zh-TW': {
      headline: '本機零上傳！證件與收據 1:1 排進 A4／4×6，一鍵加浮水印出超商可印 PDF。',
      problem: [
        ['辦保險、開戶或報帳要把身分證正反面與收據排成 A4 1:1 實尺寸，手機超難對齊，又不敢把證件上傳到免費網站', '全程在瀏覽器本機運算、照片絕不上傳，內建精準公釐虛線框，直接輸出 300 DPI 超商可印 PDF'],
        ['拍大頭照或補印 2 吋照很花錢，自己排 4×6 相紙又常比例跑掉', '放入 1 張大頭照就自動排滿 8 張標準 2 吋（35×45 mm）於 4×6 相紙，去超商 6 元就能印']
      ],
      highlights: [
        '內建 4 組物理實尺寸版型：證件正反、證件＋存摺、收據 4 格、大頭照 4×6（8 張自動拼版）',
        '一鍵開啟斜紋防盜浮水印（附常用快速晶片）與黑白影印風，超商印黑白更清楚省錢',
        '零外部相依、零上傳；照片只存記憶體、重整或關頁自動清空，完整支援 18 語系與單檔離線版'
      ],
      scenarios: ['辦理開戶、簽證、保險理賠時印製 1:1 身分證正反面與存摺封面', '公司報帳把 2～4 張發票收據拼進同一張 A4 PDF 省列印費', '把大頭照排滿 4×6 相紙拿去 7-11 ibon／全家 FamiPort 省錢列印'],
      keywords: '證件排版 A4, 身分證正反面列印, 1:1 實尺寸影印, 證件防盜浮水印, 收據拼頁 PDF, 4x6 大頭照排版, 超商列印, 零上傳, TaiOne',
      faq: ['放入的證件照或收據會上傳到雲端或留在手機快取嗎？', '完全不會！所有排版、浮水印與 PDF 編碼都在本機記憶體完成，重新整理或關閉網頁後照片就會自動清空。']
    }
  },
  'word-guess-daily': {
    en: {
      headline: 'A clean, ad-free 5-letter English word game with global Daily puzzles, unlimited Practice, and offline play.',
      problem: [
        ['Ads, pop-ups, and paywalls interrupt a quick daily word game', 'Zero ads, zero login walls — open and guess your first word in one second'],
        ['Running out of puzzles after one daily word', 'Switch anytime to unlimited Practice mode with its own stats and streak curve']
      ],
      highlights: [
        'Deterministic global Daily puzzle (with countdown) plus unlimited Practice mode avoiding recent repeats',
        'Built-in offline dictionary of 2,236 everyday answers and 3,594 valid guesses, accurate duplicate-letter evaluation, and optional Hard Mode',
        'High-contrast colorblind mode (orange/blue), 30-game SVG streak curve, and spoiler-free emoji grid sharing'
      ],
      scenarios: ['A focused 2-minute daily English vocabulary warm-up', 'Commuting or flying offline with unlimited Practice rounds', 'Sharing spoiler-free emoji results with friends without sign-up'],
      keywords: 'word guess daily, wordle alternative, free 5 letter word game, ad-free word puzzle, offline word game, unlimited practice, TaiOne',
      faq: ['Does Word Guess Daily work offline and save my streak?', 'Yes. The entire 3,500+ word dictionary runs locally in your browser with zero ads, saves both Daily and Practice streaks on your device, and can be downloaded as a single offline HTML file.']
    },
    'zh-TW': {
      headline: '零廣告、無訂閱牆的經典 5 字母英文猜詞：全球同題每日挑戰 × 無限練習，斷網也能玩。',
      problem: [
        ['想輕鬆玩一局猜詞卻滿屏廣告、註冊牆與彈窗', '零廣告、免登入，打開 1 秒就能直接輸入猜詞'],
        ['每天只玩一題不夠過癮，或想單純練單字手感', '隨時切換「無限練習」模式，獨立保存統計與連勝曲線']
      ],
      highlights: [
        '全球同日同題「每日挑戰」（附下一題倒數）＋避開近期重複題目的「無限練習」雙模式',
        '內建 2,236 個精選答案詞與 3,594 個有效猜測詞、精準雙階段重複字母判定與可選困難模式',
        '高對比色盲模式（橘／藍）、近 30 局 SVG 連勝曲線與一鍵複製不劇透彩色方塊 Emoji 戰績'
      ],
      scenarios: ['每天通勤 2 分鐘輕鬆暖身練英文單字手感', '搭機或離線時打開無限練習連續闖關', '一鍵複製不劇透 Emoji 戰績分享給朋友挑戰'],
      keywords: '每日五字猜詞, 猜單字遊戲, Wordle 替代, 免費英文猜詞, 無限練習, 無廣告, 離線單檔, TaiOne',
      faq: ['離線也能玩並保存連勝紀錄嗎？', '可以！完整 3,500+ 詞庫與雙模式進度全在本機運作，支援加入主畫面與下載單一離線 HTML 檔，完全零廣告零上傳。']
    }
  },
  'fire-planner': {
    en: {
      headline: '100% private local Monte Carlo retirement planning — 1,000 trials with crash-timing stress tests and Lean/Regular/Fat/Coast FIRE milestones.',
      problem: [
        ['Serious retirement simulators lock features behind $100+/yr subscriptions and require uploading household net worth', 'Runs 100% locally in your browser — free, zero sign-up, zero ads, and zero uploads'],
        ['Simple compound calculators hide sequence-of-returns risk from early bear markets', 'Simulates 1,000 randomized lognormal paths with an optional early-bear (−25%, −15%) stress test right at retirement']
      ],
      highlights: [
        'Interactive HiDPI P10/P25–P75/P50/P90 wealth fan chart with hover/touch age inspection and crisp PNG export',
        'Side-by-side Lean / Regular / Fat / Coast FIRE targets with progress bars, estimated ages, and hit probabilities',
        'Multi-currency support (TWD, USD, EUR, JPY), Today\'s $ vs Nominal toggle, copyable percentile table, and #fragment URL sharing'
      ],
      scenarios: ['Stress-testing a target retirement age against an early-retirement market downturn', 'Checking whether you have already reached Coast FIRE so compounding takes over', 'Sharing a private scenario link where numbers stay inside the URL #fragment'],
      keywords: 'FIRE Planner, Monte Carlo retirement simulator, ProjectionLab alternative, free offline FIRE calculator, Coast FIRE, Lean FIRE, Fat FIRE, 4% rule, TaiOne',
      faq: ['Are my household assets and spending figures uploaded to a server?', 'Never. Every Monte Carlo simulation executes 100% locally in your browser and saves only on your device. Share links store parameters strictly in the URL #fragment, which browsers never send to servers.']
    },
    'zh-TW': {
      headline: '100% 本機隱私的財務自由蒙地卡羅模擬器：1,000 次隨機路徑、初期股災順序風險測試與四大 FIRE 達標對照。',
      problem: [
        ['專業退休模擬器動輒年費破百美金，還得把家庭資產明細上傳雲端', '免註冊、零廣告、零上傳，所有家庭財務數字 100% 留在本機瀏覽器'],
        ['一般複利試算表看不見「剛退休就遇上股災」的致命順序風險', '即時執行 1,000 次對數常態隨機模擬，內建退休初期連續熊市（−25%, −15%）壓力測試']
      ],
      highlights: [
        '互動式 HiDPI P10/P25–P75/P50/P90 資產扇形曲線（支援滑鼠／觸控檢視任一年齡與匯出 PNG 圖表）',
        '一次比較 Lean / Regular / Fat / Coast 四大 FIRE 目標金額、預估年齡、進度條與達標路徑機率',
        '支援 TWD/USD/EUR/JPY（萬／億直覺顯示）、實質購買力／名目切換、可複製數據表與 # 片段隱私分享連結'
      ],
      scenarios: ['壓力測試預計退休年齡遇到早期熊市時的資產存活機率', '試算目前是否已達成 Coast FIRE、從此不必再硬存也能靠複利退休', '透過網址 # 片段分享試算情境，絕不經過第三方伺服器'],
      keywords: '財務自由模擬器, FIRE 計算機, 蒙地卡羅模擬, 4%法則, 順序風險, Coast FIRE, Lean FIRE, Fat FIRE, 免費離線退休規劃, TaiOne',
      faq: ['我的資產與月支出會上傳到任何伺服器嗎？', '完全不會！1,000 次蒙地卡羅模擬全數在本機瀏覽器完成，設定僅存於你的裝置；分享連結也只將參數編入網址 # 片段，瀏覽器不會將其傳送給伺服器。']
    }
  }
,
  'texas-holdem': {
    en: {
      headline: 'Casual virtual-chip Texas Hold’em (2–6 players): NL/FL/PL/Short Deck 6+, exact side pots, Lv.1–6 calibrated AI, equity eval, and zero-trust Mental Poker P2P.',
      problem: [
        ['Most poker apps push real-money deposits, ads, or unverified server-side shuffling', '100% virtual chips with free one-click rebuy and zero-trust commutative SRA Mental Poker shuffling'],
        ['Side-pot splits, incomplete raises, and pot odds are hard to practice cleanly offline', 'Exact WSOP rule core, live equity & pot odds eval, 10 classic puzzles, and standalone offline HTML']
      ],
      highlights: [
        'Dynamic 2–6 seat tables (Heads-Up to 6-Max) across No-Limit, Limit, Pot-Limit, and Short Deck 6+',
        'Duplicate-calibrated Lv.1–6 AI using position ranges, CRN Monte Carlo equity, range weighting, and balanced bluffing',
        'Mobile 3-tab full-viewport table, fullscreen Pass & Play anti-peek curtain, 18 languages, and QR room sharing'
      ],
      scenarios: ['Practicing pot odds, thin value bets, and Short Deck 6+ rankings offline', 'Hosting a 4-character QR room with friends and AI backfill', 'Studying 10 classic decision puzzles and HOLDEM-RECORD v1 hand histories'],
      keywords: 'Texas Holdem, free casual poker, Short Deck 6+, side pots, pot odds calculator, Mental Poker SRA, offline poker HTML, TaiOne',
      faq: ['Does Texas Hold’em involve real money or gambling?', 'No. All chips are strictly virtual scoring points with free one-click rebuy when busted. There are no deposits, ads, cash-outs, or gambling links.']
    },
    'zh-TW': {
      headline: '純休閒虛擬籌碼 2–6 人德州撲克：支援無限注／限注／底池限注／短牌 6+、精準多層邊池、Lv.1–6 校準 AI 與 Mental Poker 加密 P2P。',
      problem: [
        ['市面撲克 App 充斥廣告、內購儲值，或難以驗證發牌是否公平', '純虛擬籌碼免費補充，線上採用 257-bit SRA 可交換加密，連房主也看不到他家底牌'],
        ['多層邊池、不足額全下加注與底池賠率難以離線反覆練習', '精確實作 WSOP 規則核心、「◎ 評估」即時顯示勝率與賠率、10 題經典決策題庫與離線單檔 HTML']
      ],
      highlights: [
        '2–6 人動態座位（單挑至 6-Max），涵蓋無限注、限注、底池限注與短牌 6+ 並全鏈路同步',
        '通過 Duplicate 複式輪換校準的 Lv.1–6 AI（P95 ≤ 0.4ms），零偷窺、結合位置範圍與平衡詐唬',
        '手機 3 輕分頁滿版牌桌、同機防偷窺遮罩、4 色花色切換、18 語系與獨立 QR 分享'
      ],
      scenarios: ['通勤離線練習底池賠率、河牌薄價值下注與短牌 6+ 牌型', '掃描 4 碼房號 QR 與朋友開局並由 AI 補滿空位', '透過 10 題經典決策題與 HOLDEM-RECORD v1 牌譜覆盤'],
      keywords: '德州撲克, 免費德州撲克, 短牌 6+, 邊池計算, 底池賠率, Mental Poker 加密, 離線撲克 HTML, TaiOne',
      faq: ['這款德州撲克涉及真錢或儲值嗎？', '完全不會。所有籌碼皆為純虛擬計分，歸零可一鍵免費補充，無廣告、無儲值、無兌換或任何賭博導流。']
    }
  },
  'sudoku-zen': {
    en: {
      headline: 'Ad-free, offline Sudoku with large high-contrast digits and a gentle human logic coach.',
      problem: [
        ['Sudoku apps interrupt every puzzle with video ads and energy limits', 'Zero ads, zero stamina caps, and opens into a ready puzzle in under a second'],
        ['Hint buttons bluntly spoil the answer instead of teaching the pattern', 'A 2-step Logic Coach highlights where to look first, then explains why before offering to apply it']
      ],
      highlights: [
        'Guaranteed unique-solution puzzles across Easy, Medium, Hard, and Expert generated locally',
        'Two-step Logic Coach teaching Hidden Singles, Naked Singles, Pointing Pairs, and Naked Pairs',
        'Warm paper light mode, night-ink dark mode, extra-large digit option, pencil marks, unlimited undo, and link sharing'
      ],
      scenarios: ['Daily calm brain training with zero ads', 'Comfortable large-digit play for seniors and low-glare reading', 'Learning real human Sudoku deduction techniques step by step'],
      keywords: 'ad-free sudoku, offline sudoku, sudoku logic coach, large print sudoku, pencil marks, unique solution sudoku, TaiOne',
      faq: ['Does the hint button just give away the number?', 'No. Tap Hint once to highlight the target region and blocking clues. Tap Explain why to read the logical deduction—only tap Apply hint if you want it filled in.']
    },
    'zh-TW': {
      headline: '零廣告、離線可用的護眼純淨數獨，內建兩段式人類邏輯提示教練。',
      problem: [
        ['多數數獨 App 滿屏廣告、還有體力限制打斷思考', '零廣告、無體力上限，打開 1 秒直接開玩已驗證唯一解的題目'],
        ['一般提示按鈕直接掀出答案，沒學到推理技巧', '兩段式邏輯教練先指出觀察宮格與阻擋線索，再白話講解原因，最後才讓你選擇是否套用']
      ],
      highlights: [
        '純前端保證唯一解，支援簡單／中等／困難／專家四種難度與 180° 對稱盤面',
        '內建人類邏輯教練：優先引導宮內排除、行列排除、唯一餘數、指向數對與顯性數對',
        '護眼紙感與夜間深墨雙主題、長輩特大字級、雙筆記模式、無限悔棋、錯誤提醒開關與題目連結分享'
      ],
      scenarios: ['通勤或睡前零打擾靜心解題', '長輩或需要高對比大字閱讀的玩家', '想真正學會數獨推理技巧的新手與進階玩家'],
      keywords: '無廣告數獨, 離線數獨, 純淨數獨, 數獨邏輯提示, 大字數獨, 護眼數獨, 候選數筆記, TaiOne',
      faq: ['按「提示」會不會直接破梗答案？', '不會！第 1 步只高亮觀察區域與阻擋線索；再按「說明原因」才用白話解釋推理並顯示數字，確定要填入時再按「套用提示」即可（隨時可悔棋）。']
    }
  },
  'mortgage-lab': {
    en: {
      headline: 'Zero-ad mortgage amortization, grace-period payment shock, and early repayment vs ETF net worth showdown.',
      problem: [
        ['Online mortgage calculators clutter the page with realtor lead-gen popups and banner ads', 'Pure 80/20 calculation lab with zero ads, zero sign-up, and 100% local offline execution'],
        ['Naive calculators compare extra loan payments against ETFs unfairly by ignoring freed-up cash after payoff', 'Apples-to-apples monthly cash budget where freed-up payments compound in the same ETF after early payoff']
      ],
      highlights: [
        'Equal payment and equal principal schedules with grace-period shock bar and +0.5% / +1.0% rate-hike stress test',
        'Interactive SVG dual curves: Net Worth (with crossover marker), Balance vs ETF portfolio, and Annual P&I bars',
        'Excel-friendly UTF-8 BOM CSV export, shareable #fragment URLs, and standalone offline HTML download'
      ],
      scenarios: ['Checking how sharply monthly payments jump when a 2–5 year grace period ends', 'Comparing extra mortgage prepayments against investing the same spare cash in an ETF', 'Exporting a full yearly or monthly amortization schedule to Excel without ads'],
      keywords: 'mortgage calculator, amortization schedule, grace period shock, prepay vs ETF, early repayment calculator, CSV export, offline mortgage lab, TaiOne',
      faq: ['How does Mortgage Lab keep the Prepay vs ETF comparison fair?', 'Both strategies share the exact same total monthly cash outflow. When Prepay finishes the loan early, the freed-up mortgage payment automatically compounds in the same ETF through the end of the original loan term.']
    },
    'zh-TW': {
      headline: '零廣告、無房仲留資彈窗的房貸精算室：一眼看清寬限期月付暴增衝擊，與提前還款 vs 定投 ETF 雙曲線對決。',
      problem: [
        ['市面房貸試算網常塞滿房仲廣告與留資彈窗，也少見寬限期前後衝擊對比', '純淨 80/20 精算介面，免註冊、零廣告、100% 本機離線運算'],
        ['多數比較表忽略「提前還清後釋出的月付金」，導致提前還款與投資 ETF 預算不對等', '嚴格採用同月總現金流出一致模型，還清後省下的月付金自動轉投同檔 ETF 複利滾存']
      ],
      highlights: [
        '支援本息／本金平均攤還、寬限期（0–5 年）前後利息本金堆疊對照與 +0.5%／+1.0% 升息壓力測試',
        '原生向量 SVG 互動雙曲線圖：淨資產對決（標註黃金交叉）、剩餘本金 vs ETF 市值、逐年本息結構',
        '內建 UTF-8 BOM 匯出 CSV（Excel 開啟不亂碼）、# 片段隱私分享連結與離線單檔 HTML 下載'
      ],
      scenarios: ['買房前評估 2～5 年寬限期滿後的月付金暴增幅度與升息風險', '試算手頭多餘資金與年終單筆投入，提前還貸與定投 ETF 何時出現黃金交叉', '一鍵匯出逐年或逐月攤還明細 CSV 供 Excel 規劃家庭現金流'],
      keywords: '房貸試算, 房貸精算室, 寬限期試算, 本息平均攤還, 本金平均攤還, 提前還款 vs ETF, 升息壓力測試, CSV 匯出, 免費無廣告, TaiOne',
      faq: ['提前還款 vs 投入 ETF 如何確保比較公平？', '兩種方案每月的總現金流出完全一致。提前還款（採縮短年期）清償後，原本釋出的房貸月付金與多餘資金會自動轉投同一檔 ETF 複利至原貸款期滿，並通過零套利平價驗證。']
    }
  },
  'pdf-forge': {
    en: {
      headline: 'Merge, split, extract, rotate, paginate, and watermark PDFs 100% locally — zero cloud uploads.',
      problem: [
        ['Online PDF sites cap free tasks, stamp watermarks, and force you to upload private contracts to unknown servers', 'Runs entirely in your local browser memory — unplug your Wi-Fi and it still works'],
        ['Converting images to PDF or reordering pages usually requires heavy paid software', 'Drag, reorder, rotate, add page numbers or images-to-PDF instantly with zero limits']
      ],
      highlights: [
        'Merge, split, extract pages, rotate, add page numbers, watermarks, and convert images to PDF',
        '100% local processing — your contracts, IDs, and tax files never leave your device',
        'No daily limits, no watermarks, no sign-up, and downloadable as a standalone offline HTML file'
      ],
      scenarios: ['Combining contracts, invoices, and scanned pages privately', 'Splitting or extracting specific chapters from large PDFs offline', 'Converting receipts and photos into a clean PDF without uploading'],
      keywords: 'free offline PDF merger, private PDF splitter no upload, iLovePDF offline alternative, local PDF watermark, TaiOne',
      faq: ['How can I be sure my PDF is not uploaded to a server?', 'Disconnect from Wi-Fi or turn on Airplane Mode right after opening the page — every merge, split, and export still runs at full speed locally.']
    },
    'zh-TW': {
      headline: '合併、拆分、抽頁、旋轉、頁碼、浮水印與圖片轉 PDF——100% 本機零上傳，不限次數無浮水印。',
      problem: [
        ['常見線上 PDF 網站每天限免幾次、動不動蓋浮水印，還得把私密合約上傳到不明雲端', '全程在你的瀏覽器本地運算，拔掉網路線一樣正常合併輸出，檔案絕不離開裝置'],
        ['只是想抽幾頁、轉正方向或把幾張照片合成一份 PDF，不想裝肥大付費軟體', '免安裝免登入，拖拉排序、加頁碼與浮水印一氣呵成']
      ],
      highlights: [
        '一次搞定 PDF 合併、拆分、抽頁、旋轉、頁碼、浮水印與圖片轉 PDF',
        '100% 本機處理、零上傳、不限檔案次數，也絕不偷加工具浮水印',
        '免費開源、18 國語言，可 Ctrl+S 下載離線單檔永久使用'
      ],
      scenarios: ['安心合併合約、報稅資料、履歷與公司內部文件', '從大型 PDF 簡報或講義中快速抽出需要的頁數', '將多張收據與掃描照片離線合成單一 PDF'],
      keywords: '免費 PDF 合併 離線, 零上傳 PDF 工具, PDF 拆分抽頁旋轉, 取代 iLovePDF, TaiOne',
      faq: ['怎麼確定我的機密 PDF 真的沒有被上傳到伺服器？', '最直接的驗證方式：打開網頁後把網路線拔掉或開飛航模式，你會發現合併、拆分與匯出依然 100% 正常運作！']
    }
  },
  'sign-local': {
    en: {
      headline: 'Sign PDFs and apply transparent red ink stamps 100% locally — your contracts never touch a cloud server.',
      problem: [
        ['E-signing a contract or invoice online usually means uploading sensitive IDs and signatures to third-party clouds', 'Draws your signature and removes stamp backgrounds purely inside your browser with zero uploads'],
        ['Scanned physical stamps leave an ugly white rectangle covering contract text', 'Automatic background removal produces crisp, authentic transparent red stamps']
      ],
      highlights: [
        'Hand-draw signatures or import a photo of your physical stamp with instant transparent background removal',
        'Place, resize, and export signed PDFs completely offline with zero server transfer',
        'Free, ad-free, MIT open source, and works on phones, tablets, and desktops'
      ],
      scenarios: ['Signing freelance contracts, NDAs, and labor fee receipts privately', 'Stamping official forms with a clean transparent red seal', 'Approving PDF paperwork on the go without paid e-sign subscriptions'],
      keywords: 'sign PDF locally no upload, offline PDF signature, transparent red stamp PDF, free contract signer, TaiOne',
      faq: ['Are my signature and contract stored on any server?', 'Never. Your PDF, signature strokes, and stamp image exist only in your local browser session and are never uploaded.']
    },
    'zh-TW': {
      headline: '合約、勞務報酬單本機手寫簽名＋透明紅印章去背蓋章——文件與印鑑絕不上傳雲端！',
      problem: [
        ['收到 PDF 合約或勞務報酬單要簽名蓋章，又怕把身分與簽名上傳到免費線上簽署網站', '100% 在本機瀏覽器完成簽名與匯出，開飛航模式照樣簽完存檔'],
        ['手機拍下印章貼進 PDF 總有一塊醜醜的白底蓋住文字', '內建印章自動去背，蓋上去就像真實透明紅印泥一樣自然']
      ],
      highlights: [
        '支援手寫簽名與實體印章拍照自動去背（透明紅章），效果逼真俐落',
        '全程零上傳、免註冊、免付月費訂閱，保障合約與印鑑隱私',
        '手機、平板、電腦皆順手，可下載離線單檔永久備用'
      ],
      scenarios: ['接案族簽署合約、保密協議（NDA）與勞務報酬單', '公司行號與個人快速在 PDF 表單蓋上透明印鑑', '在外臨時需要回簽文件，不用找印表機列印再掃描']
    ,
      keywords: '線上 PDF 簽名 免上傳, 透明紅印章去背蓋章, 勞務報酬單簽名, 離線 PDF 簽署, TaiOne',
      faq: ['我的簽名、印章和合約內容會被留存在任何伺服器嗎？', '完全不會！所有影像去背與 PDF 合成都在你的裝置本地完成，關掉分頁就完全不留雲端痕跡。']
    }
  },
  'print-sheet': {
    en: {
      headline: 'Lay out ID cards, receipts, and passport photos at exact 1:1 A4 scale with anti-theft watermarks — ready for printing.',
      problem: [
        ['Printing front-and-back ID cards or multiple receipts onto one A4 sheet in Word is a sizing nightmare', 'Exact 1:1 real-world sizing for ID cards, bankbooks, receipts, and 2-inch passport photos on A4 or 4×6'],
        ['Worried about sending unprotected ID scans to copy shops or convenience-store printers', 'Add custom “For X use only” anti-theft watermarks and black-and-white photocopy mode locally before exporting PDF']
      ],
      highlights: [
        'True 1:1 physical dimensions on A4 / 4×6 sheets for IDs, health cards, receipts, and passport photos',
        'One-tap custom anti-theft watermark and crisp black-and-white photocopy filter',
        '100% local zero-upload processing — export a clean print-ready PDF in seconds'
      ],
      scenarios: ['Preparing front-and-back ID card copies with “For bank/rental use only” watermarks', 'Arranging multiple invoices and receipts neatly onto one A4 expense sheet', 'Laying out 2-inch passport photos on a 4×6 sheet for low-cost kiosk printing'],
      keywords: 'A4 ID card print layout, photocopy sheet PDF, anti-theft ID watermark, 4x6 passport photo layout, TaiOne',
      faq: ['Are my ID card photos uploaded anywhere when generating the print PDF?', 'Never! Everything — cropping, 1:1 sizing, watermarking, and PDF generation — runs 100% locally on your device.']
    },
    'zh-TW': {
      headline: '身分證、健保卡、存摺、報帳收據與 2 吋大頭照 A4 1:1 實尺寸排版＋防盜浮水印，一鍵出 PDF 去超商印！',
      problem: [
        ['想把身分證正反面或好幾張發票排進同一張 A4 影印，用 Word 調尺寸每次印出來都太大或歪掉', '內建 1:1 真實實體尺寸版型（身分證、健保卡、存摺、收據、4×6 大頭照），排好直接輸出精準 PDF'],
        ['把證件拿去影印或傳出去最怕被盜用，又不放心把證件照上傳到外部排版網站', '100% 本機零上傳，一鍵加上「僅供某某用途」防盜浮水印與黑白影印模式']
      ],
      highlights: [
        'A4 / 4×6 真實 1:1 尺寸精準排版，直接匯出 PDF 拿去 ibon / FamiPort 列印',
        '內建防盜浮水印與清晰黑白影印濾鏡，保護個資又省彩色列印費',
        '零上傳、免安裝、免費開源，手機拍完立刻排版存檔'
      ],
      scenarios: ['辦銀行、租屋、辦門號需要「加浮水印的身分證正反面 A4 影本」', '公司報帳把多張發票與收據整齊排成一張 A4', '把 2 吋大頭照排滿一張 4×6 相紙去超商銅板價列印'],
      keywords: '身分證影印 A4 排版, 影印台紙 PDF, 證件防盜浮水印, 4x6 大頭照排版, 超商列印, TaiOne',
      faq: ['我的身分證和存摺照片會被上傳到網路嗎？', '絕對不會！裁切、1:1 縮放、加浮水印到輸出 PDF 全部在你的裝置本機運算，零上傳、最安心。']
    }
  },
  'snap-polish': {
    en: {
      headline: 'Redact sensitive info, strip EXIF metadata, and polish screenshots locally before sharing or adding to PDFs.',
      problem: [
        ['Sharing screenshots of emails, invoices, or dashboards risks leaking names, emails, or hidden EXIF data', 'One-drag mosaic/blur redaction, crisp callout boxes, and automatic EXIF stripping — 100% locally'],
        ['Heavy image editors take too long just to blur two lines and add a red arrow', 'Opens instantly in your browser with clean macOS-style framing and step callouts']
      ],
      highlights: [
        'Fast mosaic/blur redaction, red highlight boxes, step numbers, and clean frames',
        'Automatic EXIF metadata stripping protects hidden device and GPS details',
        'Zero uploads, zero ads, works completely offline'
      ],
      scenarios: ['Redacting personal info from receipts or screenshots before pasting into PDFs', 'Creating clean annotated bug reports, tutorials, and documentation', 'Polishing screenshots for social posts and presentations'],
      keywords: 'local screenshot redaction, blur sensitive info offline, strip EXIF metadata, screenshot annotator, TaiOne',
      faq: ['Does Snap Polish upload my screenshots to any server?', 'No. All blurring, annotation, EXIF stripping, and export run 100% locally in your browser.']
    },
    'zh-TW': {
      headline: '截圖快速馬賽克打碼、加紅框步驟標註、一鍵清除 EXIF 隱私——放進 PDF 或分享前最安心的最後一步。',
      problem: [
        ['截圖對話、報表或帳單要貼進 PDF 報告或社群，總怕漏遮個資或外洩 EXIF 資訊', '拖曳就能精準馬賽克／模糊打碼，匯出時自動清除 EXIF 隱藏資訊'],
        ['只是想畫個紅框、標註 1-2-3 步驟，開 Photoshop 太重太慢', '開瀏覽器一秒搞定標註、質感外框與去敏匯出，完全零上傳']
      ],
      highlights: [
        '馬賽克／模糊打碼、紅框重點標註、步驟圓點與乾淨外框美化一次到位',
        '匯出自動去敏清除 EXIF 資訊，避免不小心外洩拍攝與裝置細節',
        '100% 本地瀏覽器處理、免安裝、支援離線使用'
      ],
      scenarios: ['把截圖貼進 PDF 報表、教學手冊或提案簡報前快速標註去敏', '分享帳單、訂單或對話截圖到社群前遮蔽個資', '工程師與客服製作清晰步驟說明圖'],
      keywords: '截圖打碼工具, 圖片馬賽克去敏, 清除 EXIF, 截圖標註美化, 零上傳, TaiOne',
      faq: ['打碼後的截圖會經過雲端伺服器嗎？', '完全不會！所有打碼、標註與 EXIF 清除都在你自己的裝置本地執行。']
    }
  },
  'batch-pix': {
    en: {
      headline: 'Compress, resize, crop, and watermark 100+ photos locally in one click — zero cloud uploads, instant ZIP.',
      problem: [
        ['Online image compressors cap you at 20 files and force you to upload huge photo batches to remote servers', 'Processes hundreds of images locally at native browser speed and packs them into one ZIP'],
        ['Large raw photos bloat PDF attachments and fail email or form upload size limits', 'Shrink and convert to WebP/JPEG/PNG in seconds with preset sizes for documents and social media']
      ],
      highlights: [
        'Batch compress, resize, crop, convert (WebP / JPEG / PNG), watermark, and export ZIP locally',
        'No file count caps, no upload wait times, and total privacy for document images',
        '100% free, ad-free, and works offline in a single HTML file'
      ],
      scenarios: ['Shrinking dozens of scanned pages before combining them into a lightweight PDF', 'Batch resizing product photos for online stores and catalogs', 'Adding watermarks to photography or portfolio batches offline'],
      keywords: 'batch image compressor offline, local TinyPNG alternative, bulk resize watermark ZIP, zero upload image optimizer, TaiOne',
      faq: ['Is there a file count limit like online compressors?', 'No! Because everything runs locally on your own CPU/browser, there are no server queues or 20-file limits.']
    },
    'zh-TW': {
      headline: '百張圖片一鍵本機壓縮、裁切、轉檔、加浮水印並打包 ZIP——免上傳、無張數限制，幫 PDF 附件極速瘦身！',
      problem: [
        ['線上壓圖網站每次限傳 20 張，還要等漫長上傳、擔心圖片外洩', '100% 本機高速批次處理，幾百張圖直接壓縮轉檔並打包 ZIP，完全免上傳'],
        ['掃描文件或商品照片太大，合併成 PDF 或寄 Email 一直超過容量上限', '一鍵批次瘦身轉 WebP / JPEG / PNG，檔案體積立刻減半以上']
      ],
      highlights: [
        '批次壓縮瘦身、統一切割尺寸、加浮水印、格式轉換與打包 ZIP 一次完成',
        '沒有伺服器佇列與張數上限，機密文件圖檔絕不離開本機',
        '免費開源、無廣告、支援離線單檔保存'
      ],
      scenarios: ['把幾十張文件照片先批次瘦身，再丟進 PDF 工具箱合併成輕量 PDF', '電商賣家、部落客一次處理數十張商品圖與浮水印', '攝影師與設計師離線批次轉檔打包交付'],
      keywords: '批次圖片壓縮 離線, 零上傳壓圖, 批次加浮水印打包 ZIP, 取代 TinyPNG, TaiOne',
      faq: ['一次壓縮上百張圖會像線上壓圖站一樣被限制張數嗎？', '不會！因為全程用你自己的裝置本地運算，沒有伺服器成本限制，想壓多少張就壓多少張。']
    }
  }
};

export const PDF_CORE_SLUGS = ['pdf-forge', 'sign-local', 'print-sheet', 'doc-cam'];
export const PDF_SUPPORT_SLUGS = ['snap-polish', 'batch-pix', 'text-diff', 'quick-quote', 'mask-study'];

export const AUTHOR_PICKS = [
  {
    slug: 'typing-studio',
    en: 'Practise Zhuyin on an English keyboard with on-screen finger guides.',
    'zh-TW': '跟著畫面上的雙手練注音。附 40 分鐘教案和可列印的指法圖。'
  },
  {
    slug: 'img-kb-fit',
    en: 'Need a photo under 200 KB for an application? Set the file size limit and compress it in your browser.',
    'zh-TW': '報名照片不能超過 200 KB？輸入檔案大小上限，直接在瀏覽器裡壓縮圖片。'
  },
  {
    slug: 'sync-check',
    en: 'Answer five questions and send a friend the link. See where you agree and share your scorecard.',
    'zh-TW': '先答 5 題，再把連結傳給好友。看看哪一題最有默契，還能分享成績圖卡。'
  },
  {
    slug: 'xiangqi-master',
    en: '3000+ ELO KuihuaFish NNUE grandmaster engine running offline right inside your browser.',
    'zh-TW': '內建 3000+ ELO 神經網路特級大師引擎，搭飛機斷網也能跟頂尖棋力對弈與覆盤。'
  },
  {
    slug: 'chess-master',
    en: '3400+ ELO Stockfish NNUE WebAssembly chess engine — full grandmaster play and analysis offline.',
    'zh-TW': '內建 3400+ ELO Stockfish NNUE 神經網路引擎，免伺服器離線享受人類天花板西洋棋對弈與覆盤。'
  },
  {
    slug: 'note-paper',
    en: 'Opens straight to a calm blank sketchpad — with a clever hidden eraser waiting to be found.',
    'zh-TW': '一秒展開的純淨手寫便箋，還藏著一個等你親手發現的巧思橡皮擦。'
  },
  {
    slug: 'mental-math',
    en: 'Dial in your difficulty and challenge friends to beat your exact arithmetic score.',
    'zh-TW': '自由調整加減乘除難度，零廣告練腦力，還能出題挑戰朋友打破你的紀錄。'
  },
  {
    slug: 'big-text-board',
    en: 'Auto-fitting giant text built to make conversations with hard-of-hearing seniors effortless.',
    'zh-TW': '文字自動放大撐滿螢幕，陪聽力退化的長輩聊天、看醫生都能輕鬆溫柔溝通。'
  },
  {
    slug: 'find-me',
    en: 'Share a spot and follow one unmistakable orange arrow — no account, no map app.',
    'zh-TW': '免加好友、免開地圖 App，靠一根大橘色箭頭與距離就能在人海中找到彼此。'
  },
  {
    slug: 'dice',
    en: 'Shake your phone to roll 1 to 6 crisp dice anywhere — zero ads, zero missing dice.',
    'zh-TW': '手機一搖就擲出 1 到 6 顆骰子，聚會桌遊與露營搭機隨時開局不掃興。'
  }
];

export const CATEGORY_LABELS = {
  twoPlayer:    { en: 'Board Games & Duels',          'zh-TW': '棋類與對決' },
  cardGames:    { en: 'Cards, Mahjong & Solitaire',   'zh-TW': '撲克、麻將與接龍' },
  partyGames:   { en: 'Party & Icebreakers',          'zh-TW': '聚會與破冰' },
  originalGames:{ en: 'Original Games',               'zh-TW': '創新遊戲區' },
  retroGames:   { en: 'Retro Mini-Games',             'zh-TW': '懷舊小遊戲' },
  puzzles:      { en: 'Puzzles & Daily',              'zh-TW': '益智與每日挑戰' },
  mathTools:    { en: 'Finance, Tax & Law',           'zh-TW': '理財、報稅與法規' },
  writingTools: { en: 'PDF, Docs & Writing',          'zh-TW': 'PDF、文件與寫作' },
  timeTools:    { en: 'Time & Focus',                 'zh-TW': '時間與專注' },
  typingTools:  { en: 'Typing & Study',               'zh-TW': '打字與學習' },
  lights:       { en: 'Photo, Camera & Lights',       'zh-TW': '相機、修圖與光學' },
  measures:     { en: 'Measurement & Shipping',       'zh-TW': '測量、導航與寄件' },
  music:        { en: 'Music & Rhythm',               'zh-TW': '音樂與節奏' },
  fun:          { en: 'Everyday & Care',              'zh-TW': '生活與長輩照護' },
  other:        { en: 'Utilities',                    'zh-TW': '實用工具' }
};
