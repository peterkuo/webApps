'use strict';

const el = id => document.getElementById(id);
const storageKey = 'webApps.language';
const language = el('language');
const dialog = document.querySelector('dialog');
let choice = directoryStart.saved;
// Keep English search aliases from the static HTML without fetching another pack.
const englishLabels = Object.fromEntries(Array.from(document.querySelectorAll('.entry [data-text]'),
  node => [node.dataset.text, node.textContent]));
el('version').textContent = RELEASE;
language.add(new Option('', 'auto'));
for (const [code, text] of Object.entries(messages)) language.add(new Option(text.name,code));

const searchTerms = {
  "at-familienbeihilfe": "at familienbeihilfe Austria Familienbeihilfe and Kinderabsetzbetrag Calculator (2026) 奧地利家庭津貼 (Familienbeihilfe) 與兒童稅收抵免試算器 (2026) 奥地利家庭津贴 (Familienbeihilfe) 与儿童税收抵免计算器 (2026) オーストリア家族手当 (Familienbeihilfe) 計算機 (2026) 오스트리아 가족수당 (Familienbeihilfe) 계산기 (2026) AT",
  "at-geringfuegig-kombi": "at geringfuegig kombi Austria Geringfügig-Kombi and ÖGK Nachzahlung Calculator (2026) 奧地利微額兼職合併與 ÖGK 社保補繳計算機（2026） 奥地利微额兼职合并与 ÖGK 社保补缴计算器（2026） オーストリア少額就労合算・ÖGK追徴計算機（2026） 오스트리아 소액근로 합산 및 ÖGK 추징 계산기 (2026) AT",
  "at-pflegegeld": "at pflegegeld Austria Pflegegeld and 24-Hour Care Subsidy Calculator (2026) 奧地利長照護理津貼 (Pflegegeld) 與 24 小時看護補助計算機 2026 奥地利护理津贴 (Pflegegeld) 与 24 小时看护补助计算器 2026 オーストリア介護手当 (Pflegegeld)・24時間介護助成計算機 2026 오스트리아 간병수당 (Pflegegeld) & 24시간 돌봄 보조금 계산기 2026 AT",
  "at-wohnbeihilfe-wien": "at wohnbeihilfe wien Vienna Housing Benefit (Wohnbeihilfe Neu) Calculator 2026 維也納租屋補助 (Wohnbeihilfe Neu) 計算機 2026 维也纳租房补助 (Wohnbeihilfe Neu) 计算器 2026 ウィーン住宅手当 (Wohnbeihilfe Neu) 計算機 2026 빈 주거보조금 (Wohnbeihilfe Neu) 계산기 2026 AT",
  "au-aged-care": "au aged care Australia Support at Home Aged Care Calculator 2026 (Levels 1–8) 澳洲居家照護 Support at Home 補助與自付試算 2026（1–8 級） 澳大利亚居家照护 Support at Home 补助与自付试算 2026（1–8 级） オーストラリア Support at Home 介護予算・自己負担計算機 2026（レベル1–8） 호주 Support at Home 노인돌봄 예산·본인부담금 계산기 2026 (1–8등급) AU",
  "au-flight-consumer": "au flight consumer Australia ACL Flight Refund and Montreal Liability 澳洲航班退票與蒙特婁公約賠償 澳大利亚航班退票与蒙特利尔公约赔偿 オーストラリア航空払戻・モントリオール条約上限 호주 항공 환불 및 몬트리올 협약 보상 한도 AU",
  "au-import-gst": "au import gst Australia Import GST (10%) and Customs Duty 澳洲進口 GST（10%）與關稅試算 澳大利亚进口 GST（10%）与关税计算 オーストラリア輸入GST（10%）＆関税計算 호주 수입 GST(10%) 및 관세 계산기 AU",
  "au-novated-ev": "au novated ev Australia FBT-Exempt EV Novated Lease Calculator (2026) 澳洲電動車薪資打包免 FBT 與 RFBA 試算 (2026) 澳大利亚电动车薪资打包免 FBT 与 RFBA 计算器 (2026) オーストラリア EV ノベーテッドリース FBT 免除・RFBA 計算機 (2026) 호주 전기차 노베이티드 리스 FBT 면제·RFBA 계산기 (2026) AU",
  "be-capaciteitstarief": "be capaciteitstarief Belgium Flanders Capaciteitstarief Peak Power Calculator (2026) 比利時法蘭德斯 Capaciteitstarief 尖峰容量電費試算 (2026) 比利时佛兰德斯 Capaciteitstarief 峰值容量电费计算器 (2026) ベルギー・フランダース 容量料金 (Capaciteitstarief) 計算機 (2026) 벨기에 플랑드르 피크 전력 용량요금 (Capaciteitstarief) 계산기 (2026) BE",
  "be-eindejaarspremie": "be eindejaarspremie Belgium PC 200 Eindejaarspremie (13th Month) 2026 比利時 PC 200 年終獎金（第 13 個月）試算器 (2026) 比利时 PC 200 年终奖金（第 13 个月）计算器 (2026) ベルギー PC 200 年末賞与（13ヶ月目）計算機 (2026) 벨기에 PC 200 연말 상여금 (13번째 월급) 계산기 (2026) BE",
  "be-flight-eu261": "be flight eu261 Belgium EU261 Flight Delay Compensation 比利時 EU261 航班延誤賠償 比利时 EU261 航班延误赔偿 ベルギー EU261 航空遅延補償 벨기에 EU261 항공 지연 보상 BE",
  "be-import-bpost": "be import bpost Belgium Import VAT (BTW 21%) and bpost Customs Fee 比利時海關關稅、21% 進口增值稅與 bpost 清關費 比利时海关关税、21% 进口增值税与 bpost 清关费 ベルギー関税・輸入付加価値税（BTW 21%）＆bpost手数料 벨기에 관세·수입부가세(BTW 21%) 및 bpost 통관 수수료 BE",
  "be-zonnepanelen": "be zonnepanelen Belgium Solar Digital Meter and Self-Consumption Calculator (2026) 比利時太陽能數位電錶與自用回本計算機 (2026) 比利时太阳能数字电表与自用回本计算器 (2026) ベルギー太陽光デジタルメーター・自家消費計算機 (2026) 벨기에 태양광 디지털 계량기·자가소비 계산기 (2026) BE",
  "br-bolsa-familia": "br bolsa familia Brazil Bolsa Família and Regra de Proteção Calculator (2026) 巴西家庭補助金 (Bolsa Família) 與保護規則試算器 (2026) 巴西家庭补助金 (Bolsa Família) 与保护规则计算器 (2026) ブラジル ボルサ・ファミリア (Bolsa Família) 給付計算機 (2026) 브라질 볼사 파밀리아 (Bolsa Família) 급여 계산기 (2026) BR",
  "br-cartao-rotativo": "br cartao rotativo Brazil Credit Card Rotativo 100% Cap Calculator (2026) 巴西信用卡循環息 100% 法定上限與分期比較試算 (2026) 巴西信用卡循环息 100% 法定上限与分期比较计算器 (2026) ブラジル クレジットカード循環利息100%上限・分割比較計算機 (2026) 브라질 신용카드 리볼빙 이자 100% 상한·할부 비교 계산기 (2026) BR",
  "br-conta-luz": "br conta luz Brazil ANEEL Electricity Bill and Tariff Flag Calculator (2026) 巴西 ANEEL 電費帳單與電價旗號試算 (2026) 巴西 ANEEL 电费账单与电价旗号计算器 (2026) ブラジル ANEEL 電気代・タリフフラグ計算機 (2026) 브라질 ANEEL 전기요금·요금깃발(Bandeira) 계산기 (2026) BR",
  "br-horas-extras-dsr": "br horas extras dsr Brazil CLT Overtime, Night Shift and DSR Calculator (2026) 巴西 CLT 加班費、夜班減時與 DSR 連動試算器 (2026) 巴西 CLT 加班费、夜班减时与 DSR 联动计算器 (2026) ブラジル CLT 残業代・深夜割増・DSR 計算機 (2026) 브라질 CLT 연장근로·야간수당·DSR 계산기 (2026) BR",
  "br-renda-fixa-cdb-lci": "br renda fixa cdb lci Brazil CDB vs LCI/LCA Tax Equivalence Calculator (2026) 巴西固定收益 CDB vs LCI/LCA 稅後報酬與等效利率試算器 (2026) 巴西固定收益 CDB vs LCI/LCA 税后收益与等效利率计算器 (2026) ブラジル債券 CDB vs LCI/LCA 税引後利回り比較計算機 (2026) 브라질 채권 CDB vs LCI/LCA 세후 수익률 비교 계산기 (2026) BR",
  "ca-cbbsa-customs": "ca cbbsa customs Canada CBSA Parcel Duty and GST HST ($20-$40-$150) 加拿大 CBSA 包裹關稅與 GST·HST（$20·$40·$150） 加拿大 CBSA 包裹关税与 GST·HST（$20·$40·$150） カナダ CBSA 関税・GST・HST 計算（$20・$40・$150） 캐나다 CBSA 관세·GST·HST 계산기 ($20·$40·$150) CA",
  "ca-flight-appr": "ca flight appr Canada APPR Flight Delay and Denied Boarding Compensation 加拿大 APPR 航班延誤與拒載賠償 加拿大 APPR 航班延误与拒载赔偿 カナダ APPR 航空遅延・搭乗拒否補償 캐나다 APPR 항공 지연·탑승 거부 보상 CA",
  "ca-resp-grant": "ca resp grant Canada RESP and CESG Grant Calculator (2026) 加拿大 RESP 與 CESG 教育補助試算器 (2026) 加拿大 RESP 与 CESG 教育补助计算器 (2026) カナダ RESP・CESG 教育補助金計算機 (2026) 캐나다 RESP·CESG 교육보조금 계산기 (2026) CA",
  "ch-betreuungsurlaub": "ch betreuungsurlaub Switzerland Care Leave (Betreuungsurlaub) and EO Allowance Calculator (2026) 瑞士重病子女照顧假 (Betreuungsurlaub) 與 EO 津貼計算機 2026 瑞士重病子女照顾假 (Betreuungsurlaub) 与 EO 津贴计算器 2026 スイス重病児介護休暇 (Betreuungsurlaub)・EO手当計算機 2026 스위스 중증 자녀 돌봄휴가 (Betreuungsurlaub) & EO 수당 계산기 2026 CH",
  "ch-flight-eu261": "ch flight eu261 Switzerland EU261 Flight Delay Compensation 瑞士 EU261 航班誤點與取消賠償試算 瑞士 EU261 航班延误与取消赔偿计算器 スイス EU261 航空遅延・欠航補償計算 스위스 EU261 항공 지연·결항 보상 계산기 CH",
  "de-brutto-netto": "de brutto netto Germany Brutto-Netto Salary and Social Security Calculator (2026) 德國薪資稅後與社保試算器 2026 (Brutto-Netto) 德国税前税后工资与社保计算器 2026 (Brutto-Netto) ドイツ給与手取り・社会保険計算機 2026 (Brutto-Netto) 독일 급여 실수령액 및 사회보험 계산기 2026 (Brutto-Netto) DE",
  "de-erbschaftsteuer": "de erbschaftsteuer Germany Inheritance and Gift Tax (Erbschaftsteuer) 德國遺產稅與贈與稅（Erbschaftsteuer） 德国遗产税与赠与税（Erbschaftsteuer） ドイツ相続税・贈与税（Erbschaftsteuer）計算 독일 상속세·증여세(Erbschaftsteuer) 계산기 DE",
  "de-flight-eu261": "de flight eu261 Germany EU261 Flight and DB Rail Delay Compensation 德國 EU261 航班與德鐵誤點賠償 德国 EU261 航班与德铁延误赔偿 ドイツ EU261 航空・DB鉄道遅延補償 독일 EU261 항공·DB 철도 지연 보상 DE",
  "de-kinderzuschlag": "de kinderzuschlag Germany Kinderzuschlag (KiZ) Calculator (2026) 德國兒童補助金 (Kinderzuschlag / KiZ) 試算器 (2026) 德国儿童补助金 (Kinderzuschlag / KiZ) 计算器 (2026) ドイツ 児童加算手当 (Kinderzuschlag / KiZ) 計算機 (2026) 독일 아동수당 가산금 (Kinderzuschlag / KiZ) 계산기 (2026) DE",
  "de-pflege-kombi": "de pflege kombi Germany Pflegeversicherung Kombinationsleistung Calculator (2026) 德國長照保險組合給付試算器 2026 (§ 38 SGB XI) 德国长照保险组合给付计算器 2026 (§ 38 SGB XI) ドイツ介護保険併用給付計算機 2026 (§ 38 SGB XI) 독일 장기요양보험 조합급여 계산기 2026 (§ 38 SGB XI) DE",
  "de-pv-eeg": "de pv eeg Germany PV EEG Feed-In Tariff and Self-Consumption Calculator (2026) 德國太陽能 EEG 2026 躉購費率與自發自用計算機 德国太阳能 EEG 2026 上网电价与自发自用计算器 ドイツ太陽光 EEG 2026 売電単価・自家消費計算機 독일 태양광 EEG 2026 발전차액지원금·자가소비 계산기 DE",
  "de-wohngeld": "de wohngeld Germany Wohngeld-Plus Housing Benefit Calculator (2026) 德國住房補貼 Wohngeld-Plus 試算器 2026 (§ 19 WoGG) 德国住房补贴 Wohngeld-Plus 计算器 2026 (§ 19 WoGG) ドイツ住宅手当 Wohngeld-Plus 計算機 2026 (§ 19 WoGG) 독일 주거급여 Wohngeld-Plus 계산기 2026 (§ 19 WoGG) DE",
  "dk-boligstoette": "dk boligstoette Denmark Housing Benefit Calculator 2026 (Boligsikring) 丹麥租屋補助試算 2026（Boligsikring） 丹麦租房补贴试算 2026（Boligsikring） デンマーク住宅手当計算機 2026（Boligsikring） 덴마크 주거급여 계산기 2026 (Boligsikring) DK",
  "dk-flight-eu261": "dk flight eu261 Denmark EU261 Flight Delay Compensation 丹麥 EU261 航班延誤賠償試算 丹麦 EU261 航班延误赔偿试算 デンマーク EU261 航空遅延補償 덴마크 EU261 항공 지연 보상 DK",
  "dk-storebaelt": "dk storebaelt Denmark Storebælt Bridge Toll and Commuter Calculator 2026 丹麥大貝爾特橋過橋費與通勤免費區間計算機 2026 丹麦大贝尔特桥过桥费与通勤免费区间计算器 2026 デンマーク・ストアベルト橋通行料・通勤割引計算機 2026 덴마크 스토레벨트 다리 통행료·통근 할인 계산기 2026 DK",
  "uk-universal-credit": "uk-universal-credit Beta GB uk universal credit UK Universal Credit Taper & Work Allowance Calculator (2026/27) 英國統一福利金 (Universal Credit) 2026/27 遞減與免稅額試算器 英国统一福利金 (Universal Credit) 2026/27 递减与免税额计算器 イギリス ユニバーサル・クレジット (Universal Credit) 計算機 (2026/27) 영국 유니버설 크레딧 (Universal Credit) 계산기 (2026/27) Calculadora Universal Credit Reino Unido (2026/27) Calculateur Universal Credit Royaume-Uni (2026/27) UK Universal Credit Rechner (2026/27) Calculadora Universal Credit Reino Unido (2026/27) Calcolatore Universal Credit Regno Unito (2026/27) Калькулятор Universal Credit Великобритании (2026/27) UK Universal Credit Calculator (2026/27) যুক্তরাজ্য ইউনিভার্সাল ক্রেডিট ক্যালকুলেটর (2026/27) Birleşik Krallık Universal Credit Hesaplayıcı (2026/27) Tính trợ cấp Universal Credit Vương quốc Anh (2026/27) เครื่องคำนวณ Universal Credit สหราชอาณาจักร (2026/27) Kalkulator Universal Credit Inggris (2026/27) حاسبة الائتمان الشامل في المملكة المتحدة (2026/27) यूके यूनिवर्सल क्रेडिट कैलकुलेटर (2026/27)",
  "uk-carer-earnings": "uk-carer-earnings Beta GB uk carer earnings UK Carer's Allowance Earnings Limit Cliff Calculator (2026/27) 英國照顧者津貼 (Carer's Allowance) 2026/27 收入懸崖試算器 英国照顾者津贴 (Carer's Allowance) 2026/27 收入悬崖计算器 イギリス 介護者手当 (Carer's Allowance) 収入上限計算機 (2026/27) 영국 간병인 수당 (Carer's Allowance) 소득 상한 계산기 (2026/27) Calculadora Carer's Allowance Reino Unido (2026/27) Calculateur Carer's Allowance Royaume-Uni (2026/27) UK Carer's Allowance Verdienstgrenze Rechner (2026/27) Calculadora Carer's Allowance Reino Unido (2026/27) Calcolatore Carer's Allowance Regno Unito (2026/27) Калькулятор пособия по уходу Carer's Allowance UK (2026/27) UK Carer's Allowance Inkomensgrens Calculator (2026/27) যুক্তরাজ্য কেয়ারার্স অ্যালাউন্স (Carer's Allowance) ক্যালকুলেটর (2026/27) Birleşik Krallık Carer's Allowance Gelir Sınırı Hesaplayıcı (2026/27) Tính trợ cấp chăm sóc Carer's Allowance Vương quốc Anh (2026/27) เครื่องคำนวณ Carer's Allowance สหราชอาณาจักร (2026/27) Kalkulator Carer's Allowance Inggris (2026/27) حاسبة بدل الرعاية في المملكة المتحدة (2026/27) यूके केयरर्स अलाउंस आय सीमा कैलकुलेटर (2026/27)",
  "vn-bhyt-family": "vn-bhyt-family Beta VN vn bhyt family Tính Mức Đóng BHYT Hộ Gia Đình Việt Nam (2026) Vietnam Household BHYT Health Insurance Calculator (2026) 越南家庭自願健保 BHYT 保費試算器 (2026) 越南家庭自愿医保 BHYT 保费计算器 (2026) ベトナム世帯健康保険 BHYT 保険料計算機 (2026) 베트남 세대 건강보험 BHYT 보험료 계산기 (2026) Calculadora de Seguro Médico Familiar BHYT Vietnam (2026) Calculadora de Seguro Saúde Familiar BHYT Vietnã (2026) Calculateur d'Assurance Santé Familiale BHYT Vietnam (2026) Vietnam Familien-Krankenversicherung BHYT Rechner (2026) Calcolatore Assicurazione Sanitaria Familiare BHYT Vietnam (2026) Калькулятор семейного медстрахования BHYT Вьетнам (2026) เครื่องคำนวณประกันสุขภาพครัวเรือน BHYT เวียดนาม (2026) Kalkulator Asuransi Kesehatan Keluarga BHYT Vietnam (2026) Vietnam Aile Sağlık Sigortası BHYT Hesaplayıcı (2026) ভিয়েতনাম পারিবারিক স্বাস্থ্য বীমা BHYT ক্যালকুলেটর (2026) حاسبة التأمين الصحي العائلي BHYT فيتنام (2026) वियतनाम पारिवारिक स्वास्थ्य बीमा BHYT कैलकुलेटर (2026)",
  "uk-paye-net": "uk-paye-net Beta GB uk paye net UK PAYE Take-Home Pay & 60% Tax Trap Calculator (2026/27) 英國 PAYE 實領薪資與 £100k 60% 稅率陷阱試算器 (2026/27) 英国 PAYE 实领薪资与 £100k 60% 税率陷阱计算器 (2026/27) イギリス PAYE 手取り給与・60%税率トラップ計算機 (2026/27) 영국 PAYE 실수령액 및 60% 세금 함정 계산기 (2026/27) Calculadora Salario Neto PAYE Reino Unido (2026/27) Calculateur Salaire Net PAYE Royaume-Uni (2026/27) UK PAYE Nettolohn- & 60%-Steuerfalle-Rechner (2026/27) Calculadora Salário Líquido PAYE Reino Unido (2026/27) Calcolatore Stipendio Netto PAYE Regno Unito (2026/27) Калькулятор зарплаты PAYE Великобритании (2026/27) UK PAYE Nettoloon Calculator (2026/27) যুক্তরাজ্য PAYE নেট বেতন ক্যালকুলেটর (2026/27) Birleşik Krallık PAYE Net Maaş Hesaplayıcı (2026/27) Tính lương thực nhận PAYE Vương quốc Anh (2026/27) เครื่องคำนวณเงินเดือนสุทธิ PAYE สหราชอาณาจักร (2026/27) Kalkulator Gaji Bersih PAYE Inggris (2026/27) حاسبة صافي الراتب PAYE في المملكة المتحدة (2026/27) यूके PAYE टेक-होम सैलरी कैलकुलेटर (2026/27)",
  "th-sso-pension": "th-sso-pension Beta TH th sso pension เครื่องคำนวณบำนาญชราภาพ ประกันสังคม ม.33 (2569/2026) Thailand SSO Old-Age Pension Calculator (2026) 泰國社保老年年金 (SSO ม.33) 試算器 (2026) 泰国社保老年年金 (SSO ม.33) 计算器 (2026) タイ社会保険 (SSO) 老齢年金計算機 (2026) 태국 사회보장 (SSO) 노령연금 계산기 (2026) Calculadora de Pensión de Vejez SSO Tailandia (2026) Calculateur de Pension de Vieillesse SSO Thaïlande (2026) Thailand SSO Altersrente Rechner (2026) Calculadora de Pensão de Velhice SSO Tailândia (2026) Calcolatore Pensione di Vecchiaia SSO Thailandia (2026) Калькулятор пенсии по старости SSO Таиланда (2026) থাইল্যান্ড এসএসও (SSO) বার্ধক্য পেনশন ক্যালকুলেটর (2026) Tayland SSO Yaşlılık Emekli Maaşı Hesaplayıcı (2026) Tính lương hưu bảo hiểm xã hội (SSO) Thái Lan (2026) Kalkulator Pensiun Hari Tua SSO Thailand (2026) حاسبة معاش الشيخوخة للضمان الاجتماعي (SSO) تايلاند (2026) थाईलैंड एसएसओ (SSO) वृद्धावस्था पेंशन कैलकुलेटर (2026)",
  "pl-dodatek-mieszkanie": "pl-dodatek-mieszkanie Beta PL pl dodatek mieszkanie Kalkulator Dodatku Mieszkaniowego (2026) Poland Housing Allowance (Dodatek Mieszkaniowy) Calculator (2026) 波蘭住房津貼試算器 (Dodatek Mieszkaniowy 2026) 波兰住房津贴计算器 (Dodatek Mieszkaniowy 2026) Polen Wohngeld-Rechner (Dodatek Mieszkaniowy 2026) Calculateur Aide au Logement Pologne (Dodatek Mieszkaniowy 2026) Calcolatore Sussidio Abitativo Polonia (Dodatek Mieszkaniowy 2026) ポーランド住宅手当計算機 (Dodatek Mieszkaniowy 2026) 폴란드 주거 수당 계산기 (Dodatek Mieszkaniowy 2026) Calculadora Subsidio de Vivienda Polonia (Dodatek Mieszkaniowy 2026) Calculadora Auxílio-Moradia Polônia (Dodatek Mieszkaniowy 2026) Калькулятор жилищного пособия Польши (Dodatek Mieszkaniowy 2026) เครื่องคำนวณเงินช่วยค่าที่อยู่อาศัยโปแลนด์ (2026) Tính trợ cấp nhà ở Ba Lan (Dodatek Mieszkaniowy 2026) Kalkulator Tunjangan Perumahan Polandia (2026) Polonya Konut Yardımı Hesaplayıcı (Dodatek Mieszkaniowy 2026) حاسبة بدل السكن البولندي (Dodatek Mieszkaniowy 2026) पोलैंड आवास भत्ता कैलकुलेटर (Dodatek Mieszkaniowy 2026) পোল্যান্ডের আবাসন ভাতার হিসাব (Dodatek Mieszkaniowy, ২০২৬)",
  "ph-minwage-audit": "ph-minwage-audit Beta PH ph minwage audit Philippines DOLE Minimum Wage & Holiday OT Audit 2026 Philippines DOLE Minimum Wage at Holiday OT Audit 2026 菲律賓 DOLE 最低工資與假日加班費稽核 2026 菲律賓 DOLE 最低工資及假日加班費稽核 2026 菲律宾 DOLE 最低工资与假日加班费稽核 2026 フィリピン DOLE 最低賃金・休日残業監査 2026 필리핀 DOLE 최저임금·휴일 초과근무 감사 2026 Philippinen DOLE Mindestlohn- & Feiertags-Überstunden-Audit 2026 Auditoría de Salario Mínimo y Horas Extras DOLE Filipinas 2026 Auditoria de Salário Mínimo e Horas Extras DOLE Filipinas 2026 Auditoria de Salário Mínimo e Horas Extra DOLE Filipinas 2026 Audit Salaire Minimum et Heures Supplémentaires DOLE Philippines 2026 Audit Salario Minimo e Straordinari Festivi DOLE Filippine 2026 Аудит минимальной зарплаты и сверхурочных DOLE Филиппин 2026 تدقيق الحد الأدنى للأجور والعمل الإضافي DOLE الفلبين 2026 फ़िलीपींस DOLE न्यूनतम वेतन और अवकाश ओवरटाइम ऑडिट 2026 ফিলিপাইন DOLE ন্যূনতম মজুরি ও ছুটির ওভারটাইম অডিট 2026 Filipinler DOLE Asgari Ücret ve Tatil Mesai Denetimi 2026 Kiểm Toán Lương Tối Thiểu & Tăng Ca Ngày Lễ DOLE Philippines 2026 ตรวจสอบค่าแรงขั้นต่ำและโอทีวันหยุด DOLE ฟิลิปปินส์ 2026 Audit Upah Minimum & Lembur Hari Libur DOLE Filipina 2026",
  "nz-public-holiday": "nz-public-holiday Beta NZ nz public holiday New Zealand Public Holiday Pay & Alternative Day Calculator (2026) 紐西蘭公眾假期工資與補休日計算器 (2026) 新西兰公众假期工资与补休日计算器 (2026) ニュージーランド祝日給与・代休計算機 (2026) 뉴질랜드 공휴일 수당·대체휴일 계산기 (2026) Calculadora de Pago de Feriados de Nueva Zelanda (2026) Calculateur Jours Fériés Nouvelle-Zélande (2026) Neuseeland Feiertagszuschlag-Rechner (2026) Calculadora de Feriados da Nova Zelândia (2026) Calcolatore Festività Nuova Zelanda (2026) Калькулятор оплаты праздников Новой Зеландии (2026) নিউজিল্যান্ড পাবলিক হলিডে পে ক্যালকুলেটর (2026) Yeni Zelanda Resmi Tatil Ücreti Hesaplayıcı (2026) Tính lương ngày lễ New Zealand (2026) เครื่องคำนวณค่าจ้างวันหยุดนิวซีแลนด์ (2026) Kalkulator Gaji Hari Libur Selandia Baru (2026) حاسبة أجر العطلات الرسمية في نيوزيلندا (2026) न्यूज़ीलैंड पब्लिक हॉलिडे पे कैलकुलेटर (2026)",
  "nz-pie-fif-tax": "nz-pie-fif-tax Beta NZ nz pie fif tax New Zealand PIE (PIR) & FIF Overseas Share Tax Calculator (2026–27) 紐西蘭 PIE (PIR) 與 FIF 海外股票稅務試算器 (2026–27) 新西兰 PIE (PIR) 与 FIF 海外股票税务计算器 (2026–27) ニュージーランド PIE (PIR)・FIF 海外株式税計算機 (2026–27) 뉴질랜드 PIE (PIR) 및 FIF 해외주식 세금 계산기 (2026–27) Calculadora de Impuestos PIE (PIR) y FIF Nueva Zelanda (2026–27) Calculateur Fiscal PIE (PIR) et FIF Nouvelle-Zélande (2026–27) Neuseeland PIE (PIR) & FIF Auslandsaktien-Steuerrechner (2026–27) Calculadora de Impostos PIE (PIR) e FIF Nova Zelândia (2026–27) Calcolatore Fiscale PIE (PIR) e FIF Nuova Zelanda (2026–27) Калькулятор налогов PIE (PIR) и FIF Новой Зеландии (2026–27) নিউজিল্যান্ড PIE (PIR) ও FIF বিদেশী শেয়ার কর ক্যালকুলেটর (2026–27) Yeni Zelanda PIE (PIR) ve FIF Yurt Dışı Hisse Vergisi Hesaplayıcı (2026–27) Tính thuế PIE (PIR) & FIF cổ phiếu nước ngoài New Zealand (2026–27) เครื่องคำนวณภาษี PIE (PIR) และ FIF หุ้นต่างประเทศ นิวซีแลนด์ (2026–27) Kalkulator Pajak PIE (PIR) & FIF Saham Luar Negeri Selandia Baru (2026–27) حاسبة ضرائب PIE (PIR) و FIF للأسهم الأجنبية في نيوزيلندا (2026–27) न्यूज़ीलैंड PIE (PIR) और FIF विदेशी शेयर कर कैलकुलेटर (2026–27)",
  "nz-accommodation-js": "nz-accommodation-js Beta NZ nz accommodation js New Zealand Accommodation Supplement Calculator (2026–27) 紐西蘭住宿補助 (Accommodation Supplement) 試算器 (2026–27) 新西兰住宿补助 (Accommodation Supplement) 计算器 (2026–27) ニュージーランド住宅手当 (Accommodation Supplement) 計算機 (2026–27) 뉴질랜드 주거 보조금 (Accommodation Supplement) 계산기 (2026–27) Calculadora de Subsidio de Alojamiento Nueva Zelanda (2026–27) Calculateur d'Aide au Logement Nouvelle-Zélande (2026–27) Neuseeland Wohngeld-Rechner (Accommodation Supplement 2026–27) Calculadora de Auxílio-Moradia Nova Zelândia (2026–27) Calcolatore Sussidio Alloggio Nuova Zelanda (2026–27) Калькулятор жилищного пособия Новой Зеландии (2026–27) নিউজিল্যান্ড আবাসন ভাতা (Accommodation Supplement) ক্যালকুলেটর (2026–27) Yeni Zelanda Konaklama Desteği (Accommodation Supplement) Hesaplayıcı (2026–27) Tính trợ cấp nhà ở New Zealand (Accommodation Supplement 2026–27) เครื่องคำนวณเงินช่วยเหลือค่าที่พัก นิวซีแลนด์ (2026–27) Kalkulator Tunjangan Akomodasi Selandia Baru (2026–27) حاسبة بدل السكن في نيوزيلندا (2026–27) न्यूज़ीलैंड आवास सहायता (Accommodation Supplement) कैलकुलेटर (2026–27)",
  "nl-zonnepanelen": "nl-zonnepanelen Beta NL nl zonnepanelen Zonnepanelen Saldering 2026 vs 2027 Calculator (NL) Netherlands Solar Saldering 2026 vs 2027 Calculator 荷蘭太陽能淨計量 2026 vs 2027 試算器 荷兰太阳能净计量 2026 vs 2027 计算器 オランダ太陽光発電サルデリング 2026 vs 2027 計算機 네덜란드 태양광 상계제도(Saldering) 2026 vs 2027 계산기 Calculadora Saldering Solar Países Bajos 2026 vs 2027 Calculadora Saldering Solar Países Baixos 2026 vs 2027 Calculateur Saldering Solaire Pays-Bas 2026 vs 2027 Niederlande Solar Saldering 2026 vs 2027 Rechner Calcolatore Saldering Solare Paesi Bassi 2026 vs 2027 Калькулятор солнечной генерации Нидерландов 2026 vs 2027 เครื่องคำนวณโซลาร์เซลล์ Saldering เนเธอร์แลนด์ 2026 vs 2027 Kalkulator Saldering Panel Surya Belanda 2026 vs 2027 Hollanda Güneş Paneli Saldering 2026 vs 2027 Hesaplayıcı নেদারল্যান্ডস সোলার সালডেরিং ২০২৬ বনাম ২০২৭ ক্যালকুলেটর حاسبة الطاقة الشمسية (Saldering) في هولندا 2026 مقابل 2027 नीदरलैंड्स सोलर सैल्डरिंग 2026 बनाम 2027 कैलकुलेटर Máy Tính Điện Mặt Trời Saldering Hà Lan 2026 vs 2027",
  "mx-imss-familia": "mx-imss-familia Beta MX mx imss familia Calculadora IMSS Seguro de Salud para la Familia (Modalidad 33, 2026) Calculadora IMSS Seguro de Salud para la Familia México (2026) Mexico IMSS Family Health Insurance Calculator (Modalidad 33, 2026) 墨西哥 IMSS 家庭健康保險試算器（Modalidad 33，2026） 墨西哥 IMSS 家庭健康保险计算器（Modalidad 33，2026） Mexiko IMSS Familienkrankenversicherung-Rechner (Modalidad 33, 2026) Calculateur Assurance Maladie Familiale IMSS Mexique (Modalidad 33, 2026) Calcolatore Assicurazione Sanitaria Familiare IMSS Messico (2026) メキシコ IMSS 家族健康保険計算機（Modalidad 33・2026） 멕시코 IMSS 가족 건강보험료 계산기 (Modalidad 33, 2026) Calculadora Seguro Saúde Familiar IMSS México (Modalidad 33, 2026) Kalkulator rodzinnego ubezpieczenia zdrowotnego IMSS Meksyk (2026) Калькулятор семейного медстрахования IMSS Мексика (Modalidad 33, 2026) เครื่องคำนวณประกันสุขภาพครอบครัว IMSS เม็กซิโก (Modalidad 33, 2026) Tính bảo hiểm y tế gia đình IMSS Mexico (Modalidad 33, 2026) Kalkulator Asuransi Kesehatan Keluarga IMSS Meksiko (Modalidad 33, 2026) Meksika IMSS Aile Sağlık Sigortası Hesaplayıcı (Modalidad 33, 2026) حاسبة التأمين الصحي العائلي IMSS في المكسيك (2026) मेक्सिको IMSS पारिवारिक स्वास्थ्य बीमा कैलकुलेटर (Modalidad 33, 2026) মেক্সিকোর IMSS পারিবারিক স্বাস্থ্যবিমার হিসাব (Modalidad 33, ২০২৬)",
  "mx-horas-extra": "mx-horas-extra Beta MX mx horas extra Calculadora de Horas Extra y Exención ISR (México 2026) Calculadora de Horas Extra y Exención ISR México (2026) Mexico Overtime & ISR Exemption Calculator (Horas Extra 2026) 墨西哥加班費與 ISR 免稅額試算器 (Horas Extra 2026) 墨西哥加班费与 ISR 免税额计算器 (Horas Extra 2026) Mexiko Überstunden- & ISR-Freibetrag-Rechner (2026) Calculateur Heures Supplémentaires & ISR Mexique (2026) Calcolatore Straordinari ed Esenzione ISR Messico (2026) メキシコ残業代・ISR非課税枠計算機 (2026) 멕시코 초과근무 및 ISR 면세 한도 계산기 (2026) Calculadora Horas Extras e Isenção ISR México (2026) Kalkulator nadgodzin i zwolnienia ISR Meksyk (2026) Калькулятор сверхурочных и льготы ISR Мексика (2026) เครื่องคำนวณค่าล่วงเวลาและยกเว้น ISR เม็กซิโก (2026) Tính lương tăng ca và miễn thuế ISR Mexico (2026) Kalkulator Lembur & Pembebasan ISR Meksiko (2026) Meksika Fazla Mesai ve ISR İstisna Hesaplayıcı (2026) حاسبة العمل الإضافي وإعفاء ISR في المكسيك (2026) मेक्सिको ओवरटाइम और ISR छूट कैलकुलेटर (2026) মেক্সিকোর ওভারটাইম মজুরি ও ISR করছাড়ের হিসাব (২০২৬)",
  "jp-tedori-calc": "jp-tedori-calc Beta JP jp tedori calc 手取り・社会保険・税金シミュレーター（2026年・令和8年改正対応） Japan Salary Take-Home (手取り) & Social Insurance Calculator 2026 日本薪資實領（手取り）與社會保險稅金試算器（2026 年令和 8 年改正） 日本薪资实发（手取り）与社会保险税金计算器（2026 年令和 8 年改正） 일본 실수령액(테도리) 및 사회보험·세금 계산기 (2026) Calculadora de Salario Neto (Tedori) y Seguridad Social de Japón (2026) Simulateur de Salaire Net (Tedori) et Cotisations Japon (2026) Japan Nettolohn- (Tedori) & Sozialversicherungsrechner (2026) Calculadora de Salário Líquido (Tedori) e Impostos do Japão (2026) Calcolatore Stipendio Netto (Tedori) e Contributi Giappone (2026) Калькулятор чистой зарплаты (Тедори) и налогов Японии (2026) জাপান বেতন টেক-হোম (টেডোরি) ও সামাজিক বীমা ক্যালকুলেটর (২০২৬) Japonya Net Maaş (Tedori) ve Sosyal Güvenlik Hesaplayıcı (2026) Công cụ tính Lương thực lĩnh (Tedori) & Bảo hiểm Nhật Bản (2026) เครื่องคำนวณเงินเดือนสุทธิ (เทโดริ) และประกันสังคมญี่ปุ่น (2026) Kalkulator Gaji Bersih (Tedori) & Asuransi Sosial Jepang (2026) حاسبة الراتب الصافي (تيدوري) والتأمين الاجتماعي في اليابان (2026) जापान वेतन टेक-होम (तेदोरी) और सामाजिक बीमा कैलकुलेटर (2026)",
  "jp-hoken-retire": "jp-hoken-retire Beta JP jp hoken retire 退職後の健康保険 比較シミュレーター（任意継続 vs 国民健康保険 2026） Japan Health Insurance Continuation (任意継続 vs 国保) Calculator 2026 日本離職後健康保險比較試算器（任意繼續 vs 國民健康保險 2026） 日本离职后健康保险比较计算器（任意继续 vs 国民健康保险 2026） 일본 퇴직 후 건강보험 비교 계산기 (임의계속 vs 국민건강보험 2026) Comparador de Seguro Médico tras Dejar Empleo en Japón (2026) Comparateur Assurance Santé Post-Emploi Japon (Nini Keizoku vs Kokuho 2026) Japan Krankenversicherung nach Kündigung Vergleich (2026) Comparador de Seguro Saúde Pós-Demissão Japão (2026) Confronto Assicurazione Sanitaria Post-Lavoro Giappone (2026) Сравнение медстраховки после увольнения в Японии (2026) জাপান চাকরি ছাড়ার পর স্বাস্থ্য বীমা তুলনা ক্যালকুলেটর (২০২৬) Japonya İşten Ayrılma Sonrası Sağlık Sigortası Karşılaştırıcı (2026) So sánh Bảo hiểm Y tế sau Nghỉ việc Nhật Bản (2026) เครื่องเปรียบเทียบประกันสุขภาพหลังลาออก ญี่ปุ่น (2026) Perbandingan Asuransi Kesehatan Pasca-Resign Jepang (2026) مقارنة التأمين الصحي بعد ترك العمل في اليابان (2026) जापान नौकरी छोड़ने के बाद स्वास्थ्य बीमा तुलना कैलकुलेटर (2026)",
  "in-medicine-ceiling": "in-medicine-ceiling Beta IN in medicine ceiling India NPPA Medicine Ceiling Price & Overcharge Calculator (2026) 印度 NPPA 藥品上限價與超收檢測試算 (2026) 印度 NPPA 药品上限价与超收检测计算器 (2026) インド NPPA 医薬品上限価格・過大請求チェック計算機 (2026) 인도 NPPA 의약품 상한가·과다청구 확인 계산기 (2026) Calculadora Precio Tope de Medicamentos NPPA India (2026) Calculadora Preço Teto de Medicamentos NPPA Índia (2026) Calculateur Prix Plafond Médicaments NPPA Inde (2026) Indien NPPA Medikamenten-Höchstpreis & Überpreis-Rechner (2026) Calcolatore Prezzo Massimo Farmaci NPPA India (2026) Калькулятор предельной цены лекарств NPPA Индии (2026) Hindistan NPPA İlaç Tavan Fiyat ve Fazla Ücret Hesaplayıcı (2026) حاسبة السعر الأقصى للأدوية NPPA الهند (2026) भारत NPPA दवा अधिकतम मूल्य (MRP) और ओवरचार्ज कैलकुलेटर (2026) ভারত NPPA ওষুধের সর্বোচ্চ মূল্য ও ওভারচার্জ ক্যালকুলেটর (2026) Kalkulator Harga Eceran Tertinggi Obat NPPA India (2026) Máy Tính Giá Trần Thuốc NPPA Ấn Độ (2026) เครื่องคำนวณเพดานราคายา NPPA อินเดีย (2026)",
  "in-freelance-presumptive": "in-freelance-presumptive Beta IN in freelance presumptive India Freelancer Presumptive Tax Calculator FY 2025–26 & 2026–27 (Sec 44ADA / 44AD) 印度自由工作者推定稅計算機 FY 2025–26 & 2026–27（Sec 44ADA / 44AD） 印度自由职业者推定税计算器 FY 2025–26 & 2026–27（Sec 44ADA / 44AD） インド フリーランスみなし課税計算機 FY 2025–26 & 2026–27（44ADA / 44AD） 인도 프리랜서 추정과세 계산기 FY 2025–26 & 2026–27 (Sec 44ADA / 44AD) Calculadora Impuesto Presuntivo Freelance India FY 2025–26 y 2026–27 (Sec 44ADA / 44AD) Calculateur Impôt Forfaitaire Freelance Inde FY 2025–26 & 2026–27 (Sec 44ADA / 44AD) Indien Freelancer Pauschalsteuerrechner FY 2025–26 & 2026–27 (Sec 44ADA / 44AD) Calculadora Imposto Presumido Freelancer Índia FY 2025–26 e 2026–27 (Sec 44ADA / 44AD) Calcolatore Imposta Presuntiva Freelance India FY 2025–26 e 2026–27 (Sec 44ADA / 44AD) Калькулятор вменённого налога фрилансеров Индии FY 2025–26 и 2026–27 (Sec 44ADA / 44AD) India Freelancer Forfaitaire Belasting Calculator FY 2025–26 & 2026–27 (Sec 44ADA / 44AD) ভারত ফ্রিল্যান্সার প্রিজাম্পটিভ ট্যাক্স ক্যালকুলেটর FY 2025–26 ও 2026–27 (44ADA / 44AD) Hindistan Freelancer Götürü Vergi Hesaplayıcı FY 2025–26 & 2026–27 (Sec 44ADA / 44AD) Máy tính thuế khoán Freelancer Ấn Độ FY 2025–26 & 2026–27 (Sec 44ADA / 44AD) เครื่องคำนวณภาษีเหมาจ่ายฟรีแลนซ์อินเดีย FY 2025–26 & 2026–27 (Sec 44ADA / 44AD) Kalkulator Pajak Presumtif Freelancer India FY 2025–26 & 2026–27 (Sec 44ADA / 44AD) حاسبة الضريبة التقديرية للمستقلين في الهند FY 2025–26 و 2026–27 (Sec 44ADA / 44AD) भारत फ्रीलांसर प्रिजम्प्टिव टैक्स कैलकुलेटर FY 2025–26 & 2026–27 (Sec 44ADA / 44AD)",
  "ie-myfuturefund": "ie-myfuturefund Beta IE ie myfuturefund Ireland MyFutureFund Auto-Enrolment Pension Calculator 2026 愛爾蘭 MyFutureFund 自動提撥退休金試算 2026 爱尔兰 MyFutureFund 自动提拨退休金试算 2026 アイルランド MyFutureFund 自動加入年金計算機 2026 아일랜드 MyFutureFund 자동가입 연금 계산기 2026 Calculadora de Pensión MyFutureFund Irlanda 2026 Calculateur Retraite MyFutureFund Irlande 2026 Irland MyFutureFund Renten-Rechner 2026 Calculadora de Pensão MyFutureFund Irlanda 2026 Calcolatore Pensione MyFutureFund Irlanda 2026 Калькулятор пенсии MyFutureFund Ирландия 2026 Ierland MyFutureFund Pensioen Calculator 2026 আয়ারল্যান্ড MyFutureFund অটো-এনরোলমেন্ট পেনশন ক্যালকুলেটর ২০২৬ İrlanda MyFutureFund Otomatik Katılım Emeklilik Hesaplayıcı 2026 Tính lương hưu tự động MyFutureFund Ireland 2026 เครื่องคำนวณบำนาญอัตโนมัติ MyFutureFund ไอร์แลนด์ 2026 Kalkulator Pensiun Otomatis MyFutureFund Irlandia 2026 حاسبة معاش MyFutureFund التلقائي أيرلندا 2026 आयरलैंड MyFutureFund ऑटो-एनरोलमेंट पेंशन कैलकुलेटर 2026",
  "hk-care-voucher": "hk-care-voucher Beta HK hk care voucher 香港長者社區照顧服務券 (CCSV) 2026–27 共同付款計算機 香港長者社區照顧服務券 (CCSV) 2026–27 共同付款試算器 香港长者社区照顾服务券 (CCSV) 2026–27 共同付款计算器 Hong Kong CCSV Elderly Care Voucher Calculator (2026–27) 香港 高齢者地域介護サービス券 (CCSV) 計算機 (2026–27) 홍콩 노인 지역돌봄 서비스 바우처 (CCSV) 계산기 (2026–27) Calculadora de Vales de Cuidado Comunitario (CCSV) Hong Kong (2026–27) Calculadora de Voucher de Cuidados Comunitários (CCSV) Hong Kong (2026–27) Calculadora de Vale de Cuidados Comunitários (CCSV) Hong Kong (2026–27) Calculateur de Chèque Soins Communautaires (CCSV) Hong Kong (2026–27) Hongkong CCSV Pflegegutschein-Rechner (2026–27) Calcolatore Voucher Assistenza Anziani (CCSV) Hong Kong (2026–27) Калькулятор ваучеров по уходу за пожилыми (CCSV) Гонконг (2026–27) حاسبة قسيمة الرعاية المجتمعية للمسنين (CCSV) هونغ كونغ (2026–27) हांगकांग बुजुर्ग सामुदायिक देखभाल वाउचर (CCSV) कैलकुलेटर (2026–27) হংকং প্রবীণ কমিউনিটি কেয়ার ভাউচার (CCSV) ক্যালকুলেটর (2026–27) Hong Kong Yaşlı Bakım Kuponu (CCSV) Hesaplayıcı (2026–27) Tính Phiếu Chăm Sóc Người Cao Tuổi (CCSV) Hồng Kông (2026–27) เครื่องคำนวณบัตรกำนัลดูแลผู้สูงอายุ (CCSV) ฮ่องกง (2026–27) Kalkulator Voucher Perawatan Lansia (CCSV) Hong Kong (2026–27)",
  "hk-working-family": "hk-working-family Beta HK hk working family Hong Kong Working Family Allowance (WFA) Calculator (2026–27) 香港在職家庭津貼 (WFA) 試算器 (2026–27) 香港在职家庭津贴 (WFA) 计算器 (2026–27) 香港 在職家庭手当 (WFA) 計算機 (2026–27) 홍콩 재직가정수당 (WFA) 계산기 (2026–27) Calculadora Subsidio Familiar Laboral Hong Kong (WFA 2026–27) Calculateur Allocation Famille Active Hong Kong (WFA 2026–27) Hongkong Working Family Allowance (WFA) Rechner (2026–27) Calculadora Subsídio Familiar Hong Kong (WFA 2026–27) Calcolatore Sussidio Famiglia Lavoratrice Hong Kong (WFA 2026–27) Калькулятор пособия работающим семьям Гонконга (WFA 2026–27) হংকং ওয়ার্কিং ফ্যামিলি অ্যালাউন্স ক্যালকুলেটর (2026–27) Hong Kong Çalışan Aile Yardımı (WFA) Hesaplayıcı (2026–27) Tính trợ cấp gia đình đi làm Hồng Kông (WFA 2026–27) เครื่องคำนวณเงินอุดหนุนครอบครัวทำงานฮ่องกง (WFA 2026–27) Kalkulator Tunjangan Keluarga Pekerja Hong Kong (WFA 2026–27) حاسبة بدل الأسر العاملة في هونغ كونغ (WFA 2026–27) हांगकांग वर्किंग फैमिली अलाउंस कैलकुलेटर (2026–27)",
  "hk-fdh-helper": "hk-fdh-helper Beta HK hk fdh helper 香港外傭僱主成本及長服金試算器 (2026) 香港外傭僱主成本及長服金計算機 (2026) 香港外佣雇主成本及长服金计算器 (2026) Hong Kong Domestic Helper Employer Cost & LSP Calculator (2026) 香港 外国人メイド雇用コスト・長期服務金計算機 (2026) 홍콩 가사도우미 고용비용 및 장기근속수당 계산기 (2026) Calculadora de Costo de Empleada Doméstica y LSP en Hong Kong (2026) Calculadora de Custo de Empregada Doméstica e LSP em Hong Kong (2026) Calculadora de Custo de Empregada Doméstica e LSP em Hong Kong (2026) Calculateur Coût Aide Domestique & LSP Hong Kong (2026) Hongkong Haushaltshilfe-Kosten- & LSP-Rechner (2026) Calcolatore Costo Collaboratrice Domestica e LSP Hong Kong (2026) Калькулятор расходов на домработницу и LSP в Гонконге (2026) حاسبة تكلفة العمالة المنزلية ومكافأة الخدمة هونغ كونغ (2026) हांगकांग घरेलू सहायक नियोक्ता लागत और एलएसपी कैलकुलेटर (2026) হংকং গৃহকর্মী নিয়োগকর্তা খরচ ও এলএসপি ক্যালকুলেটর (2026) Hong Kong Ev Yardımcısı İşveren Maliyeti ve LSP Hesaplayıcı (2026) Tính Chi Phí Thuê Giúp Việc & Trợ Cấp Thâm Niên Hồng Kông (2026) เครื่องคำนวณค่าจ้างแม่บ้านและเงินชดเชย ฮ่องกง (2026) Kalkulator Biaya Majikan PRT & Uang Masa Kerja Hong Kong (2026)",
  "fr-prime-activite": "fr-prime-activite Beta FR fr prime activite France CAF Prime d'Activité Calculator (2026) 法國 CAF 勞動津貼 Prime d'activité 試算 (2026) 法国 CAF 劳动补贴 Prime d'activité 计算器 (2026) フランス CAF 就労手当（Prime d'activité）計算機 (2026) 프랑스 CAF 근로장려금(Prime d'activité) 계산기 (2026) Calculadora Prime d'activité CAF Francia (2026) Calculadora Prime d'activité CAF França (2026) Simulateur Prime d'activité CAF (2026) Frankreich CAF Prime d'activité Rechner (2026) Calcolatore Prime d'activité CAF Francia (2026) Калькулятор пособия Prime d'activité CAF Франция (2026) Fransa CAF Prime d'activité Hesaplayıcı (2026) حاسبة علاوة النشاط Prime d'activité فرنسا CAF (2026) फ्रांस CAF प्राइम डी'एक्टिविटे कैलकुलेटर (2026) ফ্রান্স CAF প্রাইম ডি'অ্যাক্টিভিতে ক্যালকুলেটর (2026) Kalkulator Prime d'activité CAF Prancis (2026) Máy Tính Trợ Cấp Prime d'activité CAF Pháp (2026) เครื่องคำนวณเงินอุดหนุน Prime d'activité CAF ฝรั่งเศส (2026)",
  "ch-ahv-13": "ch-ahv-13 Beta CH ch ahv 13 13. AHV-Rente Rechner Schweiz (Dezember 2026) Switzerland 13th AHV Pension Calculator (December 2026) 瑞士第 13 個月 AHV 退休金試算器 (2026) 瑞士第 13 个月 AHV 退休金计算器 (2026) Calculateur 13e rente AVS Suisse (Décembre 2026) Calcolatore 13a rendita AVS Svizzera (Dicembre 2026) スイス第13回AHV老齢年金計算機 (2026年12月) 스위스 제13개월 AHV 노령연금 계산기 (2026년 12월) Calculadora 13.ª Pensión AHV Suiza (Diciembre 2026) Calculadora 13.ª Pensão AHV Suíça (Dezembro 2026) Калькулятор 13-й пенсии AHV Швейцарии (Декабрь 2026) เครื่องคำนวณบำนาญ AHV เดือนที่ 13 สวิตเซอร์แลนด์ (2026) Tính lương hưu AHV tháng 13 Thụy Sĩ (Tháng 12/2026) Kalkulator Pensiun AHV ke-13 Swiss (Desember 2026) İsviçre 13. AHV Emekli Maaşı Hesaplayıcı (Aralık 2026) حاسبة معاش AHV الثالث عشر في سويسرا (ديسمبر 2026) स्विट्ज़रलैंड 13वीं AHV पेंशन कैलकुलेटर (दिसंबर 2026) সুইজারল্যান্ড ১৩তম AHV পেনশন ক্যালকুলেটর (ডিসেম্বর ২০২৬)",
  "ca-on-overtime": "ca-on-overtime Beta CA ca on overtime Ontario ESA Overtime & Holiday Pay Calculator (2026) Calculateur heures supp. et jours fériés Ontario LNE (2026) 安大略省 ESA 加班費與國定假日薪資試算器 (2026) 安大略省 ESA 加班费与法定假日薪资计算器 (2026) オンタリオ州 ESA 残業代・祝日手当計算機 (2026) 온타리오주 ESA 초과근무·공휴일 수당 계산기 (2026) Calculadora de Horas Extras y Feriados Ontario ESA (2026) Ontario ESA Überstunden- & Feiertagsvergütung Rechner (2026) Calculadora de Horas Extras e Feriados Ontário ESA (2026) Calcolatore Straordinari e Festività Ontario ESA (2026) Калькулятор сверхурочных и праздничных Онтарио ESA (2026) เครื่องคำนวณค่าล่วงเวลาและวันหยุด ออนแทรีโอ ESA (2026) Tính lương làm thêm và ngày lễ Ontario ESA (2026) Kalkulator Lembur & Hari Libur Ontario ESA (2026) Ontario ESA Fazla Mesai ve Resmi Tatil Ücreti Hesaplayıcı (2026) حاسبة العمل الإضافي والعطلات الرسمية أونتاريو ESA (2026) ओंटारियो ESA ओवरटाइम और सार्वजनिक अवकाश वेतन कैलकुलेटर (2026) অন্টারিও ESA ওভারটাইম ও সরকারি ছুটির বেতন ক্যালকুলেটর (2026)",
  "ca-grocery-cwb": "ca-grocery-cwb Beta CA ca grocery cwb Canada Groceries & Essentials Benefit + CWB Calculator (2026) 加拿大食品雜貨津貼與工作福利 (CGEB & CWB) 試算器 (2026) 加拿大食品杂货津贴与工作福利 (CGEB & CWB) 计算器 (2026) カナダ食料品給付金・勤労給付金 (CGEB & CWB) 計算機 (2026) 캐나다 식료품 수당 및 근로 혜택 (CGEB & CWB) 계산기 (2026) Calculateur Prestation canadienne pour l’épicerie + ACT (2026) Kanada Lebensmittel- & Arbeitnehmerleistung (CGEB & CWB) Rechner (2026) Calculadora de Prestación de Comestibles y CWB Canadá (2026) Calculadora de Benefício de Alimentos e CWB Canadá (2026) Calcolatore Sussidio Alimentare e CWB Canada (2026) Canada Boodschappen- & Werkvoordeel (CGEB & CWB) Calculator (2026) Калькулятор пособий CGEB и CWB Канады (2026) কানাডা মুদি ও কর্মী সুবিধা (CGEB ও CWB) ক্যালকুলেটর (2026) Kanada Market ve Çalışan Yardımı (CGEB & CWB) Hesaplayıcı (2026) Tính trợ cấp thực phẩm & người lao động Canada CGEB & CWB (2026) เครื่องคำนวณเงินช่วยเหลือค่าอาหารและแรงงานแคนาดา CGEB & CWB (2026) Kalkulator Tunjangan Bahan Pokok & Pekerja Kanada CGEB & CWB (2026) حاسبة إعانة البقالة ومزايا العمال في كندا CGEB و CWB (2026) कनाडा किराना एवं श्रमिक लाभ (CGEB और CWB) कैलकुलेटर (2026)",
  "be-groeipakket": "be-groeipakket Beta BE be groeipakket Belgium Flanders Groeipakket Calculator (2026) 比利時法蘭德斯兒童津貼 (Groeipakket) 試算器 (2026) 比利时佛兰德斯儿童津贴 (Groeipakket) 计算器 (2026) ベルギー・フランダース児童手当 (Groeipakket) 計算機 (2026) 벨기에 플랑드르 아동수당 (Groeipakket) 계산기 (2026) Vlaams Groeipakket Calculator (2026) Calculateur Groeipakket Flandre Belgique (2026) Belgien Flandern Groeipakket Rechner (2026) Calculadora Groeipakket Flandes Bélgica (2026) Calculadora Groeipakket Flandres Bélgica (2026) Calcolatore Groeipakket Fiandre Belgio (2026) Калькулятор Groeipakket Фландрии (2026) বেলজিয়াম ফ্ল্যান্ডার্স গ্রোইপ্যাকেট ক্যালকুলেটর (2026) Belçika Flaman Bölgesi Groeipakket Hesaplayıcı (2026) Tính trợ cấp trẻ em Groeipakket Flanders Bỉ (2026) เครื่องคำนวณเงินอุดหนุนเด็ก Groeipakket แฟลนเดอร์ส เบลเยียม (2026) Kalkulator Groeipakket Flanders Belgia (2026) حاسبة علاوة الأطفال Groeipakket في فلاندرز بلجيكا (2026) बेल्जियम फ़्लैंडर्स ग्रोइपकेट कैलकुलेटर (2026)",
  "au-retail-award": "au-retail-award Beta AU au retail award Australia Retail Award (MA000004) Penalty Rates Calculator (2026) 澳洲零售業勞資裁定 (MA000004) 假日倍率與加班費試算器 (2026) 澳大利亚零售业劳资裁定 (MA000004) 节假日倍率与加班费计算器 (2026) Australien Einzelhandel-Tarif (MA000004) Zuschlagsrechner (2026) Calculateur Taux Majorés Commerce Australie (MA000004 2026) Calcolatore Maggiorazioni Commercio Australia (MA000004 2026) オーストラリア小売業アワード (MA000004) 割増賃金計算機 (2026) 호주 소매업 어워드 (MA000004) 휴일·연장수당 계산기 (2026) Calculadora Recargos Comercio Australia (MA000004 2026) Calculadora Adicionais Varejo Austrália (MA000004 2026) Калькулятор надбавок в ритейле Австралии (MA000004 2026) เครื่องคำนวณค่าล่วงเวลาและวันหยุดค้าปลีกออสเตรเลีย (MA000004 2026) Tính lương làm thêm ngành bán lẻ Úc (MA000004 2026) Kalkulator Tarif Lembur & Hari Libur Ritel Australia (MA000004 2026) Avustralya Perakende Ödülü (MA000004) Fazla Mesai Hesaplayıcı (2026) حاسبة أجور العمل الإضافي والعطلات لقطاع التجزئة الأسترالي (MA000004 2026) ऑस्ट्रेलिया रिटेल अवार्ड (MA000004) पेनल्टी रेट्स कैलकुलेटर (2026) অস্ট্রেলিয়ার খুচরা ব্যবসায় বিশেষ মজুরির হার ও ওভারটাইম হিসাব (MA000004, ২০২৬)",
  "au-rent-assistance": "au-rent-assistance Beta AU au rent assistance Australia Commonwealth Rent Assistance (CRA) Calculator (2026) 澳洲聯邦租金補助 (CRA) 試算器 (2026) 澳大利亚联邦租金补助 (CRA) 计算器 (2026) Australien Mietzuschuss-Rechner (CRA 2026) Calculateur Aide au Loyer Australie (CRA 2026) Calcolatore Sussidio Affitto Australia (CRA 2026) オーストラリア家賃補助 (CRA) 計算機 (2026) 호주 연방 임대료 보조금 (CRA) 계산기 (2026) Calculadora Asistencia de Alquiler Australia (CRA 2026) Calculadora Auxílio-Aluguel Austrália (CRA 2026) Калькулятор субсидии на аренду Австралии (CRA 2026) เครื่องคำนวณเงินช่วยค่าเช่าบ้านออสเตรเลีย (CRA 2026) Tính trợ cấp tiền thuê nhà Úc (CRA 2026) Kalkulator Bantuan Sewa Australia (CRA 2026) Avustralya Kira Yardımı (CRA) Hesaplayıcı (2026) حاسبة إعانة الإيجار الأسترالية (CRA 2026) ऑस्ट्रेलिया रेंट असिस्टेंस (CRA) कैलकुलेटर (2026) অস্ট্রেলিয়ার কেন্দ্রীয় সরকারের বাড়িভাড়া সহায়তা (CRA) হিসাব (২০২৬)",
  "au-payg-net": "au-payg-net Beta AU au payg net Australia PAYG Take-Home Pay & 12% Super Calculator (2026–27) 澳洲 PAYG 稅後實領薪資與 12% 退休金試算器 (2026–27) 澳大利亚 PAYG 税后实发工资与 12% 养老金计算器 (2026–27) Australien Nettolohn- & 12% Super-Rechner (PAYG 2026–27) Calculateur Salaire Net PAYG & Super 12% Australie (2026–27) Calcolatore Stipendio Netto PAYG e Super 12% Australia (2026–27) オーストラリア PAYG 手取り給与・12% スーパー計算機 (2026–27) 호주 PAYG 실수령액 및 12% 연금(Super) 계산기 (2026–27) Calculadora Salario Neto PAYG y Super 12% Australia (2026–27) Calculadora Salário Líquido PAYG e Super 12% Austrália (2026–27) Калькулятор зарплаты PAYG и Super 12% Австралии (2026–27) เครื่องคำนวณเงินเดือนสุทธิ PAYG และ Super 12% ออสเตรเลีย (2026–27) Tính lương thực nhận PAYG & Super 12% Úc (2026–27) Kalkulator Gaji Bersih PAYG & Super 12% Australia (2026–27) Avustralya PAYG Net Maaş ve %12 Super Hesaplayıcı (2026–27) حاسبة صافي الراتب PAYG والتقاعد 12% في أستراليا (2026–27) ऑस्ट्रेलिया PAYG टेक-होम पे और 12% सुपर कैलकुलेटर (2026–27) অস্ট্রেলিয়ার PAYG কর কাটার পর বেতন ও ১২% সুপারঅ্যানুয়েশন হিসাব (২০২৬–২৭)",
  "topdown-quest": "topdown-quest dungeon sword key 迷宮 鑰匙 地牢 Relic Keep 劍士古堡探險 剑士古堡探险 聖遺物の古城 유물 고성 탐험 Fortaleza Reliquia Forte das Relíquias Donjon des Reliques Relikt-Burg Rocca delle Reliquie Крепость Реликвий Yadigâr Kalesi قلعة الآثار रेलिक कीप রেলিক কিপ Benteng Relik Pháo Đài Cổ Vật ป้อมโบราณวัตถุ",
  "taiko-tap": "taiko-tap drum rhythm 太鼓 節奏 鼓面 Beat Drum 雙鍵太鼓節拍 双键太鼓节拍 ビート太鼓 비트 북 리듬 Tambor Rítmico Tambor Rítmico Tambour Rythmé Rhythmus-Trommel Tamburo Ritmico Ритм-барабан Ritim Davulu طبل الإيقاع बीट ड्रम বিট ড্রাম Drum Irama Trống Nhịp Điệu กลองจังหวะ",
  "mini-town": "mini-town town city sim 城鎮 模擬 建設 Tiny Town 微型像素模擬小鎮 微型像素模拟小镇 ミニ画素タウン 미니 픽셀 타운 Pueblo Pixel Vila Pixel Mini Ville Pixel Mini-Pixelstadt Piccola Città Pixel Мини-городок Mini Piksel Kasaba البلدة المصغرة टाइनी टाउन টাইনি টাউন Kota Mini Piksel Thị Trấn Tí Hon เมืองพิกเซลจิ๋ว",
  "air-hockey": "air-hockey air hockey disk 氣墊球 雙人 反彈 Air Disk 街機氣墊球對決 街机气垫球对决 エアディスク対決 에어 디스크 대전 Disco de Aire Disco de Ar Palet sur Air Luft-Puck Duell Disco ad Aria Аэро-шайба Hava Diski قرص الهواء एयर डिस्क এয়ার ডিস্ক Cakram Udara Khúc Côn Cầu Khí แอร์ดิสก์ประลอง",
  "line-claim": "line-claim area line land 畫線 領地 圈地 Area Cut 幾何畫線圈地 几何画线圈地 ライン陣取り 라인 땅따먹기 Corte de Área Corte de Área Découpe de Zone Gebiets-Schnitt Taglia Zona Захват Поля Alan Kesme تحديد المساحة एरिया कट এরিয়া কাট Potong Area Vẽ Vây Đất ขีดเส้นยึดพื้นที่",
  "street-brawl": "street-brawl street punches brawl 街機 拳擊 飛踢 Alley Brawl 街頭清版拳王 街头清版拳王 ストリート拳王 스트리트 브롤 Pelea Callejera Briga de Rua Bagarre de Rue Straßenkampf Rissa di Strada Уличный Бой Sokak Dövüşü شجار الشارع एली ब्रॉल অ্যালি ব্রল Tawuran Jalanan Quyền Vương Đường Phố ศึกหมัดข้างถนน",
  "pixel-rpg": "pixel-rpg rpg pixel quest 冒險 回合 魔力 Quest 86 指令勇者試煉 指令勇者试炼 クエスト86 퀘스트 86 Gesta 86 Jornada 86 Quête 86 Quest 86 Impresa 86 Квест 86 Görev 86 مهمة 86 क्वेस्ट 86 কোয়েস্ট 86 Petualangan 86 Hiệp Sĩ 86 เควสต์ 86",
  "retro-pairs": "retro-pairs memory pairs pixel 翻牌 配對 記憶 Pixel Pairs 懷舊翻牌記憶 怀旧翻牌记忆 レトロ神経衰弱 레트로 카드 짝맞추기 Parejas Retro Pares Retrô Paires Rétro Retro-Paare Coppie Retrò Ретро-пары Retro Eşleştirme أزواج البكسل पिक्सेल पेयर्स পিক্সেল পেয়ার্স Pasangan Retro Lật Thẻ Cổ Điển จับคู่การ์ดเรโทร",
  "rope-swing": "rope-swing jungle swing vine log 叢林 藤蔓 滾木 Vine Run 1982 叢林盪藤蔓 1982 丛林荡藤蔓 ジャングルツタ渡り 정글 덩굴 타기 Salto en Lianas Cipó na Selva Lianes en Jungle Dschungel-Liane Liane nella Giungla Лианы Джунглей Orman Sarmaşığı تأرجح الأدغال जंगल बेल झूला জঙ্গল লতা দোল Ayun Liana Hutan Đu Dây Rừng Rậm โหนเถาวัลย์ผจญภัย",
  "excite-hill": "excite-hill motorbike motocross 山丘 越野 機車 Dirt Jump 1984 越野跳台賽 1984 越野跳台赛 ダートジャンプ 오프로드 점프 Salto Motocross Salto na Terra Saut Motocross Motocross-Sprung Salto Cross Мотокросс Прыжок Motokros Zıplama سباق القفز الترابي डर्ट जंप रेस ডার্ট জাম্প রেস Lompat Motokros Đua Xe Địa Hình แข่งวิบากกระโดดเนิน",
  "qbert-hop": "qbert-hop hop isometric cubes 跳格 方塊 斜跳 Prism Hop 1982 金字塔跳色 1982 金字塔跳色 ピラミッドホップ 피라미드 점프 Salto Prisma Salto Prisma Saut Prisme Prismen-Sprung Salto Prisma Прыжок Пирамиды Prizma Zıplama قفز الهرم प्रिज़्म हॉप প্রিজম হপ Lompat Prisma Nhảy Kim Tự Tháp กระโดดพีระมิด",
  "centi-grid": "centi-grid garden bug mushroom 長蟲 蘑菇 射擊 Spore Trail 1980 蘑菇節蟲 1980 蘑菇节虫 キノコ節虫シューター 버섯 마디벌레 슈터 Senda de Esporas Trilha de Esporos Piste aux Spores Sporenpfad Sentiero Spore Грибной След Spor İzi مسار الفطر स्पोर ट्रेल স্পোর ট্রেইল Jejak Spora Rừng Nấm Rết Đốt ตะขาบดงเห็ด",
  "lunar-pad": "lunar-pad lunar lander moon fuel 登月 推力 降落 Lunar Pad 79 1979 月球登陸器 1979 月球登陆器 月面着陸船 79 달 착륙선 79 Aterrizaje Lunar 79 Pouso Lunar 79 Alunisseur 79 Mondlander 79 Modulo Lunare 79 Лунный Модуль 79 Ay İniş Aracı 79 مركبة القمر 79 लूनर पैड 79 লুনার প্যাড ৭৯ Pendarat Bulan 79 Đổ Bộ Mặt Trăng 79 ยานลงจอดดวงจันทร์ 79",
  "bubble-trap": "bubble-trap bubbles arcade monsters 泡泡 連鎖 怪物 Bubble Cavern 86 1986 吐泡泡困敵大作戰 1986 吐泡泡困敌大作战 1986 バブル洞窟大作戦 1986 버블 동굴 대작전 Caverna Burbuja 86 Caverna Bolha 86 Caverne Bulles 86 Blasenhöhle 86 Caverna Bolle 86 Пещера Пузырей 86 Balon Mağarası 86 كهف الفقاعات 86 बबल कैवर्न 86 বাবল ক্যাভার্ন ৮৬ Gua Gelembung 86 Hang Bong Bóng 86 ถ้ำฟองสบู่ 86",
  "pixel-fighter": "pixel-fighter duel block counter 像素 格鬥 防守 Dojo Duel 91 2D 橫向格鬥王 2D 横向格斗王 道場デュエル 91 도장 격투 91 Duelo Dojo 91 Duelo Dojo 91 Duel Dojo 91 Dojo-Duell 91 Duello Dojo 91 Додзё Дуэль 91 Dojo Düello 91 مبارزة الدوجو 91 डोजो ड्यूल 91 ডোজো ডুয়েল ৯১ Duel Dojo 91 Đấu Võ Đài 91 ประลองโดโจ 91",
  "wire-loop": "wire-loop wire loop ring 電流急急棒 金屬環 Spark Wire 電流急急棒 电流急急棒 イライラ電撃ワイヤー 전류 미로 봉 Cable Eléctrico Fio Elétrico Fil Électrique Heißer Draht Filo Elettrico Электропровод Elektrikli Tel سلك الكهرباء स्पार्क वायर স্পার্ক ওয়্যার Kawat Listrik Dây Điện Thử Tay ลวดไฟฟ้ามือสั่น",
  "whack-mole": "whack-mole mole tap arcade 打地鼠 反應 Mole Pop 夜市打地鼠 夜市打地鼠 縁日モグラたたき 야시장 두더지 잡기 Golpea al Topo Pega-Toupeira Tape-Taupe Maulwurf-Klopfer Acchiappa la Talpa Ударь крота Köstebek Vur اضرب الخلد मोल पॉप মোল পপ Pukul Tikus Đập Chuột Chợ Đêm ตีตัวตุ่นงานวัด",
  "simon-tone": "simon-tone tones color memory 記憶 四色 聲音 Tone Ring 78 1978 四色記憶盤 1978 四色记忆盘 1978 4色メモリーリング 1978 4색 톤 기억 링 Anillo Tonal 78 Anel de Tons 78 Anneau Sonore 78 Tonring 78 Anello Sonoro 78 Кольцо тонов 78 Ton Halkası 78 حلقة النغمات 78 टोन रिंग 78 টোন রিং ৭৮ Cincin Nada 78 Vòng Âm Sắc 78 วงแหวนเสียงจำ 78",
  "missile-guard": "missile-guard intercept missile city defense 攔截 飛彈 城市 Sky Shield 80 1980 夜空飛彈防衛 1980 夜空导弹防卫 スカイシールド 80 스카이 실드 80 Sky Shield 80 — Defensa Aérea Sky Shield 80 — Defesa Aérea Sky Shield 80 — Défense Sky Shield 80 — Luftabwehr Sky Shield 80 — Difesa Aerea Sky Shield 80 — ПВО 1980 Sky Shield 80 — Hava Savunma Sky Shield 80 — درع السماء Sky Shield 80 — मिसाइल रक्षा Sky Shield 80 — আকাশ প্রতিরক্ষা Sky Shield 80 — Pertahanan Sky Shield 80 — Phòng không 1980 Sky Shield 80 — ป้องกันขีปนาวุธ",
  "uk-iht-inheritance": "uk-iht-inheritance Beta GB uk iht inheritance UK Inheritance Tax Calculator (IHT) 英國遺產稅試算（IHT） 英国遗产税计算器（IHT） イギリス相続税（IHT）計算機 영국 상속세(IHT) 계산기 Calculadora del Impuesto de Sucesiones Reino Unido (IHT) Calculadora de Imposto sobre Herança Reino Unido (IHT) Calculateur des droits de succession Royaume-Uni (IHT) Erbschaftsteuer Rechner Vereinigtes Königreich (IHT) Calcolatore Imposta di Successione Regno Unito (IHT) Калькулятор налога на наследство Великобритании (IHT) Birleşik Krallık Veraset Vergisi Hesaplayıcı (IHT) حاسبة ضريبة الميراث في المملكة المتحدة (IHT) यूके विरासत कर कैलकुलेटर (IHT) যুক্তরাজ্য উত্তরাধিকার কর ক্যালকুলেটর (IHT) Kalkulator Pajak Warisan Inggris (IHT) Máy tính Thuế Thừa Kế Vương quốc Anh (IHT) เครื่องคำนวณภาษีมรดกสหราชอาณาจักร (IHT)",
  "jump-world": "jump-world platform runner jump coin 跑跳 平台 金幣 橫向捲軸 Jump Runner 85 1985 橫向跑跳大冒險 1985 横向跑跳大冒险 ジャンプランナー 85 점프 러너 85 Jump Runner 85 — Aventura Jump Runner 85 — Aventura Jump Runner 85 — Plateforme Jump Runner 85 — Lauf & Sprung Jump Runner 85 — Avventura Jump Runner 85 — Платформер Jump Runner 85 — Koş ve Zıpla Jump Runner 85 — مغامرة القفز Jump Runner 85 — जंप एडवेंचर Jump Runner 85 — জাম্প অ্যাডভেঞ্চার Jump Runner 85 — Petualangan Jump Runner 85 — Phiêu lưu 1985 Jump Runner 85 — ผจญภัยกระโดด",
  "duck-target": "duck-target disc target arcade 飛靶 飛盤 瞄準 Clay Shot 84 1984 復古射飛靶 1984 复古射飞靶 クレイショット 84 클레이 샷 84 Clay Shot 84 — Tiro al Plato Clay Shot 84 — Tiro ao Prato Clay Shot 84 — Ball-Trap Clay Shot 84 — Tontauben Clay Shot 84 — Tiro al Piattello Clay Shot 84 — Тир 1984 Clay Shot 84 — Hedef Atışı Clay Shot 84 — رماية الأطباق Clay Shot 84 — क्ले टारगेट Clay Shot 84 — টার্গেট শ্যুট Clay Shot 84 — Tembak Sasaran Clay Shot 84 — Bắn đĩa bay Clay Shot 84 — ยิงเป้าบิน 1984",
  "bomb-grid": "bomb-grid maze grid bricks escape 迷宮 格子 磚塊 路線 Blast Grid 1983 炸彈迷宮 1983 炸弹迷宫 ブラスト・グリッド 블래스트 그리드 Blast Grid — Laberinto Bomba Blast Grid — Labirinto Bomba Blast Grid — Labyrinthe Bombe Blast Grid — Bomben-Labyrinth Blast Grid — Labirinto Bombe Blast Grid — Бомбер-Лабиринт Blast Grid — Bomba Labirenti Blast Grid — متاهة القنابل Blast Grid — बम भूलभुलैया Blast Grid — বোমা গোলকধাঁধা Blast Grid — Labirin Bom Blast Grid — Đặt bom 1983 Blast Grid — เขาวงกตวางระเบิด",
  "dig-tunnel": "dig-tunnel tunnel dig mine 挖掘 地道 地底 隧道 Tunnel Miner 1982 地底挖地道 1982 地底挖地道 トンネル・マイナー 터널 마이너 Tunnel Miner — Excavador Tunnel Miner — Escavador Tunnel Miner — Mineur Tunnel Miner — Gräber Tunnel Miner — Scavatore Tunnel Miner — Подземка Tunnel Miner — Tünel Kazıcı Tunnel Miner — حفار الأنفاق Tunnel Miner — सुरंग खुदाई Tunnel Miner — সুড়ঙ্গ খনন Tunnel Miner — Gali Terowongan Tunnel Miner — Đào hầm 1982 Tunnel Miner — ขุดอุโมงค์ 1982",
  "barrel-climb": "barrel-climb barrel jump climb platform 跳躍 鋼樑 梯子 滾桶 Girder Climber 1981 工地跳滾桶 1981 工地跳滚桶 ガーダー・クライマー 거더 클라이머 Girder Climber — Barriles Girder Climber — Barris Girder Climber — Tonneaux Girder Climber — Fässer Girder Climber — Barili Girder Climber — Бочки Girder Climber — Varil Atlama Girder Climber — قفز البراميل Girder Climber — बैरल जंप Girder Climber — ব্যারেল জাম্প Girder Climber — Lompat Tong Girder Climber — Nhảy thùng 1981 Girder Climber — กระโดดข้ามถัง",
  "maze-chomp": "maze-chomp maze chase dots 迷宮 追逐 光點 Maze Chomp 1980 迷宮吃豆 1980 迷宫吃豆 メイズ・チョンプ 메이즈 촘프 Maze Chomp — Laberinto Maze Chomp — Labirinto Maze Chomp — Labyrinthe Maze Chomp — Labyrinth Maze Chomp — Labirinto Maze Chomp — Лабиринт Maze Chomp — Labirent Maze Chomp — متاهة النقاط Maze Chomp — भूलभुलैया Maze Chomp — গোলকধাঁধা Maze Chomp — Labirin Maze Chomp — Mê cung 1980 Maze Chomp — เขาวงกตเก็บจุด",
  "star-rocks": "star-rocks space rocks asteroid thrust 隕石 太空 飛船 推進器 Star Rocks 1979 向量小行星 1979 向量小行星 スター・ロックス 스타 록스 Star Rocks — Rocas Espaciales Star Rocks — Rochas Espaciais Star Rocks — Rochers Spatiaux Star Rocks — Weltraum-Felsen Star Rocks — Rocce Spaziali Star Rocks — Векторный Космос Star Rocks — Uzay Kayaları Star Rocks — صخور الفضاء Star Rocks — अंतरिक्ष चट्टानें Star Rocks — মহাকাশ শিলা Star Rocks — Batu Antariksa Star Rocks — Thiên thạch 1979 Star Rocks — อุกกาบาตเวกเตอร์",
  "pong-72": "pong-72 paddle ball tennis double 雙人 乒乓 球拍 對打 Paddle 72 1972 雙人乒乓 1972 双人乒乓 パドル 72 패들 72 Paddle 72 — Tenis Retro Paddle 72 — Tênis Retrô Paddle 72 — Tennis Rétro Paddle 72 — Retro-Tischtennis Paddle 72 — Tennis Retro Paddle 72 — Ретро Пинг-Понг Paddle 72 — Retro Masa Tenisi Paddle 72 — تنس الطاولة 72 Paddle 72 — रेट्रो टेबल टेनिस Paddle 72 — রেট্রো টেবিল টেনিস Paddle 72 — Tenis Meja Retro Paddle 72 — Bóng bàn 1972 Paddle 72 — ปิงปองเรโทร 1972",
  "side-viper": "side-viper space shooter upgrades laser shield 飛船 橫向 巡航 雷射 護盾 Side Viper 星際橫向巡航 星际横向巡航 サイド・バイパー 사이드 바이퍼 Side Viper — Nave Horizontal Side Viper — Nave Horizontal Side Viper — Tir Horizontal Side Viper — Raumschiff Side Viper — Navicella Side Viper — Космо-Шутер Side Viper — Uzay Savaşı Side Viper — دورية الفضاء Side Viper — स्पेस शूटर Side Viper — মহাকাশ যুদ্ধ Side Viper — Tempur Antariksa Side Viper — Phi thuyền ngang Side Viper — ยานอวกาศแนวนอน",
  "sky-raider": "sky-raider jet shooting arcade flying 空戰 飛機 直向 射擊 Sky Raider 雷霆直向射擊 雷霆纵向射击 スカイ・レイダー 스카이 레이더 Sky Raider — Combate Aéreo Sky Raider — Combate Aéreo Sky Raider — Tir Vertical Sky Raider — Luftkampf Sky Raider — Caccia Verticale Sky Raider — Вертикальный Шутер Sky Raider — Hava Savaşı Sky Raider — معركة السماء Sky Raider — वर्टिकल शूटर Sky Raider — আকাশ যুদ্ধ Sky Raider — Tempur Udara Sky Raider — Không chiến Sky Raider — ยิงเครื่องบินแนวตั้ง",
  "tank-bastion": "tank-bastion tank base bricks defense 戰車 基地 防守 磚牆 Tank Bastion 坦克堡壘 坦克堡垒 タンク・バスティオン 탱크 요새 Tank Bastion — Tanques Tank Bastion — Tanques Tank Bastion — Chars Tank Bastion — Panzer Tank Bastion — Carri Tank Bastion — Танки Tank Bastion — Tanklar Tank Bastion — معركة الدبابات Tank Bastion — टैंक बैटल Tank Bastion — ট্যাঙ্ক যুদ্ধ Tank Bastion — Benteng Tank Tank Bastion — Pháo đài Xe tăng Tank Bastion — ป้อมรถถัง",
  "slime-volley": "slime-volley volleyball jump smash 排球 雙人 對戰 扣球 Slime Volley 沙灘排球 沙滩排球 ビーチバレー 비치 발리볼 Slime Volley — Vóley Playa Slime Volley — Vôlei Slime Volley — Beach-Volley Slime Volley — Beachvolleyball Slime Volley — Beach Volley Slime Volley — Пляжный волейбол Slime Volley — Plaj Voleybolu Slime Volley — كرة طائرة Slime Volley — बीच वॉलीबॉल Slime Volley — বিচ ভলিবল Slime Volley — Voli Pantai Slime Volley — Bóng chuyền bãi biển Slime Volley — วอลเลย์บอลชายหาด",
  "bubble-pop": "bubble-pop bubble bank shot bounce 泡泡 三消 反射 反彈 Bubble Pop 幾何泡泡射擊 几何泡泡射击 バブルショット 버블 샷 Bubble Pop — Burbujas Bubble Pop — Bolhas Bubble Pop — Bulles Bubble Pop — Blasen Bubble Pop — Bolle Bubble Pop — Пузыри Bubble Pop — Baloncuk Bubble Pop — فقاعات Bubble Pop — बबल पॉप Bubble Pop — বাবল পপ Bubble Pop — Gelembung Bubble Pop — Bắn bóng Bubble Pop — ยิงฟอง",
  "gold-claw": "gold-claw claw gold diamond swing 夾爪 黃金 礦坑 鑽石 Gold Claw 黃金礦工 黄金矿工 ゴールドクロー 황금 광부 Gold Claw — Minero de Oro Gold Claw — Minerador Gold Claw — Chercheur d'Or Gold Claw — Goldgräber Gold Claw — Cercatore d'Oro Gold Claw — Золотоискатель Gold Claw — Altın Madencisi Gold Claw — منقّب الذهب Gold Claw — गोल्ड माइनर Gold Claw — গোল্ড মাইনার Gold Claw — Penambang Emas Gold Claw — Đào vàng Gold Claw — ขุดทอง",
  "tile-2048": "tile-2048 numbers tiles merge puzzle 數字 合成 滑盤 Tile 2048 經典 2048 经典 2048 クラシック 2048 클래식 2048 Tile 2048 — Clásico Tile 2048 — Clássico Tile 2048 — Classique Tile 2048 — Klassik Tile 2048 — Classico Tile 2048 — Классика Tile 2048 — Klasik Tile 2048 — كلاسيك Tile 2048 — क्लासिक Tile 2048 — ক্লাসিক Tile 2048 — Klasik Tile 2048 — Cổ điển Tile 2048 — คลาสสิก",
  "critter-swap": "critter-swap animals match three swap combo 動物 交換 三消 連擊 Critter Swap 像素動物管理員 像素动物管理员 ピクセルどうぶつ番 픽셀 동물 사육사 Critter Swap — Tres en Raya Critter Swap — Combine 3 Critter Swap — Match-3 Critter Swap — 3-Gewinnt Critter Swap — Abbina 3 Critter Swap — Три в ряд Critter Swap — 3'lü Eşleştir Critter Swap — مطابقة الحيوانات Critter Swap — क्रिटर स्वैप Critter Swap — ক্রিটার সোয়াপ Critter Swap — Cocokkan 3 Critter Swap — Xếp thú 3 ô Critter Swap — เรียงสัตว์ 3 ตัว",
  "pocket-pet": "pocket-pet pet feed hatch pixel LCD 養成 小雞 餵食 掌機 Pocket Pet 掌上電子雞 掌上电子宠物 ポケットペット 포켓 펫 Pocket Pet — Mascota LCD Pocket Pet — Bichinho LCD Pocket Pet — Animal LCD Pocket Pet — LCD-Haustier Pocket Pet — Cucciolo LCD Pocket Pet — Карманный питомец Pocket Pet — Cep Evcil Hayvan Pocket Pet — حيوان إلكتروني Pocket Pet — पॉकेट पेट Pocket Pet — পকেট পেট Pocket Pet — Peliharaan LCD Pocket Pet — Thú ảo LCD Pocket Pet — สัตว์เลี้ยงดิจิทัล",
  "defrag-98": "defrag-98 retro PC puzzle disk blocks 電腦 磁碟 碎片 重組 壞軌 Defrag 98 98 磁碟重組 98 磁盘碎片整理 98 デフラグ整理 98 디스크 조각모음 Defrag 98 — Disco Retro Defrag 98 — Disco Retrô Defrag 98 — Disque Rétro Defrag 98 — Festplatte Defrag 98 — Disco Retrò Defrag 98 — Дефрагментация Defrag 98 — Disk Birleştir Defrag 98 — إلغاء التجزئة Defrag 98 — डिस्क डीफ़्रैग Defrag 98 — ডিস্ক ডিফ্র্যাগ Defrag 98 — Defrag Disk Defrag 98 — Chống phân mảnh Defrag 98 — จัดเรียงดิสก์",
  "money-script": "money-script spending preferences purchases values shopping habits reflection 消費 習慣 金錢 購物 動機 自我探索 Money Script Ledger 消費直覺帳本 消费直觉账本 消費直感ノート 소비 직감 노트 Cuaderno de Intuición de Gasto Caderno de Intuição de Gastos Carnet d'Intuition de Dépense Ausgaben-Intuitionsbuch Diario dell'Intuizione di Spesa Дневник интуиции трат Harcama Sezgisi Defteri دفتر حدس الإنفاق खर्च अंतर्ज्ञान पुस्तिका খরচের স্বজ্ঞা খাতা Buku Intuisi Belanja Sổ Trực Giác Chi Tiêu สมุดสัญชาตญาณการใช้จ่าย",
  "rest-deficit": "rest-deficit rest quiet recharge sleep habits self reflection 休息 睡眠 疲累 放鬆 自我探索 Rest Prescription 休息體質處方 休息体质处方 休息タイプ処方箋 휴식 체질 처방 Receta de Descanso Receita de Descanso Ordonnance de Repos Erholungsrezept Ricetta del Riposo Рецепт отдыха Dinlenme Reçetesi وصفة الراحة विश्राम नुस्खा বিশ্রাম প্রেসক্রিপশন Resep Istirahat Đơn Thuốc Nghỉ Ngơi ใบสั่งพักผ่อน",
  "goldfish-net": "goldfish-net scoop paper net goldfish Taiwan night market 撈金魚 紙網 台灣 夜市 錦鯉 Goldfish Net 夜市撈金魚 夜市捞金鱼 夜市の金魚すくい 야시장 금붕어 잡기 Goldfish Net — Pesca de Papel Goldfish Net — Pesca de Papel Goldfish Net — Pêche au Papier Goldfish Net — Goldfisch-Kescher Goldfish Net — Pesca Pesciolini Goldfish Net — Ловля золотых рыбок Goldfish Net — Kağıt Ağ Balık Goldfish Net — صيد السمك الذهبي Goldfish Net — गोल्डफ़िश नेट Goldfish Net — গোল্ডফিশ নেট Goldfish Net — Jaring Ikan Mas Goldfish Net — Vớt cá vàng Goldfish Net — ตักปลาทอง",
  "six-frames": "six-frames film camera photography street photo snapshots timing composition 底片 攝影 取景 快門 暮色 街景 抓拍 Six Frames 底片剩六張 底片剩六张 残り6枚のフィルム 남은 필름 6장 Six Frames — Cámara Retro Six Frames — Câmera Retrô Six Frames — Appareil Jetable Six Frames — Einwegkamera Six Frames — Fotocamera Retrò Six Frames — Плёнка 6 кадров Six Frames — Retro Kamera Six Frames — كاميرا فيلم Six Frames — फिल्म कैमरा Six Frames — ফিল্ম ক্যামেরা Six Frames — Kamera Film Six Frames — Máy ảnh phim Six Frames — กล้องฟิล์ม",
  "attachment-style": "attachment-style attachment style relationships closeness space anxiety avoidance 依附 依戀 關係 親密 獨立 逃避 焦慮 自我探索 Attachment Style Quiz 依附風格測驗 依恋风格测验 愛着スタイル診断 애착 유형 테스트 Test de Estilo de Apego Teste de Estilo de Apego Test de Style d’Attachement Bindungsstil-Test Test dello Stile di Attaccamento Тест на тип привязанности Bağlanma Stili Testi اختبار نمط التعلق अटैचमेंट स्टाइल क्विज़ অ্যাটাচমেন্ট স্টাইল কুইজ Tes Gaya Kelekatan Trắc Nghiệm Kiểu Gắn Bó แบบทดสอบรูปแบบความผูกพัน",
  "salvo-dos": "salvo-dos aim wind angle power trajectory artillery 砲擊 仰角 風向 力道 彈道 雙人 輪流 Salvo DOS DOS 彈道砲擊 DOS 弹道炮击 DOS 弾道砲撃 DOS 탄도 포격 Salvo DOS — Artillería Salvo DOS — Artilharia Salvo DOS — Artillerie Salvo DOS — Artillerie Salvo DOS — Artiglieria Salvo DOS — Артиллерия Salvo DOS — Topçu Salvo DOS — مدفعية Salvo DOS — तोपखाना Salvo DOS — কামান Salvo DOS — Artileri Salvo DOS — Pháo kích Salvo DOS — ปืนใหญ่",
  "melody-dictation": "melody-dictation scale degrees dictation hearing ear training number pitch melody 旋律 聽寫 級數 音高 練耳 Melody Dictation Pad 旋律聽寫本 旋律听写本 メロディ聴音ノート 멜로디 청음 노트 Cuaderno de Dictado Melódico Caderno de Ditado Melódico Cahier de Dictée Mélodique Melodiediktat-Heft Quaderno di Dettato Melodico Тетрадь мелодических диктантов Melodi Dikte Defteri دفتر إملاء الألحان मेलोडी श्रुतलेख पैड মেলোডি শ্রুতিলিপি প্যাড Buku Dikte Melodi Sổ Nghe Chép Giai Điệu สมุดฝึกฟังและจดทำนอง",
  "mode-palette": "mode-palette mode palette musical modes tonic Dorian Ionian Lydian quiz 調式 調色盤 主音 特徵音 多利亞 盲聽 Mode Palette Lab 調式色彩實驗室 调式色彩实验室 モード色彩ラボ 선법 색채 실험실 Paleta de Modos Musicales Paleta de Modos Musicais Palette des Modes Musicaux Kirchentonarten-Labor Tavolozza dei Modi Musicali Лаборатория музыкальных ладов Mod Renk Laboratuvarı مختبر ألوان المقامات والأنماط मोड पैलेट लैब মোড প্যালেট ল্যাব Laboratorium Warna Modus Phòng Thí Nghiệm Điệu Thức ห้องทดลองสีสันโหมดดนตรี",
  "interval-ear": "interval-ear interval ear training distance pitch octave harmony rising falling 音程 八度 音高 聽辨 上行 下行 和聲 練耳 Interval Ear Lab 音程聽辨室 音程听辨室 音程耳トレ室 음정 청음 훈련실 Laboratorio de Intervalos Laboratório de Intervalos Atelier d'Intervalles Intervall-Gehörlabor Laboratorio di Intervalli Тренажёр интервалов Aralık Kulak Eğitimi مختبر تمييز المسافات الموسيقية स्वर अंतराल श्रवण लैब স্বর ব্যবধান শ্রবণ ল্যাব Latihan Pendengaran Interval Phòng Luyện Nghe Quãng Nhạc ห้องฝึกฟังขั้นคู่เสียง",
  "chord-ear": "chord-ear chord triad inversion arpeggio major minor drill 和弦 三和弦 轉位 七和弦 琶音 聽辨 練耳 Chord Ear Lab 和弦聽辨室 和弦听辨室 コード耳トレ室 코드 청음 훈련실 Laboratorio de Acordes Laboratório de Acordes Atelier d'Accords Akkord-Gehörlabor Laboratorio di Accordi Тренажёр аккордов Akor Kulak Eğitimi مختبر تمييز الكوردات कॉर्ड श्रवण लैब কর্ড শ্রবণ ল্যাব Latihan Pendengaran Akor Phòng Luyện Nghe Hợp Âm ห้องฝึกฟังคอร์ด",
  "scale-keys": "scale-keys piano fingering scales keys tempo keyboard major minor 音階 鋼琴 左手 右手 指法 跟彈 Scale Keys Atlas 音階指法鍵盤 音阶指法键盘 スケール運指キーボード 스케일 운지 건반 Atlas de Escalas y Digitación Atlas de Escalas e Dedilhado Atlas des Gammes et Doigtés Tonleiter-Fingersatz-Klaviatur Atlante delle Scale e Diteggiature Атлас гамм и аппликатур Gam ve Parmak Numaraları Klavyesi أطلس السلالم وأرقام الأصابع للبيانو स्केल और फिंगरिंग कीबोर्ड স্কেল ও ফিঙ্গারিং কীবোর্ড Atlas Tangga Nada & Penjarian Piano Bàn Phím Âm Giai & Thế Ngón คู่มือสเกลและเลขนิ้วเปียโน",
  "harmonic-lab": "harmonic-lab harmonics overtones tuning timbre waveform beats pure temperament 泛音 音色 律制 波形 純律 差拍 十二平均律 Harmonic & Tuning Lab 泛音與律制實驗室 泛音与律制实验室 倍音・音律ラボ 배음·음률 실험실 Laboratorio de Armónicos y Afinación Laboratório de Harmônicos e Afinação Laboratoire d'Harmoniques et Tempéraments Oberton- & Stimmungslabor Laboratorio di Armonici e Intonazione Лаборатория обертонов и строев Armonik ve Akort Laboratuvarı مختبر التوافقيات والضبط الصوتي हार्मोनिक और ट्यूनिंग लैब হারমোনিক ও টিউনিং ল্যাব Laboratorium Harmonik & Laras Phòng Thí Nghiệm Họa Âm & Luật Âm ห้องทดลองฮาร์มอนิกและระบบเสียง",
  "optical-prism": "optical-prism refraction rainbow spectrum optics 彩虹 折射 稜鏡 棱镜 色散 Optical Prism 光學三稜鏡台 光学三棱镜台 光学プリズム台 광학 프리즘 회전대 Prisma Óptico Prisma Óptico Prisme Optique Optisches Prisma Prisma Ottico Оптическая призма Optik Prizma المنشور البصري प्रकाशीय प्रिज़्म मंच অপটিক্যাল প্রিজম মঞ্চ Prisma Optik Lăng Kính Quang Học แท่นปริซึมแสง",
  "sport-muscle-map": "sport-muscle-map 肌群 左右 肌肉 運動 代表動作 對照 慣用手 muscle sports movement dominant side compare bilateral Sport Muscle Map 運動肌群平衡圖 运动肌群平衡图 スポーツ筋群マップ 스포츠 근육 맵 Mapa Muscular Deportivo Mapa Muscular Esportivo Carte Musculaire Sportive Sport-Muskelkarte Mappa Muscolare Sportiva Карта мышц в спорте Spor Kas Haritası خريطة عضلات الرياضة खेल मांसपेशी मानचित्र খেলাধুলার পেশি মানচিত্র Peta Otot Olahraga Bản Đồ Cơ Thể Thao แผนที่กล้ามเนื้อกีฬา",
  "tensegrity-table": "tensegrity-table tensegrity tension cable 懸浮桌 拉力 張力 結構 物理 Tensegrity Table 張拉整體懸浮台 张拉整体悬浮台 テンセグリティ浮遊台 텐세그리티 공중부양 테이블 Mesa de Tensegridad Mesa de Tensegridade Table de Tenségrité Tensegrity-Schwebetisch Tavolo a Tensegrità Тенсегрити-столик Tensegriti Sehpası منضدة التنسغريتي المعلّقة टेन्सेग्रिटी फ्लोटिंग टेबल টেনসেগ্রিটি ভাসমান টেবিল Meja Tensegritas Bàn Treo Tensegrity โต๊ะลอยตัวเทนเซกริตี",
  "ae-customs-import": "ae customs import UAE Customs Duty and 5% VAT Calculator (2026) 阿聯酋個人包裹與跨境電商關稅、5% VAT 試算 (2026) 阿联酋个人包裹与跨境电商关税、5% VAT 计算器 (2026) UAE 関税・5% VAT 個人輸入計算機 (2026) UAE 관세·5% VAT 개인통관 계산기 (2026) AE",
  "at-strom-snap": "at strom snap Austria 2026 Electricity Bill and SNAP 20% Grid Discount Calculator (AT 2026) 奧地利 2026 電費與 SNAP 20% 夏季正午電網折扣試算 (AT 2026) 奥地利 2026 电费与 SNAP 20% 夏季正午电网折扣试算 (AT 2026) オーストリア 2026 電気料金・SNAP 20% 夏季正午送電割引計算 (AT 2026) 오스트리아 2026 전기요금·SNAP 20% 여름 낮 전력망 할인 계산기 (AT 2026) AT",
  "br-remessa-conforme": "br remessa conforme Brazil Remessa Conforme and Import Tax Calculator (2026) 巴西 Remessa Conforme 進口稅與內含 ICMS 試算 (2026) 巴西 Remessa Conforme 进口税与内含 ICMS 计算器 (2026) ブラジル Remessa Conforme 輸入税・ICMS 計算機 (2026) 브라질 Remessa Conforme 수입세·ICMS 계산기 (2026) BR",
  "ch-einkaufszoll": "ch einkaufszoll Switzerland Cross-Border Shopping Duty and VAT Calculator (CHF 150, 2026) 瑞士跨境購物免稅額 CHF 150 與關稅增值稅試算 (2026) 瑞士跨境购物免税额 CHF 150 与关税增值税计算器 (2026) スイス越境ショッピング免税枠 CHF 150・関税・VAT計算機 (2026) 스위스 국경 쇼핑 면세 한도 CHF 150·관세·부가세 계산기 (2026) CH",
  "ch-paket-zoll": "ch paket zoll Switzerland Parcel Import VAT and Customs Fee Calculator (2026) 瑞士跨境網購包裹進口稅與郵政清關費試算 (2026) 瑞士跨境网购包裹进口税与邮政清关费计算器 (2026) スイス国際小包・輸入付加価値税・通関手数料計算機 (2026) 스위스 해외직구 소포 수입부가세·통관수수료 계산기 (2026) CH",
  "ch-strom-gemeinde": "ch strom gemeinde Switzerland Municipal Electricity Tariff and Solar Feed-In (CH 2026) 瑞士各市鎮電價與太陽能躉購試算 (CH 2026) 瑞士各市镇电价与太阳能上网电价试算 (CH 2026) スイス自治体電気料金・太陽光売電シミュレーター (CH 2026) 스위스 지자체 전기요금·태양광 발전차액 계산기 (CH 2026) CH",
  "dk-dagpenge": "dk dagpenge Denmark A-kasse Dagpenge Calculator 丹麥 A-kasse 失業給付（Dagpenge）試算 丹麦 A-kasse 失业津贴（Dagpenge）试算 デンマーク失業給付（Dagpenge）試算 덴마크 실업급여(Dagpenge) 계산기 DK",
  "es-subsidio-sepe": "es subsidio sepe Spain SEPE Unemployment Subsidy and CAE Calculator (ES 2026) 西班牙 SEPE 失業補助金與就業支援津貼試算 (ES 2026) 西班牙 SEPE 失业补助金与就业支持津贴试算 (ES 2026) スペイン SEPE 失業手当・就労支援給付シミュレーター (ES 2026) 스페인 SEPE 실업부조 및 취업지원수당 계산기 (ES 2026) ES",
  "id-import-parcel": "id import parcel Indonesia Import Parcel Duty, VAT and Income Tax Calculator (2026) 印尼跨境包裹關稅、PPN 與進口所得稅試算 (2026) 印尼跨境包裹关税、PPN 及进口所得税计算器 (2026) インドネシア国際小包 関税・PPN・輸入所得税計算機 (2026) 인도네시아 해외직구 관세·PPN·수입소득세 계산기 (2026) ID",
  "id-pln-token": "id pln token Indonesia PLN Prepaid Electricity Token kWh Calculator (PBJT-TL and VA Class, ID) 印尼 PLN 預付電費代幣 kWh 試算（PBJT-TL 與 VA 等級，ID） 印尼 PLN 预付电费代币 kWh 计算器（PBJT-TL 与 VA 等级，ID） インドネシア PLN プリペイド電気トークン kWh 計算機（PBJT-TL・VA別、ID） 인도네시아 PLN 선불 전기 토큰 kWh 계산기 (PBJT-TL·VA 등급, ID) ID",
  "in-customs-baggage": "in customs baggage India Customs Baggage and Gold Duty Calculator (CBIC 2026) 印度海關行李與黃金免稅試算 (CBIC 2026) 印度海关行李与黄金免税计算器 (CBIC 2026) インド税関手荷物・金宝飾品免税計算機 (CBIC 2026) 인도 세관 수하물·금 장신구 면세 계산기 (CBIC 2026) IN",
  "jp-electricity-tier": "jp electricity tier Japan TEPCO Electricity Tier Calculator 日本東電 3 段電費與安培試算 日本东电三阶梯电费与安培计算器 東京電力 従量電灯B 電気代シミュレーター 일본 도쿄전력 누진제·암페어 전기요금 계산기 JP",
  "kr-kepco-bill": "kr kepco bill South Korea KEPCO Electricity Bill Calculator 韓國 KEPCO 住宅累進電費試算 韩国 KEPCO 住宅累进电费计算器 韓国 KEPCO 住宅用電気料金計算機 한국전력(KEPCO) 주택용 전기요금 계산기 KR",
  "kr-overseas-duty": "kr overseas duty Korea Overseas Direct Purchase Duty and VAT Calculator (2026) 韓國海外直購關稅・增值稅・個消稅試算 (2026) 韩国海淘关税・增值税・个消税计算器 (2026) 韓国海外直購 関税・付加価値税・簡易税率計算機 (2026) 해외직구 관세·부가세·간이세율 계산기 (2026) KR",
  "mx-importacion-express": "mx importacion express Mexico Express Import Tax Calculator (RGCE 2026) 墨西哥快遞與郵政進口稅試算 (RGCE 2026) 墨西哥快递与邮政进口税计算器 (RGCE 2026) メキシコ国際宅配・郵便輸入税計算機 (RGCE 2026) 멕시코 특송·우편 수입세 계산기 (RGCE 2026) MX",
  "my-lvg-import": "my lvg import Malaysia LVG 10%, Import Duty and SST Calculator (2026) 馬來西亞 LVG 10% 低價商品稅、進口關稅與 SST 試算 (2026) 马来西亚 LVG 10% 低价商品税、进口关税与 SST 计算器 (2026) マレーシア LVG 10% 低額輸入品税・関税・SST 計算機 (2026) 말레이시아 LVG 10% 저가수입품세·관세·SST 계산기 (2026) MY",
  "my-tnb-bill": "my tnb bill Malaysia TNB RP4 Domestic Electricity Bill and ToU Calculator (MY) 馬來西亞 TNB RP4 住宅電費與 ToU 試算（含 EEI／KWTBB／SST／AFA，MY） 马来西亚 TNB RP4 住宅电费与 ToU 计算器（含 EEI／KWTBB／SST／AFA，MY） マレーシア TNB RP4 家庭用電気料金・ToU 計算機（EEI・SST・AFA対応、MY） 말레이시아 TNB RP4 주택용 전기요금·ToU 계산기 (EEI·SST·AFA, MY) MY",
  "nl-energie-dynamisch": "nl energie dynamisch Netherlands Dynamic vs Fixed Electricity Contract Calculator (NL 2026) 荷蘭動態電價與固定合約比較試算 (NL 2026) 荷兰动态电价与固定合同比较试算 (NL 2026) オランダ動的電気契約・固定契約比較計算 (NL 2026) 네덜란드 동적 전기계약 vs 고정계약 비교 계산기 (NL 2026) NL",
  "ph-boc-import": "ph boc import Philippines BOC Import Duty, De Minimis and 12% VAT Calculator (2026) 菲律賓海關關稅、₱10,000 免稅門檻與 12% VAT 試算 (2026) 菲律宾海关关税、₱10,000 免税门槛与 12% VAT 计算器 (2026) フィリピン関税・デミニミス₱10,000・12% VAT計算機 (2026) 필리핀 관세·₱10,000 면세 한도·12% VAT 계산기 (2026) PH",
  "pl-bezrobotny": "pl bezrobotny Poland Unemployment Benefit and Activation Allowance (PL 2026) 波蘭失業救濟金與再就業津貼試算 (PL 2026) 波兰失业救济金与再就业津贴试算 (PL 2026) ポーランド失業手当・再就職手当シミュレーター (PL 2026) 폴란드 실업급여·조기재취업수당 계산기 (PL 2026) PL",
  "pt-subsidio-desemprego": "pt subsidio desemprego Portugal Unemployment Benefit Calculator (Segurança Social 2026) 葡萄牙失業給付試算器（Segurança Social 2026） 葡萄牙失业救济金计算器（Segurança Social 2026） ポルトガル失業手当シミュレーター（Segurança Social 2026） 포르투갈 실업급여 계산기 (Segurança Social 2026) PT",
  "sa-import-duty": "sa import duty Saudi Arabia Import Duty and 15% VAT Calculator (2026) 沙烏地阿拉伯個人進口關稅與 15% VAT 試算 (2026) 沙特阿拉伯个人进口关税与 15% VAT 计算器 (2026) サウジアラビア個人輸入関税・15% VAT 計算機 (2026) 사우디아라비아 개인 수입 관세 및 15% VAT 계산기 (2026) SA",
  "th-power-ft": "th power ft Thailand MEA PEA Electricity Bill and Ft Calculator 泰國 MEA PEA 電費、Ft 燃料費與 7% VAT 試算 泰国 MEA PEA 电费、Ft 燃料费与 7% 增值税计算器 タイ MEA PEA 電気代・Ft燃料調整費・VAT 7% 計算機 태국 MEA PEA 전기요금·Ft 연료조정비·VAT 7% 계산기 TH",
  "vn-evn-bill": "vn evn bill Vietnam EVN Residential Electricity Bill and VAT Calculator (5-Tier and 6-Tier, VN) 越南 EVN 住宅累進電費與 VAT 試算（5 段新制／6 段舊制，VN） 越南 EVN 住宅阶梯电费与 VAT 计算器（5 档新制／6 档旧制，VN） ベトナム EVN 家庭用累進電気料金・VAT 計算機（5段階／6段階、VN） 베트남 EVN 가정용 누진 전기요금·부가세 계산기 (5단계·6단계, VN) VN",
  "ae-maternity-sick": "ae maternity sick UAE Maternity, Parental and Sick Leave Pay Calculator 阿聯酋產假、育嬰假與病假薪資試算 阿联酋产假、育婴假与病假薪资计算器 UAE 産休・育児・病欠手当計算機 UAE 출산·육아·병가 급여 계산기 AE",
  "at-kinderbetreuungsgeld": "at kinderbetreuungsgeld Austria Childcare Allowance (Kinderbetreuungsgeld) Calculator 2026 奧地利育兒津貼（Kinderbetreuungsgeld）試算 2026 奥地利育儿津贴（Kinderbetreuungsgeld）试算 2026 オーストリア育児手当（Kinderbetreuungsgeld）計算機 2026 오스트리아 육아수당(Kinderbetreuungsgeld) 계산기 2026 AT",
  "at-rezeptgebuehr": "at rezeptgebuehr Austria Prescription Fee and REGO Cap Calculator (2026) 奧地利處方費與 REGO 上限試算 (2026) 奥地利处方费与 REGO 上限试算 (2026) オーストリア処方箋料・REGO上限計算機 (2026) 오스트리아 처방전 비용 및 REGO 상한 계산기 (2026) AT",
  "be-kinderopvang": "be kinderopvang Flanders Childcare Fee and Tax Credit Calculator (2026) 比利時法蘭德斯托育費與稅額扣抵試算 比利时法兰德斯托育费与税额扣抵试算 ベルギー・フランダース保育料＆税控除計算 벨기에 플랑드르 보육료 및 세액공제 계산기 BE",
  "be-maximumfactuur": "be maximumfactuur Belgium Maximumfactuur (MAF) Medical Cap Calculator (2026) 比利時醫療自付額上限 Maximumfactuur (MAF) 試算 (2026) 比利时医疗自付额上限 Maximumfactuur (MAF) 试算 (2026) ベルギー医療費自己負担上限 MAF 計算機 (2026) 벨기에 의료비 본인부담 상한 MAF 계산기 (2026) BE",
  "be-ouderschapsverlof": "be ouderschapsverlof Belgium Parental Leave and RVA Allowance Calculator 比利時育嬰假與 RVA 津貼試算 比利时育儿假与 RVA 津贴试算 ベルギー育児休業・RVA 手当計算機 벨기에 육아휴직·RVA 수당 계산기 BE",
  "ca-cwelcc-childcare": "ca cwelcc childcare CA CWELCC Childcare 2026 加拿大托育補助與 T778 抵稅 2026 加拿大托育补贴与 T778 抵税 2026 カナダ保育補助・T778控除 2026 캐나다 보육 보조금·T778 공제 2026 CA",
  "ca-dental-gap": "ca dental gap Canada CDCP Dental Co-Pay and Fee-Guide Gap Calculator (2026) 加拿大 CDCP 牙科共付與價差自付試算 (2026) 加拿大 CDCP 牙科共付及诊所价差计算器 (2026) カナダ CDCP 歯科自己負担・料金差額計算機 (2026) 캐나다 CDCP 치과 본인부담금·진료비 차액 계산기 (2026) CA",
  "ca-ei-parental": "ca ei parental Canada EI Maternity and Parental Benefits Calculator 2026 加拿大 EI 產假與育嬰假給付試算 2026 加拿大 EI 产假与育儿假津贴计算器 2026 カナダ EI 出産・育児給付計算 2026 캐나다 EI 출산·육아휴직 수당 계산기 2026 CA",
  "ch-ipv-praemien": "ch ipv praemien Switzerland KVG Franchise, Co-Pay and Premium Subsidy (IPV) Calculator (2026) 瑞士 KVG 健保自付額、共付與保費補助 (IPV) 試算 (2026) 瑞士 KVG 医保免赔额、共付与保费补贴 (IPV) 试算 (2026) スイスKVG医療保険免責額・自己負担・保険料補助(IPV)計算機 (2026) 스위스 KVG 건강보험 공제액·본인부담·보험료 보조(IPV) 계산기 (2026) CH",
  "ch-kita-subvention": "ch kita subvention Switzerland Kita Subsidy and Tax Deduction Calculator (2026) 瑞士托兒補助與聯邦育兒扣除試算（伯恩／蘇黎世 2026） 瑞士托儿补助与联邦育儿扣除试算（伯恩／苏黎世 2026） スイス保育補助・連邦育児控除計算機（ベルン・チューリッヒ 2026） 스위스 보육 보조금·연방 육아공제 계산기 (베른·취리히 2026) CH",
  "ch-mutterschaft-eo": "ch mutterschaft eo Swiss Maternity and Paternity EO Calculator (MSE and EAE) 瑞士產假與陪產假 EO 津貼試算 瑞士产假与陪产假 EO 津贴试算 スイス産休・育休 EO 手当計算機（MSE・EAE） 스위스 출산·배우자 휴가 EO 수당 계산기 CH",
  "de-alg1": "de alg1 Germany ALG I Unemployment 2026 德國失業金 ALG I 試算 2026 德国失业金 ALG I 计算器 2026 ドイツ失業手当 ALG I 計算 2026 독일 실업급여 ALG I 계산기 2026 DE",
  "de-zuzahlung": "de zuzahlung Germany GKV Co-Payment Cap and Exemption Calculator (2026) 德國健保自付額上限與免付試算 (2026) 德国医保自付额上限与免付试算 (2026) ドイツ法定医療保険自己負担上限計算機 (2026) 독일 건강보험 본인부담금 상한 계산기 (2026) DE",
  "dk-barsel-plan": "dk barsel plan Denmark Barselsdagpenge and Parental Leave Planner 丹麥育嬰津貼與 24+24 育嬰假規劃試算 丹麦育儿津贴与 24+24 育儿假规划试算 デンマーク育児休業手当・24+24週プランナー 덴마크 육아휴직 수당·24+24주 플래너 DK",
  "dk-friplads": "dk friplads Denmark Childcare Free Place 2026 (Økonomisk friplads) 丹麥托育補助試算 2026 (Økonomisk friplads) 丹麦托育补助计算器 2026 (Økonomisk friplads) デンマーク保育料減免計算 2026 (Økonomisk friplads) 덴마크 보육료 감면 계산기 2026 (Økonomisk friplads) DK",
  "dk-medicintilskud": "dk medicintilskud Denmark Medicine Subsidy and CTR Calculator (2026) 丹麥處方藥 CTR 補助與自付上限試算 (2026) 丹麦处方药 CTR 补贴与自付上限试算 (2026) デンマーク処方薬CTR補助・自己負担上限計算機 (2026) 덴마크 처방약 CTR 보조금·본인부담 상한 계산기 (2026) DK",
  "es-copago-farmacia": "es copago farmacia Spain SNS Pharmacy Co-Payment and Monthly Cap Calculator (2026) 西班牙醫保處方藥共付與月上限試算 (2026) 西班牙医保处方药共付与月上限试算 (2026) スペインSNS処方薬自己負担・月額上限計算機 (2026) 스페인 SNS 처방약 본인부담금·월 상한 계산기 (2026) ES",
  "es-luz-2td": "es luz 2td Spain 2.0TD Electricity Bill Simulator (ES 2026) 西班牙 2.0TD 住宅電費與雙契約功率試算 (ES 2026) 西班牙 2.0TD 住宅电费与双契约功率试算 (ES 2026) スペイン 2.0TD 電気料金・二段階契約電力シミュレーター (ES 2026) 스페인 2.0TD 가정용 전기요금·이중 계약전력 계산기 (ES 2026) ES",
  "es-maternidad-guarderia": "es maternidad guarderia Spain Maternity and Guardería Tax Credit 西班牙母親與托兒所退稅試算 西班牙母亲与托儿所退税试算 スペイン母親・託児所税額控除 스페인 모성·보육 세액공제 계산기 ES",
  "es-permiso-nacimiento": "es permiso nacimiento Spain Birth and Childcare Leave Calculator 2026 西班牙生育與育兒假津貼試算 2026 西班牙生育与育儿假津贴试算 2026 スペイン出産・育児休暇給付計算機 2026 스페인 출산·육아휴직 수당 계산기 2026 ES",
  "fr-cmg-garde": "fr cmg garde France Childcare CMG 2026 and Crèche PSU Comparator 法國 2026 托育補助 CMG 與托兒所 PSU 試算 法国 2026 托育补助 CMG 与托儿所 PSU 计算器 フランス保育補助 CMG 2026・保育園 PSU 比較 프랑스 보육수당 CMG 2026 · 크레슈 PSU 비교 FR",
  "fr-remboursement-sante": "fr remboursement sante France Assurance Maladie and Mutuelle % BR Calculator (2026) 法國健保與 Mutuelle 醫療報銷試算 (2026) 法国医保与 Mutuelle 医疗报销试算 (2026) フランス公的医療保険・相互扶助保険 還付計算機 (2026) 프랑스 건강보험·뮤추엘 의료비 환급 계산기 (2026) FR",
  "in-pmjay-cover": "in pmjay cover India Ayushman Bharat PM-JAY and 70+ Vay Vandana Cover Calculator (2026) 印度 Ayushman Bharat PM-JAY 與 70+ 長者醫療保障試算 (2026) 印度 Ayushman Bharat PM-JAY 与 70+ 老人医疗保障试算 (2026) インド PM-JAY・70歳以上高齢者医療保障計算機 (2026) 인도 PM-JAY 및 70세 이상 의료보장 계산기 (2026) IN",
  "it-bonus-nido": "it bonus nido Italy Bonus Asilo Nido 2026 Calculator 義大利 2026 托兒補助試算（Bonus Nido） 意大利 2026 托儿补助试算（Bonus Nido） イタリア 2026 保育園補助金計算（Bonus Nido） 이탈리아 2026 보육 보조금 계산기 (Bonus Nido) IT",
  "it-congedo-parentale": "it congedo parentale Italy Parental Leave INPS Calculator (2026) 義大利育兒假 INPS 津貼試算（2026） 意大利育儿假 INPS 津贴计算器（2026） イタリア育児休業給付金 INPS 計算機（2026） 이탈리아 육아휴직 INPS 수당 계산기 (2026) IT",
  "it-luce-fasce": "it luce fasce Italy ARERA Electricity Bill and Tariff Bands (IT 2026) 義大利 ARERA 住宅電費與三時段費率比較 (IT 2026) 意大利 ARERA 住宅电费与三时段费率比较 (IT 2026) イタリア ARERA 電気料金・時間帯別プラン比較 (IT 2026) 이탈리아 ARERA 전기요금·시간대별 요금제 비교 (IT 2026) IT",
  "jp-childcare-benefit": "jp childcare benefit Japan Childcare Leave Benefit and Child Allowance Calculator 日本育兒休業給付金・手取り10割・兒童津貼試算 日本育儿休业给付金・手取り10割・儿童津贴计算器 育児休業給付金・出生後休業支援・児童手当 計算機 일본 육아휴업급여·출생후휴업지원·아동수당 계산기 JP",
  "kr-idolbom-cost": "kr idolbom cost Korea Idolbom Childcare Cost 2026 韓國 2026 居家托育費用試算 韩国 2026 居家托育费用试算 韓国アイドルボム保育料計算機 2026 아이돌봄서비스 비용 계산기 2026 KR",
  "kr-parental-leave": "kr parental leave South Korea Parental Leave Benefit and 6+6 Calculator 韓國育嬰留停津貼與 6+6 父母育兒計算機 韩国育儿休假津贴与 6+6 父母育儿计算器 韓国育児休業給付金・6+6 両親育児計算機 대한민국 육아휴직급여·6+6 부모육아휴직 계산기 KR",
  "nl-ouderschapsverlof": "nl ouderschapsverlof Dutch Parental Leave and WAZO 2026 Calculator 荷蘭育嬰假與 WAZO 2026 津貼試算 荷兰育儿假与 WAZO 2026 津贴试算 オランダ育児休業・WAZO 2026 手当計算機 네덜란드 육아휴직·WAZO 2026 수당 계산기 NL",
  "no-barnehage": "no barnehage Norway Kindergarten Fee and Discount Calculator (Barnehage) 挪威幼兒園上限費與減免試算 挪威幼儿园上限费与减免试算 ノルウェー保育園上限料金・減免計算 노르웨이 어린이집 상한 요금 및 감면 계산기 NO",
  "no-foreldrepenger": "no foreldrepenger Norway Parental Benefit (Foreldrepenger) 100% vs 80% Calculator 挪威育嬰津貼（Foreldrepenger）100% vs 80% 試算 挪威育儿津贴（Foreldrepenger）100% vs 80% 试算 ノルウェー育児休業給付金（Foreldrepenger）100%・80% 計算機 노르웨이 육아휴직 급여(Foreldrepenger) 100% vs 80% 계산기 NO",
  "no-frikort": "no frikort Norway Frikort and Healthcare Co-Payment Cap Calculator (2026) 挪威 Frikort 醫療自付額上限試算（2026） 挪威 Frikort 医疗自付额上限试算（2026） ノルウェー医療費自己負担上限（Frikort）計算機 노르웨이 의료비 본인부담 상한제(Frikort) 계산기 NO",
  "nz-familyboost": "nz familyboost NZ FamilyBoost Childcare Rebate 2026 紐西蘭托兒退稅 FamilyBoost 2026 新西兰托儿退税 FamilyBoost 2026 NZ保育還付 FamilyBoost 2026 뉴질랜드 보육 환급 FamilyBoost 2026 NZ",
  "nz-parental-pay": "nz parental pay New Zealand Paid Parental Leave Calculator 紐西蘭法定育嬰假津貼試算 新西兰法定育婴假津贴试算 ニュージーランド有給育児休業手当計算機 뉴질랜드 유급 육아휴직 수당 계산기 NZ",
  "ph-philhealth-gap": "ph philhealth gap Philippines PhilHealth and HMO Hospital Bill Gap Calculator (2026) 菲律賓 PhilHealth 與 HMO 住院帳單自付差額試算 (2026) 菲律宾 PhilHealth 与 HMO 住院账单自付差额计算器 (2026) フィリピン PhilHealth・HMO 入院費自己負担計算機 (2026) 필리핀 PhilHealth·HMO 병원비 본인부담금 계산기 (2026) PH",
  "ph-sss-maternity": "ph sss maternity Philippines SSS Maternity Benefit Calculator (2026) 菲律賓 SSS 產假津貼與雇主補差試算（2026） 菲律宾 SSS 产假津贴与雇主补差试算（2026） フィリピンSSS出産手当・給与差額計算機 필리핀 SSS 출산휴가 급여·급여차액 계산기 PH",
  "pl-aktywny-rodzic": "pl aktywny rodzic Poland Aktywny Rodzic 2026 Calculator 波蘭 2026 積極父母育兒補助試算 波兰 2026 积极父母育儿补助试算 ポーランド Aktywny Rodzic 2026 計算機 폴란드 Aktywny Rodzic 2026 보육수당 계산기 PL",
  "pl-macierzynski": "pl macierzynski Poland Maternity and Parental Benefit Calculator 波蘭產假與育兒津貼試算 波兰产假与育儿津贴试算 ポーランド産休・育休手当計算機 폴란드 출산·육아휴직 수당 계산기 PL",
  "pt-licenca-parental": "pt licenca parental Portugal Parental Leave 2026 Calculator 葡萄牙育嬰假與社保津貼 2026 試算 葡萄牙育儿假与社保津贴 2026 计算器 ポルトガル育児休業・社会保障手当 2026 計算機 포르투갈 육아휴직·사회보장 수당 2026 계산기 PT",
  "pt-luz-potencia": "pt luz potencia Portugal Electricity Bill and Power Tier Simulator (PT 2026) 葡萄牙住宅電費與契約功率試算 (PT 2026) 葡萄牙住宅电费与契约功率试算 (PT 2026) ポルトガル電気料金・契約電力シミュレーター (PT 2026) 포르투갈 가정용 전기요금·계약전력 계산기 (PT 2026) PT",
  "sa-electricity": "sa electricity Saudi SEC Electricity Bill Calculator 沙烏地阿拉伯 SEC 電費試算 沙特阿拉伯 SEC 电费计算器 サウジアラビア SEC 電気料金計算機 사우디아라비아 SEC 전기요금 계산기 SA",
  "au-ccs-cost": "au ccs cost AU Child Care Subsidy 2026 澳洲托兒補助 CCS 2026 澳大利亚托儿补贴 CCS 2026 豪州保育補助金 CCS 2026 호주 보육 보조금 CCS 2026 AU",
  "au-solar-dmo": "au solar dmo Australia Electricity and Solar FiT Comparator (DMO and VDO) 澳洲電費與太陽能上網電價比較（DMO 與 VDO） 澳大利亚电费与太阳能上网电价比较（DMO 与 VDO） オーストラリア電気料金・太陽光売電比較（DMO・VDO） 호주 전기요금 및 태양광 발전차액 비교 (DMO·VDO) AU",
  "bounce-grid": "bounce grid Bounce Grid 反彈陣列 反弹阵列 バウンスグリッド 바운스 그리드",
  "breakfast-rush": "breakfast rush Breakfast Rush 早餐尖峰 早餐尖峰 ブレックファストラッシュ 아침 러시",
  "color-collapse": "color collapse Color Collapse 色塊連鎖 色块连锁 カラーコラプス 컬러 콜랩스",
  "cross-beat": "cross beat Cross Beat 過街高手 过街高手 クロスビート 크로스 비트",
  "fib-slide": "fib slide Fib Slide 費氏滑盤 斐氏滑盘 フィボスライド 피보 슬라이드",
  "grid-snake": "grid snake Grid Snake 極限長蛇 极限长蛇 グリッドスネーク 그리드 스네이크",
  "hk-electric-bill": "hk electric bill Hong Kong Electricity Bill Calculator (CLP and HK Electric) 香港電費計算機（中電 CLP／港燈 HKE 2026） 香港电费计算器（中电 CLP／港灯 HKE 2026） 香港の電気料金計算機（中電 CLP・港灯 HKE） 홍콩 전기요금 계산기 (CLP·HK Electric 2026) HK",
  "ie-smart-energy": "ie smart energy Ireland Smart Meter Electricity Plan Calculator (CRU 2026) 愛爾蘭智慧電表電費方案比較（CRU 2026） 爱尔兰智能电表电费方案比较（CRU 2026） アイルランド スマートメーター電気料金プラン比較（CRU 2026） 아일랜드 스마트 미터 전기요금제 비교 계산기 (CRU 2026) IE",
  "lane-rush": "lane rush Lane Rush 極速換道 极速换道 レーンラッシュ 레인 러시",
  "last-train": "last train Last Train 精準停車 精准停车 ラストトレイン 라스트 트레인",
  "lcd-beat": "lcd beat LCD Beat LCD 雙鍵節拍 LCD 双键节拍 LCD ビート LCD 비트",
  "lights-out": "lights out Lights Out 全暗挑戰 全暗挑战 ライツアウト 라이츠 아웃",
  "mini-sokoban": "mini sokoban Mini Sokoban 倉庫搬運工 仓库搬运工 ミニ倉庫番 미니 소코반",
  "mono-drop": "mono drop Mono Drop 極簡落塊 极简落块 モノドロップ 모노 드롭",
  "nz-power-plan": "nz power plan New Zealand Power Plan Calculator 紐西蘭電費方案試算（低用量退場與免費時段） 新西兰电费方案计算器（低用量退场与免费时段） ニュージーランド電気料金プラン比較（低使用量廃止） 뉴질랜드 전기요금 플랜 계산기 (저사용량 폐지) NZ",
  "pinball-line": "pinball line Pinball Line 夜市彈珠台 夜市弹珠台 ピンボールライン 핀볼 라인",
  "pipe-panic": "pipe panic Pipe Panic 管線危機 管线危机 パイプパニック 파이프 패닉",
  "pocket-rings": "pocket rings Pocket Rings 水中套圈圈 水中套圈圈 ポケットリング 포켓 링",
  "shaft-99": "shaft 99 Shaft 99 極簡墜落 极简坠落 シャフト 99 샤프트 99",
  "tw-crossborder-duty": "tw crossborder duty Taiwan Cross-Border Parcel Duty and VAT Calculator (2026) 台灣跨境網購關稅・貨物稅・營業稅試算 (2026) 台湾跨境网购关税・货物税・营业税计算器 (2026) 台湾 越境EC 関税・貨物税・営業税計算機 (2026) 대만 해외직구 관세·물품세·부가세 계산기 (2026) TW",
  "twin-drop": "twin drop Twin Drop 雙生方塊 双生方块 ツインドロップ 트윈 드롭",
  "uk-child-benefit-charge": "uk child benefit charge UK High Income Child Benefit Charge Calculator (2026/27) 英國高收入兒童福利追回稅試算 (2026/27) 英国高收入儿童福利追回税计算器 (2026/27) 英国 高所得児童手当追徴税 (HICBC) 計算機 (2026/27) 영국 고소득 아동수당 환수세 (HICBC) 계산기 (2026/27) GB",
  "uk-energy-cap": "uk energy cap UK Energy Price Cap Calculator 英國 Ofgem 能源價格上限試算 英国 Ofgem 能源价格上限计算器 英国 Ofgem 光熱費上限シミュレーター 영국 Ofgem 에너지 요금 상한 계산기 GB",
  "uk-taxfree-childcare": "uk taxfree childcare UK Tax-Free Childcare and 30-Hour Calculator 英國免稅托育與 30 小時補助試算 英国免税托育与 30 小时补助试算 英国非課税保育・30時間補助計算 영국 비과세 보육 및 30시간 지원 계산기 GB",
  "us-ca-power-tou": "us ca power tou California PGandE TOU Rate Compare (E-TOU-C vs EV2-A) 加州 PG&E 分時電價比較（E-TOU-C vs EV2-A） 加州 PG&E 分时电价比较（E-TOU-C vs EV2-A） カリフォルニア PG&E 時間帯別電気料金比較（E-TOU-C vs EV2-A） 캘리포니아 PG&E 시간대별 전기요금 비교 (E-TOU-C vs EV2-A) US",
  "vector-swarm": "vector swarm Vector Swarm 幾何蜂群 几何蜂群 ベクタースウォーム 벡터 스웜",
  "au-parental-pay": "au parental pay Australia Paid Parental Leave and 12% Super 2026 澳洲 2026 帶薪育嬰假與 12% 退休金試算 澳大利亚 2026 带薪育儿假与 12% 养老金试算 オーストラリア有給育児休業給付・12%スーパー 2026 호주 유급 육아휴직 급여·12% 슈퍼 2026 AU",
  "hk-medical-cap": "hk medical cap Hong Kong Public Medical Fee and HK$10,000 Annual Cap 香港公營醫療收費與全年 HK$10,000 上限試算 香港公营医疗收费与全年 HK$10,000 上限试算 香港公立医療費・年間1万香港ドル上限計算機 홍콩 공공의료비·연간 HK$10,000 상한 계산기 HK",
  "ie-drug-cap": "ie drug cap Ireland Drugs Payment Scheme and Med 1 Tax Relief 愛爾蘭處方藥上限（DPS €80）與醫療稅務減免試算 爱尔兰处方药上限（DPS €80）与医疗税务减免试算 アイルランド処方薬上限・医療費税額控除計算機 아일랜드 처방약 상한(DPS) 및 의료비 세액공제 계산기 IE",
  "ie-maternity-benefit": "ie maternity benefit Ireland Maternity, Paternity and Parent's Benefit Calculator 愛爾蘭產假、陪產假與育兒津貼試算 爱尔兰产假、陪产假与育儿津贴试算 アイルランド産休・育休手当計算機 아일랜드 출산·육아휴직 수당 계산기 IE",
  "ie-ncs-childcare": "ie ncs childcare Ireland NCS Childcare Subsidy Calculator 愛爾蘭 NCS 托育補助試算 爱尔兰 NCS 托育补助试算 アイルランド NCS 保育補助計算 아일랜드 NCS 보육 보조금 계산기 IE",
  "se-sl-kort": "se-sl-kort Stockholm SL Commuter Pass vs. Single Ticket Calculator (SE) 瑞典斯德哥爾摩 SL 交通卡與單程票損益試算 (SE) 瑞典斯德哥尔摩 SL 交通卡与单程票损益试算 (SE) スウェーデン・ストックホルム SL 定期券・一回券 損益比較計算 (SE) 스웨덴 스톡홀름 SL 정기권 vs 1회권 통근 손익 계산기 (SE) Calculadora Abono SL Estocolmo vs. Billete Sencillo (SE) Calculadora Passe SL Estocolmo vs. Bilhete Único (SE) Calculateur Abonnement SL Stockholm vs Ticket Unitaire (SE) Stockholm SL Zeitkarte vs. Einzelticket Rechner (SE) Calcolatore Abbonamento SL Stoccolma vs Biglietto Singolo (SE) Калькулятор проездного SL Стокгольм vs разовые билеты (SE) Stockholm SL Paso ve Tekli Bilet Hesaplayıcı (SE) حاسبة بطاقة مواصلات SL ستوكهولم مقابل التذاكر الفردية (SE) स्टॉकहोम SL कम्यूटर पास बनाम सिंगल टिकट कैलकुलेटर (SE) স্টকহোম SL কমিউটার পাস বনাম সিঙ্গেল টিকিট ক্যালকুলেটর (SE) Kalkulator Kartu SL Stockholm vs Tiket Tunggal (SE) Tính Vé Tháng SL Stockholm và Vé Lẻ (SE) คำนวณบัตรโดยสาร SL สตอกโฮล์ม เทียบตั๋วเที่ยวเดียว (SE)",
  "th-bts-mrt-pass": "th-bts-mrt-pass Bangkok BTS Xtreme Savings vs. Pay-As-You-Go Calculator (TH) 泰國曼谷 BTS 30 天次票與單程票損益試算 (TH) 泰国曼谷 BTS 30 天次票与单程票损益试算 (TH) タイ・バンコク BTS 回数券・一回券 損益比較計算 (TH) 태국 방콕 BTS 횟수권 vs 1회권 통근 손익 계산기 (TH) Calculadora Paquetes BTS Bangkok vs. Billete Sencillo (TH) Calculadora Pacotes BTS Bangkok vs. Bilhete Único (TH) Calculateur Forfaits BTS Bangkok vs Ticket Unitaire (TH) Bangkok BTS Xtreme Savings vs. Einzelticket Rechner (TH) Calcolatore Pacchetti BTS Bangkok vs Biglietto Singolo (TH) Калькулятор пакетов BTS Бангкок vs разовые билеты (TH) Bangkok BTS Paketleri ve Tekli Bilet Hesaplayıcı (TH) حاسبة باقات BTS بانكوك مقابل التذاكر الفردية (TH) बैंकॉक BTS एक्सट्रीम सेविंग्स बनाम सिंगल टिकट कैलकुलेटर (TH) ব্যাংকক BTS এক্সট্রিম সেভিংস বনাম সিঙ্গেল টিকিট ক্যালকুলেটর (TH) Kalkulator Paket BTS Bangkok vs Tiket Tunggal (TH) Tính Gói Lượt BTS Bangkok và Vé Lẻ (TH) คำนวณแพ็กเกจ BTS Xtreme Savings เทียบจ่ายตามจริง (TH)",
  "vn-metro-pass": "vn-metro-pass Vietnam Metro Monthly Pass vs. Cashless & Cash Single Tickets Calculator (VN) 越南胡志明市／河內捷運月票 vs 非現金／現金單程票試算 (VN) 越南胡志明市／河内地铁月票 vs 非现金／现金单程票试算 (VN) ベトナム・ホーチミン／ハノイ都市鉄道 定期券 vs 回数・片道運賃 比較計算 (VN) 베트남 호치민·하노이 메트로 정기권 vs 비현금·현금 1회권 비교 계산기 (VN) Calculadora Abono Mensual Metro Vietnam (HCMC y Hanói) vs. Billete Sencillo (VN) Calculadora Passe Mensal Metrô Vietnã (HCMC e Hanói) vs. Bilhete Avulso (VN) Calculateur Abonnement Mensuel Métro Vietnam (HCMC & Hanoï) vs Ticket Unitaire (VN) Vietnam Metro Monatskarte (HCMC & Hanoi) vs. Einzelticket Rechner (VN) Calcolatore Abbonamento Mensile Metro Vietnam (HCMC e Hanoi) vs Biglietto Singolo (VN) Калькулятор проездного метро Вьетнама (Хошимин и Ханой) vs разовые билеты (VN) Vietnam Metro Aylık Paso (HCMC & Hanoi) vs Tekli Bilet Hesaplayıcı (VN) حاسبة تذكرة مترو فيتنام الشهرية (هوشي منه وهانوي) مقابل التذاكر الفردية (VN) वियतनाम मेट्रो मासिक पास (HCMC और हनोई) बनाम सिंगल टिकट कैलकुलेटर (VN) ভিয়েতনাম মেট্রো মাসিক পাস (HCMC ও হ্যানয়) বনাম সিঙ্গেল টিকিট ক্যালকুলেটর (VN) Kalkulator Tiket Bulanan Metro Vietnam (HCMC & Hanoi) vs Tiket Sekali Jalan (VN) Tính Vé Tháng Metro TP.HCM & Hà Nội vs Vé Lượt Không Tiền Mặt (VN) คำนวณบัตรรายเดือนรถไฟฟ้าเวียดนาม (โฮจิมินห์และฮานอย) เทียบตั๋วเที่ยวเดียว (VN)",
  "no-ruter-reis": "no-ruter-reis Oslo Ruter Reis vs 30-Day Ticket 2026 Calculator 奧斯陸 Ruter Reis 累進折扣與 30 天月票試算 奥斯陆 Ruter Reis 累进折扣与 30 天月票计算器 オスロ Ruter Reis 段階割引 vs 30日定期 計算機 오슬로 Ruter Reis 누적 할인 vs 30일 정기권 계산기 Calculadora Ruter Reis vs Abono 30 Días Oslo 2026 Calculadora Ruter Reis vs Passe 30 Dias Oslo 2026 Calculateur Ruter Reis vs Abonnement 30 Jours Oslo 2026 Oslo Ruter Reis vs. 30-Tage-Ticket 2026 Rechner Calcolatore Ruter Reis vs Abbonamento 30 Giorni Oslo 2026 Калькулятор Ruter Reis и проездного на 30 дней Осло 2026 Oslo Ruter Reis ve 30 Günlük Bilet 2026 Hesaplayıcı حاسبة تذاكر Ruter Reis أوسلو 2026 ओस्लो Ruter Reis बनाम 30-दिवसीय टिकट 2026 कैलकुलेटर অসলো Ruter Reis বনাম ৩০-দিনের টিকিট ২০২৬ ক্যালকুলেটর Kalkulator Ruter Reis vs Tiket 30 Hari Oslo 2026 Máy tính Ruter Reis vs Vé 30 Ngày Oslo 2026 เครื่องคำนวณตั๋ว Ruter Reis vs 30 วัน ออสโล 2026",
  "nz-at-hop-cap": "nz-at-hop-cap Auckland AT HOP Fare Cap 奧克蘭 AT HOP 交通費上限試算 奥克兰 AT HOP 交通费封顶计算器 オークランド AT HOP 運賃上限計算 오클랜드 AT HOP 요금 상한 계산기 Tope de tarifa AT HOP Auckland Teto de tarifa AT HOP Auckland Plafond tarifaire AT HOP Auckland Auckland AT HOP Tarif-Obergrenze Tetto tariffario AT HOP Auckland Лимит тарифа AT HOP Окленд Auckland AT HOP Ücret Tavanı حاسبة سقف تذاكر AT HOP أوكلاند ऑकलैंड AT HOP किराया कैप कैलकुलेटर অকল্যান্ড AT HOP ভাড়া ক্যাপ ক্যালকুলেটর Batas Tarif AT HOP Auckland Trần giá vé AT HOP Auckland คำนวณเพดานค่าโดยสาร AT HOP โอ๊คแลนด์",
  "pl-bilet-miejski": "pl-bilet-miejski Warsaw WTP Commuter Pass vs. Karta Warszawiaka & Single Ticket Calculator (PL) 波蘭華沙 WTP 交通月票／季票與市民卡損益試算 (PL) 波兰华沙 WTP 交通月票／季票与市民卡损益试算 (PL) ポーランド・ワルシャワ WTP 定期券・市民カード・一回券 比較計算 (PL) 폴란드 바르샤바 WTP 정기권·시민카드·1회권 통근 비교 계산기 (PL) Calculadora Abono WTP Varsovia vs. Karta Warszawiaka y Billete Sencillo (PL) Calculadora Passe WTP Varsóvia vs. Karta Warszawiaka e Bilhete Único (PL) Calculateur Abonnement WTP Varsovie vs Karta Warszawiaka & Ticket Unitaire (PL) Warschau WTP Zeitkarte vs. Karta Warszawiaka & Einzelticket Rechner (PL) Calcolatore Abbonamento WTP Varsavia vs Karta Warszawiaka e Biglietto Singolo (PL) Калькулятор проездного WTP Варшава vs Карта Варшавяка и разовые билеты (PL) Varşova WTP Paso, Karta Warszawiaka ve Tekli Bilet Hesaplayıcı (PL) حاسبة تذاكر مواصلات WTP وارسو وبطاقة وارسو مقابل التذاكر الفردية (PL) वारसॉ WTP कम्यूटर पास बनाम कार्टा वारसावियाका और सिंगल टिकट कैलकुलेटर (PL) ওয়ারশ WTP কমিউটার পাস বনাম কার্টা ওয়ারসাভিয়াকা ও সিঙ্গেল টিকিট ক্যালকুলেটর (PL) Kalkulator Tiket WTP Warsawa vs Karta Warszawiaka & Tiket Tunggal (PL) Tính Vé Tháng WTP Warsaw, Karta Warszawiaka và Vé Lẻ (PL) คำนวณบัตรโดยสาร WTP วอร์ซอ เทียบ Karta Warszawiaka และตั๋วเที่ยวเดียว (PL)",
  "in-delhi-metro": "in-delhi-metro Delhi Metro Fare & Smart Card 10%+10% Off-Peak Calculator (IN) 印度德里地鐵 DMRC 智慧卡離峰折扣 vs 單程票試算 (IN) 印度德里地铁 DMRC 智能卡非高峰折扣 vs 单程票试算 (IN) インド・デリーメトロ DMRC スマートカード割引 vs 片道運賃計算 (IN) 인도 델리 메트로 DMRC 스마트카드 오프피크 할인 계산기 (IN) Calculadora Tarifa Metro de Delhi DMRC y Descuento Smart Card (IN) Calculadora Tarifa Metrô de Délhi DMRC e Desconto Smart Card (IN) Calculateur Tarif Métro de Delhi DMRC & Réduction Smart Card (IN) Delhi Metro DMRC Fahrpreis- & Smart-Card-Rabattrechner (IN) Calcolatore Tariffe Metro di Delhi DMRC e Sconto Smart Card (IN) Калькулятор тарифов метро Дели DMRC и скидок Smart Card (IN) Delhi Metrosu DMRC Ücret ve Smart Card İndirim Hesaplayıcı (IN) حاسبة تعرفة مترو دلهي DMRC وخصم البطاقة الذكية (IN) दिल्ली मेट्रो किराया व स्मार्ट कार्ड 10%+10% ऑफ-पीक कैलकुलेटर (IN) দিল্লি মেট্রো ভাড়া ও স্মার্ট কার্ড ১০%+১০% অফ-পিক ক্যালকুলেটর (IN) Kalkulator Tarif Delhi Metro DMRC & Diskon Smart Card (IN) Tính Giá Vé Delhi Metro DMRC & Giảm Giá Thẻ Smart Card (IN) คำนวณค่าโดยสารเดลีเมโทร DMRC และส่วนลดสมาร์ทการ์ด (IN)",
  "it-atm-milano": "it-atm-milano Milan ATM Commuter Pass & 730 Tax Credit Calculator (IT) 義大利米蘭 ATM 通勤票卡與 730 抵稅試算 (IT) 意大利米兰 ATM 通勤票卡与 730 抵税试算 (IT) イタリア・ミラノ ATM 定期券・730 税額控除 損益計算 (IT) 이탈리아 밀라노 ATM 정기권 및 730 세액공제 계산기 (IT) Calculadora Abono ATM Milán y Deducción 730 (IT) Calculadora Passe ATM Milão e Dedução 730 (IT) Calculateur Abonnement ATM Milan & Crédit 730 (IT) Mailand ATM Zeitkarte & 730 Steuerbonus Rechner (IT) Calcolatore Abbonamento ATM Milano e Detrazione 730 (IT) Калькулятор проездного ATM Милан и вычета 730 (IT) Milano ATM Paso ve 730 Vergi İndirimi Hesaplayıcı (IT) حاسبة بطاقة ATM ميلانو والخصم الضريبي 730 (IT) मिलान ATM कम्यूटर पास और 730 टैक्स क्रेडिट कैलकुलेटर (IT) মিলান ATM কমিউটার পাস ও 730 কর ছাড় ক্যালকুলেটর (IT) Kalkulator Kartu ATM Milan & Kredit Pajak 730 (IT) Tính Vé Tháng ATM Milan và Giảm Thuế 730 (IT) คำนวณบัตรโดยสาร ATM มิลาน และลดหย่อนภาษี 730 (IT)",
  "mx-metrobus": "mx-metrobus CDMX Tarjeta MI — Metro, Metrobús, Cablebús & Transit Cost Calculator (MX) 墨西哥城 CDMX 綜合交通卡（地鐵、Metrobús、纜車）通勤費用試算 (MX) 墨西哥城 CDMX 综合交通卡（地铁、Metrobús、缆车）通勤费用试算 (MX) メキシコシティ CDMX 統合交通カード（地下鉄・メトロブス）運賃計算 (MX) 멕시코시티 CDMX 통합교통카드(지하철·메트로부스·케이블부스) 교통비 계산기 (MX) Calculadora Tarjeta MI CDMX — Metro, Metrobús, Cablebús y Transbordos (MX) Calculadora Tarjeta MI CDMX — Metrô, Metrobús e Cablebús México (MX) Calculateur Tarjeta MI CDMX — Métro, Metrobús et Cablebús Mexique (MX) CDMX Tarjeta MI — Metro-, Metrobús- & ÖPNV-Pendlerrechner Mexiko (MX) Calcolatore Tarjeta MI CDMX — Metro, Metrobús e Cablebús Messico (MX) Калькулятор карты Tarjeta MI Мехико (метро, Metrobús, Cablebús) (MX) CDMX Tarjeta MI — Metro, Metrobús ve Cablebús Ulaşım Hesaplayıcı (MX) حاسبة بطاقة Tarjeta MI في مكسيكو سيتي — المترو والمتروبوس (MX) मेक्सिको सिटी CDMX Tarjeta MI मेट्रो व मेट्रोबस किराया कैलकुलेटर (MX) মেক্সিকো সিটি CDMX Tarjeta MI মেট্রো ও মেট্রোবাস ভাড়া ক্যালকুলেটর (MX) Kalkulator Tarjeta MI CDMX — Metro, Metrobús & Cablebús Meksiko (MX) Tính Chi Phí Thẻ Tarjeta MI CDMX — Metro & Metrobús Mexico (MX) คำนวณค่าโดยสารบัตร Tarjeta MI เม็กซิโกซิตี (Metro, Metrobús) (MX)",
  "my-my50-pass": "my-my50-pass Malaysia Rapid KL My50 vs. Rapid Bulanan & Cashless Fare Calculator (MY) 馬來西亞吉隆坡 Rapid KL My50 與 Rapid Bulanan 交通卡試算 (MY) 马来西亚吉隆坡 Rapid KL My50 与 Rapid Bulanan 交通卡试算 (MY) マレーシア・クアラルンプール Rapid KL My50 定期券・運賃比較計算 (MY) 말레이시아 쿠알라룸푸르 Rapid KL My50 정기권·교통비 계산기 (MY) Calculadora Pase Rapid KL My50 vs. Rapid Bulanan Malasia (MY) Calculadora Passe Rapid KL My50 vs. Rapid Bulanan Malásia (MY) Calculateur Pass Rapid KL My50 vs Rapid Bulanan Malaisie (MY) Malaysia Rapid KL My50 vs. Rapid Bulanan Pendlerpass-Rechner (MY) Calcolatore Abbonamento Rapid KL My50 vs Rapid Bulanan Malesia (MY) Калькулятор проездного Rapid KL My50 и Rapid Bulanan Малайзия (MY) Malezya Rapid KL My50 ve Rapid Bulanan Ulaşım Kartı Hesaplayıcı (MY) حاسبة بطاقة Rapid KL My50 مقابل Rapid Bulanan في ماليزيا (MY) मलेशिया Rapid KL My50 बनाम Rapid Bulanan किराया कैलकुलेटर (MY) মালয়েশিয়া Rapid KL My50 বনাম Rapid Bulanan ভাড়া ক্যালকুলেটর (MY) Kalkulator Pas Rapid KL My50 vs Rapid Bulanan Malaysia (MY) Tính Vé Tháng Rapid KL My50 và Rapid Bulanan Malaysia (MY) คำนวณบัตรโดยสาร Rapid KL My50 เทียบ Rapid Bulanan มาเลเซีย (MY)",
  "ph-lrt-mrt-fare": "ph-lrt-mrt-fare Philippines Metro Manila LRT-1, LRT-2 & MRT-3 Beep Card vs. SJT Fare Calculator (PH) 菲律賓馬尼拉 LRT-1／LRT-2／MRT-3 Beep 卡與單程票及五折優惠試算 (PH) 菲律宾马尼拉 LRT-1／LRT-2／MRT-3 Beep 卡与单程票及五折优惠试算 (PH) フィリピン・マニラ LRT-1／LRT-2／MRT-3 Beepカード運賃・50%割引計算 (PH) 필리핀 마닐라 LRT-1·LRT-2·MRT-3 Beep 카드 요금 및 50% 할인 계산기 (PH) Calculadora de Tarifa LRT-1, LRT-2 y MRT-3 Manila Beep Card vs. SJT (PH) Calculadora de Tarifa LRT-1, LRT-2 e MRT-3 Manila Beep Card vs. SJT (PH) Calculateur Tarif LRT-1, LRT-2 et MRT-3 Manille Beep Card vs SJT (PH) Philippinen Manila LRT-1, LRT-2 & MRT-3 Beep-Card- & Rabattrechner (PH) Calcolatore Tariffa LRT-1, LRT-2 e MRT-3 Manila Beep Card vs SJT (PH) Калькулятор тарифов LRT-1, LRT-2 и MRT-3 Манила Beep Card и SJT (PH) Filipinler Manila LRT-1, LRT-2 ve MRT-3 Beep Kart Ücret Hesaplayıcı (PH) حاسبة أجرة قطارات مانيلا LRT-1 وLRT-2 وMRT-3 وبطاقة Beep في الفلبين (PH) फिलीपींस मनीला LRT-1, LRT-2 व MRT-3 Beep कार्ड किराया कैलकुलेटर (PH) ফিলিপাইন ম্যানিলা LRT-1, LRT-2 ও MRT-3 Beep কার্ড ভাড়া ক্যালকুলেটর (PH) Kalkulator Tarif LRT-1, LRT-2 & MRT-3 Manila Beep Card vs SJT (PH) Tính Giá Vé LRT-1, LRT-2 & MRT-3 Manila Thẻ Beep và Vé Lượt (PH) คำนวณค่าโดยสาร LRT-1, LRT-2 และ MRT-3 มะนิลา บัตร Beep เทียบตั๋วเที่ยวเดียว (PH)",
  "pt-passe-verde": "pt-passe-verde Portugal Passe Ferroviário Verde vs. Navegante Calculator (PT) 葡萄牙 Passe Ferroviário Verde 綠色鐵路卡與 Navegante 試算 (PT) 葡萄牙 Passe Ferroviário Verde 绿色铁路卡与 Navegante 试算 (PT) ポルトガル Passe Ferroviário Verde・Navegante 定期券比較計算 (PT) 포르투갈 Passe Ferroviário Verde vs Navegante 교통패스 계산기 (PT) Calculadora Passe Ferroviário Verde vs. Navegante Portugal (PT) Calculadora Passe Ferroviário Verde vs. Navegante (PT) Calculateur Passe Ferroviário Verde vs Navegante Portugal (PT) Portugal Passe Ferroviário Verde vs. Navegante Rechner (PT) Calcolatore Passe Ferroviário Verde vs Navegante Portogallo (PT) Калькулятор Passe Ferroviário Verde и Navegante Португалия (PT) Portekiz Passe Ferroviário Verde ve Navegante Hesaplayıcı (PT) حاسبة بطاقة Passe Ferroviário Verde مقابل Navegante البرتغال (PT) पुर्तगाल Passe Ferroviário Verde बनाम Navegante कैलकुलेटर (PT) পর্তুগাল Passe Ferroviário Verde বনাম Navegante ক্যালকুলেটর (PT) Kalkulator Passe Ferroviário Verde vs Navegante Portugal (PT) Tính Vé Passe Ferroviário Verde và Navegante Bồ Đào Nha (PT) คำนวณบัตร Passe Ferroviário Verde เทียบ Navegante โปรตุเกส (PT)",
  "sa-riyadh-pass": "sa-riyadh-pass Riyadh Metro & Bus Darb Pass Calculator 利雅德地鐵公車 Darb 票卡計算機 利雅得地铁公交 Darb 票卡计算器 リヤドメトロ・バス Darb パス計算機 리야드 메트로·버스 Darb 패스 계산기 Calculadora de Pase Darb de Riad Calculadora de Passe Darb de Riade Calculateur de Pass Darb de Riyad Riad Metro & Bus Darb-Pass-Rechner Calcolatore Pass Darb di Riad Калькулятор проездного Darb Эр-Рияда Riyad Metro ve Otobüs Darb Kart Hesaplayıcı حاسبة تذاكر وبطاقة درب الرياض रियाद मेट्रो और बस Darb पास कैलकुलेटर রিয়াদ মেট্রো ও বাস Darb পাস ক্যালকুলেটর Kalkulator Kartu Darb Metro & Bus Riyadh Máy tính Thẻ Darb Metro & Xe buýt Riyadh เครื่องคำนวณบัตร Darb รถไฟใต้ดินและรถเมล์ริยาด",
  "random-number": "random-number Random Number Generator 亂數產生器 随机数生成器 乱数ジェネレーター 난수 생성기 Generador de números aleatorios Gerador de números aleatórios Générateur de nombres aléatoires Zufallszahlengenerator Generatore di numeri casuali Генератор случайных чисел Rastgele Sayı Üreteci مولد الأرقام العشوائية रैंडम नंबर जनरेटर র‍্যান্ডম নম্বর জেনারেটর Generator Angka Acak Trình tạo số ngẫu nhiên เครื่องสุ่มตัวเลข",
  "seat-draw": "seat-draw Seat Draw 隨機排座位 随机排座位 席替えくじ 랜덤 자리배치 Sorteo de Asientos Mapa de Assentos Plan de Salle Aléatoire Sitzplan-Generator Posti Casuali Рассадка мест Rastgele Oturma Planı قرعة المقاعد सीट आवंटन আসন বিন্যাস লটারি Acak Tempat Duduk Xếp chỗ ngẫu nhiên สุ่มผังที่นั่ง",
  "secret-match": "secret-match Secret Match 秘密配對 秘密配对 シークレット交換 비밀 매칭 Amigo invisible Amigo secreto Tirage secret Wichteln & Paare Abbinamento segreto Тайный Санта Gizli Eşleşme القرعة السرية सीक्रेट मैच সিক্রেট ম্যাচ Pasangan Rahasia Ghép đôi bí mật จับคู่ลับแลกของขวัญ",
  "swinging-sticks": "swinging-sticks Swinging Sticks 雙棒擺 双棒摆 スウィンギング・スティックス 스윙잉 스틱 Varillas Oscilantes Hastes Oscilantes Bâtons Oscillants Aste Oscillanti Двойной маятник-скульптура Salınan Çubuklar القضبان المتأرجحة स्विंगिंग स्टिक्स সুইংগিং স্টিকস Tongkat Ayun Thanh Lắc Kép แท่งแกว่งคู่",
  "team-maker": "team-maker Team Maker 隨機分組 随机分组 ランダム組分け 랜덤 조 편성 Generador de equipos Sorteador de equipes Créateur d’équipes Team-Generator Generatore di squadre Генератор команд Takım Oluşturucu مقسّم الفرق العشوائي रैंडम टीम मेकर র‍্যান্ডম টিম মেকার Pembagi Kelompok Acak Chia nhóm ngẫu nhiên สุ่มแบ่งกลุ่ม",
  "real-hourly": "real-hourly Real Hourly — True Effective Wage & Target Pay Solver 真實時薪試算表 — 扣除通勤無薪工時與目標薪資反推 真实时薪计算器 — 扣除通勤无薪工时与目标薪资反推 実質時給計算ツール — 通勤・無給時間控除と目標給与逆算 실질 시급 계산기 — 출퇴근·무급 시간 반영 및 목표 급여 역산 Salario por Hora Real — Sueldo Efectivo y Meta Bruta Salário por Hora Real — Ganho Efetivo e Meta Bruta Taux Horaire Réel — Salaire Effectif et Cible Brute Realer Stundenlohn — Effektivlohn & Zielgehalt-Rechner Paga Oraria Reale — Tariffa Effettiva e Stipendio Target Реальная почасовая ставка — Чистый доход и расчёт зарплаты Gerçek Saatlik Ücret — Net Kazanç ve Hedef Maaş Hesaplayıcı الأجر الفعلي للساعة — صافي الدخل وحاسبة الراتب المستهدف वास्तविक प्रति घंटा वेतन — शुद्ध आय और लक्ष्य वेतन गणक প্রকৃত ঘণ্টাপ্রতি আয় — নিট মজুরি ও লক্ষ্য বেতন নির্ণায়ক Upah Per Jam Riil — Gaji Efektif & Kalkulator Target Gaji Lương Theo Giờ Thực Tế — Thu Nhập Ròng & Tính Lương Mục Tiêu ค่าจ้างรายชั่วโมงที่แท้จริง — คำนวณรายได้สุทธิและเงินเดือนเป้าหมาย",
  "be-flex-train": "be-flex-train Belgium SNCB NMBS Flex Season Ticket 2026 Calculator 比利時 SNCB NMBS 彈性火車定期票試算 比利时 SNCB NMBS 弹性火车定期票计算器 ベルギー SNCB NMBS フレックス定期券比較計算 벨기에 SNCB NMBS 플렉스 정기권 비교 계산기 Calculadora Abono Flex SNCB NMBS Bélgica 2026 Calculadora Passe Flex SNCB NMBS Bélgica 2026 Calculateur Flex Abonnement SNCB NMBS 2026 (Belgique) Belgien SNCB NMBS Flex-Abo 2026 Rechner Calcolatore Abbonamento Flex SNCB NMBS Belgio 2026 Калькулятор абонемента SNCB NMBS Flex Бельгия 2026 Belçika SNCB NMBS Flex Abonman 2026 Hesaplayıcı حاسبة تذاكر قطار بلجيكا SNCB Flex 2026 बेल्जियम SNCB NMBS फ्लेक्स सीज़न टिकट 2026 कैलकुलेटर বেলজিয়াম SNCB NMBS ফ্লেক্স সিজন টিকিট ২০২৬ ক্যালকুলেটর Kalkulator Tiket Flex SNCB NMBS Belgia 2026 Máy tính vé tàu Flex SNCB NMBS Bỉ 2026 เครื่องคำนวณตั๋วรถไฟ Flex SNCB NMBS เบลเยียม 2026",
  "br-vale-transporte": "br-vale-transporte Brazil CLT Vale-Transporte 6% Cap Calculator 2026 巴西 CLT 通勤津貼 6% 上限試算 (2026) 巴西 CLT 通勤补贴 6% 上限计算器 (2026) ブラジル CLT 通勤手当 6% 上限計算 (2026) 브라질 CLT 교통비 6% 상한 계산기 (2026) Calculadora Vale-Transporte 6% CLT Brasil 2026 Calculadora de Vale-Transporte 6% CLT 2026 (Brasil) Calculateur Vale-Transporte 6% CLT Brésil 2026 Brasilien CLT Vale-Transporte 6%-Rechner 2026 Calcolatore Vale-Transporte 6% CLT Brasile 2026 Калькулятор Vale-Transporte 6% CLT Бразилия 2026 Brezilya CLT Vale-Transporte %6 Hesaplayıcı 2026 حاسبة بدل المواصلات البرازيل 6% CLT 2026 ब्राज़ील CLT वेले-ट्रांसपोर्ट 6% कैलकुलेटर 2026 ব্রাজিল CLT ভালে-ট্রান্সপোর্ট ৬% ক্যালকুলেটর ২০২৬ Kalkulator Vale-Transporte 6% CLT Brasil 2026 Máy tính trợ cấp đi lại Vale-Transporte 6% Brazil 2026 เครื่องคำนวณค่าเดินทาง Vale-Transporte 6% บราซิล 2026",
  "es-abono-unico": "es-abono-unico Spain Abono Único vs. Madrid CRTM & Metrobús Calculator (ES) 西班牙全國 Abono Único 與馬德里 CRTM 交通卡試算 (ES) 西班牙全国 Abono Único 与马德里 CRTM 交通卡试算 (ES) スペイン全国 Abono Único・マドリード CRTM 定期券比較計算 (ES) 스페인 전국 Abono Único vs 마드리드 CRTM 교통패스 계산기 (ES) Calculadora Abono Único España vs. CRTM Madrid y Metrobús (ES) Calculadora Abono Único Espanha vs. CRTM Madrid e Metrobús (ES) Calculateur Abono Único Espagne vs CRTM Madrid & Metrobús (ES) Spanien Abono Único vs. Madrid CRTM & Metrobús Rechner (ES) Calcolatore Abono Único Spagna vs CRTM Madrid e Metrobús (ES) Калькулятор Abono Único Испания vs CRTM Мадрид и Metrobús (ES) İspanya Abono Único ve Madrid CRTM & Metrobús Hesaplayıcı (ES) حاسبة Abono Único إسبانيا مقابل CRTM مدريد وMetrobús (ES) स्पेन Abono Único बनाम मैड्रिड CRTM और Metrobús कैलकुलेटर (ES) স্পেন Abono Único বনাম মাদ্রিদ CRTM ও Metrobús ক্যালকুলেটর (ES) Kalkulator Abono Único Spanyol vs CRTM Madrid & Metrobús (ES) Tính Vé Tháng Abono Único Tây Ban Nha và CRTM Madrid (ES) คำนวณบัตรโดยสาร Abono Único สเปน เทียบ CRTM มาดริด (ES)",
  "id-jak-transit": "id-jak-transit Jakarta JakLingko Rp 10,000 Integrated Fare Calculator (ID) 印尼雅加達 JakLingko Rp 10,000 轉乘上限試算 (ID) 印尼雅加达 JakLingko Rp 10,000 换乘上限计算器 (ID) ジャカルタ JakLingko 10,000ルピア乗継上限計算 (ID) 자카르타 JakLingko 10,000루피아 환승 상한 계산기 (ID) Calculadora Tarifa Integrada JakLingko Yakarta (ID) Calculadora Tarifa Integrada JakLingko Jacarta (ID) Calculateur Tarif Intégré JakLingko Jakarta (ID) Jakarta JakLingko 10.000-Rp-Tarifrechner (ID) Calcolatore Tariffa Integrata JakLingko Giacarta (ID) Калькулятор единого тарифа JakLingko Джакарта (ID) Cakarta JakLingko Entegre Ücret Hesaplayıcı (ID) حاسبة تعرفة JakLingko الموحدة في جاكرتا (ID) जकार्ता JakLingko एकीकृत किराया कैलकुलेटर (ID) জাকার্তা JakLingko সমন্বিত ভাড়া ক্যালকুলেটর (ID) Kalkulator Tarif Integrasi JakLingko Jakarta (ID) Tính Giá Vé Liên Thông JakLingko Jakarta (ID) คำนวณค่าโดยสารร่วม JakLingko จาการ์ตา (ID)",
  "id-forge": "id-forge ID Forge 識別碼鍛造所 识别码锻造所 ID・トークン生成 식별자·토큰 생성기 Forja de ID Forja de IDs Forge d’Identifiants ID- & Token-Generator Forgia Identificatori Генератор ID и токенов Kimlik ve Token Üretici مولّد المعرّفات आईडी व टोकन जनरेटर আইডি ও টোকেন জেনারেটর Pembuat ID & Token Tạo mã định danh ID เครื่องมือสร้างรหัส ID",
  "liquid-hourglass": "liquid-hourglass Liquid Hourglass 雙色油漏 双色油漏 二色オイルタイマー 투톤 오일 모래시계 Reloj de aceite bicolor Ampulheta de óleo bicolor Sablier liquide bicolore Zweifarbige Ölsanduhr Clessidra liquida bicolore Двухцветные жидкостные часы İki Renkli Sıvı Kum Saati ساعة الزيت ثنائية اللون द्विरंगी द्रव घड़ी দ্বিবর্ণ তরল ঘড়ি Jam Pasir Cairan Dua Warna Đồng hồ dầu hai màu นาฬิกาหยดน้ำมันสองสี",
  "list-shuffle": "list-shuffle List Shuffle 隨機排順序 随机排顺序 順番シャッフル 순서 섞기 Orden aleatorio Ordem aleatória Ordre aléatoire Reihenfolge mischen Ordine casuale Случайный порядок Sıra Karıştırıcı ترتيب القائمة عشوائيًا रैंडम क्रम शफ़ल র‍্যান্ডম ক্রম শাফল Acak Urutan Daftar Xáo trộn thứ tự สุ่มจัดลำดับ",
  "lucky-numbers": "lucky-numbers Lucky Numbers 幸運選號 幸运选号 ナンバー抽選ボール 행운 번호 추첨 Bombo de Números Sorteio de Bolas Tirage de Boules Zahlenkugeln-Ziehung Estrazione Numeri Лототрон чисел Şanslı Numara Çekilişi سحب كرات الأرقام लकी नंबर बॉल লাকি নম্বর বল Undian Bola Angka Quay bóng số สุ่มลูกบอลตัวเลข",
  "newton-cradle": "newton-cradle Newton’s Cradle 牛頓擺 牛顿摆 ニュートンのゆりかご 뉴턴의 요람 Péndulo de Newton Pêndulo de Newton Pendule de Newton Newtonpendel Pendolo di Newton Колыбель Ньютона Newton Beşiği مهد نيوتن न्यूटन का पालना নিউটনের দোলনা Ayunan Newton Con lắc Newton ลูกตุ้มนิวตัน",
  "oil-drop": "oil-drop Liquid Drop Timer 油水滴 オイルモーション 오일 물방울 시계 Gotas de Aceite Ampulheta de Óleo Sablier Liquide Öltropfenuhr Clessidra Liquida Жидкие капли Sıvı Damla Saati قطرات الزيت ऑयल ड्रॉप टाइमर তেল-জলের ফোঁটা Tetesan Minyak Đồng Hồ Giọt Dầu นาฬิกาหยดน้ำมัน",
  "pick-a-stick": "pick-a-stick Pick a Stick 抽籤筒 抽签筒 くじ引き筒 제비뽑기 통 Sacar palito Tirar palito Tirage au bâton Stäbchen ziehen Estrai bastoncino Тянуть жребий Çöp Çekme سحب القرعة तीली लॉटरी কাঠি লটারি Cabut Lidi Undian Ống rút thăm กระบอกเซียมซีจับฉลาก",
  "prayer-wheel": "prayer-wheel Prayer Wheel 轉經輪 转经轮 マニ車 마니차 Rueda de plegaria Roda de oração Moulin à prières Gebetsmühle Ruota della preghiera Молитвенный барабан Dua Çarkı عجلة الصلاة प्रार्थना चक्र প্রার্থনা চক্র Roda Doa Kinh luân กงล้อมนตรา",
  "probability-lab": "probability-lab Probability Lab 機率實驗室 概率实验室 確率ラボ 확률 실험실 Laboratorio de Probabilidad Laboratório de Probabilidade Labo de Probabilités Wahrscheinlichkeitslabor Laboratorio di Probabilità Лаборатория вероятностей Olasılık Laboratuvarı مختبر الاحتمالات प्रायिकता प्रयोगशाला সম্ভাব্যতা গবেষণাগার Lab Probabilitas Phòng Thí Nghiệm Xác Suất ห้องแล็บความน่าจะเป็น",
  "random-date": "random-date Random Date 隨機日期時間 随机日期时间 ランダム日付・時刻 랜덤 날짜·시간 Fechas Aleatorias Datas Aleatórias Dates Aléatoires Zufallsdatum & Zeit Date Casuali Случайная дата Rastgele Tarih ve Saat تواريخ عشوائية रैंडम तारीख़ व समय র‍্যান্ডম তারিখ ও সময় Tanggal & Waktu Acak Ngày giờ ngẫu nhiên สุ่มวันที่และเวลา",
  "chaos-pendulum": "chaos-pendulum Chaotic Pendulum 混沌擺 混沌摆 カオス振り子 카오스 진자 Péndulo Caótico Pêndulo Caótico Pendule Chaotique Chaospendel Pendolo Caotico Хаотический маятник Kaotik Sarkaç البندول الفوضوي अराजक लोलक বিশৃঙ্খল দোলক Bandul Kaotik Con lắc Hỗn loạn ลูกตุ้มโกลาหล",
  "coin-flip": "coin-flip Coin Flip 擲硬幣 掷硬币 コイントス 동전 던지기 Lanzar moneda Cara ou coroa Pile ou face Münzwurf Testa o croce Подбросить монету Yazı Tura رمي العملة सिक्का उछालें কয়েন টস Lempar Koin Tung đồng xu โยนเหรียญหัวก้อย",
  "decision-wheel": "decision-wheel Decision Wheel 決定轉盤 决定转盘 ルーレット抽選 결정 룰렛 Ruleta de decisiones Roleta de decisões Roue de décision Entscheidungsrad Ruota delle decisioni Колесо решений Karar Çarkı عجلة القرارات निर्णय चक्र সিদ্ধান্ত চাকা Roda Keputusan Vòng quay quyết định วงล้อตัดสินใจ",
  "dice-tray": "dice-tray Dice Tray 多面骰盤 多面骰盘 多面ダイストレイ 다면체 주사위 트레이 Bandeja de dados Plateau de dés Würfelbrett Vassoio dadi Лоток для кубиков Çok Yüzlü Zar صينية النرد المتعدد बहुफलकीय पासा ट्रे বহুতল ডাইস ট্রে Nampan Dadu Poligon Khay xúc xắc đa diện ถาดลูกเต๋าหลายหน้า",
  "fair-sample": "fair-sample Fair Sample 公平抽樣器 公平抽样器 公平サンプリング 공정 표본 추출기 Muestreo Justo Amostragem Justa Échantillon Équitable Faire Stichprobe Campione Equo Честная выборка Adil Örneklem عيّنة عادلة निष्पक्ष नमूना ন্যায্য নমুনা Sampel Adil Chọn Mẫu Công Bằng สุ่มตัวอย่างยุติธรรม",
  "gilt-steed": "gilt-steed Gilt Fox & Steed 馬上狐 马上狐 마상호 금동상 Zorro y Corcel Dorado Raposa e Corcel Dourado Renard et Destrier Doré Vergoldeter Fuchs & Ross Volpe e Destriero Dorato Золочёный лис на коне Yaldızlı Tilki ve At الثعلب والجواد المذهّب स्वर्ण लोमड़ी और अश्व স্বর্ণমণ্ডিত শিয়াল ও অশ্ব Rubah & Kuda Sepuh Emas Cáo Vàng Trên Lưng Ngựa จิ้งจอกทองบนหลังม้า",
  "hourglass": "hourglass Hourglass 沙漏 砂時計 모래시계 Reloj de arena Ampulheta Sablier Sanduhr Clessidra Песочные часы Kum Saati ساعة رملية रेतघड़ी বালিঘড়ি Jam Pasir Đồng hồ cát นาฬิกาทราย",
  "apr-lab": "apr-lab APR Lab — True Loan APR, Upfront Fee & 0% Installment Unmasker 真實借貸年利率拆解器 — 看穿開辦費與零利率分期隱藏成本 真实借贷年利率拆解器 — 看穿手续费与免息分期隐藏成本 実質借入年利（APR）検証ツール — 手数料・分割払いの隠れ金利計算 실질 대출 연이율(APR) 분석기 — 취급수수료 및 무이자 할부 숨은 금리 계산 APR Lab — Calculadora de TAE y Costo Real de Préstamos y Cuotas 0% APR Lab — Calculadora de CET e Juros Reais de Empréstimos e Parcelas 0% APR Lab — Calculateur de TAEG et Coût Réel des Crédits et Paiements 0% APR Lab — Effektivzins-Rechner für Kreditgebühren & 0%-Finanzierung APR Lab — Calcolatore TAEG e Costo Reale di Prestiti e Rate Tasso Zero APR Lab — Калькулятор реальной ставки кредита, комиссий и рассрочки 0% APR Lab — Gerçek Kredi Maliyeti, Dosya Masrafı ve %0 Taksit Hesaplayıcı حاسبة معدل الفائدة الفعلي — كشف رسوم القروض والتقسيط بدون فوائد वास्तविक ऋण ब्याज दर (APR) गणक — प्रोसेसिंग शुल्क व 0% किस्त लागत প্রকৃত ঋণের বার্ষিক সুদ (APR) নির্ণায়ক — ফি ও ০% কিস্তির লুকানো খরচ APR Lab — Kalkulator Bunga Pinjaman Riil, Biaya Admin & Cicilan 0% APR Lab — Tính Lãi Suất Vay Thực Tế, Phí Hồ Sơ & Trả Góp 0% เครื่องคำนวณดอกเบี้ยที่แท้จริง (APR) — เปิดเผยค่าธรรมเนียมและผ่อน 0%",
  "energy-lab": "energy-lab Energy Lab — Appliance Cost & Upgrade Payback 家電耗電與汰舊換新回本表 家电耗电与换新回本试算表 家電の電気代・待機電力・買い替え回収表 가전 전기요금 · 대기전력 · 교체 회수 계산기 Consumo Eléctrico, Espera y Retorno de Cambio Consumo Elétrico, Standby e Retorno de Troca Coût Électrique, Veille et Amortissement Stromkosten, Standby & Geräte-Amortisation Costo Elettrico, Standby e Rientro Spesa Расход электроэнергии, ожидание и окупаемость Elektrik Tüketimi, Bekleme ve Amortisman حاسبة استهلاك الكهرباء والانتظار واسترداد الترقية बिजली खर्च, स्टैंडबाय और अपग्रेड पेबैक कैलकुलेटर বিদ্যুৎ খরচ, স্ট্যান্ডবাই ও আপগ্রেড পেব্যাক হিসাব Kalkulator Biaya Listrik, Standby & Balik Modal Tính Tiền Điện, Điện Chờ & Hoàn Vốn Đổi Máy คำนวณค่าไฟ ไฟสแตนด์บาย และจุดคุ้มทุนเปลี่ยนเครื่อง",
  "de-deutschlandticket": "de-deutschlandticket Germany Deutschlandticket & Jobticket Calculator (DE) 德國 Deutschlandticket 與 Jobticket 通勤損益試算 (DE) 德国 Deutschlandticket 与 Jobticket 通勤损益试算 (DE) ドイツ Deutschlandticket・Jobticket 損益分岐計算 (DE) 독일 Deutschlandticket·Jobticket 손익분기 계산기 (DE) Calculadora Deutschlandticket y Jobticket Alemania (DE) Calculadora Deutschlandticket e Jobticket Alemanha (DE) Calculateur Deutschlandticket et Jobticket Allemagne (DE) Deutschlandticket & Jobticket Break-Even-Rechner (DE) Calcolatore Deutschlandticket e Jobticket Germania (DE) Калькулятор Deutschlandticket и Jobticket Германии (DE) Almanya Deutschlandticket ve Jobticket Hesaplayıcı (DE) حاسبة تذكرة ألمانيا Deutschlandticket و Jobticket (DE) जर्मनी Deutschlandticket और Jobticket ब्रेक-ईवन कैलकुलेटर (DE) জার্মানি Deutschlandticket ও Jobticket ব্রেক-ইভেন ক্যালকুলেটর (DE) Kalkulator Deutschlandticket & Jobticket Jerman (DE) Tính Điểm Hòa Vốn Deutschlandticket & Jobticket Đức (DE) คำนวณจุดคุ้มทุน Deutschlandticket และ Jobticket เยอรมนี (DE)",
  "checkers-brilliant": "checkers-brilliant Checkers Brilliant 西洋跳棋妙手大師 西洋跳棋妙手大师 チェッカー妙手マスター 체커 묘수 마스터 妙手 奇招 brilliant",
  "dots-and-boxes-brilliant": "dots-and-boxes-brilliant Dots & Boxes Brilliant 點格棋妙手大師 点格棋妙手大师 ドット＆ボックス妙手マスター 도트 앤 박스 묘수 마스터 妙手 奇招 brilliant",
  "draughts": "draughts International Draughts 國際跳棋 10×10 国际跳棋 10×10 国際ドラフツ 10×10 국제 드래프츠 10×10 10x10 FMJD 飛王 draughts",
  "draughts-brilliant": "draughts-brilliant Draughts Brilliant Master 國際跳棋妙手大師 国际跳棋妙手大师 国際ドラフツ妙手マスター 국제 드래프츠 묘수 마스터 妙手 奇招 brilliant",
  "draughts-master": "draughts-master Draughts Grandmaster 國際跳棋特級大師 国际跳棋特级大师 国際ドラフツ特級マスター 국제 드래프츠 그랜드마스터 10x10 FMJD 飛王 draughts",
  "gomoku-brilliant": "gomoku-brilliant Gomoku Brilliant 五子棋妙手大師 五子棋妙手大师 五目並べ・妙手マスター 오목 묘수 마스터 妙手 奇招 brilliant",
  "hex-brilliant": "hex-brilliant Hex Brilliant 六貫棋妙手大師 六贯棋妙手大师 ヘックス妙手マスター 헥스 묘수 마스터 妙手 奇招 brilliant",
  "othello-brilliant": "othello-brilliant Othello Brilliant 黑白棋妙手大師 黑白棋妙手大师 オセロ・妙手マスター 오델로 묘수 마스터 妙手 奇招 brilliant",
  "quoridor-brilliant": "quoridor-brilliant Quoridor Brilliant 步步為營妙手大師 步步为营妙手大师 コリドール妙手マスター 쿼리도 묘수 마스터 妙手 奇招 brilliant",
  "hive-brilliant": "hive-brilliant Hive Brilliant 昆蟲棋妙手大師 昆虫棋妙手大师 ハイブ妙手マスター 하이브 묘수 마스터 妙手 奇招 brilliant",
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
  "typing-studio": "注音 ㄅㄆㄇ 鍵盤 盲打 指法 打字 键盘 zhuyin bopomofo keyboard touch typing 練習注音 注音練習 注音打字 鍵盤指法 國小盲打 盲打練習 learn zhuyin keyboard typing",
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
  "chess-brilliant": "chess-brilliant Chess Brilliant 西洋棋妙手大師 国际象棋妙手大师 チェス妙手マスター 체스 브릴리언트 妙手 妙手大師 奇招 逗趣 brilliant AI",
  "xiangqi-brilliant": "xiangqi-brilliant Xiangqi Brilliant 象棋妙手大師 象棋妙手大师 シャンチー妙手マスター 중국장기 브릴리언트 妙手 妙手大師 奇招 逗趣 brilliant AI",
  "shogi-brilliant": "shogi-brilliant Shogi Brilliant 將棋妙手大師 将棋妙手大师 将棋妙手マスター 쇼기 브릴리언트 妙手 妙手大師 奇招 逗趣 brilliant AI",
  "go-9x9-brilliant": "go-9x9-brilliant 9×9 Go Brilliant 9 路圍棋妙手大師 9 路围棋妙手大师 9路囲碁・妙手マスター 9×9 바둑 묘수 마스터 妙手 妙手大師 奇招 逗趣 brilliant AI",
  "go-19x19-brilliant": "go-19x19-brilliant 19×19 Go Brilliant 19 路圍棋妙手大師 19 路围棋妙手大师 19路囲碁・妙手マスター 19×19 바둑 묘수 마스터 妙手 妙手大師 奇招 逗趣 brilliant AI",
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
  "sync-check": "心電感應 默契 測驗 光譜 情侶 閨蜜 死黨 盲猜 限動 IG 吐槽 反殺 零後端 心电感应 默契 测验 光谱 情侣 闺蜜 盲猜 快拍 吐槽 反杀 telepathy sync spectrum quiz url hash couple bestie roast ig story serverless 以心伝心 クイズ 텔레파시 퀴즈 心電感應問答 默契測驗 情侶默契 好友默契 認識十年的朋友 couple friend compatibility quiz",
  "mask-study": "紅膜 挖空 膠帶 暗記 紅膜濾鏡 講義 筆記 拍照 背誦 國考 生物 民法 考前 離線 红膜 挖空 胶带 暗记 讲义 笔记 背诵 akashito red sheet masking tape study quiz notes photo exam biology law offline 暗記 赤シート テープ 암기 빨간셀로판 가림막",
  "amazons": "亞馬遜棋 亚马逊棋 領地 领地 皇后 射箭 首手交換 首手交换 Pie Rule 殘局 残局 打譜 打谱 名局 圍殺 围杀 10x10 8x8 6x6 P2P amazons game of the amazons territory queen arrow アマゾンズ 아마존스 cờ amazon หมากแอมะซอน",
  "batch-pix": "圖片 壓縮 裁切 浮水印 批次 百張 瘦身 轉檔 打包 ZIP WebP JPEG PNG 蝦皮 IG 貼文 限動 Reels YouTube TinyPNG 離線 零上傳 图片 压缩 裁剪 水印 批量 离线 batch compress resize crop watermark zip local image shrink optimizer 一括圧縮 일괄 압축",
  "undercover-pass": "誰是臥底 臥底 派對 桌遊 一機 傳玩 防偷窺 長按 投票 處決 影帝 限動 IG 夜市 喝酒 谁是卧底 卧底 派对 桌游 一机 防偷窥 投票 undercover pass spy party game pass and play hold to peek boba drinking game mvp poster アンダーカバー ライアー 게임 infiltré maulwurf infiltrato шпион",
  "rent-power": "租屋 電費 台電 累進 級距 房東 溢收 珍奶 2024 2025 新制 平均電價 分租套房 共用總錶 對帳圖卡 LINE Threads Dcard 租房 电费 房东 阶梯 rentpower rent power taipower electricity bill utility auditor taiwan kwh 賃貸 電気代 전기요금 房東電費 租屋電費 分租電費 獨立電錶 電費拆帳 landlord electricity bill split",
  "ear-wordle": "聽音 猜旋律 音感 絕對音感 相對音感 鋼琴 電鋼琴 每日挑戰 聽力 視唱 練耳 听音 猜旋律 音感 钢琴 电钢琴 练耳 earwordle ear wordle melody pitch piano solfege do re mi c4 wordle ear training music quiz 音当て 耳コピ 멜로디 청음",
  "flash-deck": "閃卡 記憶卡 單字卡 單詞卡 背單字 間隔重複 SM-2 翻卡 四選一 配對 消消樂 朗讀 離線 免費 闪卡 单词卡 背单词 翻卡 flashcard flashcards deck quizlet anki spaced repetition sm2 match quiz tts 単語カード フラッシュカード 暗記 플래시카드 단어장",
  "finger-roulette": "指尖命運輪盤 指尖轮盘 多指 觸控 抽籤 誰買單 買單 喝酒 真心話 大冒險 外送 分隊 派對 酒吧 桌遊 破冰 離線 finger roulette multi touch party picker who pays drinks teams neon",
  "pdf-forge": "PDF 合併 合并 拆分 抽頁 抽页 旋轉 旋转 頁碼 页码 浮水印 水印 零上傳 零上传 本機 本地 圖片轉PDF 图片转PDF merge split reorder rotate extract watermark page number offline local zero upload pdf-lib 結合 並べ替え 병합 분할 合併PDF 合併 PDF 拆分PDF PDF合併 抽頁 調整順序 merge pdf split pdf reorder pdf",
  "film-carousel": "EXIF 膠片 相框 胶片 徠卡 徕卡 富士 拍立得 暗房 輪播 轮播 無縫 无缝 切片 IG Instagram 4:5 1080x1350 film frame carousel slicer leica polaroid darkroom fujifilm ricoh フィルム 枠 カルーセル 필름 프레임",
  "sound-nest": "白噪音 混音台 環境音 雨聲 棕色噪音 粉紅噪音 森林 微風 頌缽 助眠 睡眠定時 漸弱 讀書 專注 台北雨夜 深夜寫程式 辦公室隔音 離線 零音檔 白噪音混音台 环境音 雨声 专注 助眠 睡眠定时 white noise ambient mixer soundscape brown noise pink noise rain wind warm hum drone singing bowl sleep timer focus study coding webaudio dsp offline ホワイトノイズ 環境音 雨音 백색소음 환경음 빗소리",
  "print-sheet": "影印台紙 影印 證件 身分證 健保卡 存摺 收據 發票 報帳 A4 1:1 實尺寸 浮水印 防盜 黑白影印 大頭照 4x6 2吋 超商 ibon FamiPort 零上傳 離線 复印台纸 证件 身份证 收据 发票 水印 证件照 print sheet id card receipt passbook passport photo a4 4x6 watermark photocopy pdf offline 印刷レイアウト 身分証 領収書 証明写真 인쇄 배치지 신분증 영수증 증명사진 身分證正反面印同一張A4 身分證影印 存摺影印 證件排版 print id card front back a4",
  "big-two": "大老二 老二 撲克 撲克牌 台灣 鋤大地 锄大地 香港 殘局 牌譜 P2P 加密 AI 離線 四人 big two big2 pusoy dos capsa banting poker cards climbing mental poker sra offline ビッグ2 빅 투",
  "checkers": "西洋跳棋 國際跳棋 国际跳棋 吃子 連跳 连跳 王棋 checkers draughts 8x8 AI P2P チェッカー 체커 cờ đam หมากฮอส",
  "dark-chess": "台灣暗棋 台湾暗棋 暗棋 翻棋 半盤象棋 半盘象棋 炮翻山 連吃 连吃 盲棋 dark chess banqi taiwanese chess 暗駒 장기",
  "go-19x19": "圍棋 围棋 19路 19x19 手談 手谈 打譜 打谱 死活 劫 貼目 贴目 數子 数子 go baduk weiqi 囲碁 바둑 cờ vây หมากล้อม",
  "go-19x19-master": "圍棋大師 围棋大师 19路 19x19 特級大師 特级大师 KataGo WASM NNUE AI 勝率 胜率 目差 死活 棋譜 go master baduk weiqi 囲碁マスター 바둑 마스터",
  "liars-dice": "吹牛骰 吹牛 骰盅 防作弊 SHA-256 派對 派对 聚會 聚会 喝酒 桌遊 桌游 P2P QR liars dice perudo bluff dice commit reveal ブラフ ライアーズダイス",
  "mancala": "播棋 寶石棋 宝石棋 非洲棋 卡拉棋 6級AI 殘局 残局 名局 P2P mancala kalah oware sowing board game マンカラ 만칼라 ô ăn quan หมากหลุม",
  "quoridor": "步步為營 步步为营 圍牆棋 围墙棋 迷宮棋 迷宫棋 桌遊 桌游 6級AI P2P quoridor wall maze abstract strategy コリドール 쿼리도",
  "personal-color": "四季個人色彩 個人色彩 色彩診斷 冷暖皮 四季型 春夏秋冬 暖亮 冷柔 暖深 冷豔 色布 金銀 飾品 測驗 色票 卡 零上傳 本機 離線 个人色彩 色彩诊断 冷暖皮 金银 测试 personal color draping undertone spring summer autumn winter gold silver quiz palette card png パーソナルカラー 퍼스널컬러 colorimetría armocromia",
  "id-photo-crop": "證件照 大頭照 半身照 護照 美簽 日簽 申根 身分證 1吋 2吋 35x45 4x6 沖洗 排版 300DPI 超商 去背 白底 藍底 紅底 亮度 色溫 零上傳 離線 证件照 护照 美签 日签 裁剪 冲印 排版 id photo passport visa crop 2x2 4x6 print sheet 300dpi background offline 証明写真 パスポート 증명사진 여권 2吋證件照 大頭照裁切 4x6超商沖洗 護照照片 passport photo crop 2 inch",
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
  "list-match": "list match List Match 名單對帳器 名单对账器 リスト照合 명단 대조기 名單比對 兩份名單 找缺漏 找重複 Excel對帳 團購對帳 compare two lists diff excel",
  "cart-split": "cart split Cart Split 拆單算券機 拆单算券机 注文分割クーポン計算 주문 분할 쿠폰 계산기",
  "world-words": "world words World Words 世界微光詞 世界微光词 世界の微光のことば 세계의 미광 단어",
  "net-fold": "net fold Net Fold Workshop 展開圖折紙工坊 展开图折纸工坊 展開図おりがみ工房 전개도 접기 공방",
  "pocket-radio": "pocket radio Pocket Radio 掌心老收音機 掌心老收音机 ポケットラジオ 포켓 라디오",
  "dictation-box": "dictation box Dictation Box 國英聽寫考官 国英听写考官 書き取りテスト 받아쓰기 시험기 國英聽寫 聽寫練習 單字聽寫 回家作業 dictation spelling practice",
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
  "jp-rirekisho": "jp rirekisho Japanese Resume Builder 日本履歷表 日本简历 履歴書作成 일본 이력서 JP",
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
  "doodle-relay": "doodle relay Doodle Relay — 10-Stroke Drawing Game 限筆畫縮時你畫我猜 限笔画延时你画我猜 10ストロークお絵描きリレー 10획 타임랩스 그림 릴레이 Doodle Relay — Dessin en 10 traits Doodle Relay — 10-Strich-Malspiel Doodle Relay — Dibuja en 10 trazos beta 試作 Doodle Relay — Draw any prompt in at most 10 strokes; pack the animated 2x replay into a tiny URL hash for friends to guess and counter-draw 你畫我猜 限筆畫畫畫 傳連結猜題 draw and guess party game",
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
  "bill-split": "bill split Bill Split 聚餐拆帳神器 聚餐分账神器 割り勘アプリ 더치페이 정산기 dining delivery group hangout itemized minimal transfers",
  "talisman-maker": "talisman maker 符籙產生器 符箓生成器 blessing charm ritual calligraphy paper burn",
  "tw-car-tax": "tw car tax taiwan vehicle license fuel fee pro-rata 台灣牌照稅燃料費過戶折算 台湾牌照税燃料费过户折算 TW",
  "tw-house-closing": "tw house closing cost taiwan home deed stamp agency scrivener 台灣買房交屋總帳 台湾买房交屋总账 TW",
  "tw-income-tax": "tw income tax taiwan dividend optimizer 8.5 28 deduction 台灣綜所稅股利 8.5% vs 28% 試算 台湾综所税股利试算 TW",
  "tw-nhi-family": "tw nhi family dependent optimizer taiwan health insurance 健保眷屬依附試算 健保眷属依附试算 TW",
  "tw-post-calc": "tw post calc taiwan shipping cvs 7-11 familymart shopee 郵局超商最省寄件雷達 邮局超商最省寄件雷达 TW",
  "tw-red-envelope": "tw red white envelope taiwan wedding funeral etiquette calligraphy 台灣紅白包行情禮袋 台湾红白包行情礼袋 TW",
  "tw-traffic-settle": "tw traffic settle taiwan accident claim mediation sheet 車禍和解理賠明細 车祸和解理赔明细 TW",
  "fr-auto-entrepreneur": "fr auto entrepreneur urssaf micro calc france bic bnc acre tva 法國微企試算 法国微企试算 FR",
  "fr-brut-net": "fr brut net france gross salary cadre non-cadre 13th month titres restaurant 法國稅前稅後薪資 法国税前税后薪资 FR",
  "fr-cerfa-attestation": "fr cerfa attestation honneur hebergement french sworn statement 法國榮譽聲明書 法国荣誉声明书 FR",
  "fr-colissimo-size": "fr colissimo size france post mondial relay lettre suivie 法國郵政包裹尺寸試算 法国邮政包裹尺寸试算 FR",
  "fr-depot-garantie": "fr depot garantie france deposit 10% penalty mise en demeure 法國租屋押金遲還罰金催告信 法国租房押金迟还罚金催告信 FR",
  "fr-frais-km": "fr frais km france commute mileage 10% barème kilométrique 法國通勤里程扣除試算 法国通勤里程扣除试算 FR",
  "fr-frais-notaire": "fr frais notaire france property notary fees ancien neuf vefa 法國公證人費用試算 法国公证人费用试算 FR",
  "fr-quotient-familial": "fr quotient familial france tax shares parts fiscales tmi 法國家庭商數所得稅試算 法国家庭商数所得税试算 FR",
  "film-lut-lab": "film lut lab webgl curves grain vignette light leaks cube export 底片濾鏡實驗室 胶片滤镜实验室",
  "pass-forge": "pass forge password diceware passphrase web crypto entropy 強密碼產生器 强密码生成器",
  "unit-price-pk": "unit price pk grocery comparator weight volume multi-buy 單價比價神機 单价比价神器",
  "ca-ccb-check": "ca ccb check canada child benefit rrsp afni estimator 加拿大兒童福利金試算 加拿大儿童福利金试算 CA",
  "ca-cpp-oas": "ca cpp oas clawback canada retirement breakeven 加拿大退休金扣減試算 加拿大退休金扣减试算 CA",
  "ca-gst-hst": "ca gst pst hst calc canada sales tax cra 30000 加拿大消費稅試算 加拿大消费税试算 CA",
  "ca-land-transfer": "ca land transfer tax canada ontario toronto bc quebec welcome tax rebate 加拿大房屋過戶稅 加拿大房屋过户税 CA",
  "ca-post-box": "ca post box canada flat rate parcel volumetric weight 加拿大郵政均一價箱試算 加拿大邮政均价箱试算 CA",
  "ca-prov-tax": "ca prov tax canada paycheck cpp ei max 2026 加拿大薪資與CPP-EI封頂試算 加拿大薪资与CPP-EI封顶试算 CA",
  "ca-rent-increase": "ca rent increase canada ontario bc quebec cap notice 加拿大租金漲幅檢核 加拿大租金涨幅核查 CA",
  "ca-rrsp-tfsa": "ca rrsp tfsa fhsa canada tax marginal retirement 加拿大節稅試算 加拿大节税试算 CA",
  "ca-t2125-home": "ca t2125 home office canada cra floor area utilities csv 加拿大居家辦公分攤 加拿大居家办公分摊 CA",
  "block-blast-zen": "block blast zen puzzle 8x8 10x10 combo 方塊消除拼圖 方块消除拼图",
  "buy-vs-rent": "buy vs rent calc housing breakeven appreciation opportunity cost 買房vs租房精算師 买房vs租房精算师",
  "collage-grid": "collage grid photo maker layout spacing aspect ratio export 相片拼圖 相片拼图",
  "compound-lab": "compound lab interest recurring deposit inflation comparison chart 複利定期定額圖表 复利定投图表",
  "device-mockup": "device mockup phone laptop tablet browser frame shadow gradient 樣機套殼產生器 样机套壳生成器",
  "dead-pixel": "dead pixel test screen monitor oled burn-in backlight bleed hz refresh rate 螢幕壞點檢測器 屏幕坏点检测器",
  "discount-stack": "discount stacker coupon percent threshold tax shopping 疊加折扣試算 叠加折扣计算",
  "exif-stripper": "exif stripper privacy gps metadata photo jpeg png webp zip 照片隱私抹除器 照片隐私抹除器",
  "fasting-clock": "fasting clock 168 intermittent 16:8 18:6 20:4 omad metabolic timer 168斷食計時 168断食计时",
  "audio-speed": "audio speed tempo pitch shifter ab loop wav export practice 變速變調練歌機 变速变调练歌机",
  "charades-headband": "heads up charades headband party tilt game bilingual decks 頭頂比手畫腳 头顶比手画脚",
  "ink-calligraphy": "ink calligraphy brush xuan paper tracing copybook png export 水墨字帖",
  "json-forge": "json forge formatter validator tree explorer jsonpath typescript yaml csv JSON格式化工具",
  "ledger-lite": "ledger lite expense tracker income categories monthly trends json csv 極簡記帳本 极简记账本",
  "mbti-test": "mbti quick 16 personality jungian cognitive function radar matrix 16型人格測驗 16型人格测验",
  "mic-cam-check": "cam mic check webcam fps waveform loopback stereo speaker 鏡頭麥克風快測 镜头麦克风快测",
  "mind-map": "mind map keyboard auto layout svg png markdown json 極速心智圖 极速思维导图",
  "mood-pixels": "mood pixels year in pixels heatmap daily tracker journal 每日情緒像素格 每日情绪像素格",
  "nonogram-picross": "nonogram picross picture cross logic puzzle 5x5 20x20 數織邏輯繪圖 数织逻辑绘图",
  "pet-toxic-check": "pet safe foods toxic check dog cat plants snacks drinks 貓狗飲食禁忌 猫狗饮食禁忌",
  "pixel-sprite-pad": "pixel art pad sprite animation layers palette symmetry png gif 像素畫工坊 像素画工坊",
  "qr-studio": "qr studio static code url wifi vcard email custom logo offline QR Code 工廠 QR Code 工厂",
  "redaction-pen": "redact pen mosaic blackout screenshot privacy pixel local 截圖打碼筆 截图打码笔",
  "ring-cut": "ring cut audio trimmer fade mp3 m4r wav ringtone offline 鈴聲剪輯 铃声剪辑",
  "breath-pacer": "breath pacer 4-7-8 box coherent wim hof breathing haptics 呼吸引導 呼吸引导",
  "carousel-maker": "carousel maker instagram linkedin seamless multi-slide slice png pdf 滑動簡報拼圖 滑动简报拼图",
  "chord-guitar": "guitar chords caged dictionary strum audio left-handed 吉他和弦大辭典 吉他和弦大辞典",
  "citation-forge": "citation forge academic apa mla chicago ieee bibtex ris 文獻引用產生器 文献引用生成器",
  "flow-chart": "flow chart diagram shapes connectors mermaid svg png json 流程圖繪製器 流程图绘制器",
  "before-after-wipe": "before after wipe studio photo compare slider gif mp4 webm png 修圖前後對比圖 修图前后对比图",
  "caffeine-half": "caffeine half life coffee tea energy drink decay sleep curve 咖啡因半衰期代謝儀 咖啡因半衰期代谢仪",
  "coffee-brew": "coffee brew pour over ratio timer v60 aeropress french press 手沖咖啡 手冲咖啡",
  "file-locker": "file locker File Locker 檔案加密鎖 档案加密锁 AES-256-GCM encrypt decrypt local offline zero upload privacy security",
  "flipbook-anim": "flipbook anim Flipbook Studio 手繪翻頁動畫本 手绘翻页动画本 animation onion skin layers GIF video export local offline",
  "free-board": "free board Free Board 無限畫布白板 无限画布白板 infinite whiteboard sticky notes shapes arrows PNG SVG offline",
  "gamepad-check": "gamepad check Gamepad Check 手把飄移檢測 手柄漂移检测 controller stick drift circularity trigger vibration Switch PS5 Xbox",
  "graph-calc": "graph calc Graph Calc 函數繪圖機 函数绘图机 graphing calculator explicit parametric polar sliders integrals math offline",
  "gym-log": "gym log Gym Log 重訓紀錄 重训记录 workout strength training routines rest timer PR curves offline no ads",
  "habit-grid": "habit grid Habit Grid 習慣熱力圖 习惯热力图 habit tracker GitHub heatmap streak JSON backup offline PWA",
  "bp-log": "bp log BP Log 血壓與心率手帳 血压与心率手账 blood pressure heart rate AHA staging 722 trend printable report offline",
  "kana-drill": "kana drill Kana Drill 五十音速記練字 五十音速记练字 Hiragana Katakana Japanese stroke order pronunciation quiz offline",
  "kanban-board": "kanban board Kanban Board 極簡看板 极简看板 multi-column drag drop tag filter JSON backup offline",
  "oven-convert": "oven convert Oven & AirFryer Conv 烤箱氣炸鍋溫時換算器 烤箱气炸锅温时换算器 fahrenheit celsius convection air fryer recipe temperature time",
  "palette-extract": "palette extract Palette Studio 圖片取色配色盤 图片取色配色盘 color palette extractor WCAG contrast CSS generator offline",
  "batch-renamer": "batch renamer Batch Renamer 批次改檔名 批量重命名 bulk file rename rule chains diff preview collision check undo script local",
  "fx-pocket-cheat": "fx pocket cheat FX Pocket Cheat 出國血拚匯率速查卡 出国购物汇率速查卡 travel currency exchange rate cheat sheet card fee offline",
  "gap-checker": "gap checker Gap Checker 檔案缺號檢查器 文件缺号检查器 missing duplicate sequence number filename list folder local offline",
  "photo-grid-split": "photo grid split Grid Splitter 九宮格切圖 九宫格切图 Instagram 3x3 panorama carousel ZIP split local offline",
  "sketch-whiteboard": "sketch whiteboard Sketch Board 手繪白板 手绘白板 architecture flowchart arrows transparent PNG SVG JSON offline",
  "skincare-routine": "skincare routine Skincare Routine 早晚護膚順序 早晚护肤顺序 AM PM layering skin cycling active ingredient conflict offline",
  "sleep-cycle": "sleep cycle Sleep Cycle Calc 睡眠週期算盤 睡眠周期计算器 90-minute bedtime wake up ics calendar reminder offline",
  "solitaire-klondike": "solitaire klondike Klondike Solitaire 經典接龍 经典接龙 draw 1 draw 3 solvable undo offline card game",
  "sql-sandbox": "sql sandbox SQL Sandbox SQL 練功房 SQL 练功房 relational SQL practice ecommerce campus 50 challenges offline",
  "step-beat": "step beat Step Beat 步進鼓機 步进鼓机 16 step 32 step drum machine tempo swing WAV export offline",
  "stretch-flow": "stretch flow Stretch Flow 伸展拉筋引導 伸展拉筋引导 guided mobility routine morning desk post-run bedtime timer offline",
  "sub-radar": "sub radar Sub Radar 訂閱制支出雷達 订阅制支出雷达 recurring subscription spend tracker multi-currency ics renewal reminder offline",
  "tarot-spread": "tarot spread Tarot Spread 塔羅牌占卜 塔罗牌占卜 78 card Rider Waite Smith Celtic Cross upright reversed journal JSON offline",
  "tdee-macro": "tdee macro TDEE & Macro TDEE 與三大營養素算盤 TDEE 与三大营养素计算器 BMR Mifflin-St Jeor protein carbs fat calories offline",
  "thumbnail-composer": "thumbnail composer Thumbnail Composer 封面縮圖排版器 封面缩图排版器 16:9 YouTube cutout stroke rim glow outlined text safe-zone offline",
  "trial-countdown": "trial countdown Trial Countdown 試用取消倒數 试用取消倒数 free trial renewal cancel link ics reminder 2-day advance offline",
  "turn-timer": "turn timer Turn Timer 輪流計時器 轮流计时器 multi-player 2-8 players board games debates meetings offline",
  "water-sort-zen": "water sort zen Water Sort 倒水顏色分類 倒水颜色分类 color sorting puzzle undo colorblind offline",
  "weight-trend": "weight trend Weight Trend 體重移動平均趨勢 体重移动平均趋势 daily weight tracker 7 day 14 day moving average goal countdown offline",
  "world-meet": "world meet World Meet 跨時區會議規劃 跨时区会议规划 unlimited cities golden overlap hours multi-timezone meeting invite offline",
  "audio-trim": "audio trim Audio Trimmer 音訊波形剪輯器 音频波形剪辑器 Web Audio waveform trimmer ringtone exporter zero upload offline",
  "chord-flow": "chord flow Chord Flow 和弦進行 和弦进行 diatonic borrowed chords accompaniment chord chart MIDI export offline",
  "cron-craft": "cron craft Cron Craft Cron 排程翻譯 Cron 排程翻译 5-field cron expression builder translator schedule timezone preview offline",
  "csv-join": "csv join CSV Table Join CSV 雙表合併 CSV 双表合并 merge compare two CSV TSV VLOOKUP UTF-8 BOM Excel local offline",
  "favicon-forge": "favicon forge Favicon Packager 網站圖示產生器 网站图标生成器 favicon.ico Apple touch icon PWA PNG HTML link tags local",
  "hash-verify": "hash verify Hash Verifier 雜湊驗證器 哈希验证器 SHA-256 SHA-1 SHA-512 checksum file comparator batch manifest local offline",
  "hearing-hz": "hearing hz Hearing Hz Test 聽力頻率與耳齡測試 听力频率与耳龄测试 20 Hz 20 kHz pure-tone frequency sweep audiogram ear age offline",
  "ics-builder": "ics builder ICS Builder 行事曆邀請檔產生器 日历邀请文件生成器 RFC 5545 .ics calendar invite Google Outlook Yahoo offline",
  "img-kb-fit": "img kb fit Image KB Fit 圖片壓縮限容量 图片压缩限容量 compress resize exact KB MB upload limit binary search local offline 縮照片 壓縮圖片 圖片縮小 照片壓縮到200KB 圖片縮小到500KB 證件照壓縮 檔案太大無法上傳 照片容量 compress image to 200kb 500kb passport photo size reducer offline",
  "laundry-care": "laundry care Laundry Symbols 洗標速查表 洗标速查表 wash bleach dry iron dry clean care instructions offline",
  "lead-sheet": "lead sheet Lead Sheet 和弦簡譜排版器 和弦简谱排版器 chords above lyrics transpose auto-scroll print PDF offline",
  "leave-time": "leave time Leave Time 倒推出門時間 倒推出门时间 backward departure planner wake-up leave-by schedule ics countdown offline",
  "log-lens": "log lens Log Lens 日誌透鏡 日志透镜 local log viewer filter virtual scrolling regex timeline histogram context offline",
  "mahjong-solitaire": "mahjong solitaire Mahjong Solitaire 麻將連連看 麻将连连看 Shanghai mahjong 3D tiles six layouts solvable shuffles offline",
  "md-studio": "md studio MD Studio MD 雙欄編輯器 MD 双栏编辑器 dual-pane Markdown editor live preview math syntax highlighting HTML PDF export",
  "meme-caption": "meme caption Meme & Subtitle 迷因台詞拼圖 迷因台词拼图 movie subtitle stitch collage top bottom meme watermark free offline",
  "minesweeper-pro": "minesweeper pro Minesweeper Pro 踩地雷無猜版 扫雷无猜版 no-guess pure logic 3BV speedrun chording long press flag offline",
  "origami-fold-guide": "origami fold guide Origami Guide 摺紙指南 折纸指南 step-by-step diagrams 2D crease patterns mountain valley folds offline",
  "park-pin": "park pin ParkPin 停車位記憶卡 停车位记忆卡 parking floor spot pillar photo payment countdown zero GPS offline",
  "pdf-to-cbz": "pdf to cbz PDF to CBZ PDF 轉 CBZ PDF 转 CBZ convert WebP PNG JPEG comic archive Store ZIP local offline",
  "plate-calc": "plate calc Barbell Plate Calc 槓鈴配重計算機 杠铃配重计算器 kg lb barbell diagram warm-up ramp reverse calculator offline",
  "plug-voltage": "plug voltage PlugVoltage 各國插頭電壓查 各国插头电压查 travel plug adapter socket diagram voltage frequency hair dryer offline",
  "pod-recorder": "pod recorder Pod Recorder 純淨播客錄音室 纯净播客录音室 podcast recorder peak meter high-pass denoise markers WAV zero upload",
  "polyrhythm-lab": "polyrhythm lab Polyrhythm Lab 複節奏訓練機 复节奏训练机 dual-track polyrhythm circular visualization beat accents low latency audio",
  "recipe-scaler": "recipe scaler Recipe Scaler 食譜份量換算器 食谱份量换算器 scale servings cups spoons grams milliliters ounces ingredient densities offline",
  "room-floorplan": "room floorplan Room Floorplan 平面圖擺設 平面图摆设 draw walls grid furniture clearances dimensions PNG JSON offline",
  "srt-studio": "srt studio SRT Studio 字幕校準器 字幕校准器 SRT VTT subtitle shifter framerate drift bilingual merger tag cleaner offline",
  "stitch-long": "stitch long Long Screenshot Stitcher 長截圖無縫拼接 长截图无缝拼接 combine screenshots crop overlap alignment PNG WebP zero upload",
  "svg-trace": "svg trace SVG Vectorizer 向量描圖器 向量描图器 raster png jpg signature stamp seal line art icon scalable offline zero upload",
  "svg-trace-vector": "svg trace vector Vector Tracer 向量追蹤器 向量追踪器 bitmap bezier logo sketch png jpg editable svg offline browser",
  "table-to-csv": "table to csv Table to CSV 萬用表格轉 CSV 万能表格转 CSV html excel pdf markdown tsv json utf-8 bom offline",
  "text-cleaner": "text cleaner Text Cleaner 文字清潔器 文字清洁器 pdf line break chat timestamp duplicate rows spaces url tracking parameters offline",
  "time-tracker": "time tracker Time Tracker 工時紀錄器 工时记录器 projects billing timesheet csv json backup offline local",
  "regex-lab": "regex lab Regex Lab 正規表達式 正則 表達式 除錯 匹配 取代 正则表达式 调试 正規表現 정규식",
  "totp-lab": "totp lab Offline TOTP Lab 離線 2FA 驗證碼測試器 离线 2FA 验证码测试器 rfc 6238 web crypto qr export authenticator offline",
  "au-auspost-size": "au auspost size Australia Post Size Rate 澳洲郵政尺寸與運費試算 澳洲邮政尺寸与运费试算 cubic weight 250 satchel parcel post express post AU",
  "au-bond-notice": "au bond notice AU Rental Bond Notice 澳洲租屋押金與退租期 澳洲租房押金与退租期 nsw vic qld wa sa tas act nt rent increase tenancy AU",
  "au-hecs-help": "au hecs help AU HECS HELP Repayment 澳洲學貸還款 澳洲学贷还款 ato fy 2025-26 marginal threshold cpi wpi indexation student loan AU",
  "au-leave-loading": "au leave loading AU Annual Leave Loading 澳洲年假試算 澳洲年假测算 fair work nes 17.5% ato 12% sg ote termination payout s90 AU",
  "au-medicare-mls": "au medicare mls AU Medicare Levy MLS Australia 澳洲 Medicare Levy 與 MLS 試算 澳洲医疗税与附加费 ato fy 2025-26 2% surcharge private hospital cover AU",
  "au-abn-bas": "au abn bas AU ABN GST BAS Prep Australia 澳洲 ABN 自僱 GST 與 BAS 澳洲自雇税 sole trader 75k gst threshold 1/11 payg AU",
  "au-negative-gear": "au negative gear AU Negative Gearing CGT Australia 澳洲房產負扣稅與 CGT 折扣 澳洲房产负扣税与资本利得税 ato fy2025-26 investment property 50% discount AU",
  "au-redundancy-pay": "au redundancy pay AU Redundancy ETP Calc Australia 澳洲 Fair Work 資遣費試算 澳洲裁员遣散费 nes weeks ato fy 2025-26 tax-free limit AU",
  "au-stamp-duty": "au stamp duty AU Stamp Duty FHOG Australia 澳洲各州印花稅與首購優惠 澳洲各州印花税与首购优惠 transfer duty first home buyer 2025-26 AU",
  "au-super-tax": "au super tax AU Super Div 293 Calc 澳洲 Super 與 Div 293 試算 澳洲养老金与293税 fy 2025-26 12% sg 30k concessional cap carry forward AU",
  "sg-absd-stamp": "sg absd stamp SG BSD ABSD Stamp Duty Singapore 新加坡 BSD 與 ABSD 印花稅 新加坡买房印花税 iras 1% 6% 65% citizen pr foreigner SG",
  "sg-bto-grant": "sg bto grant SG HDB Grant MSR TDSR 新加坡組屋津貼與房貸限額 新加坡组屋津贴与房贷限额 ehg 120k 30% 55% ltv mas stress test SG",
  "sg-cdc-gst": "sg cdc gst SG GST 9% Bill Calc 新加坡 GST 9% 與帳單服務費拆算 新加坡消费税与账单拆算 10% service charge 19.9% ++ u-save gstv cdc fy2026 SG",
  "sg-coe-parf": "sg coe parf SG COE PARF Depreciation 新加坡擁車 COE 與 PARF 拆解 新加坡拥车证与折旧 lta omv arf 100% 320% cat a b 60k 10-year SG",
  "sg-compass-check": "sg compass check SG EP COMPASS Checker 新加坡 EP COMPASS 40 分自檢 新加坡工作准证自检 mom employment pass c1 c2 c3 c4 c5 c6 SG",
  "sg-cpf-split": "sg cpf split SG CPF Split Ceiling Singapore 新加坡 CPF 繳納與帳戶拆分 新加坡公积金拆分 oa sa ma ra ow aw 7400 8000 102000 SG",
  "sg-income-tax": "sg income tax SG IRAS Income Tax Calc Singapore 新加坡 IRAS 個人所得稅試算 新加坡个人所得税 0% 24% srs cpf top-up nsman 80k relief cap SG",
  "sg-mom-notice": "sg mom notice SG MOM Notice Proration Singapore 新加坡離職通知與薪資折算 新加坡离职通知与薪资折算 employment act salary in lieu annual leave encashment SG",
  "sg-singpost-size": "sg singpost size SingPost Size Rate Calc Singapore 新加坡郵政尺寸與郵資試算 新加坡邮政尺寸与邮资 domestic mail tracked letterbox speedpost standard 2026 SG",
  "sg-tenancy-stamp": "sg tenancy stamp SG Tenancy Stamp Deposit 新加坡租約印花稅與退租檢核 新加坡租约印花税与退租核查 iras 0.4% diplomatic clause security deposit minor repair SG",
  "hk-freelance-tax": "hk freelance tax HK Profits Tax vs PA 香港自僱利得稅 vs 個人入息課稅 香港自雇利得税 7.5% 15% two-tier personal assessment 2025/26 HK",
  "hk-gov-rates": "hk gov rates HK Rates Gov Rent Calc 香港差餉與地租試算 香港差饷与地租 rvd progressive domestic 5% 8% 12% 3% government rent quarterly HK",
  "hk-hkpost-calc": "hk hkpost calc Hongkong Post Local Rate HK 香港郵政本地郵費與易寄取 香港邮政本地邮费与易寄取 small letter large letter packet ec-get 2025 2026 HK",
  "hk-mortgage-stress": "hk mortgage stress HK Mortgage LTV MIP Hong Kong 香港按揭成數與按保保費 香港按揭成数与按保 hkma 70% hkmc 80% 90% 50% dti HK",
  "hk-mpf-offset": "hk mpf offset HK MPF Offset Abolition 香港強積金與取消對沖計算 香港强积金与取消对冲 5% 7100 30000 1500 severance long service may 2025 HK",
  "hk-public-housing": "hk public housing HK PRH HOS Eligibility 香港公屋與居屋入息資產自檢 香港公屋与居屋自检 white form mpf 5% elderly HK",
  "hk-salary-tax": "hk salary tax HK Salaries Tax Deductions 香港薪俸稅雙軌與扣稅三寶 香港薪俸税双轨与扣税 2025/26 ird 15% 16% qdap tvc vhis HK",
  "hk-severance-pay": "hk severance pay HK 713 ADW Final Pay 香港 713 平均日薪與離職結算 香港 713 平均日薪与离职结算 cap 57 average daily wage piln annual leave HK",
  "hk-stamp-duty": "hk stamp duty HK Property Lease Stamp Duty 香港買樓與租約印花稅 香港买房与租约印花税 avd scale 2 100 4m tenancy 0.25% 0.5% 1% HK",
  "hk-tenancy-guard": "hk tenancy guard HK Tenancy Fixed Break Check 香港租約生約死約與雜費分攤 香港租约生约死约与杂费 1+1 2+1 cap 117 rates management fee HK",
  "nl-30-ruling": "nl 30 ruling NL 30% Ruling Net Calc 荷蘭 30% 外派減稅試算 荷兰外派减税 27% expat salary threshold wnt balkenende cap NL",
  "nl-box3-tax": "nl box3 tax NL Box 3 Wealth Tax Calc 荷蘭 Box 3 資產稅試算 荷兰资产税 belastingdienst savings investments debts 2025 2026 NL",
  "nl-bruto-netto": "nl bruto netto NL Bruto Netto Salary Netherlands 荷蘭 Bruto Netto 薪資實領 荷兰税后工资 box 1 2025 2026 heffingskorting arbeidskorting vakantiegeld NL",
  "nl-eigen-risico": "nl eigen risico NL Eigen Risico Break Even 荷蘭健保自付額損益試算 荷兰医保自付额 basisverzekering 385 885 deductible NL",
  "nl-huurprijs": "nl huurprijs NL WWS Rent Points Check 荷蘭 WWS 租屋打分制上限自檢 荷兰租房打分制 wet betaalbare huur woz energy label 186 pts NL",
  "nl-hypotheek-max": "nl hypotheek max NL Max Mortgage NHG Netherlands 荷蘭房貸上限與 NHG 估算 荷兰房贷上限 nibud dual income energy label duo student loan NL",
  "nl-postnl-size": "nl postnl size PostNL Size Postage NL 荷蘭 PostNL 尺寸與郵資試算 荷兰邮政尺寸与邮资 brievenbuspakje parcel 20g 50g 350g 10kg 23kg NL",
  "nl-toeslagen-check": "nl toeslagen check NL Toeslagen Estimator Netherlands 荷蘭租屋醫療補貼試算 荷兰租房医疗补贴 zorgtoeslag huurtoeslag box 3 2025 2026 NL",
  "nl-transitie-pay": "nl transitie pay NL Severance Pay Netherlands 荷蘭法定解僱補償金試算 荷兰法定解雇补偿金 transitievergoeding 1/3 vakantiegeld 2025 2026 notice NL",
  "nl-zzp-tax": "nl zzp tax NL ZZP Tax KOR Check 荷蘭 ZZP 自僱稅務與 KOR 荷兰自雇税务 zelfstandigenaftrek startersaftrek mkb 12.7% zvw 20k vat NL",
  "ch-cross-border": "ch cross border CH Cross Border Permit Tax 瑞士跨境通勤 Grenzgänger 自檢 瑞士跨境通勤自检 de 4.5% 60d fr 40% it 20km 25% 50% eu CH",
  "ch-hypothek-trag": "ch hypothek trag Swiss Mortgage Affordability CH 瑞士房貸負擔能力 瑞士房贷负担能力 tragbarkeit 20% equity pillar 2 5% imputed 1% maintenance 1/3 CH",
  "ch-krankenkasse": "ch krankenkasse CH KVG Deductible Optimizer Switzerland 瑞士 KVG 健保自付額試算 瑞士医保自付额 franchise 300 2500 selbstbehalt 700 CH",
  "ch-kuendigung": "ch kuendigung CH Notice Lease Dates 瑞士勞動與租約解約日曆 瑞士劳动与租约解约日历 or employment moving date ortübliche kündigungstermine CH",
  "ch-lohn-netto": "ch lohn netto CH Brutto Netto Salary Switzerland 瑞士 Brutto Netto 薪資拆算 瑞士税后工资 ahv iv eo 5.3% alv 1.1% nbu ktg bvg 2025 2026 CH",
  "ch-mwst-check": "ch mwst check CH MWST VAT Calculator Switzerland 瑞士 MWST 增值稅拆算 瑞士增值税 8.1% 2.6% 3.8% 100000 chf threshold CH",
  "ch-pillar-3a": "ch pillar 3a Swiss Pillar 3a Tax Stagger 瑞士 Pillar 3a 節稅與分年提領 瑞士第三支柱节税 2025 retroactive buy-in staggered withdrawal CH",
  "ch-post-paket": "ch post paket Swiss Post Size Rate CH 瑞士郵政信件包裹運費 瑞士邮政运费 die post a-post b-post b5 b4 postpac economy priority sperrgut CH",
  "ch-quellensteuer": "ch quellensteuer CH Quellensteuer Estimator 瑞士預扣稅與報稅門檻試算 瑞士预扣税 zh ge zg bs be vd tariff a b c h 120000 nov CH",
  "ch-rent-ref": "ch rent ref CH Rent Reference Rate 瑞士租屋參考利率試算 瑞士租房参考利率 referenzzinssatz -2.91% +3% 0.25% cpi 40% CH",
  "es-alquiler-fianza": "es alquiler fianza ES Rent Fianza IRAV Cap Spain 西班牙租屋押金與漲租上限試算 西班牙租房押金 lau 1 month 2 month 6 month 30 day ES",
  "es-autonomo-fee": "es autonomo fee ES Autónomo Quota IRPF Spain 西班牙 Autónomo 自僱社保費 西班牙自雇社保 15-tier seguridad social tarifa plana 80 7% ES",
  "es-baja-medica": "es baja medica Spain Sick Leave Pay ES 西班牙病假薪資折算 西班牙病假工资 baja médica incapacidad temporal 0% 60% 75% work accident ES",
  "es-beckham-law": "es beckham law ES Beckham Law vs IRPF 西班牙貝克漢法案試算 西班牙贝克汉姆法案 24% 47% expat tax regime break-even salary ES",
  "es-correos-size": "es correios correos size rate calc spain 西班牙 郵資 尺寸 體積重 西班牙邮政 邮资 体积重 carta paq volumetric weight tariff",
  "es-finiquito": "es finiquito severance spain 西班牙 離職 結算 資遣費 西班牙 离职 结算 遣散费 indemnizacion despido pagas extras",
  "es-irpf-neto": "es irpf neto bruto salary spain 西班牙 年薪 稅後 實領 西班牙 年薪 税后 实领 seguridad social mei 12 14 payments",
  "es-itp-buy": "es itp ajd property tax buy spain 西班牙 自治區 購屋稅 買房 西班牙 自治区 购房税 买房 iva igic notary",
  "es-iva-trimestre": "es iva trimestre modelo 303 130 autonomo spain 西班牙 季度 自僱 稅 西班牙 季度 个体户 税 irpf",
  "es-paro-check": "es paro unemployment sepe iprem spain 西班牙 失業補助 失業金 西班牙 失业补助 失业金 contributory benefit",
  "it-affitto-notice": "it affitto notice deposit lease italy 義大利 租約 解約 通知期 押金 意大利 租约 解约 通知期 押金 4+4 3+2 transitorio",
  "it-cedolare-secca": "it cedolare secca irpef rent tax italy 義大利 租屋 平稅 房東 稅 意大利 租房 平税 房东 税 canone concordato",
  "it-forfettario": "it regime forfettario partita iva ateco inps italy 義大利 簡易稅制 自僱 意大利 简易税制 个体户 flat tax 85k",
  "it-imu-calc": "it imu property tax rendita catastale aliquota italy 義大利 房產稅 地籍 意大利 房产税 地籍 acconto saldo",
  "it-naspi-calc": "it naspi unemployment inps decalage italy 義大利 失業補助 失業給付 意大利 失业补助 失业金 24 months",
  "it-poste-size": "it poste italiane size rate post4 post1 delivery italy 義大利 郵政 尺寸 運費 意大利 邮政 尺寸 运费",
  "it-prima-casa": "it prima casa seconda property buying tax registro iva valore catastale italy 義大利 首購 二屋 買房稅 意大利 首套 二套 购房税",
  "it-ral-netto": "it ral netto salary inps irpef addizionali italy 義大利 薪資 實領 月薪 年薪 意大利 薪资 实领 月薪 年薪 13 14",
  "it-rientro-cervelli": "it rientro cervelli impatriati tax regime italy 義大利 海歸 減稅 外派 稅制 意大利 海归 减税 50% 60% 600k",
  "it-tfr-calc": "it tfr severance pension fund fondo pensione istat irpef italy 義大利 離職金 退休金 意大利 离职金 退休金",
  "nz-brightline-tax": "nz brightline bright-line property tax ird capital gain new zealand 紐西蘭 房產 兩年 轉售稅 新西兰 房产 两年 转售税",
  "nz-first-home": "nz first home kiwisaver lvr dti rbnz new zealand 紐西蘭 首購 房貸 頭期款 新西兰 首套 房贷 首付",
  "nz-gst-provisional": "nz gst 15% provisional tax ird rit new zealand 紐西蘭 消費稅 預繳稅 新西兰 消费税 预缴税 3/23 60k",
  "nz-healthy-homes": "nz healthy homes tenancy notice 21 28 42 90 days new zealand 紐西蘭 租屋 合規 通知期 新西兰 租房 合规 通知期",
  "nz-holiday-pay": "nz holiday pay annual leave owp awe 8% public holiday new zealand 紐西蘭 年假 假日 薪資 新西兰 年假 假日 薪资",
  "nz-nzpost-size": "nz post size rate rural delivery rd volumetric courier bag new zealand 紐西蘭 郵政 尺寸 鄉村 運費 新西兰 邮政 尺寸 乡村 运费",
  "nz-paye-kiwi": "nz paye kiwisaver acc student loan take home salary new zealand 紐西蘭 薪資 實領 稅 新西兰 薪资 实领 税",
  "nz-rental-bond": "nz rental bond pet rent increase 60 days tenancy act new zealand 紐西蘭 租屋 押金 漲租 通知 新西兰 租房 押金 涨租 通知",
  "nz-super-pension": "nz super superannuation pension 65 msd tax code new zealand 紐西蘭 退休金 養老金 65歲 新西兰 退休金 养老金 65岁",
  "nz-working-families": "nz working for families wff ftc iwtc best start abatement new zealand 紐西蘭 家庭 補助 育兒 津貼 新西兰 家庭 补助 育儿 津贴",
  "br-aluguel-igpm": "br aluguel reajuste igpm ipca multa rescisao lei 8245 brazil 巴西 租屋 調漲 違約金 巴西 租房 调涨 违约金",
  "br-clt-vs-pj": "br clt pj comparison simples nacional mei fgts 13 salario ferias brazil 巴西 僱員 承攬 實領 比較 巴西 雇员 承揽 实领 比较",
  "br-correios-size": "br correios pac sedex box volumetric weight size brazil 巴西 郵政 體積重 超規 巴西 邮政 体积重 超规",
  "br-decimo-terceiro": "br decimo terceiro 13th salary inss irrf brazil 巴西 13薪 上下期 淨額 巴西 13薪 上下期 净额",
  "br-ferias-calc": "br ferias abono pecuniario clt vacation inss irrf brazil 巴西 特休假 賣假 年假 巴西 年假 卖假",
  "br-fgts-saque": "br fgts saque aniversario 8% balance withdrawal brazil 巴西 提領 生日提領 基金 巴西 生日提取 基金",
  "br-inss-irrf": "br inss irrf net salary clt desconto simplificado brazil 巴西 薪資 實領 稅 扣繳 巴西 薪资 实领 税 扣缴",
  "br-itbi-buy": "br itbi escritura registro sfh property buy closing costs brazil 巴西 買房 過戶稅 公證 登記費 巴西 买房 过户税 公证",
  "br-mei-das": "br mei das 81000 limit cap revenue brazil 巴西 微型創業 稅 營業額 上限 巴西 微型创业 税 营业额 上限",
  "br-rescisao": "br rescisao trabalhista clt severance aviso previo fgts 40% brazil 巴西 離職 結算 資遣費 巴西 离职 结算 遣散费",
  "id-bphtb-buy": "id bphtb pph final npoptkp ajb ppat property transfer indonesia 印尼 買房 過戶稅 公證 印尼 买房 过户税 公证",
  "id-bpjs-net": "id bpjs kesehatan ketenagakerjaan jht jp jkk jkm net salary indonesia 印尼 社保 薪資 實領 印尼 社保 薪资 实领",
  "id-kitas-183": "id kitas kitap merp 183 day tax residency wpdn wpln indonesia 印尼 稅務居民 居留證 天數 印尼 税务居民 居留证 天数",
  "id-lembur-calc": "id lembur overtime 1/173 pp 35 2021 indonesia 印尼 加班費 勞動法 印尼 加班费 劳动法",
  "id-pesangon": "id pesangon upmk uph severance pph 21 pp 35 2021 indonesia 印尼 離職 補償 資遣費 印尼 离职 补偿 遣散费",
  "id-jne-vol": "id jne jnt pos indonesia courier volumetric weight packing kayu indonesia 印尼 包裹 體積重 快遞 印尼 包裹 体积重 快递",
  "id-pph21-ter": "id pph21 pph 21 ter pmk 168 pp 58 pasal 17 thr indonesia 印尼 所得稅 新制 月稅 印尼 所得税 新制 月税",
  "id-ppn-calc": "id ppn 11% 12% vat dpp nilai lain ppnbm indonesia 印尼 增值稅 營業稅 奢侈稅 印尼 增值税 营业税",
  "id-thr-calc": "id thr tunjangan hari raya ter pph 21 permenaker 6 2016 indonesia 印尼 節日津貼 獎金 稅 印尼 节日津贴 奖金 税",
  "id-umkm-tax": "id umkm 0.5% final tax pph pp 55 2022 500m 4.8b indonesia 印尼 中小企業 最終所得稅 印尼 中小企业 最终所得税",
  "in-capital-gains": "in capital gains stcg ltcg equity property cii budget 2024 india 印度 股票 房產 資本利得稅 印度 股票 房产 资本利得税",
  "in-ctc-inhand": "in ctc in hand salary epf hra gratuity tds fy 2025 26 india 印度 薪資 實領 拆解 印度 薪资 实领 拆解",
  "in-gratuity-epf": "in gratuity epf 15/26 8.25% compounding india 印度 退職金 公積金 印度 退职金 公积金",
  "in-gst-invoice": "in gst invoice cgst sgst igst utgst 5 12 18 28 india 印度 發票 州內 跨州 消費稅 印度 发票 消费税",
  "in-hra-exempt": "in hra exemption section 10 13a rule 2a metro pan india 印度 房租津貼 免稅額 印度 房租补贴 免税额",
  "in-indiapost-size": "in india post speed post registered parcel tariff volumetric weight gst india 印度 郵政 運費 體積重 印度 邮政 运费 体积重",
  "in-nps-ppf": "in nps ppf 80ccd 80c retirement tax savings india 印度 退休 節稅 比較 印度 退休 节税 比较",
  "in-rent-agreement": "in 11 month rent agreement leave license stamp duty deposit escalation india 印度 11個月 租約 押金 印花稅 印度 11个月 租约 押金 印花税",
  "in-stamp-duty": "in state stamp duty registration fee female buyer rebate property india 印度 各邦 房產 印花稅 登記費 印度 各邦 房产 印花税 登记费",
  "in-tax-regime": "in tax regime new vs old fy 2025 26 87a 80c 80d hra 24b india 印度 新舊 所得稅 比較 印度 新旧 所得税 比较",
  "th-buddhist-year": "th thai buddhist year be ce 543 passport id expiry age thailand 泰國 佛曆 西曆 換算 護照 泰國 佛历 西历 换算 护照",
  "vn-bhxh-lump": "vn bhxh lump sum mot lan cpi law 41 2024 vietnam 越南 一次領 社保 退休 越南 一次领 社保 退休",
  "vn-gross-net": "vn gross net salary bhxh bhyt bhtn pit tncn vietnam 越南 薪資 實領 稅 社保 越南 薪资 实领 税 社保",
  "my-income-tax": "my income tax Malaysia Income Tax Calc (MY) 馬來西亞 LHDN 個人所得稅 马来西亚个人所得税计算器 Malaysia 馬來西亞 马来西亚 Estimate income tax after personal reliefs. 算算扣除各項減免後，要繳多少所得稅,一次估算租約印花稅與入住押金,試算天課能抵多少所得稅,查租金漲幅與入住時要付的押金,依年資與日薪試算退休金,用公務里程和碳排量估算配車福利,按年齡查退休金提撥的節稅上限,拆算含稅價，檢查是否達登記門檻,扣除預扣稅，算出發票實收金額,比較兩種休假方案的假期津貼,依尺寸與重量查信件和包裹郵資,比較一般帳戶與 ASK 的股票稅負,按房屋類型比較印花稅與貸款空間,依車價和車重估算電動車稅費,用營業額檢查自營業加值稅登記門檻,比較受僱與接案的實領收入,用全年租金估算出租所得稅,估算中古屋交易稅和公證費,把兩筆額外薪資算進全年實領,試算雇主為你提撥多少資遣金,加總買房的移轉稅與登記等費用,依距離和通勤天數估算抵減額,量好長寬高，找出適用郵資,按年資比較辭職和解僱的預告期,合計餐券與環保券的福利價值,比較 IFICI 與一般累進稅制的稅負,比較本土、馬德拉與亞速爾的稅額,結算離職補償與未休假折現,比較一般股票投資與 ASK 的稅負,按每日往返里程試算通勤扣除額,估算接案的加值稅與 B 類所得稅,比較 PostNord 與 DAO 國內包裹運費,按年資試算年終獎金與休假天數,預估購屋移轉稅與公證費,按底薪與年資試算離職酬金,按通行時段估算每月 Salik 路費,合計居留證與眷屬費用,分開試算房地產交易稅與加值稅,比較實重和材積重，估算包裹運費,用藍、黑、紅三色筆在無限畫布上隨手畫",
  "my-tenancy-stamp": "my tenancy stamp MY Tenancy Stamp & Deposit (Malaysia) 馬來西亞租約印花稅與押金 马来西亚租约印花税与押金 Malaysia 馬來西亞 马来西亚 Budget for stamp duty and the rental deposit. 算算扣除各項減免後，要繳多少所得稅,一次估算租約印花稅與入住押金,試算天課能抵多少所得稅,查租金漲幅與入住時要付的押金,依年資與日薪試算退休金,用公務里程和碳排量估算配車福利,按年齡查退休金提撥的節稅上限,拆算含稅價，檢查是否達登記門檻,扣除預扣稅，算出發票實收金額,比較兩種休假方案的假期津貼,依尺寸與重量查信件和包裹郵資,比較一般帳戶與 ASK 的股票稅負,按房屋類型比較印花稅與貸款空間,依車價和車重估算電動車稅費,用營業額檢查自營業加值稅登記門檻,比較受僱與接案的實領收入,用全年租金估算出租所得稅,估算中古屋交易稅和公證費,把兩筆額外薪資算進全年實領,試算雇主為你提撥多少資遣金,加總買房的移轉稅與登記等費用,依距離和通勤天數估算抵減額,量好長寬高，找出適用郵資,按年資比較辭職和解僱的預告期,合計餐券與環保券的福利價值,比較 IFICI 與一般累進稅制的稅負,比較本土、馬德拉與亞速爾的稅額,結算離職補償與未休假折現,比較一般股票投資與 ASK 的稅負,按每日往返里程試算通勤扣除額,估算接案的加值稅與 B 類所得稅,比較 PostNord 與 DAO 國內包裹運費,按年資試算年終獎金與休假天數,預估購屋移轉稅與公證費,按底薪與年資試算離職酬金,按通行時段估算每月 Salik 路費,合計居留證與眷屬費用,分開試算房地產交易稅與加值稅,比較實重和材積重，估算包裹運費,用藍、黑、紅三色筆在無限畫布上隨手畫",
  "my-zakat-rebate": "my zakat rebate MY Zakat & Tax Rebate (Malaysia) 馬來西亞 Zakat 與所得稅抵扣（MY） 马来西亚 Zakat 与所得税抵扣（MY） Malaysia 馬來西亞 马来西亚 See how zakat can reduce income tax. 算算扣除各項減免後，要繳多少所得稅,一次估算租約印花稅與入住押金,試算天課能抵多少所得稅,查租金漲幅與入住時要付的押金,依年資與日薪試算退休金,用公務里程和碳排量估算配車福利,按年齡查退休金提撥的節稅上限,拆算含稅價，檢查是否達登記門檻,扣除預扣稅，算出發票實收金額,比較兩種休假方案的假期津貼,依尺寸與重量查信件和包裹郵資,比較一般帳戶與 ASK 的股票稅負,按房屋類型比較印花稅與貸款空間,依車價和車重估算電動車稅費,用營業額檢查自營業加值稅登記門檻,比較受僱與接案的實領收入,用全年租金估算出租所得稅,估算中古屋交易稅和公證費,把兩筆額外薪資算進全年實領,試算雇主為你提撥多少資遣金,加總買房的移轉稅與登記等費用,依距離和通勤天數估算抵減額,量好長寬高，找出適用郵資,按年資比較辭職和解僱的預告期,合計餐券與環保券的福利價值,比較 IFICI 與一般累進稅制的稅負,比較本土、馬德拉與亞速爾的稅額,結算離職補償與未休假折現,比較一般股票投資與 ASK 的稅負,按每日往返里程試算通勤扣除額,估算接案的加值稅與 B 類所得稅,比較 PostNord 與 DAO 國內包裹運費,按年資試算年終獎金與休假天數,預估購屋移轉稅與公證費,按底薪與年資試算離職酬金,按通行時段估算每月 Salik 路費,合計居留證與眷屬費用,分開試算房地產交易稅與加值稅,比較實重和材積重，估算包裹運費,用藍、黑、紅三色筆在無限畫布上隨手畫",
  "ph-rent-control": "ph rent control PH Rent Control & Deposit (Philippines) 菲律賓租金管制與押金檢核（PH） 菲律宾租金管制与押金核查（PH） Philippines 菲律賓 菲律宾 Check rent increases and upfront deposits. 算算扣除各項減免後，要繳多少所得稅,一次估算租約印花稅與入住押金,試算天課能抵多少所得稅,查租金漲幅與入住時要付的押金,依年資與日薪試算退休金,用公務里程和碳排量估算配車福利,按年齡查退休金提撥的節稅上限,拆算含稅價，檢查是否達登記門檻,扣除預扣稅，算出發票實收金額,比較兩種休假方案的假期津貼,依尺寸與重量查信件和包裹郵資,比較一般帳戶與 ASK 的股票稅負,按房屋類型比較印花稅與貸款空間,依車價和車重估算電動車稅費,用營業額檢查自營業加值稅登記門檻,比較受僱與接案的實領收入,用全年租金估算出租所得稅,估算中古屋交易稅和公證費,把兩筆額外薪資算進全年實領,試算雇主為你提撥多少資遣金,加總買房的移轉稅與登記等費用,依距離和通勤天數估算抵減額,量好長寬高，找出適用郵資,按年資比較辭職和解僱的預告期,合計餐券與環保券的福利價值,比較 IFICI 與一般累進稅制的稅負,比較本土、馬德拉與亞速爾的稅額,結算離職補償與未休假折現,比較一般股票投資與 ASK 的稅負,按每日往返里程試算通勤扣除額,估算接案的加值稅與 B 類所得稅,比較 PostNord 與 DAO 國內包裹運費,按年資試算年終獎金與休假天數,預估購屋移轉稅與公證費,按底薪與年資試算離職酬金,按通行時段估算每月 Salik 路費,合計居留證與眷屬費用,分開試算房地產交易稅與加值稅,比較實重和材積重，估算包裹運費,用藍、黑、紅三色筆在無限畫布上隨手畫",
  "ph-retirement-ra7641": "ph retirement ra7641 PH RA 7641 Retirement Pay 菲律賓 RA 7641 退休金 菲律宾 RA 7641 退休金 Philippines 菲律賓 菲律宾 Estimate retirement pay from years of service. 算算扣除各項減免後，要繳多少所得稅,一次估算租約印花稅與入住押金,試算天課能抵多少所得稅,查租金漲幅與入住時要付的押金,依年資與日薪試算退休金,用公務里程和碳排量估算配車福利,按年齡查退休金提撥的節稅上限,拆算含稅價，檢查是否達登記門檻,扣除預扣稅，算出發票實收金額,比較兩種休假方案的假期津貼,依尺寸與重量查信件和包裹郵資,比較一般帳戶與 ASK 的股票稅負,按房屋類型比較印花稅與貸款空間,依車價和車重估算電動車稅費,用營業額檢查自營業加值稅登記門檻,比較受僱與接案的實領收入,用全年租金估算出租所得稅,估算中古屋交易稅和公證費,把兩筆額外薪資算進全年實領,試算雇主為你提撥多少資遣金,加總買房的移轉稅與登記等費用,依距離和通勤天數估算抵減額,量好長寬高，找出適用郵資,按年資比較辭職和解僱的預告期,合計餐券與環保券的福利價值,比較 IFICI 與一般累進稅制的稅負,比較本土、馬德拉與亞速爾的稅額,結算離職補償與未休假折現,比較一般股票投資與 ASK 的稅負,按每日往返里程試算通勤扣除額,估算接案的加值稅與 B 類所得稅,比較 PostNord 與 DAO 國內包裹運費,按年資試算年終獎金與休假天數,預估購屋移轉稅與公證費,按底薪與年資試算離職酬金,按通行時段估算每月 Salik 路費,合計居留證與眷屬費用,分開試算房地產交易稅與加值稅,比較實重和材積重，估算包裹運費,用藍、黑、紅三色筆在無限畫布上隨手畫",
  "ie-bik-car": "ie bik car Ireland Company Car BIK Calc 愛爾蘭公司車 BIK 福利稅 爱尔兰公司车 BIK 福利税 Ireland 愛爾蘭 爱尔兰 Use mileage and emissions to estimate car benefits. 算算扣除各項減免後，要繳多少所得稅,一次估算租約印花稅與入住押金,試算天課能抵多少所得稅,查租金漲幅與入住時要付的押金,依年資與日薪試算退休金,用公務里程和碳排量估算配車福利,按年齡查退休金提撥的節稅上限,拆算含稅價，檢查是否達登記門檻,扣除預扣稅，算出發票實收金額,比較兩種休假方案的假期津貼,依尺寸與重量查信件和包裹郵資,比較一般帳戶與 ASK 的股票稅負,按房屋類型比較印花稅與貸款空間,依車價和車重估算電動車稅費,用營業額檢查自營業加值稅登記門檻,比較受僱與接案的實領收入,用全年租金估算出租所得稅,估算中古屋交易稅和公證費,把兩筆額外薪資算進全年實領,試算雇主為你提撥多少資遣金,加總買房的移轉稅與登記等費用,依距離和通勤天數估算抵減額,量好長寬高，找出適用郵資,按年資比較辭職和解僱的預告期,合計餐券與環保券的福利價值,比較 IFICI 與一般累進稅制的稅負,比較本土、馬德拉與亞速爾的稅額,結算離職補償與未休假折現,比較一般股票投資與 ASK 的稅負,按每日往返里程試算通勤扣除額,估算接案的加值稅與 B 類所得稅,比較 PostNord 與 DAO 國內包裹運費,按年資試算年終獎金與休假天數,預估購屋移轉稅與公證費,按底薪與年資試算離職酬金,按通行時段估算每月 Salik 路費,合計居留證與眷屬費用,分開試算房地產交易稅與加值稅,比較實重和材積重，估算包裹運費,用藍、黑、紅三色筆在無限畫布上隨手畫",
  "ie-pension-relief": "ie pension relief IE Pension Tax Relief (Ireland) 愛爾蘭退休金減稅上限 爱尔兰养老金减税上限 Ireland 愛爾蘭 爱尔兰 Check pension relief limits by age. 算算扣除各項減免後，要繳多少所得稅,一次估算租約印花稅與入住押金,試算天課能抵多少所得稅,查租金漲幅與入住時要付的押金,依年資與日薪試算退休金,用公務里程和碳排量估算配車福利,按年齡查退休金提撥的節稅上限,拆算含稅價，檢查是否達登記門檻,扣除預扣稅，算出發票實收金額,比較兩種休假方案的假期津貼,依尺寸與重量查信件和包裹郵資,比較一般帳戶與 ASK 的股票稅負,按房屋類型比較印花稅與貸款空間,依車價和車重估算電動車稅費,用營業額檢查自營業加值稅登記門檻,比較受僱與接案的實領收入,用全年租金估算出租所得稅,估算中古屋交易稅和公證費,把兩筆額外薪資算進全年實領,試算雇主為你提撥多少資遣金,加總買房的移轉稅與登記等費用,依距離和通勤天數估算抵減額,量好長寬高，找出適用郵資,按年資比較辭職和解僱的預告期,合計餐券與環保券的福利價值,比較 IFICI 與一般累進稅制的稅負,比較本土、馬德拉與亞速爾的稅額,結算離職補償與未休假折現,比較一般股票投資與 ASK 的稅負,按每日往返里程試算通勤扣除額,估算接案的加值稅與 B 類所得稅,比較 PostNord 與 DAO 國內包裹運費,按年資試算年終獎金與休假天數,預估購屋移轉稅與公證費,按底薪與年資試算離職酬金,按通行時段估算每月 Salik 路費,合計居留證與眷屬費用,分開試算房地產交易稅與加值稅,比較實重和材積重，估算包裹運費,用藍、黑、紅三色筆在無限畫布上隨手畫",
  "ie-vat-split": "ie vat split IE VAT & Threshold Calc (Ireland) 愛爾蘭 VAT 拆算與登記門檻 爱尔兰 VAT 拆算与登记门槛 Ireland 愛爾蘭 爱尔兰 Split VAT and check the registration threshold. 算算扣除各項減免後，要繳多少所得稅,一次估算租約印花稅與入住押金,試算天課能抵多少所得稅,查租金漲幅與入住時要付的押金,依年資與日薪試算退休金,用公務里程和碳排量估算配車福利,按年齡查退休金提撥的節稅上限,拆算含稅價，檢查是否達登記門檻,扣除預扣稅，算出發票實收金額,比較兩種休假方案的假期津貼,依尺寸與重量查信件和包裹郵資,比較一般帳戶與 ASK 的股票稅負,按房屋類型比較印花稅與貸款空間,依車價和車重估算電動車稅費,用營業額檢查自營業加值稅登記門檻,比較受僱與接案的實領收入,用全年租金估算出租所得稅,估算中古屋交易稅和公證費,把兩筆額外薪資算進全年實領,試算雇主為你提撥多少資遣金,加總買房的移轉稅與登記等費用,依距離和通勤天數估算抵減額,量好長寬高，找出適用郵資,按年資比較辭職和解僱的預告期,合計餐券與環保券的福利價值,比較 IFICI 與一般累進稅制的稅負,比較本土、馬德拉與亞速爾的稅額,結算離職補償與未休假折現,比較一般股票投資與 ASK 的稅負,按每日往返里程試算通勤扣除額,估算接案的加值稅與 B 類所得稅,比較 PostNord 與 DAO 國內包裹運費,按年資試算年終獎金與休假天數,預估購屋移轉稅與公證費,按底薪與年資試算離職酬金,按通行時段估算每月 Salik 路費,合計居留證與眷屬費用,分開試算房地產交易稅與加值稅,比較實重和材積重，估算包裹運費,用藍、黑、紅三色筆在無限畫布上隨手畫",
  "ph-vat-ewt": "ph vat ewt PH VAT 12% & EWT Invoice (Philippines) 菲律賓 VAT 12% 與預扣 EWT 發票試算 菲律宾 VAT 12% 与预扣 EWT 发票计算 Philippines 菲律賓 菲律宾 Work out invoice proceeds after VAT and EWT. 算算扣除各項減免後，要繳多少所得稅,一次估算租約印花稅與入住押金,試算天課能抵多少所得稅,查租金漲幅與入住時要付的押金,依年資與日薪試算退休金,用公務里程和碳排量估算配車福利,按年齡查退休金提撥的節稅上限,拆算含稅價，檢查是否達登記門檻,扣除預扣稅，算出發票實收金額,比較兩種休假方案的假期津貼,依尺寸與重量查信件和包裹郵資,比較一般帳戶與 ASK 的股票稅負,按房屋類型比較印花稅與貸款空間,依車價和車重估算電動車稅費,用營業額檢查自營業加值稅登記門檻,比較受僱與接案的實領收入,用全年租金估算出租所得稅,估算中古屋交易稅和公證費,把兩筆額外薪資算進全年實領,試算雇主為你提撥多少資遣金,加總買房的移轉稅與登記等費用,依距離和通勤天數估算抵減額,量好長寬高，找出適用郵資,按年資比較辭職和解僱的預告期,合計餐券與環保券的福利價值,比較 IFICI 與一般累進稅制的稅負,比較本土、馬德拉與亞速爾的稅額,結算離職補償與未休假折現,比較一般股票投資與 ASK 的稅負,按每日往返里程試算通勤扣除額,估算接案的加值稅與 B 類所得稅,比較 PostNord 與 DAO 國內包裹運費,按年資試算年終獎金與休假天數,預估購屋移轉稅與公證費,按底薪與年資試算離職酬金,按通行時段估算每月 Salik 路費,合計居留證與眷屬費用,分開試算房地產交易稅與加值稅,比較實重和材積重，估算包裹運費,用藍、黑、紅三色筆在無限畫布上隨手畫",
  "no-feriepenger": "no feriepenger NO Feriepenger Calculator (Norway) 挪威 10.2%·12% 假期薪資 (挪威) 挪威 10.2%·12% 假期薪资 (挪威) Norway 挪威 挪威 Compare holiday pay for two leave plans. 算算扣除各項減免後，要繳多少所得稅,一次估算租約印花稅與入住押金,試算天課能抵多少所得稅,查租金漲幅與入住時要付的押金,依年資與日薪試算退休金,用公務里程和碳排量估算配車福利,按年齡查退休金提撥的節稅上限,拆算含稅價，檢查是否達登記門檻,扣除預扣稅，算出發票實收金額,比較兩種休假方案的假期津貼,依尺寸與重量查信件和包裹郵資,比較一般帳戶與 ASK 的股票稅負,按房屋類型比較印花稅與貸款空間,依車價和車重估算電動車稅費,用營業額檢查自營業加值稅登記門檻,比較受僱與接案的實領收入,用全年租金估算出租所得稅,估算中古屋交易稅和公證費,把兩筆額外薪資算進全年實領,試算雇主為你提撥多少資遣金,加總買房的移轉稅與登記等費用,依距離和通勤天數估算抵減額,量好長寬高，找出適用郵資,按年資比較辭職和解僱的預告期,合計餐券與環保券的福利價值,比較 IFICI 與一般累進稅制的稅負,比較本土、馬德拉與亞速爾的稅額,結算離職補償與未休假折現,比較一般股票投資與 ASK 的稅負,按每日往返里程試算通勤扣除額,估算接案的加值稅與 B 類所得稅,比較 PostNord 與 DAO 國內包裹運費,按年資試算年終獎金與休假天數,預估購屋移轉稅與公證費,按底薪與年資試算離職酬金,按通行時段估算每月 Salik 路費,合計居留證與眷屬費用,分開試算房地產交易稅與加值稅,比較實重和材積重，估算包裹運費,用藍、黑、紅三色筆在無限畫布上隨手畫",
  "se-postnord-size": "se postnord size PostNord SE Size & Rate (Sweden) 瑞典 PostNord 尺寸郵資 瑞典 PostNord 尺寸邮资 Sweden 瑞典 瑞典 Check letter and parcel rates by size and weight. 算算扣除各項減免後，要繳多少所得稅,一次估算租約印花稅與入住押金,試算天課能抵多少所得稅,查租金漲幅與入住時要付的押金,依年資與日薪試算退休金,用公務里程和碳排量估算配車福利,按年齡查退休金提撥的節稅上限,拆算含稅價，檢查是否達登記門檻,扣除預扣稅，算出發票實收金額,比較兩種休假方案的假期津貼,依尺寸與重量查信件和包裹郵資,比較一般帳戶與 ASK 的股票稅負,按房屋類型比較印花稅與貸款空間,依車價和車重估算電動車稅費,用營業額檢查自營業加值稅登記門檻,比較受僱與接案的實領收入,用全年租金估算出租所得稅,估算中古屋交易稅和公證費,把兩筆額外薪資算進全年實領,試算雇主為你提撥多少資遣金,加總買房的移轉稅與登記等費用,依距離和通勤天數估算抵減額,量好長寬高，找出適用郵資,按年資比較辭職和解僱的預告期,合計餐券與環保券的福利價值,比較 IFICI 與一般累進稅制的稅負,比較本土、馬德拉與亞速爾的稅額,結算離職補償與未休假折現,比較一般股票投資與 ASK 的稅負,按每日往返里程試算通勤扣除額,估算接案的加值稅與 B 類所得稅,比較 PostNord 與 DAO 國內包裹運費,按年資試算年終獎金與休假天數,預估購屋移轉稅與公證費,按底薪與年資試算離職酬金,按通行時段估算每月 Salik 路費,合計居留證與眷屬費用,分開試算房地產交易稅與加值稅,比較實重和材積重，估算包裹運費,用藍、黑、紅三色筆在無限畫布上隨手畫",
  "no-ask-skatt": "no ask skatt NO ASK & 37.84% Share Tax 挪威 ASK 帳戶與 37.84% 股利稅 挪威 ASK 账户与 37.84% 股息税 Norway 挪威 挪威 Compare shares in ordinary and ASK accounts. 算算扣除各項減免後，要繳多少所得稅,一次估算租約印花稅與入住押金,試算天課能抵多少所得稅,查租金漲幅與入住時要付的押金,依年資與日薪試算退休金,用公務里程和碳排量估算配車福利,按年齡查退休金提撥的節稅上限,拆算含稅價，檢查是否達登記門檻,扣除預扣稅，算出發票實收金額,比較兩種休假方案的假期津貼,依尺寸與重量查信件和包裹郵資,比較一般帳戶與 ASK 的股票稅負,按房屋類型比較印花稅與貸款空間,依車價和車重估算電動車稅費,用營業額檢查自營業加值稅登記門檻,比較受僱與接案的實領收入,用全年租金估算出租所得稅,估算中古屋交易稅和公證費,把兩筆額外薪資算進全年實領,試算雇主為你提撥多少資遣金,加總買房的移轉稅與登記等費用,依距離和通勤天數估算抵減額,量好長寬高，找出適用郵資,按年資比較辭職和解僱的預告期,合計餐券與環保券的福利價值,比較 IFICI 與一般累進稅制的稅負,比較本土、馬德拉與亞速爾的稅額,結算離職補償與未休假折現,比較一般股票投資與 ASK 的稅負,按每日往返里程試算通勤扣除額,估算接案的加值稅與 B 類所得稅,比較 PostNord 與 DAO 國內包裹運費,按年資試算年終獎金與休假天數,預估購屋移轉稅與公證費,按底薪與年資試算離職酬金,按通行時段估算每月 Salik 路費,合計居留證與眷屬費用,分開試算房地產交易稅與加值稅,比較實重和材積重，估算包裹運費,用藍、黑、紅三色筆在無限畫布上隨手畫",
  "no-bolig-doc": "no bolig doc Norway Stamp Duty & 5x DTI 挪威買房印花稅與 5x DTI 挪威购房印花税与 5x DTI Norway 挪威 挪威 Compare stamp duty and borrowing by home type. 算算扣除各項減免後，要繳多少所得稅,一次估算租約印花稅與入住押金,試算天課能抵多少所得稅,查租金漲幅與入住時要付的押金,依年資與日薪試算退休金,用公務里程和碳排量估算配車福利,按年齡查退休金提撥的節稅上限,拆算含稅價，檢查是否達登記門檻,扣除預扣稅，算出發票實收金額,比較兩種休假方案的假期津貼,依尺寸與重量查信件和包裹郵資,比較一般帳戶與 ASK 的股票稅負,按房屋類型比較印花稅與貸款空間,依車價和車重估算電動車稅費,用營業額檢查自營業加值稅登記門檻,比較受僱與接案的實領收入,用全年租金估算出租所得稅,估算中古屋交易稅和公證費,把兩筆額外薪資算進全年實領,試算雇主為你提撥多少資遣金,加總買房的移轉稅與登記等費用,依距離和通勤天數估算抵減額,量好長寬高，找出適用郵資,按年資比較辭職和解僱的預告期,合計餐券與環保券的福利價值,比較 IFICI 與一般累進稅制的稅負,比較本土、馬德拉與亞速爾的稅額,結算離職補償與未休假折現,比較一般股票投資與 ASK 的稅負,按每日往返里程試算通勤扣除額,估算接案的加值稅與 B 類所得稅,比較 PostNord 與 DAO 國內包裹運費,按年資試算年終獎金與休假天數,預估購屋移轉稅與公證費,按底薪與年資試算離職酬金,按通行時段估算每月 Salik 路費,合計居留證與眷屬費用,分開試算房地產交易稅與加值稅,比較實重和材積重，估算包裹運費,用藍、黑、紅三色筆在無限畫布上隨手畫",
  "no-elbil-mva": "no elbil mva Norway EV MVA & Weight Tax (NO) 挪威電動車 500k MVA 與重量稅 挪威电动车 500k MVA 与重量税 Norway 挪威 挪威 Estimate EV taxes by price and weight. 算算扣除各項減免後，要繳多少所得稅,一次估算租約印花稅與入住押金,試算天課能抵多少所得稅,查租金漲幅與入住時要付的押金,依年資與日薪試算退休金,用公務里程和碳排量估算配車福利,按年齡查退休金提撥的節稅上限,拆算含稅價，檢查是否達登記門檻,扣除預扣稅，算出發票實收金額,比較兩種休假方案的假期津貼,依尺寸與重量查信件和包裹郵資,比較一般帳戶與 ASK 的股票稅負,按房屋類型比較印花稅與貸款空間,依車價和車重估算電動車稅費,用營業額檢查自營業加值稅登記門檻,比較受僱與接案的實領收入,用全年租金估算出租所得稅,估算中古屋交易稅和公證費,把兩筆額外薪資算進全年實領,試算雇主為你提撥多少資遣金,加總買房的移轉稅與登記等費用,依距離和通勤天數估算抵減額,量好長寬高，找出適用郵資,按年資比較辭職和解僱的預告期,合計餐券與環保券的福利價值,比較 IFICI 與一般累進稅制的稅負,比較本土、馬德拉與亞速爾的稅額,結算離職補償與未休假折現,比較一般股票投資與 ASK 的稅負,按每日往返里程試算通勤扣除額,估算接案的加值稅與 B 類所得稅,比較 PostNord 與 DAO 國內包裹運費,按年資試算年終獎金與休假天數,預估購屋移轉稅與公證費,按底薪與年資試算離職酬金,按通行時段估算每月 Salik 路費,合計居留證與眷屬費用,分開試算房地產交易稅與加值稅,比較實重和材積重，估算包裹運費,用藍、黑、紅三色筆在無限畫布上隨手畫",
  "no-mva-enk": "no mva enk Norway MVA 25% & ENK Check 挪威 MVA 增值稅與 ENK 門檻 挪威 MVA 增值税与 ENK 门槛 Norway 挪威 挪威 Check when a sole trader may need VAT registration. 算算扣除各項減免後，要繳多少所得稅,一次估算租約印花稅與入住押金,試算天課能抵多少所得稅,查租金漲幅與入住時要付的押金,依年資與日薪試算退休金,用公務里程和碳排量估算配車福利,按年齡查退休金提撥的節稅上限,拆算含稅價，檢查是否達登記門檻,扣除預扣稅，算出發票實收金額,比較兩種休假方案的假期津貼,依尺寸與重量查信件和包裹郵資,比較一般帳戶與 ASK 的股票稅負,按房屋類型比較印花稅與貸款空間,依車價和車重估算電動車稅費,用營業額檢查自營業加值稅登記門檻,比較受僱與接案的實領收入,用全年租金估算出租所得稅,估算中古屋交易稅和公證費,把兩筆額外薪資算進全年實領,試算雇主為你提撥多少資遣金,加總買房的移轉稅與登記等費用,依距離和通勤天數估算抵減額,量好長寬高，找出適用郵資,按年資比較辭職和解僱的預告期,合計餐券與環保券的福利價值,比較 IFICI 與一般累進稅制的稅負,比較本土、馬德拉與亞速爾的稅額,結算離職補償與未休假折現,比較一般股票投資與 ASK 的稅負,按每日往返里程試算通勤扣除額,估算接案的加值稅與 B 類所得稅,比較 PostNord 與 DAO 國內包裹運費,按年資試算年終獎金與休假天數,預估購屋移轉稅與公證費,按底薪與年資試算離職酬金,按通行時段估算每月 Salik 路費,合計居留證與眷屬費用,分開試算房地產交易稅與加值稅,比較實重和材積重，估算包裹運費,用藍、黑、紅三色筆在無限畫布上隨手畫",
  "pl-uop-vs-b2b": "pl uop vs b2b PL UoP vs B2B Net Calc (Poland) 波蘭受僱 UoP 與 B2B 實領計算（波蘭） 波兰受雇 UoP 与 B2B 实领计算（波兰） Poland 波蘭 波兰 Compare take-home pay as an employee or contractor. 算算扣除各項減免後，要繳多少所得稅,一次估算租約印花稅與入住押金,試算天課能抵多少所得稅,查租金漲幅與入住時要付的押金,依年資與日薪試算退休金,用公務里程和碳排量估算配車福利,按年齡查退休金提撥的節稅上限,拆算含稅價，檢查是否達登記門檻,扣除預扣稅，算出發票實收金額,比較兩種休假方案的假期津貼,依尺寸與重量查信件和包裹郵資,比較一般帳戶與 ASK 的股票稅負,按房屋類型比較印花稅與貸款空間,依車價和車重估算電動車稅費,用營業額檢查自營業加值稅登記門檻,比較受僱與接案的實領收入,用全年租金估算出租所得稅,估算中古屋交易稅和公證費,把兩筆額外薪資算進全年實領,試算雇主為你提撥多少資遣金,加總買房的移轉稅與登記等費用,依距離和通勤天數估算抵減額,量好長寬高，找出適用郵資,按年資比較辭職和解僱的預告期,合計餐券與環保券的福利價值,比較 IFICI 與一般累進稅制的稅負,比較本土、馬德拉與亞速爾的稅額,結算離職補償與未休假折現,比較一般股票投資與 ASK 的稅負,按每日往返里程試算通勤扣除額,估算接案的加值稅與 B 類所得稅,比較 PostNord 與 DAO 國內包裹運費,按年資試算年終獎金與休假天數,預估購屋移轉稅與公證費,按底薪與年資試算離職酬金,按通行時段估算每月 Salik 路費,合計居留證與眷屬費用,分開試算房地產交易稅與加值稅,比較實重和材積重，估算包裹運費,用藍、黑、紅三色筆在無限畫布上隨手畫",
  "pl-najem-ryczalt": "pl najem ryczalt PL Rental Ryczałt 8.5% (Poland) 波蘭房東租金平稅 Ryczałt（波蘭） 波兰房东租金平税 Ryczałt（波兰） Poland 波蘭 波兰 Estimate flat-rate tax on private rent. 算算扣除各項減免後，要繳多少所得稅,一次估算租約印花稅與入住押金,試算天課能抵多少所得稅,查租金漲幅與入住時要付的押金,依年資與日薪試算退休金,用公務里程和碳排量估算配車福利,按年齡查退休金提撥的節稅上限,拆算含稅價，檢查是否達登記門檻,扣除預扣稅，算出發票實收金額,比較兩種休假方案的假期津貼,依尺寸與重量查信件和包裹郵資,比較一般帳戶與 ASK 的股票稅負,按房屋類型比較印花稅與貸款空間,依車價和車重估算電動車稅費,用營業額檢查自營業加值稅登記門檻,比較受僱與接案的實領收入,用全年租金估算出租所得稅,估算中古屋交易稅和公證費,把兩筆額外薪資算進全年實領,試算雇主為你提撥多少資遣金,加總買房的移轉稅與登記等費用,依距離和通勤天數估算抵減額,量好長寬高，找出適用郵資,按年資比較辭職和解僱的預告期,合計餐券與環保券的福利價值,比較 IFICI 與一般累進稅制的稅負,比較本土、馬德拉與亞速爾的稅額,結算離職補償與未休假折現,比較一般股票投資與 ASK 的稅負,按每日往返里程試算通勤扣除額,估算接案的加值稅與 B 類所得稅,比較 PostNord 與 DAO 國內包裹運費,按年資試算年終獎金與休假天數,預估購屋移轉稅與公證費,按底薪與年資試算離職酬金,按通行時段估算每月 Salik 路費,合計居留證與眷屬費用,分開試算房地產交易稅與加值稅,比較實重和材積重，估算包裹運費,用藍、黑、紅三色筆在無限畫布上隨手畫",
  "pl-pcc-buy": "pl pcc buy PL Property PCC & Notary (Poland) 波蘭二手房 PCC 2% 與公證費（波蘭） 波兰二手房 PCC 2% 与公证费（波兰） Poland 波蘭 波兰 Budget for PCC and notary fees on a resale home. 算算扣除各項減免後，要繳多少所得稅,一次估算租約印花稅與入住押金,試算天課能抵多少所得稅,查租金漲幅與入住時要付的押金,依年資與日薪試算退休金,用公務里程和碳排量估算配車福利,按年齡查退休金提撥的節稅上限,拆算含稅價，檢查是否達登記門檻,扣除預扣稅，算出發票實收金額,比較兩種休假方案的假期津貼,依尺寸與重量查信件和包裹郵資,比較一般帳戶與 ASK 的股票稅負,按房屋類型比較印花稅與貸款空間,依車價和車重估算電動車稅費,用營業額檢查自營業加值稅登記門檻,比較受僱與接案的實領收入,用全年租金估算出租所得稅,估算中古屋交易稅和公證費,把兩筆額外薪資算進全年實領,試算雇主為你提撥多少資遣金,加總買房的移轉稅與登記等費用,依距離和通勤天數估算抵減額,量好長寬高，找出適用郵資,按年資比較辭職和解僱的預告期,合計餐券與環保券的福利價值,比較 IFICI 與一般累進稅制的稅負,比較本土、馬德拉與亞速爾的稅額,結算離職補償與未休假折現,比較一般股票投資與 ASK 的稅負,按每日往返里程試算通勤扣除額,估算接案的加值稅與 B 類所得稅,比較 PostNord 與 DAO 國內包裹運費,按年資試算年終獎金與休假天數,預估購屋移轉稅與公證費,按底薪與年資試算離職酬金,按通行時段估算每月 Salik 路費,合計居留證與眷屬費用,分開試算房地產交易稅與加值稅,比較實重和材積重，估算包裹運費,用藍、黑、紅三色筆在無限畫布上隨手畫",
  "at-brutto-netto": "at brutto netto Austria 14-Salary Brutto-Netto 奧地利 14 薪實領試算 奥地利 14 薪实领试算 Austria 奧地利 奥地利 See net pay including the two extra salaries. 算算扣除各項減免後，要繳多少所得稅,一次估算租約印花稅與入住押金,試算天課能抵多少所得稅,查租金漲幅與入住時要付的押金,依年資與日薪試算退休金,用公務里程和碳排量估算配車福利,按年齡查退休金提撥的節稅上限,拆算含稅價，檢查是否達登記門檻,扣除預扣稅，算出發票實收金額,比較兩種休假方案的假期津貼,依尺寸與重量查信件和包裹郵資,比較一般帳戶與 ASK 的股票稅負,按房屋類型比較印花稅與貸款空間,依車價和車重估算電動車稅費,用營業額檢查自營業加值稅登記門檻,比較受僱與接案的實領收入,用全年租金估算出租所得稅,估算中古屋交易稅和公證費,把兩筆額外薪資算進全年實領,試算雇主為你提撥多少資遣金,加總買房的移轉稅與登記等費用,依距離和通勤天數估算抵減額,量好長寬高，找出適用郵資,按年資比較辭職和解僱的預告期,合計餐券與環保券的福利價值,比較 IFICI 與一般累進稅制的稅負,比較本土、馬德拉與亞速爾的稅額,結算離職補償與未休假折現,比較一般股票投資與 ASK 的稅負,按每日往返里程試算通勤扣除額,估算接案的加值稅與 B 類所得稅,比較 PostNord 與 DAO 國內包裹運費,按年資試算年終獎金與休假天數,預估購屋移轉稅與公證費,按底薪與年資試算離職酬金,按通行時段估算每月 Salik 路費,合計居留證與眷屬費用,分開試算房地產交易稅與加值稅,比較實重和材積重，估算包裹運費,用藍、黑、紅三色筆在無限畫布上隨手畫",
  "at-abfertigung": "at abfertigung AT Abfertigung Neu Calc 奧地利離職金 Abfertigung Neu 奥地利离职金 Abfertigung Neu Austria 奧地利 奥地利 Track employer contributions to severance savings. 算算扣除各項減免後，要繳多少所得稅,一次估算租約印花稅與入住押金,試算天課能抵多少所得稅,查租金漲幅與入住時要付的押金,依年資與日薪試算退休金,用公務里程和碳排量估算配車福利,按年齡查退休金提撥的節稅上限,拆算含稅價，檢查是否達登記門檻,扣除預扣稅，算出發票實收金額,比較兩種休假方案的假期津貼,依尺寸與重量查信件和包裹郵資,比較一般帳戶與 ASK 的股票稅負,按房屋類型比較印花稅與貸款空間,依車價和車重估算電動車稅費,用營業額檢查自營業加值稅登記門檻,比較受僱與接案的實領收入,用全年租金估算出租所得稅,估算中古屋交易稅和公證費,把兩筆額外薪資算進全年實領,試算雇主為你提撥多少資遣金,加總買房的移轉稅與登記等費用,依距離和通勤天數估算抵減額,量好長寬高，找出適用郵資,按年資比較辭職和解僱的預告期,合計餐券與環保券的福利價值,比較 IFICI 與一般累進稅制的稅負,比較本土、馬德拉與亞速爾的稅額,結算離職補償與未休假折現,比較一般股票投資與 ASK 的稅負,按每日往返里程試算通勤扣除額,估算接案的加值稅與 B 類所得稅,比較 PostNord 與 DAO 國內包裹運費,按年資試算年終獎金與休假天數,預估購屋移轉稅與公證費,按底薪與年資試算離職酬金,按通行時段估算每月 Salik 路費,合計居留證與眷屬費用,分開試算房地產交易稅與加值稅,比較實重和材積重，估算包裹運費,用藍、黑、紅三色筆在無限畫布上隨手畫",
  "at-kaufnebenkosten": "at kaufnebenkosten Austria Property Closing Costs 奧地利買房雜費總覽 奥地利买房杂费计算 Austria 奧地利 奥地利 Add up transfer tax and closing fees. 算算扣除各項減免後，要繳多少所得稅,一次估算租約印花稅與入住押金,試算天課能抵多少所得稅,查租金漲幅與入住時要付的押金,依年資與日薪試算退休金,用公務里程和碳排量估算配車福利,按年齡查退休金提撥的節稅上限,拆算含稅價，檢查是否達登記門檻,扣除預扣稅，算出發票實收金額,比較兩種休假方案的假期津貼,依尺寸與重量查信件和包裹郵資,比較一般帳戶與 ASK 的股票稅負,按房屋類型比較印花稅與貸款空間,依車價和車重估算電動車稅費,用營業額檢查自營業加值稅登記門檻,比較受僱與接案的實領收入,用全年租金估算出租所得稅,估算中古屋交易稅和公證費,把兩筆額外薪資算進全年實領,試算雇主為你提撥多少資遣金,加總買房的移轉稅與登記等費用,依距離和通勤天數估算抵減額,量好長寬高，找出適用郵資,按年資比較辭職和解僱的預告期,合計餐券與環保券的福利價值,比較 IFICI 與一般累進稅制的稅負,比較本土、馬德拉與亞速爾的稅額,結算離職補償與未休假折現,比較一般股票投資與 ASK 的稅負,按每日往返里程試算通勤扣除額,估算接案的加值稅與 B 類所得稅,比較 PostNord 與 DAO 國內包裹運費,按年資試算年終獎金與休假天數,預估購屋移轉稅與公證費,按底薪與年資試算離職酬金,按通行時段估算每月 Salik 路費,合計居留證與眷屬費用,分開試算房地產交易稅與加值稅,比較實重和材積重，估算包裹運費,用藍、黑、紅三色筆在無限畫布上隨手畫",
  "at-pendlerpauschale": "at pendlerpauschale Austria Commuter Tax Allowance (AT) 奧地利通勤免稅額試算 (AT) 奥地利通勤免税额计算 (AT) Austria 奧地利 奥地利 Estimate commuter relief by distance and days. 算算扣除各項減免後，要繳多少所得稅,一次估算租約印花稅與入住押金,試算天課能抵多少所得稅,查租金漲幅與入住時要付的押金,依年資與日薪試算退休金,用公務里程和碳排量估算配車福利,按年齡查退休金提撥的節稅上限,拆算含稅價，檢查是否達登記門檻,扣除預扣稅，算出發票實收金額,比較兩種休假方案的假期津貼,依尺寸與重量查信件和包裹郵資,比較一般帳戶與 ASK 的股票稅負,按房屋類型比較印花稅與貸款空間,依車價和車重估算電動車稅費,用營業額檢查自營業加值稅登記門檻,比較受僱與接案的實領收入,用全年租金估算出租所得稅,估算中古屋交易稅和公證費,把兩筆額外薪資算進全年實領,試算雇主為你提撥多少資遣金,加總買房的移轉稅與登記等費用,依距離和通勤天數估算抵減額,量好長寬高，找出適用郵資,按年資比較辭職和解僱的預告期,合計餐券與環保券的福利價值,比較 IFICI 與一般累進稅制的稅負,比較本土、馬德拉與亞速爾的稅額,結算離職補償與未休假折現,比較一般股票投資與 ASK 的稅負,按每日往返里程試算通勤扣除額,估算接案的加值稅與 B 類所得稅,比較 PostNord 與 DAO 國內包裹運費,按年資試算年終獎金與休假天數,預估購屋移轉稅與公證費,按底薪與年資試算離職酬金,按通行時段估算每月 Salik 路費,合計居留證與眷屬費用,分開試算房地產交易稅與加值稅,比較實重和材積重，估算包裹運費,用藍、黑、紅三色筆在無限畫布上隨手畫",
  "at-post-paket": "at post paket Austrian Post Size & Rate 奧地利郵政尺寸與運費 奥地利邮政尺寸与运费 Austria 奧地利 奥地利 Match dimensions to a postal rate. 算算扣除各項減免後，要繳多少所得稅,一次估算租約印花稅與入住押金,試算天課能抵多少所得稅,查租金漲幅與入住時要付的押金,依年資與日薪試算退休金,用公務里程和碳排量估算配車福利,按年齡查退休金提撥的節稅上限,拆算含稅價，檢查是否達登記門檻,扣除預扣稅，算出發票實收金額,比較兩種休假方案的假期津貼,依尺寸與重量查信件和包裹郵資,比較一般帳戶與 ASK 的股票稅負,按房屋類型比較印花稅與貸款空間,依車價和車重估算電動車稅費,用營業額檢查自營業加值稅登記門檻,比較受僱與接案的實領收入,用全年租金估算出租所得稅,估算中古屋交易稅和公證費,把兩筆額外薪資算進全年實領,試算雇主為你提撥多少資遣金,加總買房的移轉稅與登記等費用,依距離和通勤天數估算抵減額,量好長寬高，找出適用郵資,按年資比較辭職和解僱的預告期,合計餐券與環保券的福利價值,比較 IFICI 與一般累進稅制的稅負,比較本土、馬德拉與亞速爾的稅額,結算離職補償與未休假折現,比較一般股票投資與 ASK 的稅負,按每日往返里程試算通勤扣除額,估算接案的加值稅與 B 類所得稅,比較 PostNord 與 DAO 國內包裹運費,按年資試算年終獎金與休假天數,預估購屋移轉稅與公證費,按底薪與年資試算離職酬金,按通行時段估算每月 Salik 路費,合計居留證與眷屬費用,分開試算房地產交易稅與加值稅,比較實重和材積重，估算包裹運費,用藍、黑、紅三色筆在無限畫布上隨手畫",
  "be-opzeg-notice": "be opzeg notice BE Notice Weeks (Belgium) 比利時法定通知期週數 比利时法定通知期周数 Belgium 比利時 比利时 Compare notice periods for quitting and dismissal. 算算扣除各項減免後，要繳多少所得稅,一次估算租約印花稅與入住押金,試算天課能抵多少所得稅,查租金漲幅與入住時要付的押金,依年資與日薪試算退休金,用公務里程和碳排量估算配車福利,按年齡查退休金提撥的節稅上限,拆算含稅價，檢查是否達登記門檻,扣除預扣稅，算出發票實收金額,比較兩種休假方案的假期津貼,依尺寸與重量查信件和包裹郵資,比較一般帳戶與 ASK 的股票稅負,按房屋類型比較印花稅與貸款空間,依車價和車重估算電動車稅費,用營業額檢查自營業加值稅登記門檻,比較受僱與接案的實領收入,用全年租金估算出租所得稅,估算中古屋交易稅和公證費,把兩筆額外薪資算進全年實領,試算雇主為你提撥多少資遣金,加總買房的移轉稅與登記等費用,依距離和通勤天數估算抵減額,量好長寬高，找出適用郵資,按年資比較辭職和解僱的預告期,合計餐券與環保券的福利價值,比較 IFICI 與一般累進稅制的稅負,比較本土、馬德拉與亞速爾的稅額,結算離職補償與未休假折現,比較一般股票投資與 ASK 的稅負,按每日往返里程試算通勤扣除額,估算接案的加值稅與 B 類所得稅,比較 PostNord 與 DAO 國內包裹運費,按年資試算年終獎金與休假天數,預估購屋移轉稅與公證費,按底薪與年資試算離職酬金,按通行時段估算每月 Salik 路費,合計居留證與眷屬費用,分開試算房地產交易稅與加值稅,比較實重和材積重，估算包裹運費,用藍、黑、紅三色筆在無限畫布上隨手畫",
  "be-ecocheque-meal": "be ecocheque meal BE Meal & Eco Cheques 比利時餐券與環保券試算 比利时餐券与环保券试算 Belgium 比利時 比利时 Total the value of meal and eco vouchers. 算算扣除各項減免後，要繳多少所得稅,一次估算租約印花稅與入住押金,試算天課能抵多少所得稅,查租金漲幅與入住時要付的押金,依年資與日薪試算退休金,用公務里程和碳排量估算配車福利,按年齡查退休金提撥的節稅上限,拆算含稅價，檢查是否達登記門檻,扣除預扣稅，算出發票實收金額,比較兩種休假方案的假期津貼,依尺寸與重量查信件和包裹郵資,比較一般帳戶與 ASK 的股票稅負,按房屋類型比較印花稅與貸款空間,依車價和車重估算電動車稅費,用營業額檢查自營業加值稅登記門檻,比較受僱與接案的實領收入,用全年租金估算出租所得稅,估算中古屋交易稅和公證費,把兩筆額外薪資算進全年實領,試算雇主為你提撥多少資遣金,加總買房的移轉稅與登記等費用,依距離和通勤天數估算抵減額,量好長寬高，找出適用郵資,按年資比較辭職和解僱的預告期,合計餐券與環保券的福利價值,比較 IFICI 與一般累進稅制的稅負,比較本土、馬德拉與亞速爾的稅額,結算離職補償與未休假折現,比較一般股票投資與 ASK 的稅負,按每日往返里程試算通勤扣除額,估算接案的加值稅與 B 類所得稅,比較 PostNord 與 DAO 國內包裹運費,按年資試算年終獎金與休假天數,預估購屋移轉稅與公證費,按底薪與年資試算離職酬金,按通行時段估算每月 Salik 路費,合計居留證與眷屬費用,分開試算房地產交易稅與加值稅,比較實重和材積重，估算包裹運費,用藍、黑、紅三色筆在無限畫布上隨手畫",
  "pt-nhr-ifici": "pt nhr ifici PT IFICI 20% vs IRS 葡萄牙 IFICI 20% 稅率比較 葡萄牙 IFICI 20% 税率比较 Portugal 葡萄牙 葡萄牙 Compare IFICI with progressive income tax. 算算扣除各項減免後，要繳多少所得稅,一次估算租約印花稅與入住押金,試算天課能抵多少所得稅,查租金漲幅與入住時要付的押金,依年資與日薪試算退休金,用公務里程和碳排量估算配車福利,按年齡查退休金提撥的節稅上限,拆算含稅價，檢查是否達登記門檻,扣除預扣稅，算出發票實收金額,比較兩種休假方案的假期津貼,依尺寸與重量查信件和包裹郵資,比較一般帳戶與 ASK 的股票稅負,按房屋類型比較印花稅與貸款空間,依車價和車重估算電動車稅費,用營業額檢查自營業加值稅登記門檻,比較受僱與接案的實領收入,用全年租金估算出租所得稅,估算中古屋交易稅和公證費,把兩筆額外薪資算進全年實領,試算雇主為你提撥多少資遣金,加總買房的移轉稅與登記等費用,依距離和通勤天數估算抵減額,量好長寬高，找出適用郵資,按年資比較辭職和解僱的預告期,合計餐券與環保券的福利價值,比較 IFICI 與一般累進稅制的稅負,比較本土、馬德拉與亞速爾的稅額,結算離職補償與未休假折現,比較一般股票投資與 ASK 的稅負,按每日往返里程試算通勤扣除額,估算接案的加值稅與 B 類所得稅,比較 PostNord 與 DAO 國內包裹運費,按年資試算年終獎金與休假天數,預估購屋移轉稅與公證費,按底薪與年資試算離職酬金,按通行時段估算每月 Salik 路費,合計居留證與眷屬費用,分開試算房地產交易稅與加值稅,比較實重和材積重，估算包裹運費,用藍、黑、紅三色筆在無限畫布上隨手畫",
  "pt-iva-calc": "pt iva calc Portugal IVA Calc (PT) 葡萄牙 IVA 拆算 (PT) 葡萄牙 IVA 拆算 (PT) Portugal 葡萄牙 葡萄牙 Compare VAT on the mainland and islands. 算算扣除各項減免後，要繳多少所得稅,一次估算租約印花稅與入住押金,試算天課能抵多少所得稅,查租金漲幅與入住時要付的押金,依年資與日薪試算退休金,用公務里程和碳排量估算配車福利,按年齡查退休金提撥的節稅上限,拆算含稅價，檢查是否達登記門檻,扣除預扣稅，算出發票實收金額,比較兩種休假方案的假期津貼,依尺寸與重量查信件和包裹郵資,比較一般帳戶與 ASK 的股票稅負,按房屋類型比較印花稅與貸款空間,依車價和車重估算電動車稅費,用營業額檢查自營業加值稅登記門檻,比較受僱與接案的實領收入,用全年租金估算出租所得稅,估算中古屋交易稅和公證費,把兩筆額外薪資算進全年實領,試算雇主為你提撥多少資遣金,加總買房的移轉稅與登記等費用,依距離和通勤天數估算抵減額,量好長寬高，找出適用郵資,按年資比較辭職和解僱的預告期,合計餐券與環保券的福利價值,比較 IFICI 與一般累進稅制的稅負,比較本土、馬德拉與亞速爾的稅額,結算離職補償與未休假折現,比較一般股票投資與 ASK 的稅負,按每日往返里程試算通勤扣除額,估算接案的加值稅與 B 類所得稅,比較 PostNord 與 DAO 國內包裹運費,按年資試算年終獎金與休假天數,預估購屋移轉稅與公證費,按底薪與年資試算離職酬金,按通行時段估算每月 Salik 路費,合計居留證與眷屬費用,分開試算房地產交易稅與加值稅,比較實重和材積重，估算包裹運費,用藍、黑、紅三色筆在無限畫布上隨手畫",
  "pt-rescisao-calc": "pt rescisao calc Portugal Severance & Final Pay 葡萄牙離職結算與資遣費 葡萄牙离职结算与遣散费 Portugal 葡萄牙 葡萄牙 Estimate final pay including unused leave. 算算扣除各項減免後，要繳多少所得稅,一次估算租約印花稅與入住押金,試算天課能抵多少所得稅,查租金漲幅與入住時要付的押金,依年資與日薪試算退休金,用公務里程和碳排量估算配車福利,按年齡查退休金提撥的節稅上限,拆算含稅價，檢查是否達登記門檻,扣除預扣稅，算出發票實收金額,比較兩種休假方案的假期津貼,依尺寸與重量查信件和包裹郵資,比較一般帳戶與 ASK 的股票稅負,按房屋類型比較印花稅與貸款空間,依車價和車重估算電動車稅費,用營業額檢查自營業加值稅登記門檻,比較受僱與接案的實領收入,用全年租金估算出租所得稅,估算中古屋交易稅和公證費,把兩筆額外薪資算進全年實領,試算雇主為你提撥多少資遣金,加總買房的移轉稅與登記等費用,依距離和通勤天數估算抵減額,量好長寬高，找出適用郵資,按年資比較辭職和解僱的預告期,合計餐券與環保券的福利價值,比較 IFICI 與一般累進稅制的稅負,比較本土、馬德拉與亞速爾的稅額,結算離職補償與未休假折現,比較一般股票投資與 ASK 的稅負,按每日往返里程試算通勤扣除額,估算接案的加值稅與 B 類所得稅,比較 PostNord 與 DAO 國內包裹運費,按年資試算年終獎金與休假天數,預估購屋移轉稅與公證費,按底薪與年資試算離職酬金,按通行時段估算每月 Salik 路費,合計居留證與眷屬費用,分開試算房地產交易稅與加值稅,比較實重和材積重，估算包裹運費,用藍、黑、紅三色筆在無限畫布上隨手畫",
  "dk-aktieskat": "dk aktieskat DK Share Tax vs ASK 17% 丹麥股票稅 vs ASK 17% 帳戶 丹麦股票税 vs ASK 17% 账户 Denmark 丹麥 丹麦 Compare share income tax with an ASK account. 算算扣除各項減免後，要繳多少所得稅,一次估算租約印花稅與入住押金,試算天課能抵多少所得稅,查租金漲幅與入住時要付的押金,依年資與日薪試算退休金,用公務里程和碳排量估算配車福利,按年齡查退休金提撥的節稅上限,拆算含稅價，檢查是否達登記門檻,扣除預扣稅，算出發票實收金額,比較兩種休假方案的假期津貼,依尺寸與重量查信件和包裹郵資,比較一般帳戶與 ASK 的股票稅負,按房屋類型比較印花稅與貸款空間,依車價和車重估算電動車稅費,用營業額檢查自營業加值稅登記門檻,比較受僱與接案的實領收入,用全年租金估算出租所得稅,估算中古屋交易稅和公證費,把兩筆額外薪資算進全年實領,試算雇主為你提撥多少資遣金,加總買房的移轉稅與登記等費用,依距離和通勤天數估算抵減額,量好長寬高，找出適用郵資,按年資比較辭職和解僱的預告期,合計餐券與環保券的福利價值,比較 IFICI 與一般累進稅制的稅負,比較本土、馬德拉與亞速爾的稅額,結算離職補償與未休假折現,比較一般股票投資與 ASK 的稅負,按每日往返里程試算通勤扣除額,估算接案的加值稅與 B 類所得稅,比較 PostNord 與 DAO 國內包裹運費,按年資試算年終獎金與休假天數,預估購屋移轉稅與公證費,按底薪與年資試算離職酬金,按通行時段估算每月 Salik 路費,合計居留證與眷屬費用,分開試算房地產交易稅與加值稅,比較實重和材積重，估算包裹運費,用藍、黑、紅三色筆在無限畫布上隨手畫",
  "dk-korselsfradrag": "dk korselsfradrag DK Commuter Deduction (Denmark) 丹麥通勤里程扣除額試算（丹麥） 丹麦通勤里程扣除额试算（丹麦） Denmark 丹麥 丹麦 Estimate commuting deductions from daily travel. 算算扣除各項減免後，要繳多少所得稅,一次估算租約印花稅與入住押金,試算天課能抵多少所得稅,查租金漲幅與入住時要付的押金,依年資與日薪試算退休金,用公務里程和碳排量估算配車福利,按年齡查退休金提撥的節稅上限,拆算含稅價，檢查是否達登記門檻,扣除預扣稅，算出發票實收金額,比較兩種休假方案的假期津貼,依尺寸與重量查信件和包裹郵資,比較一般帳戶與 ASK 的股票稅負,按房屋類型比較印花稅與貸款空間,依車價和車重估算電動車稅費,用營業額檢查自營業加值稅登記門檻,比較受僱與接案的實領收入,用全年租金估算出租所得稅,估算中古屋交易稅和公證費,把兩筆額外薪資算進全年實領,試算雇主為你提撥多少資遣金,加總買房的移轉稅與登記等費用,依距離和通勤天數估算抵減額,量好長寬高，找出適用郵資,按年資比較辭職和解僱的預告期,合計餐券與環保券的福利價值,比較 IFICI 與一般累進稅制的稅負,比較本土、馬德拉與亞速爾的稅額,結算離職補償與未休假折現,比較一般股票投資與 ASK 的稅負,按每日往返里程試算通勤扣除額,估算接案的加值稅與 B 類所得稅,比較 PostNord 與 DAO 國內包裹運費,按年資試算年終獎金與休假天數,預估購屋移轉稅與公證費,按底薪與年資試算離職酬金,按通行時段估算每月 Salik 路費,合計居留證與眷屬費用,分開試算房地產交易稅與加值稅,比較實重和材積重，估算包裹運費,用藍、黑、紅三色筆在無限畫布上隨手畫",
  "dk-moms-freelance": "dk moms freelance DK Moms 25% & Freelance (Denmark) 丹麥 Moms 25% 與 B-skat 試算 丹麦 Moms 25% 与 B-skat 试算 Denmark 丹麥 丹麦 Estimate VAT and B-tax on freelance income. 算算扣除各項減免後，要繳多少所得稅,一次估算租約印花稅與入住押金,試算天課能抵多少所得稅,查租金漲幅與入住時要付的押金,依年資與日薪試算退休金,用公務里程和碳排量估算配車福利,按年齡查退休金提撥的節稅上限,拆算含稅價，檢查是否達登記門檻,扣除預扣稅，算出發票實收金額,比較兩種休假方案的假期津貼,依尺寸與重量查信件和包裹郵資,比較一般帳戶與 ASK 的股票稅負,按房屋類型比較印花稅與貸款空間,依車價和車重估算電動車稅費,用營業額檢查自營業加值稅登記門檻,比較受僱與接案的實領收入,用全年租金估算出租所得稅,估算中古屋交易稅和公證費,把兩筆額外薪資算進全年實領,試算雇主為你提撥多少資遣金,加總買房的移轉稅與登記等費用,依距離和通勤天數估算抵減額,量好長寬高，找出適用郵資,按年資比較辭職和解僱的預告期,合計餐券與環保券的福利價值,比較 IFICI 與一般累進稅制的稅負,比較本土、馬德拉與亞速爾的稅額,結算離職補償與未休假折現,比較一般股票投資與 ASK 的稅負,按每日往返里程試算通勤扣除額,估算接案的加值稅與 B 類所得稅,比較 PostNord 與 DAO 國內包裹運費,按年資試算年終獎金與休假天數,預估購屋移轉稅與公證費,按底薪與年資試算離職酬金,按通行時段估算每月 Salik 路費,合計居留證與眷屬費用,分開試算房地產交易稅與加值稅,比較實重和材積重，估算包裹運費,用藍、黑、紅三色筆在無限畫布上隨手畫",
  "dk-postnord-size": "dk postnord size DK Parcel Rate (PostNord & DAO) 丹麥國內包裹運費 (PostNord & DAO) 丹麦国内包裹运费 (PostNord & DAO) Denmark 丹麥 丹麦 Compare domestic parcel rates from PostNord and DAO. 算算扣除各項減免後，要繳多少所得稅,一次估算租約印花稅與入住押金,試算天課能抵多少所得稅,查租金漲幅與入住時要付的押金,依年資與日薪試算退休金,用公務里程和碳排量估算配車福利,按年齡查退休金提撥的節稅上限,拆算含稅價，檢查是否達登記門檻,扣除預扣稅，算出發票實收金額,比較兩種休假方案的假期津貼,依尺寸與重量查信件和包裹郵資,比較一般帳戶與 ASK 的股票稅負,按房屋類型比較印花稅與貸款空間,依車價和車重估算電動車稅費,用營業額檢查自營業加值稅登記門檻,比較受僱與接案的實領收入,用全年租金估算出租所得稅,估算中古屋交易稅和公證費,把兩筆額外薪資算進全年實領,試算雇主為你提撥多少資遣金,加總買房的移轉稅與登記等費用,依距離和通勤天數估算抵減額,量好長寬高，找出適用郵資,按年資比較辭職和解僱的預告期,合計餐券與環保券的福利價值,比較 IFICI 與一般累進稅制的稅負,比較本土、馬德拉與亞速爾的稅額,結算離職補償與未休假折現,比較一般股票投資與 ASK 的稅負,按每日往返里程試算通勤扣除額,估算接案的加值稅與 B 類所得稅,比較 PostNord 與 DAO 國內包裹運費,按年資試算年終獎金與休假天數,預估購屋移轉稅與公證費,按底薪與年資試算離職酬金,按通行時段估算每月 Salik 路費,合計居留證與眷屬費用,分開試算房地產交易稅與加值稅,比較實重和材積重，估算包裹運費,用藍、黑、紅三色筆在無限畫布上隨手畫",
  "mx-aguinaldo-vac": "mx aguinaldo vac MX Aguinaldo & Vacaciones (Mexico) 墨西哥年終獎金與新制年假 墨西哥年终奖金与新制年假 Mexico 墨西哥 墨西哥 Estimate your year-end bonus and vacation days. 算算扣除各項減免後，要繳多少所得稅,一次估算租約印花稅與入住押金,試算天課能抵多少所得稅,查租金漲幅與入住時要付的押金,依年資與日薪試算退休金,用公務里程和碳排量估算配車福利,按年齡查退休金提撥的節稅上限,拆算含稅價，檢查是否達登記門檻,扣除預扣稅，算出發票實收金額,比較兩種休假方案的假期津貼,依尺寸與重量查信件和包裹郵資,比較一般帳戶與 ASK 的股票稅負,按房屋類型比較印花稅與貸款空間,依車價和車重估算電動車稅費,用營業額檢查自營業加值稅登記門檻,比較受僱與接案的實領收入,用全年租金估算出租所得稅,估算中古屋交易稅和公證費,把兩筆額外薪資算進全年實領,試算雇主為你提撥多少資遣金,加總買房的移轉稅與登記等費用,依距離和通勤天數估算抵減額,量好長寬高，找出適用郵資,按年資比較辭職和解僱的預告期,合計餐券與環保券的福利價值,比較 IFICI 與一般累進稅制的稅負,比較本土、馬德拉與亞速爾的稅額,結算離職補償與未休假折現,比較一般股票投資與 ASK 的稅負,按每日往返里程試算通勤扣除額,估算接案的加值稅與 B 類所得稅,比較 PostNord 與 DAO 國內包裹運費,按年資試算年終獎金與休假天數,預估購屋移轉稅與公證費,按底薪與年資試算離職酬金,按通行時段估算每月 Salik 路費,合計居留證與眷屬費用,分開試算房地產交易稅與加值稅,比較實重和材積重，估算包裹運費,用藍、黑、紅三色筆在無限畫布上隨手畫",
  "mx-isai-buy": "mx isai buy MX Property ISAI & Notary (Mexico) 墨西哥買房 ISAI 過戶稅 (Mexico) 墨西哥买房 ISAI 过户税 (Mexico) Mexico 墨西哥 墨西哥 Budget for transfer tax and notary fees. 算算扣除各項減免後，要繳多少所得稅,一次估算租約印花稅與入住押金,試算天課能抵多少所得稅,查租金漲幅與入住時要付的押金,依年資與日薪試算退休金,用公務里程和碳排量估算配車福利,按年齡查退休金提撥的節稅上限,拆算含稅價，檢查是否達登記門檻,扣除預扣稅，算出發票實收金額,比較兩種休假方案的假期津貼,依尺寸與重量查信件和包裹郵資,比較一般帳戶與 ASK 的股票稅負,按房屋類型比較印花稅與貸款空間,依車價和車重估算電動車稅費,用營業額檢查自營業加值稅登記門檻,比較受僱與接案的實領收入,用全年租金估算出租所得稅,估算中古屋交易稅和公證費,把兩筆額外薪資算進全年實領,試算雇主為你提撥多少資遣金,加總買房的移轉稅與登記等費用,依距離和通勤天數估算抵減額,量好長寬高，找出適用郵資,按年資比較辭職和解僱的預告期,合計餐券與環保券的福利價值,比較 IFICI 與一般累進稅制的稅負,比較本土、馬德拉與亞速爾的稅額,結算離職補償與未休假折現,比較一般股票投資與 ASK 的稅負,按每日往返里程試算通勤扣除額,估算接案的加值稅與 B 類所得稅,比較 PostNord 與 DAO 國內包裹運費,按年資試算年終獎金與休假天數,預估購屋移轉稅與公證費,按底薪與年資試算離職酬金,按通行時段估算每月 Salik 路費,合計居留證與眷屬費用,分開試算房地產交易稅與加值稅,比較實重和材積重，估算包裹運費,用藍、黑、紅三色筆在無限畫布上隨手畫",
  "ae-gratuity-eos": "ae gratuity eos UAE EOS Gratuity (UAE) 阿聯酋離職酬金試算 (UAE) 阿联酋离职酬金计算器 (UAE) United Arab Emirates 阿拉伯聯合大公國 阿拉伯联合酋长国 Estimate end-of-service pay from salary and tenure. 算算扣除各項減免後，要繳多少所得稅,一次估算租約印花稅與入住押金,試算天課能抵多少所得稅,查租金漲幅與入住時要付的押金,依年資與日薪試算退休金,用公務里程和碳排量估算配車福利,按年齡查退休金提撥的節稅上限,拆算含稅價，檢查是否達登記門檻,扣除預扣稅，算出發票實收金額,比較兩種休假方案的假期津貼,依尺寸與重量查信件和包裹郵資,比較一般帳戶與 ASK 的股票稅負,按房屋類型比較印花稅與貸款空間,依車價和車重估算電動車稅費,用營業額檢查自營業加值稅登記門檻,比較受僱與接案的實領收入,用全年租金估算出租所得稅,估算中古屋交易稅和公證費,把兩筆額外薪資算進全年實領,試算雇主為你提撥多少資遣金,加總買房的移轉稅與登記等費用,依距離和通勤天數估算抵減額,量好長寬高，找出適用郵資,按年資比較辭職和解僱的預告期,合計餐券與環保券的福利價值,比較 IFICI 與一般累進稅制的稅負,比較本土、馬德拉與亞速爾的稅額,結算離職補償與未休假折現,比較一般股票投資與 ASK 的稅負,按每日往返里程試算通勤扣除額,估算接案的加值稅與 B 類所得稅,比較 PostNord 與 DAO 國內包裹運費,按年資試算年終獎金與休假天數,預估購屋移轉稅與公證費,按底薪與年資試算離職酬金,按通行時段估算每月 Salik 路費,合計居留證與眷屬費用,分開試算房地產交易稅與加值稅,比較實重和材積重，估算包裹運費,用藍、黑、紅三色筆在無限畫布上隨手畫",
  "ae-traffic-salik": "ae traffic salik Dubai Salik & Traffic Cost (UAE) 杜拜 Salik 過路費與違規黑點（阿聯） 迪拜 Salik 过路费与违章扣分（阿联酋） United Arab Emirates 阿拉伯聯合大公國 阿拉伯联合酋长国 Compare Salik tolls by time of day. 算算扣除各項減免後，要繳多少所得稅,一次估算租約印花稅與入住押金,試算天課能抵多少所得稅,查租金漲幅與入住時要付的押金,依年資與日薪試算退休金,用公務里程和碳排量估算配車福利,按年齡查退休金提撥的節稅上限,拆算含稅價，檢查是否達登記門檻,扣除預扣稅，算出發票實收金額,比較兩種休假方案的假期津貼,依尺寸與重量查信件和包裹郵資,比較一般帳戶與 ASK 的股票稅負,按房屋類型比較印花稅與貸款空間,依車價和車重估算電動車稅費,用營業額檢查自營業加值稅登記門檻,比較受僱與接案的實領收入,用全年租金估算出租所得稅,估算中古屋交易稅和公證費,把兩筆額外薪資算進全年實領,試算雇主為你提撥多少資遣金,加總買房的移轉稅與登記等費用,依距離和通勤天數估算抵減額,量好長寬高，找出適用郵資,按年資比較辭職和解僱的預告期,合計餐券與環保券的福利價值,比較 IFICI 與一般累進稅制的稅負,比較本土、馬德拉與亞速爾的稅額,結算離職補償與未休假折現,比較一般股票投資與 ASK 的稅負,按每日往返里程試算通勤扣除額,估算接案的加值稅與 B 類所得稅,比較 PostNord 與 DAO 國內包裹運費,按年資試算年終獎金與休假天數,預估購屋移轉稅與公證費,按底薪與年資試算離職酬金,按通行時段估算每月 Salik 路費,合計居留證與眷屬費用,分開試算房地產交易稅與加值稅,比較實重和材積重，估算包裹運費,用藍、黑、紅三色筆在無限畫布上隨手畫",
  "sa-iqama-fees": "sa iqama fees Saudi Iqama & Dependent Fee 沙烏地 Iqama 與家屬人頭費 沙特 Iqama 与家属人头费 Saudi Arabia 沙烏地阿拉伯 沙特阿拉伯 Budget for residency and dependent fees. 算算扣除各項減免後，要繳多少所得稅,一次估算租約印花稅與入住押金,試算天課能抵多少所得稅,查租金漲幅與入住時要付的押金,依年資與日薪試算退休金,用公務里程和碳排量估算配車福利,按年齡查退休金提撥的節稅上限,拆算含稅價，檢查是否達登記門檻,扣除預扣稅，算出發票實收金額,比較兩種休假方案的假期津貼,依尺寸與重量查信件和包裹郵資,比較一般帳戶與 ASK 的股票稅負,按房屋類型比較印花稅與貸款空間,依車價和車重估算電動車稅費,用營業額檢查自營業加值稅登記門檻,比較受僱與接案的實領收入,用全年租金估算出租所得稅,估算中古屋交易稅和公證費,把兩筆額外薪資算進全年實領,試算雇主為你提撥多少資遣金,加總買房的移轉稅與登記等費用,依距離和通勤天數估算抵減額,量好長寬高，找出適用郵資,按年資比較辭職和解僱的預告期,合計餐券與環保券的福利價值,比較 IFICI 與一般累進稅制的稅負,比較本土、馬德拉與亞速爾的稅額,結算離職補償與未休假折現,比較一般股票投資與 ASK 的稅負,按每日往返里程試算通勤扣除額,估算接案的加值稅與 B 類所得稅,比較 PostNord 與 DAO 國內包裹運費,按年資試算年終獎金與休假天數,預估購屋移轉稅與公證費,按底薪與年資試算離職酬金,按通行時段估算每月 Salik 路費,合計居留證與眷屬費用,分開試算房地產交易稅與加值稅,比較實重和材積重，估算包裹運費,用藍、黑、紅三色筆在無限畫布上隨手畫",
  "sa-rett-vat": "sa rett vat Saudi RETT & VAT 沙烏地房產稅與增值稅 沙特房产税与增值税 Saudi Arabia 沙烏地阿拉伯 沙特阿拉伯 Separate property transfer tax from VAT. 算算扣除各項減免後，要繳多少所得稅,一次估算租約印花稅與入住押金,試算天課能抵多少所得稅,查租金漲幅與入住時要付的押金,依年資與日薪試算退休金,用公務里程和碳排量估算配車福利,按年齡查退休金提撥的節稅上限,拆算含稅價，檢查是否達登記門檻,扣除預扣稅，算出發票實收金額,比較兩種休假方案的假期津貼,依尺寸與重量查信件和包裹郵資,比較一般帳戶與 ASK 的股票稅負,按房屋類型比較印花稅與貸款空間,依車價和車重估算電動車稅費,用營業額檢查自營業加值稅登記門檻,比較受僱與接案的實領收入,用全年租金估算出租所得稅,估算中古屋交易稅和公證費,把兩筆額外薪資算進全年實領,試算雇主為你提撥多少資遣金,加總買房的移轉稅與登記等費用,依距離和通勤天數估算抵減額,量好長寬高，找出適用郵資,按年資比較辭職和解僱的預告期,合計餐券與環保券的福利價值,比較 IFICI 與一般累進稅制的稅負,比較本土、馬德拉與亞速爾的稅額,結算離職補償與未休假折現,比較一般股票投資與 ASK 的稅負,按每日往返里程試算通勤扣除額,估算接案的加值稅與 B 類所得稅,比較 PostNord 與 DAO 國內包裹運費,按年資試算年終獎金與休假天數,預估購屋移轉稅與公證費,按底薪與年資試算離職酬金,按通行時段估算每月 Salik 路費,合計居留證與眷屬費用,分開試算房地產交易稅與加值稅,比較實重和材積重，估算包裹運費,用藍、黑、紅三色筆在無限畫布上隨手畫",
  "sa-spl-size": "sa spl size Saudi Post SPL Size & Rate (SA) 沙烏地郵政 SPL 體積重運費 沙特邮政 SPL 体积重运费 Saudi Arabia 沙烏地阿拉伯 沙特阿拉伯 Compare parcel weight with volumetric weight. 算算扣除各項減免後，要繳多少所得稅,一次估算租約印花稅與入住押金,試算天課能抵多少所得稅,查租金漲幅與入住時要付的押金,依年資與日薪試算退休金,用公務里程和碳排量估算配車福利,按年齡查退休金提撥的節稅上限,拆算含稅價，檢查是否達登記門檻,扣除預扣稅，算出發票實收金額,比較兩種休假方案的假期津貼,依尺寸與重量查信件和包裹郵資,比較一般帳戶與 ASK 的股票稅負,按房屋類型比較印花稅與貸款空間,依車價和車重估算電動車稅費,用營業額檢查自營業加值稅登記門檻,比較受僱與接案的實領收入,用全年租金估算出租所得稅,估算中古屋交易稅和公證費,把兩筆額外薪資算進全年實領,試算雇主為你提撥多少資遣金,加總買房的移轉稅與登記等費用,依距離和通勤天數估算抵減額,量好長寬高，找出適用郵資,按年資比較辭職和解僱的預告期,合計餐券與環保券的福利價值,比較 IFICI 與一般累進稅制的稅負,比較本土、馬德拉與亞速爾的稅額,結算離職補償與未休假折現,比較一般股票投資與 ASK 的稅負,按每日往返里程試算通勤扣除額,估算接案的加值稅與 B 類所得稅,比較 PostNord 與 DAO 國內包裹運費,按年資試算年終獎金與休假天數,預估購屋移轉稅與公證費,按底薪與年資試算離職酬金,按通行時段估算每月 Salik 路費,合計居留證與眷屬費用,分開試算房地產交易稅與加值稅,比較實重和材積重，估算包裹運費,用藍、黑、紅三色筆在無限畫布上隨手畫",
  "scratch-paper": "scratch paper Scratch Paper 草稿紙 草稿纸 doodle sketch 畫板 手寫 畫布 涂鸦 手写 Sketch in three colors on an infinite canvas. 算算扣除各項減免後，要繳多少所得稅,一次估算租約印花稅與入住押金,試算天課能抵多少所得稅,查租金漲幅與入住時要付的押金,依年資與日薪試算退休金,用公務里程和碳排量估算配車福利,按年齡查退休金提撥的節稅上限,拆算含稅價，檢查是否達登記門檻,扣除預扣稅，算出發票實收金額,比較兩種休假方案的假期津貼,依尺寸與重量查信件和包裹郵資,比較一般帳戶與 ASK 的股票稅負,按房屋類型比較印花稅與貸款空間,依車價和車重估算電動車稅費,用營業額檢查自營業加值稅登記門檻,比較受僱與接案的實領收入,用全年租金估算出租所得稅,估算中古屋交易稅和公證費,把兩筆額外薪資算進全年實領,試算雇主為你提撥多少資遣金,加總買房的移轉稅與登記等費用,依距離和通勤天數估算抵減額,量好長寬高，找出適用郵資,按年資比較辭職和解僱的預告期,合計餐券與環保券的福利價值,比較 IFICI 與一般累進稅制的稅負,比較本土、馬德拉與亞速爾的稅額,結算離職補償與未休假折現,比較一般股票投資與 ASK 的稅負,按每日往返里程試算通勤扣除額,估算接案的加值稅與 B 類所得稅,比較 PostNord 與 DAO 國內包裹運費,按年資試算年終獎金與休假天數,預估購屋移轉稅與公證費,按底薪與年資試算離職酬金,按通行時段估算每月 Salik 路費,合計居留證與眷屬費用,分開試算房地產交易稅與加值稅,比較實重和材積重，估算包裹運費,用藍、黑、紅三色筆在無限畫布上隨手畫",
  "th-income-tax": "th income tax TH Personal Income Tax (Thailand) 泰國個人所得稅與扣除額（TH） 泰国个人所得税与扣除额（TH） Thailand 泰國 泰国 Estimate income tax after personal and family allowances. 扣除個人與家庭減免後試算所得稅,把過戶費與交易稅分攤給買賣雙方,比較平日與假日加班費,核對租約押金和房東收取的電費,依薪資與年資估算遣散費,扣除社保後，每個月能領多少,加上 VAT、扣除預扣稅，算出應付金額,查下次報到日期，累計稅務居留天數,比較日班與夜班的加班費,分開試算離職補助與失業給付",
  "th-land-transfer": "th land transfer TH Property Transfer Tax 泰國買房過戶費與 SBT 分攤 泰国买房过户费与 SBT 分摊 Thailand 泰國 泰国 Split property transfer costs between buyer and seller. 扣除個人與家庭減免後試算所得稅,把過戶費與交易稅分攤給買賣雙方,比較平日與假日加班費,核對租約押金和房東收取的電費,依薪資與年資估算遣散費,扣除社保後，每個月能領多少,加上 VAT、扣除預扣稅，算出應付金額,查下次報到日期，累計稅務居留天數,比較日班與夜班的加班費,分開試算離職補助與失業給付",
  "th-ot-calc": "th ot calc TH Overtime Pay (1.5x·3x) 泰國法定加班費倍率試算 泰国法定加班费倍率试算 Thailand 泰國 泰国 Compare weekday and holiday overtime pay. 扣除個人與家庭減免後試算所得稅,把過戶費與交易稅分攤給買賣雙方,比較平日與假日加班費,核對租約押金和房東收取的電費,依薪資與年資估算遣散費,扣除社保後，每個月能領多少,加上 VAT、扣除預扣稅，算出應付金額,查下次報到日期，累計稅務居留天數,比較日班與夜班的加班費,分開試算離職補助與失業給付",
  "th-rental-law": "th rental law TH Rental Law & Utility (Thailand) 泰國租屋押金與水電費率檢核 泰国租房押金与水电费率核查 Thailand 泰國 泰国 Check the deposit and electricity charges in a lease. 扣除個人與家庭減免後試算所得稅,把過戶費與交易稅分攤給買賣雙方,比較平日與假日加班費,核對租約押金和房東收取的電費,依薪資與年資估算遣散費,扣除社保後，每個月能領多少,加上 VAT、扣除預扣稅，算出應付金額,查下次報到日期，累計稅務居留天數,比較日班與夜班的加班費,分開試算離職補助與失業給付",
  "th-severance-pay": "th severance pay TH Severance Pay 6-Tier (Thailand) 泰國法定遣散費 6 級試算 泰国法定遣散费 6 级试算 Thailand 泰國 泰国 Estimate severance from pay and length of service. 扣除個人與家庭減免後試算所得稅,把過戶費與交易稅分攤給買賣雙方,比較平日與假日加班費,核對租約押金和房東收取的電費,依薪資與年資估算遣散費,扣除社保後，每個月能領多少,加上 VAT、扣除預扣稅，算出應付金額,查下次報到日期，累計稅務居留天數,比較日班與夜班的加班費,分開試算離職補助與失業給付",
  "th-sso-salary": "th sso salary Thailand Net Salary & SSO Calc 泰國薪資實領與社保 SSO 泰国薪资实领与社保 SSO Thailand 泰國 泰国 See monthly take-home pay after social security. 扣除個人與家庭減免後試算所得稅,把過戶費與交易稅分攤給買賣雙方,比較平日與假日加班費,核對租約押金和房東收取的電費,依薪資與年資估算遣散費,扣除社保後，每個月能領多少,加上 VAT、扣除預扣稅，算出應付金額,查下次報到日期，累計稅務居留天數,比較日班與夜班的加班費,分開試算離職補助與失業給付",
  "th-vat-wht": "th vat wht Thailand VAT 7% & WHT Invoice 泰國 VAT 7% 與預扣稅 WHT 泰国 VAT 7% 与预扣税 WHT Thailand 泰國 泰国 Calculate the invoice balance after VAT and withholding. 扣除個人與家庭減免後試算所得稅,把過戶費與交易稅分攤給買賣雙方,比較平日與假日加班費,核對租約押金和房東收取的電費,依薪資與年資估算遣散費,扣除社保後，每個月能領多少,加上 VAT、扣除預扣稅，算出應付金額,查下次報到日期，累計稅務居留天數,比較日班與夜班的加班費,分開試算離職補助與失業給付",
  "th-visa-90day": "th visa 90day TH 90-Day TM.47 & 180d Tax 泰國 90 天報到與 180 天稅務期 泰国 90 天报到与 180 天税务期 Thailand 泰國 泰国 Track reporting dates and count days for tax residency. 扣除個人與家庭減免後試算所得稅,把過戶費與交易稅分攤給買賣雙方,比較平日與假日加班費,核對租約押金和房東收取的電費,依薪資與年資估算遣散費,扣除社保後，每個月能領多少,加上 VAT、扣除預扣稅，算出應付金額,查下次報到日期，累計稅務居留天數,比較日班與夜班的加班費,分開試算離職補助與失業給付",
  "vn-ot-calc": "vn ot calc VN Overtime Pay (150-300%) 越南加班費試算 (150-300%) 越南加班费试算 (150-300%) Vietnam 越南 越南 Compare overtime pay for day and night shifts. 扣除個人與家庭減免後試算所得稅,把過戶費與交易稅分攤給買賣雙方,比較平日與假日加班費,核對租約押金和房東收取的電費,依薪資與年資估算遣散費,扣除社保後，每個月能領多少,加上 VAT、扣除預扣稅，算出應付金額,查下次報到日期，累計稅務居留天數,比較日班與夜班的加班費,分開試算離職補助與失業給付",
  "vn-severance-pay": "vn severance pay VN Severance & BHTN Calc 越南離職補助與失業金 越南离职补偿与失业金 Vietnam 越南 越南 Estimate severance and unemployment benefits separately. 扣除個人與家庭減免後試算所得稅,把過戶費與交易稅分攤給買賣雙方,比較平日與假日加班費,核對租約押金和房東收取的電費,依薪資與年資估算遣散費,扣除社保後，每個月能領多少,加上 VAT、扣除預扣稅，算出應付金額,查下次報到日期，累計稅務居留天數,比較日班與夜班的加班費,分開試算離職補助與失業給付",
  "vn-pit-refund": "vn pit refund Vietnam Annual PIT Settlement 越南年度個稅結算退補稅 越南年度个税结算退补税 Vietnam 越南 越南 Check whether annual tax settlement means a refund or a balance due. 結算全年所得稅，看看能退多少或要補多少,比對實重與材積重，檢查包裹是否超規,估算買方登記費與賣方移轉稅,比較年終獎金一次領和分月領的預扣稅,累計居留天數，查看居留證到期日,拆算含稅價，估算個體戶營業稅費",
  "vn-post-size": "vn post size VN Post Volumetric Weight (Vietnam) 越南國內快遞體積重試算 越南国内快递体积重试算 Vietnam 越南 越南 Compare parcel weight and volume against shipping limits. 結算全年所得稅，看看能退多少或要補多少,比對實重與材積重，檢查包裹是否超規,估算買方登記費與賣方移轉稅,比較年終獎金一次領和分月領的預扣稅,累計居留天數，查看居留證到期日,拆算含稅價，估算個體戶營業稅費",
  "vn-property-fee": "vn property fee VN Property Transfer Fees 越南買房登記與轉讓稅費 越南买房登记与转让税费 Vietnam 越南 越南 Estimate registration fees and the seller’s transfer tax. 結算全年所得稅，看看能退多少或要補多少,比對實重與材積重，檢查包裹是否超規,估算買方登記費與賣方移轉稅,比較年終獎金一次領和分月領的預扣稅,累計居留天數，查看居留證到期日,拆算含稅價，估算個體戶營業稅費",
  "vn-tet-bonus": "vn tet bonus VN 13th Month & Tet Bonus 越南 13 薪與年終獎金稅負 越南 13 薪与年终奖金税负 Vietnam 越南 越南 Compare withholding on a lump sum or a split bonus. 結算全年所得稅，看看能退多少或要補多少,比對實重與材積重，檢查包裹是否超規,估算買方登記費與賣方移轉稅,比較年終獎金一次領和分月領的預扣稅,累計居留天數，查看居留證到期日,拆算含稅價，估算個體戶營業稅費",
  "vn-trc-183day": "vn trc 183day VN 183-Day Tax & TRC Check 越南 183 天稅務居民與 TRC 越南 183 天税务居民与 TRC Vietnam 越南 越南 Count days of stay and check residence card expiry. 結算全年所得稅，看看能退多少或要補多少,比對實重與材積重，檢查包裹是否超規,估算買方登記費與賣方移轉稅,比較年終獎金一次領和分月領的預扣稅,累計居留天數，查看居留證到期日,拆算含稅價，估算個體戶營業稅費",
  "vn-vat-invoice": "vn vat invoice VN VAT & Household Tax (Vietnam) 越南 VAT 8%·10% 與個體戶稅 越南 VAT 8%·10% 与个体户税 Vietnam 越南 越南 Split VAT and estimate household business tax. 結算全年所得稅，看看能退多少或要補多少,比對實重與材積重，檢查包裹是否超規,估算買方登記費與賣方移轉稅,比較年終獎金一次領和分月領的預扣稅,累計居留天數，查看居留證到期日,拆算含稅價，估算個體戶營業稅費",
  "th-post-calc": "th post calc Thailand Post Rate Calc 泰國郵政運費與尺寸 泰国邮政运费与尺寸 Thailand 泰國 泰国 Compare domestic postage by service and parcel size. 依包裹尺寸與重量比較國內郵資",
  "se-bolan-amortering": "se bolan amortering Sweden Mortgage Amortization (SE) 瑞典房貸強制還本規則 (SE) 瑞典房贷强制还本规则 (SE) Sweden 瑞典 瑞典 Estimate monthly repayments from your loan-to-value ratio. 按貸款成數估算每月要還多少本金,扣除勞動市場提撥與地方稅後看實領,對照每月實領薪資與雇主總成本,扣掉 ZUS 社保與所得稅後能領多少,拆解薪資單上的地方稅與國家所得稅,依行程列出打包清單，邊勾邊算行李重量",
  "dk-lon-netto": "dk lon netto DK Net Salary & Tax (Denmark) 丹麥 AM-bidrag 與實領薪資 丹麦 AM-bidrag 与实领薪资 Denmark 丹麥 丹麦 See what remains after labour and municipal taxes. 按貸款成數估算每月要還多少本金,扣除勞動市場提撥與地方稅後看實領,對照每月實領薪資與雇主總成本,扣掉 ZUS 社保與所得稅後能領多少,拆解薪資單上的地方稅與國家所得稅,依行程列出打包清單，邊勾邊算行李重量",
  "my-epf-pcb": "my epf pcb EPF & PCB Salary (Malaysia) 馬來西亞 EPF 與 PCB 薪資實領 马来西亚 EPF 与 PCB 工资实发 Malaysia 馬來西亞 马来西亚 Compare monthly take-home pay with employer costs. 按貸款成數估算每月要還多少本金,扣除勞動市場提撥與地方稅後看實領,對照每月實領薪資與雇主總成本,扣掉 ZUS 社保與所得稅後能領多少,拆解薪資單上的地方稅與國家所得稅,依行程列出打包清單，邊勾邊算行李重量",
  "pl-pit-netto": "pl pit netto PL UoP Brutto-Netto Calc (Poland) 波蘭 UoP 薪資 PIT 實領試算（波蘭） 波兰 UoP 薪资 PIT 实领试算（波兰） Poland 波蘭 波兰 Estimate pay after ZUS contributions and income tax. 按貸款成數估算每月要還多少本金,扣除勞動市場提撥與地方稅後看實領,對照每月實領薪資與雇主總成本,扣掉 ZUS 社保與所得稅後能領多少,拆解薪資單上的地方稅與國家所得稅,依行程列出打包清單，邊勾邊算行李重量",
  "se-lone-netto": "se lone netto Sweden Net Salary & Tax 瑞典薪資實領與稅金試算 瑞典薪资实领与税金计算 Sweden 瑞典 瑞典 Break down local and national taxes on a payslip. 按貸款成數估算每月要還多少本金,扣除勞動市場提撥與地方稅後看實領,對照每月實領薪資與雇主總成本,扣掉 ZUS 社保與所得稅後能領多少,拆解薪資單上的地方稅與國家所得稅,依行程列出打包清單，邊勾邊算行李重量",
  "pack-list": "pack list PackList 行李打包清單 行李打包清单 packing travel checklist 行李 旅行 出國 打包 托運 旅行清单 Build a trip checklist and track bag weight. 按貸款成數估算每月要還多少本金,扣除勞動市場提撥與地方稅後看實領,對照每月實領薪資與雇主總成本,扣掉 ZUS 社保與所得稅後能領多少,拆解薪資單上的地方稅與國家所得稅,依行程列出打包清單，邊勾邊算行李重量",
  "rebalance-calc": "rebalance calc Portfolio Rebalancer 投資組合再平衡器 投资组合再平衡器 資產配置 投資 股票 资产配置 investment portfolio Compare buying only with buying and selling to reach target weights. 比較只買進與買賣並用，如何回到目標配置,按日別算加班費，按年資查年假,估算路稅和無理賠保費折扣,分開估算買房印花稅與賣房利得稅,依尺寸、重量和目的地估算包裹運費,從發票總額反推服務稅,用收入和現有負債推估可貸金額,試算扣除 PAYE、USC 和 PRSI 後的實領,按比例估算第 13 薪和離職補償,比較自營業採單一或累進稅率的稅額,分別估算買方印花稅與賣方利得稅,加班或假日出勤，夜班加給一起算,試算房貸月付金和 MP2 儲蓄累積額,比較兩種材積公式算出的計費重量,看看所得稅和社保如何影響實領薪資,量信封厚度，檢查適用的郵件規格,比較資本利得與 ETF 贖回的稅負,核對租金漲幅和通知期限,扣掉免稅額後估算投資帳戶稅負,試算有薪假天數和休假薪資,查解僱或退租的通知截止日,扣掉負債，估算資產要繳多少稅,查離職預告期和租屋押金限制,依尺寸和重量查國內郵資,試算扣掉累進稅與社保後的實領薪資,查看給付上限如何影響病假收入,比較兩種退休帳戶的節稅與提撥上限,轉換包裹方向，找出放得下的取件櫃,拆算含稅價，檢查是否須分帳付款,按病假類型與日數比較給付,核對離職預告期與未休年假折現,按孩子年齡試算家庭抵稅額,用月租核對租屋押金,預估創業優惠到期後的社保支出,按尺寸與重量查信件和包裹郵資,用健康指數核對房東調整後的租金,估算接案的加值稅與每季社保費,比較自己請病假和照顧病童的給付,估算租金調漲幅度與房東稅負,比較信件寄法，估算快遞郵資,把青年減稅與額外兩筆薪資算進年收入,依房屋估值和所在市鎮算每年房產稅,看看接案扣掉稅費和社保能留多少,分開算買房登記費與每年房產稅,比較離職假期結算與在職休假補貼,比較外籍專家方案與一般所得稅,入住前算清押金和預付租金,查離職與退租要提前多久通知,比較自願離職與遭資遣的結算金額,比較簡易稅制與累進課稅的稅額,賣房後有多少利得要課稅,比較實重與材積重，檢查超規附加費,比較公積金與銀行房貸方案,按薪資和出勤日數估算員工分紅,把房租分成多張支票，加總入住費用,用計費重量比較標準與快捷郵資,按房產或專業資格檢查簽證條件,拆分底薪與津貼，估算失業保費,試算加班費和累積年假天數,查房東能漲多少租金、何時前要通知,換算每日 UMA，對照各區最低工資,比較租金繳付週期，再加計仲介費,看看主動辭職會影響多少離職金,拆分底薪與住房津貼，估算社保費,換算兩種曆法，對照合約天數,試算加班收入和未休年假折現,依持股比例分算天課與企業所得稅",
  "my-ea-ot-leave": "my ea ot leave MY EA 1955 OT & Leave (Malaysia) 馬來西亞 EA 1955 加班與年假 马来西亚 EA 1955 加班与年假 Malaysia 馬來西亞 马来西亚 Estimate extra pay by day type and leave by tenure. 比較只買進與買賣並用，如何回到目標配置,按日別算加班費，按年資查年假,估算路稅和無理賠保費折扣,分開估算買房印花稅與賣房利得稅,依尺寸、重量和目的地估算包裹運費,從發票總額反推服務稅,用收入和現有負債推估可貸金額,試算扣除 PAYE、USC 和 PRSI 後的實領,按比例估算第 13 薪和離職補償,比較自營業採單一或累進稅率的稅額,分別估算買方印花稅與賣方利得稅,加班或假日出勤，夜班加給一起算,試算房貸月付金和 MP2 儲蓄累積額,比較兩種材積公式算出的計費重量,看看所得稅和社保如何影響實領薪資,量信封厚度，檢查適用的郵件規格,比較資本利得與 ETF 贖回的稅負,核對租金漲幅和通知期限,扣掉免稅額後估算投資帳戶稅負,試算有薪假天數和休假薪資,查解僱或退租的通知截止日,扣掉負債，估算資產要繳多少稅,查離職預告期和租屋押金限制,依尺寸和重量查國內郵資,試算扣掉累進稅與社保後的實領薪資,查看給付上限如何影響病假收入,比較兩種退休帳戶的節稅與提撥上限,轉換包裹方向，找出放得下的取件櫃,拆算含稅價，檢查是否須分帳付款,按病假類型與日數比較給付,核對離職預告期與未休年假折現,按孩子年齡試算家庭抵稅額,用月租核對租屋押金,預估創業優惠到期後的社保支出,按尺寸與重量查信件和包裹郵資,用健康指數核對房東調整後的租金,估算接案的加值稅與每季社保費,比較自己請病假和照顧病童的給付,估算租金調漲幅度與房東稅負,比較信件寄法，估算快遞郵資,把青年減稅與額外兩筆薪資算進年收入,依房屋估值和所在市鎮算每年房產稅,看看接案扣掉稅費和社保能留多少,分開算買房登記費與每年房產稅,比較離職假期結算與在職休假補貼,比較外籍專家方案與一般所得稅,入住前算清押金和預付租金,查離職與退租要提前多久通知,比較自願離職與遭資遣的結算金額,比較簡易稅制與累進課稅的稅額,賣房後有多少利得要課稅,比較實重與材積重，檢查超規附加費,比較公積金與銀行房貸方案,按薪資和出勤日數估算員工分紅,把房租分成多張支票，加總入住費用,用計費重量比較標準與快捷郵資,按房產或專業資格檢查簽證條件,拆分底薪與津貼，估算失業保費,試算加班費和累積年假天數,查房東能漲多少租金、何時前要通知,換算每日 UMA，對照各區最低工資,比較租金繳付週期，再加計仲介費,看看主動辭職會影響多少離職金,拆分底薪與住房津貼，估算社保費,換算兩種曆法，對照合約天數,試算加班收入和未休年假折現,依持股比例分算天課與企業所得稅",
  "my-roadtax-calc": "my roadtax calc MY Road Tax & NCD Calc (Malaysia) 馬來西亞路稅與車險 NCD 马来西亚路税与车险 NCD Malaysia 馬來西亞 马来西亚 Estimate road tax and your no-claims discount. 比較只買進與買賣並用，如何回到目標配置,按日別算加班費，按年資查年假,估算路稅和無理賠保費折扣,分開估算買房印花稅與賣房利得稅,依尺寸、重量和目的地估算包裹運費,從發票總額反推服務稅,用收入和現有負債推估可貸金額,試算扣除 PAYE、USC 和 PRSI 後的實領,按比例估算第 13 薪和離職補償,比較自營業採單一或累進稅率的稅額,分別估算買方印花稅與賣方利得稅,加班或假日出勤，夜班加給一起算,試算房貸月付金和 MP2 儲蓄累積額,比較兩種材積公式算出的計費重量,看看所得稅和社保如何影響實領薪資,量信封厚度，檢查適用的郵件規格,比較資本利得與 ETF 贖回的稅負,核對租金漲幅和通知期限,扣掉免稅額後估算投資帳戶稅負,試算有薪假天數和休假薪資,查解僱或退租的通知截止日,扣掉負債，估算資產要繳多少稅,查離職預告期和租屋押金限制,依尺寸和重量查國內郵資,試算扣掉累進稅與社保後的實領薪資,查看給付上限如何影響病假收入,比較兩種退休帳戶的節稅與提撥上限,轉換包裹方向，找出放得下的取件櫃,拆算含稅價，檢查是否須分帳付款,按病假類型與日數比較給付,核對離職預告期與未休年假折現,按孩子年齡試算家庭抵稅額,用月租核對租屋押金,預估創業優惠到期後的社保支出,按尺寸與重量查信件和包裹郵資,用健康指數核對房東調整後的租金,估算接案的加值稅與每季社保費,比較自己請病假和照顧病童的給付,估算租金調漲幅度與房東稅負,比較信件寄法，估算快遞郵資,把青年減稅與額外兩筆薪資算進年收入,依房屋估值和所在市鎮算每年房產稅,看看接案扣掉稅費和社保能留多少,分開算買房登記費與每年房產稅,比較離職假期結算與在職休假補貼,比較外籍專家方案與一般所得稅,入住前算清押金和預付租金,查離職與退租要提前多久通知,比較自願離職與遭資遣的結算金額,比較簡易稅制與累進課稅的稅額,賣房後有多少利得要課稅,比較實重與材積重，檢查超規附加費,比較公積金與銀行房貸方案,按薪資和出勤日數估算員工分紅,把房租分成多張支票，加總入住費用,用計費重量比較標準與快捷郵資,按房產或專業資格檢查簽證條件,拆分底薪與津貼，估算失業保費,試算加班費和累積年假天數,查房東能漲多少租金、何時前要通知,換算每日 UMA，對照各區最低工資,比較租金繳付週期，再加計仲介費,看看主動辭職會影響多少離職金,拆分底薪與住房津貼，估算社保費,換算兩種曆法，對照合約天數,試算加班收入和未休年假折現,依持股比例分算天課與企業所得稅",
  "my-stamp-rpgt": "my stamp rpgt MY Stamp Duty & RPGT (Malaysia) 馬來西亞買房印花稅與 RPGT 马来西亚买房印花税与 RPGT Malaysia 馬來西亞 马来西亚 Split purchase stamp duty from tax on resale gains. 比較只買進與買賣並用，如何回到目標配置,按日別算加班費，按年資查年假,估算路稅和無理賠保費折扣,分開估算買房印花稅與賣房利得稅,依尺寸、重量和目的地估算包裹運費,從發票總額反推服務稅,用收入和現有負債推估可貸金額,試算扣除 PAYE、USC 和 PRSI 後的實領,按比例估算第 13 薪和離職補償,比較自營業採單一或累進稅率的稅額,分別估算買方印花稅與賣方利得稅,加班或假日出勤，夜班加給一起算,試算房貸月付金和 MP2 儲蓄累積額,比較兩種材積公式算出的計費重量,看看所得稅和社保如何影響實領薪資,量信封厚度，檢查適用的郵件規格,比較資本利得與 ETF 贖回的稅負,核對租金漲幅和通知期限,扣掉免稅額後估算投資帳戶稅負,試算有薪假天數和休假薪資,查解僱或退租的通知截止日,扣掉負債，估算資產要繳多少稅,查離職預告期和租屋押金限制,依尺寸和重量查國內郵資,試算扣掉累進稅與社保後的實領薪資,查看給付上限如何影響病假收入,比較兩種退休帳戶的節稅與提撥上限,轉換包裹方向，找出放得下的取件櫃,拆算含稅價，檢查是否須分帳付款,按病假類型與日數比較給付,核對離職預告期與未休年假折現,按孩子年齡試算家庭抵稅額,用月租核對租屋押金,預估創業優惠到期後的社保支出,按尺寸與重量查信件和包裹郵資,用健康指數核對房東調整後的租金,估算接案的加值稅與每季社保費,比較自己請病假和照顧病童的給付,估算租金調漲幅度與房東稅負,比較信件寄法，估算快遞郵資,把青年減稅與額外兩筆薪資算進年收入,依房屋估值和所在市鎮算每年房產稅,看看接案扣掉稅費和社保能留多少,分開算買房登記費與每年房產稅,比較離職假期結算與在職休假補貼,比較外籍專家方案與一般所得稅,入住前算清押金和預付租金,查離職與退租要提前多久通知,比較自願離職與遭資遣的結算金額,比較簡易稅制與累進課稅的稅額,賣房後有多少利得要課稅,比較實重與材積重，檢查超規附加費,比較公積金與銀行房貸方案,按薪資和出勤日數估算員工分紅,把房租分成多張支票，加總入住費用,用計費重量比較標準與快捷郵資,按房產或專業資格檢查簽證條件,拆分底薪與津貼，估算失業保費,試算加班費和累積年假天數,查房東能漲多少租金、何時前要通知,換算每日 UMA，對照各區最低工資,比較租金繳付週期，再加計仲介費,看看主動辭職會影響多少離職金,拆分底薪與住房津貼，估算社保費,換算兩種曆法，對照合約天數,試算加班收入和未休年假折現,依持股比例分算天課與企業所得稅",
  "my-poslaju-size": "my poslaju size Pos Laju Size & Vol Calc (MY) 馬來西亞 Pos Laju 尺寸運費 马来西亚 Pos Laju 体积运费 Malaysia 馬來西亞 马来西亚 Check parcel costs by size, weight and destination. 比較只買進與買賣並用，如何回到目標配置,按日別算加班費，按年資查年假,估算路稅和無理賠保費折扣,分開估算買房印花稅與賣房利得稅,依尺寸、重量和目的地估算包裹運費,從發票總額反推服務稅,用收入和現有負債推估可貸金額,試算扣除 PAYE、USC 和 PRSI 後的實領,按比例估算第 13 薪和離職補償,比較自營業採單一或累進稅率的稅額,分別估算買方印花稅與賣方利得稅,加班或假日出勤，夜班加給一起算,試算房貸月付金和 MP2 儲蓄累積額,比較兩種材積公式算出的計費重量,看看所得稅和社保如何影響實領薪資,量信封厚度，檢查適用的郵件規格,比較資本利得與 ETF 贖回的稅負,核對租金漲幅和通知期限,扣掉免稅額後估算投資帳戶稅負,試算有薪假天數和休假薪資,查解僱或退租的通知截止日,扣掉負債，估算資產要繳多少稅,查離職預告期和租屋押金限制,依尺寸和重量查國內郵資,試算扣掉累進稅與社保後的實領薪資,查看給付上限如何影響病假收入,比較兩種退休帳戶的節稅與提撥上限,轉換包裹方向，找出放得下的取件櫃,拆算含稅價，檢查是否須分帳付款,按病假類型與日數比較給付,核對離職預告期與未休年假折現,按孩子年齡試算家庭抵稅額,用月租核對租屋押金,預估創業優惠到期後的社保支出,按尺寸與重量查信件和包裹郵資,用健康指數核對房東調整後的租金,估算接案的加值稅與每季社保費,比較自己請病假和照顧病童的給付,估算租金調漲幅度與房東稅負,比較信件寄法，估算快遞郵資,把青年減稅與額外兩筆薪資算進年收入,依房屋估值和所在市鎮算每年房產稅,看看接案扣掉稅費和社保能留多少,分開算買房登記費與每年房產稅,比較離職假期結算與在職休假補貼,比較外籍專家方案與一般所得稅,入住前算清押金和預付租金,查離職與退租要提前多久通知,比較自願離職與遭資遣的結算金額,比較簡易稅制與累進課稅的稅額,賣房後有多少利得要課稅,比較實重與材積重，檢查超規附加費,比較公積金與銀行房貸方案,按薪資和出勤日數估算員工分紅,把房租分成多張支票，加總入住費用,用計費重量比較標準與快捷郵資,按房產或專業資格檢查簽證條件,拆分底薪與津貼，估算失業保費,試算加班費和累積年假天數,查房東能漲多少租金、何時前要通知,換算每日 UMA，對照各區最低工資,比較租金繳付週期，再加計仲介費,看看主動辭職會影響多少離職金,拆分底薪與住房津貼，估算社保費,換算兩種曆法，對照合約天數,試算加班收入和未休年假折現,依持股比例分算天課與企業所得稅",
  "my-sst-invoice": "my sst invoice MY SST 8% & 6% Invoice (Malaysia) 馬來西亞 SST 8%·6% 發票拆算 马来西亚 SST 8%·6% 发票拆算 Malaysia 馬來西亞 马来西亚 Split the service tax from an invoice total. 比較只買進與買賣並用，如何回到目標配置,按日別算加班費，按年資查年假,估算路稅和無理賠保費折扣,分開估算買房印花稅與賣房利得稅,依尺寸、重量和目的地估算包裹運費,從發票總額反推服務稅,用收入和現有負債推估可貸金額,試算扣除 PAYE、USC 和 PRSI 後的實領,按比例估算第 13 薪和離職補償,比較自營業採單一或累進稅率的稅額,分別估算買方印花稅與賣方利得稅,加班或假日出勤，夜班加給一起算,試算房貸月付金和 MP2 儲蓄累積額,比較兩種材積公式算出的計費重量,看看所得稅和社保如何影響實領薪資,量信封厚度，檢查適用的郵件規格,比較資本利得與 ETF 贖回的稅負,核對租金漲幅和通知期限,扣掉免稅額後估算投資帳戶稅負,試算有薪假天數和休假薪資,查解僱或退租的通知截止日,扣掉負債，估算資產要繳多少稅,查離職預告期和租屋押金限制,依尺寸和重量查國內郵資,試算扣掉累進稅與社保後的實領薪資,查看給付上限如何影響病假收入,比較兩種退休帳戶的節稅與提撥上限,轉換包裹方向，找出放得下的取件櫃,拆算含稅價，檢查是否須分帳付款,按病假類型與日數比較給付,核對離職預告期與未休年假折現,按孩子年齡試算家庭抵稅額,用月租核對租屋押金,預估創業優惠到期後的社保支出,按尺寸與重量查信件和包裹郵資,用健康指數核對房東調整後的租金,估算接案的加值稅與每季社保費,比較自己請病假和照顧病童的給付,估算租金調漲幅度與房東稅負,比較信件寄法，估算快遞郵資,把青年減稅與額外兩筆薪資算進年收入,依房屋估值和所在市鎮算每年房產稅,看看接案扣掉稅費和社保能留多少,分開算買房登記費與每年房產稅,比較離職假期結算與在職休假補貼,比較外籍專家方案與一般所得稅,入住前算清押金和預付租金,查離職與退租要提前多久通知,比較自願離職與遭資遣的結算金額,比較簡易稅制與累進課稅的稅額,賣房後有多少利得要課稅,比較實重與材積重，檢查超規附加費,比較公積金與銀行房貸方案,按薪資和出勤日數估算員工分紅,把房租分成多張支票，加總入住費用,用計費重量比較標準與快捷郵資,按房產或專業資格檢查簽證條件,拆分底薪與津貼，估算失業保費,試算加班費和累積年假天數,查房東能漲多少租金、何時前要通知,換算每日 UMA，對照各區最低工資,比較租金繳付週期，再加計仲介費,看看主動辭職會影響多少離職金,拆分底薪與住房津貼，估算社保費,換算兩種曆法，對照合約天數,試算加班收入和未休年假折現,依持股比例分算天課與企業所得稅",
  "my-dsr-loan": "my dsr loan MY Mortgage DSR & Limit (Malaysia) 馬來西亞房貸 DSR 與額度 马来西亚房贷 DSR 与额度 Malaysia 馬來西亞 马来西亚 Estimate a mortgage limit from income and existing debt. 比較只買進與買賣並用，如何回到目標配置,按日別算加班費，按年資查年假,估算路稅和無理賠保費折扣,分開估算買房印花稅與賣房利得稅,依尺寸、重量和目的地估算包裹運費,從發票總額反推服務稅,用收入和現有負債推估可貸金額,試算扣除 PAYE、USC 和 PRSI 後的實領,按比例估算第 13 薪和離職補償,比較自營業採單一或累進稅率的稅額,分別估算買方印花稅與賣方利得稅,加班或假日出勤，夜班加給一起算,試算房貸月付金和 MP2 儲蓄累積額,比較兩種材積公式算出的計費重量,看看所得稅和社保如何影響實領薪資,量信封厚度，檢查適用的郵件規格,比較資本利得與 ETF 贖回的稅負,核對租金漲幅和通知期限,扣掉免稅額後估算投資帳戶稅負,試算有薪假天數和休假薪資,查解僱或退租的通知截止日,扣掉負債，估算資產要繳多少稅,查離職預告期和租屋押金限制,依尺寸和重量查國內郵資,試算扣掉累進稅與社保後的實領薪資,查看給付上限如何影響病假收入,比較兩種退休帳戶的節稅與提撥上限,轉換包裹方向，找出放得下的取件櫃,拆算含稅價，檢查是否須分帳付款,按病假類型與日數比較給付,核對離職預告期與未休年假折現,按孩子年齡試算家庭抵稅額,用月租核對租屋押金,預估創業優惠到期後的社保支出,按尺寸與重量查信件和包裹郵資,用健康指數核對房東調整後的租金,估算接案的加值稅與每季社保費,比較自己請病假和照顧病童的給付,估算租金調漲幅度與房東稅負,比較信件寄法，估算快遞郵資,把青年減稅與額外兩筆薪資算進年收入,依房屋估值和所在市鎮算每年房產稅,看看接案扣掉稅費和社保能留多少,分開算買房登記費與每年房產稅,比較離職假期結算與在職休假補貼,比較外籍專家方案與一般所得稅,入住前算清押金和預付租金,查離職與退租要提前多久通知,比較自願離職與遭資遣的結算金額,比較簡易稅制與累進課稅的稅額,賣房後有多少利得要課稅,比較實重與材積重，檢查超規附加費,比較公積金與銀行房貸方案,按薪資和出勤日數估算員工分紅,把房租分成多張支票，加總入住費用,用計費重量比較標準與快捷郵資,按房產或專業資格檢查簽證條件,拆分底薪與津貼，估算失業保費,試算加班費和累積年假天數,查房東能漲多少租金、何時前要通知,換算每日 UMA，對照各區最低工資,比較租金繳付週期，再加計仲介費,看看主動辭職會影響多少離職金,拆分底薪與住房津貼，估算社保費,換算兩種曆法，對照合約天數,試算加班收入和未休年假折現,依持股比例分算天課與企業所得稅",
  "ie-paye-usc": "ie paye usc IE PAYE, USC & PRSI Calc 愛爾蘭 PAYE 與 USC 實領計算機 爱尔兰 PAYE 与 USC 实发计算器 Ireland 愛爾蘭 爱尔兰 See take-home pay after PAYE, USC and PRSI. 比較只買進與買賣並用，如何回到目標配置,按日別算加班費，按年資查年假,估算路稅和無理賠保費折扣,分開估算買房印花稅與賣房利得稅,依尺寸、重量和目的地估算包裹運費,從發票總額反推服務稅,用收入和現有負債推估可貸金額,試算扣除 PAYE、USC 和 PRSI 後的實領,按比例估算第 13 薪和離職補償,比較自營業採單一或累進稅率的稅額,分別估算買方印花稅與賣方利得稅,加班或假日出勤，夜班加給一起算,試算房貸月付金和 MP2 儲蓄累積額,比較兩種材積公式算出的計費重量,看看所得稅和社保如何影響實領薪資,量信封厚度，檢查適用的郵件規格,比較資本利得與 ETF 贖回的稅負,核對租金漲幅和通知期限,扣掉免稅額後估算投資帳戶稅負,試算有薪假天數和休假薪資,查解僱或退租的通知截止日,扣掉負債，估算資產要繳多少稅,查離職預告期和租屋押金限制,依尺寸和重量查國內郵資,試算扣掉累進稅與社保後的實領薪資,查看給付上限如何影響病假收入,比較兩種退休帳戶的節稅與提撥上限,轉換包裹方向，找出放得下的取件櫃,拆算含稅價，檢查是否須分帳付款,按病假類型與日數比較給付,核對離職預告期與未休年假折現,按孩子年齡試算家庭抵稅額,用月租核對租屋押金,預估創業優惠到期後的社保支出,按尺寸與重量查信件和包裹郵資,用健康指數核對房東調整後的租金,估算接案的加值稅與每季社保費,比較自己請病假和照顧病童的給付,估算租金調漲幅度與房東稅負,比較信件寄法，估算快遞郵資,把青年減稅與額外兩筆薪資算進年收入,依房屋估值和所在市鎮算每年房產稅,看看接案扣掉稅費和社保能留多少,分開算買房登記費與每年房產稅,比較離職假期結算與在職休假補貼,比較外籍專家方案與一般所得稅,入住前算清押金和預付租金,查離職與退租要提前多久通知,比較自願離職與遭資遣的結算金額,比較簡易稅制與累進課稅的稅額,賣房後有多少利得要課稅,比較實重與材積重，檢查超規附加費,比較公積金與銀行房貸方案,按薪資和出勤日數估算員工分紅,把房租分成多張支票，加總入住費用,用計費重量比較標準與快捷郵資,按房產或專業資格檢查簽證條件,拆分底薪與津貼，估算失業保費,試算加班費和累積年假天數,查房東能漲多少租金、何時前要通知,換算每日 UMA，對照各區最低工資,比較租金繳付週期，再加計仲介費,看看主動辭職會影響多少離職金,拆分底薪與住房津貼，估算社保費,換算兩種曆法，對照合約天數,試算加班收入和未休年假折現,依持股比例分算天課與企業所得稅",
  "ph-13th-separation": "ph 13th separation PH 13th Month & Separation (Philippines) 菲律賓 13 薪與離職補償 菲律宾 13 薪与离职补偿 Philippines 菲律賓 菲律宾 Estimate the prorated bonus and payment on leaving. 比較只買進與買賣並用，如何回到目標配置,按日別算加班費，按年資查年假,估算路稅和無理賠保費折扣,分開估算買房印花稅與賣房利得稅,依尺寸、重量和目的地估算包裹運費,從發票總額反推服務稅,用收入和現有負債推估可貸金額,試算扣除 PAYE、USC 和 PRSI 後的實領,按比例估算第 13 薪和離職補償,比較自營業採單一或累進稅率的稅額,分別估算買方印花稅與賣方利得稅,加班或假日出勤，夜班加給一起算,試算房貸月付金和 MP2 儲蓄累積額,比較兩種材積公式算出的計費重量,看看所得稅和社保如何影響實領薪資,量信封厚度，檢查適用的郵件規格,比較資本利得與 ETF 贖回的稅負,核對租金漲幅和通知期限,扣掉免稅額後估算投資帳戶稅負,試算有薪假天數和休假薪資,查解僱或退租的通知截止日,扣掉負債，估算資產要繳多少稅,查離職預告期和租屋押金限制,依尺寸和重量查國內郵資,試算扣掉累進稅與社保後的實領薪資,查看給付上限如何影響病假收入,比較兩種退休帳戶的節稅與提撥上限,轉換包裹方向，找出放得下的取件櫃,拆算含稅價，檢查是否須分帳付款,按病假類型與日數比較給付,核對離職預告期與未休年假折現,按孩子年齡試算家庭抵稅額,用月租核對租屋押金,預估創業優惠到期後的社保支出,按尺寸與重量查信件和包裹郵資,用健康指數核對房東調整後的租金,估算接案的加值稅與每季社保費,比較自己請病假和照顧病童的給付,估算租金調漲幅度與房東稅負,比較信件寄法，估算快遞郵資,把青年減稅與額外兩筆薪資算進年收入,依房屋估值和所在市鎮算每年房產稅,看看接案扣掉稅費和社保能留多少,分開算買房登記費與每年房產稅,比較離職假期結算與在職休假補貼,比較外籍專家方案與一般所得稅,入住前算清押金和預付租金,查離職與退租要提前多久通知,比較自願離職與遭資遣的結算金額,比較簡易稅制與累進課稅的稅額,賣房後有多少利得要課稅,比較實重與材積重，檢查超規附加費,比較公積金與銀行房貸方案,按薪資和出勤日數估算員工分紅,把房租分成多張支票，加總入住費用,用計費重量比較標準與快捷郵資,按房產或專業資格檢查簽證條件,拆分底薪與津貼，估算失業保費,試算加班費和累積年假天數,查房東能漲多少租金、何時前要通知,換算每日 UMA，對照各區最低工資,比較租金繳付週期，再加計仲介費,看看主動辭職會影響多少離職金,拆分底薪與住房津貼，估算社保費,換算兩種曆法，對照合約天數,試算加班收入和未休年假折現,依持股比例分算天課與企業所得稅",
  "ph-bir-8pct": "ph bir 8pct PH BIR 8% vs Graduated Tax 菲律賓 BIR 8% 平稅比較 菲律宾 BIR 8% 平税对比 Philippines 菲律賓 菲律宾 Compare flat and graduated tax for self-employment. 比較只買進與買賣並用，如何回到目標配置,按日別算加班費，按年資查年假,估算路稅和無理賠保費折扣,分開估算買房印花稅與賣房利得稅,依尺寸、重量和目的地估算包裹運費,從發票總額反推服務稅,用收入和現有負債推估可貸金額,試算扣除 PAYE、USC 和 PRSI 後的實領,按比例估算第 13 薪和離職補償,比較自營業採單一或累進稅率的稅額,分別估算買方印花稅與賣方利得稅,加班或假日出勤，夜班加給一起算,試算房貸月付金和 MP2 儲蓄累積額,比較兩種材積公式算出的計費重量,看看所得稅和社保如何影響實領薪資,量信封厚度，檢查適用的郵件規格,比較資本利得與 ETF 贖回的稅負,核對租金漲幅和通知期限,扣掉免稅額後估算投資帳戶稅負,試算有薪假天數和休假薪資,查解僱或退租的通知截止日,扣掉負債，估算資產要繳多少稅,查離職預告期和租屋押金限制,依尺寸和重量查國內郵資,試算扣掉累進稅與社保後的實領薪資,查看給付上限如何影響病假收入,比較兩種退休帳戶的節稅與提撥上限,轉換包裹方向，找出放得下的取件櫃,拆算含稅價，檢查是否須分帳付款,按病假類型與日數比較給付,核對離職預告期與未休年假折現,按孩子年齡試算家庭抵稅額,用月租核對租屋押金,預估創業優惠到期後的社保支出,按尺寸與重量查信件和包裹郵資,用健康指數核對房東調整後的租金,估算接案的加值稅與每季社保費,比較自己請病假和照顧病童的給付,估算租金調漲幅度與房東稅負,比較信件寄法，估算快遞郵資,把青年減稅與額外兩筆薪資算進年收入,依房屋估值和所在市鎮算每年房產稅,看看接案扣掉稅費和社保能留多少,分開算買房登記費與每年房產稅,比較離職假期結算與在職休假補貼,比較外籍專家方案與一般所得稅,入住前算清押金和預付租金,查離職與退租要提前多久通知,比較自願離職與遭資遣的結算金額,比較簡易稅制與累進課稅的稅額,賣房後有多少利得要課稅,比較實重與材積重，檢查超規附加費,比較公積金與銀行房貸方案,按薪資和出勤日數估算員工分紅,把房租分成多張支票，加總入住費用,用計費重量比較標準與快捷郵資,按房產或專業資格檢查簽證條件,拆分底薪與津貼，估算失業保費,試算加班費和累積年假天數,查房東能漲多少租金、何時前要通知,換算每日 UMA，對照各區最低工資,比較租金繳付週期，再加計仲介費,看看主動辭職會影響多少離職金,拆分底薪與住房津貼，估算社保費,換算兩種曆法，對照合約天數,試算加班收入和未休年假折現,依持股比例分算天課與企業所得稅",
  "ph-cgt-dst": "ph cgt dst PH Property CGT & DST 菲律賓買賣房 CGT 與 DST 菲律宾买卖房 CGT 与 DST Philippines 菲律賓 菲律宾 Compare the buyer’s stamp duty and the seller’s tax. 比較只買進與買賣並用，如何回到目標配置,按日別算加班費，按年資查年假,估算路稅和無理賠保費折扣,分開估算買房印花稅與賣房利得稅,依尺寸、重量和目的地估算包裹運費,從發票總額反推服務稅,用收入和現有負債推估可貸金額,試算扣除 PAYE、USC 和 PRSI 後的實領,按比例估算第 13 薪和離職補償,比較自營業採單一或累進稅率的稅額,分別估算買方印花稅與賣方利得稅,加班或假日出勤，夜班加給一起算,試算房貸月付金和 MP2 儲蓄累積額,比較兩種材積公式算出的計費重量,看看所得稅和社保如何影響實領薪資,量信封厚度，檢查適用的郵件規格,比較資本利得與 ETF 贖回的稅負,核對租金漲幅和通知期限,扣掉免稅額後估算投資帳戶稅負,試算有薪假天數和休假薪資,查解僱或退租的通知截止日,扣掉負債，估算資產要繳多少稅,查離職預告期和租屋押金限制,依尺寸和重量查國內郵資,試算扣掉累進稅與社保後的實領薪資,查看給付上限如何影響病假收入,比較兩種退休帳戶的節稅與提撥上限,轉換包裹方向，找出放得下的取件櫃,拆算含稅價，檢查是否須分帳付款,按病假類型與日數比較給付,核對離職預告期與未休年假折現,按孩子年齡試算家庭抵稅額,用月租核對租屋押金,預估創業優惠到期後的社保支出,按尺寸與重量查信件和包裹郵資,用健康指數核對房東調整後的租金,估算接案的加值稅與每季社保費,比較自己請病假和照顧病童的給付,估算租金調漲幅度與房東稅負,比較信件寄法，估算快遞郵資,把青年減稅與額外兩筆薪資算進年收入,依房屋估值和所在市鎮算每年房產稅,看看接案扣掉稅費和社保能留多少,分開算買房登記費與每年房產稅,比較離職假期結算與在職休假補貼,比較外籍專家方案與一般所得稅,入住前算清押金和預付租金,查離職與退租要提前多久通知,比較自願離職與遭資遣的結算金額,比較簡易稅制與累進課稅的稅額,賣房後有多少利得要課稅,比較實重與材積重，檢查超規附加費,比較公積金與銀行房貸方案,按薪資和出勤日數估算員工分紅,把房租分成多張支票，加總入住費用,用計費重量比較標準與快捷郵資,按房產或專業資格檢查簽證條件,拆分底薪與津貼，估算失業保費,試算加班費和累積年假天數,查房東能漲多少租金、何時前要通知,換算每日 UMA，對照各區最低工資,比較租金繳付週期，再加計仲介費,看看主動辭職會影響多少離職金,拆分底薪與住房津貼，估算社保費,換算兩種曆法，對照合約天數,試算加班收入和未休年假折現,依持股比例分算天課與企業所得稅",
  "ph-ot-nightdiff": "ph ot nightdiff PH Overtime & Holiday Pay (Philippines) 菲律賓加班與假日薪資試算（PH） 菲律宾加班与假日薪资计算（PH） Philippines 菲律賓 菲律宾 Add night premiums to overtime and holiday pay. 比較只買進與買賣並用，如何回到目標配置,按日別算加班費，按年資查年假,估算路稅和無理賠保費折扣,分開估算買房印花稅與賣房利得稅,依尺寸、重量和目的地估算包裹運費,從發票總額反推服務稅,用收入和現有負債推估可貸金額,試算扣除 PAYE、USC 和 PRSI 後的實領,按比例估算第 13 薪和離職補償,比較自營業採單一或累進稅率的稅額,分別估算買方印花稅與賣方利得稅,加班或假日出勤，夜班加給一起算,試算房貸月付金和 MP2 儲蓄累積額,比較兩種材積公式算出的計費重量,看看所得稅和社保如何影響實領薪資,量信封厚度，檢查適用的郵件規格,比較資本利得與 ETF 贖回的稅負,核對租金漲幅和通知期限,扣掉免稅額後估算投資帳戶稅負,試算有薪假天數和休假薪資,查解僱或退租的通知截止日,扣掉負債，估算資產要繳多少稅,查離職預告期和租屋押金限制,依尺寸和重量查國內郵資,試算扣掉累進稅與社保後的實領薪資,查看給付上限如何影響病假收入,比較兩種退休帳戶的節稅與提撥上限,轉換包裹方向，找出放得下的取件櫃,拆算含稅價，檢查是否須分帳付款,按病假類型與日數比較給付,核對離職預告期與未休年假折現,按孩子年齡試算家庭抵稅額,用月租核對租屋押金,預估創業優惠到期後的社保支出,按尺寸與重量查信件和包裹郵資,用健康指數核對房東調整後的租金,估算接案的加值稅與每季社保費,比較自己請病假和照顧病童的給付,估算租金調漲幅度與房東稅負,比較信件寄法，估算快遞郵資,把青年減稅與額外兩筆薪資算進年收入,依房屋估值和所在市鎮算每年房產稅,看看接案扣掉稅費和社保能留多少,分開算買房登記費與每年房產稅,比較離職假期結算與在職休假補貼,比較外籍專家方案與一般所得稅,入住前算清押金和預付租金,查離職與退租要提前多久通知,比較自願離職與遭資遣的結算金額,比較簡易稅制與累進課稅的稅額,賣房後有多少利得要課稅,比較實重與材積重，檢查超規附加費,比較公積金與銀行房貸方案,按薪資和出勤日數估算員工分紅,把房租分成多張支票，加總入住費用,用計費重量比較標準與快捷郵資,按房產或專業資格檢查簽證條件,拆分底薪與津貼，估算失業保費,試算加班費和累積年假天數,查房東能漲多少租金、何時前要通知,換算每日 UMA，對照各區最低工資,比較租金繳付週期，再加計仲介費,看看主動辭職會影響多少離職金,拆分底薪與住房津貼，估算社保費,換算兩種曆法，對照合約天數,試算加班收入和未休年假折現,依持股比例分算天課與企業所得稅",
  "ph-pagibig-loan": "ph pagibig loan PH Pag-IBIG Loan & MP2 (Philippines) 菲律賓 Pag-IBIG 房貸與 MP2 菲律宾 Pag-IBIG 房贷与 MP2 Philippines 菲律賓 菲律宾 Estimate housing payments and MP2 savings. 比較只買進與買賣並用，如何回到目標配置,按日別算加班費，按年資查年假,估算路稅和無理賠保費折扣,分開估算買房印花稅與賣房利得稅,依尺寸、重量和目的地估算包裹運費,從發票總額反推服務稅,用收入和現有負債推估可貸金額,試算扣除 PAYE、USC 和 PRSI 後的實領,按比例估算第 13 薪和離職補償,比較自營業採單一或累進稅率的稅額,分別估算買方印花稅與賣方利得稅,加班或假日出勤，夜班加給一起算,試算房貸月付金和 MP2 儲蓄累積額,比較兩種材積公式算出的計費重量,看看所得稅和社保如何影響實領薪資,量信封厚度，檢查適用的郵件規格,比較資本利得與 ETF 贖回的稅負,核對租金漲幅和通知期限,扣掉免稅額後估算投資帳戶稅負,試算有薪假天數和休假薪資,查解僱或退租的通知截止日,扣掉負債，估算資產要繳多少稅,查離職預告期和租屋押金限制,依尺寸和重量查國內郵資,試算扣掉累進稅與社保後的實領薪資,查看給付上限如何影響病假收入,比較兩種退休帳戶的節稅與提撥上限,轉換包裹方向，找出放得下的取件櫃,拆算含稅價，檢查是否須分帳付款,按病假類型與日數比較給付,核對離職預告期與未休年假折現,按孩子年齡試算家庭抵稅額,用月租核對租屋押金,預估創業優惠到期後的社保支出,按尺寸與重量查信件和包裹郵資,用健康指數核對房東調整後的租金,估算接案的加值稅與每季社保費,比較自己請病假和照顧病童的給付,估算租金調漲幅度與房東稅負,比較信件寄法，估算快遞郵資,把青年減稅與額外兩筆薪資算進年收入,依房屋估值和所在市鎮算每年房產稅,看看接案扣掉稅費和社保能留多少,分開算買房登記費與每年房產稅,比較離職假期結算與在職休假補貼,比較外籍專家方案與一般所得稅,入住前算清押金和預付租金,查離職與退租要提前多久通知,比較自願離職與遭資遣的結算金額,比較簡易稅制與累進課稅的稅額,賣房後有多少利得要課稅,比較實重與材積重，檢查超規附加費,比較公積金與銀行房貸方案,按薪資和出勤日數估算員工分紅,把房租分成多張支票，加總入住費用,用計費重量比較標準與快捷郵資,按房產或專業資格檢查簽證條件,拆分底薪與津貼，估算失業保費,試算加班費和累積年假天數,查房東能漲多少租金、何時前要通知,換算每日 UMA，對照各區最低工資,比較租金繳付週期，再加計仲介費,看看主動辭職會影響多少離職金,拆分底薪與住房津貼，估算社保費,換算兩種曆法，對照合約天數,試算加班收入和未休年假折現,依持股比例分算天課與企業所得稅",
  "ph-post-size": "ph post size PH Parcel Vol Weight & Pouch Calc (Philippines) 菲律賓國內包裹體積重試算（PH） 菲律宾国内包裹体积重计算（PH） Philippines 菲律賓 菲律宾 Check how two volume formulas change billable weight. 比較只買進與買賣並用，如何回到目標配置,按日別算加班費，按年資查年假,估算路稅和無理賠保費折扣,分開估算買房印花稅與賣房利得稅,依尺寸、重量和目的地估算包裹運費,從發票總額反推服務稅,用收入和現有負債推估可貸金額,試算扣除 PAYE、USC 和 PRSI 後的實領,按比例估算第 13 薪和離職補償,比較自營業採單一或累進稅率的稅額,分別估算買方印花稅與賣方利得稅,加班或假日出勤，夜班加給一起算,試算房貸月付金和 MP2 儲蓄累積額,比較兩種材積公式算出的計費重量,看看所得稅和社保如何影響實領薪資,量信封厚度，檢查適用的郵件規格,比較資本利得與 ETF 贖回的稅負,核對租金漲幅和通知期限,扣掉免稅額後估算投資帳戶稅負,試算有薪假天數和休假薪資,查解僱或退租的通知截止日,扣掉負債，估算資產要繳多少稅,查離職預告期和租屋押金限制,依尺寸和重量查國內郵資,試算扣掉累進稅與社保後的實領薪資,查看給付上限如何影響病假收入,比較兩種退休帳戶的節稅與提撥上限,轉換包裹方向，找出放得下的取件櫃,拆算含稅價，檢查是否須分帳付款,按病假類型與日數比較給付,核對離職預告期與未休年假折現,按孩子年齡試算家庭抵稅額,用月租核對租屋押金,預估創業優惠到期後的社保支出,按尺寸與重量查信件和包裹郵資,用健康指數核對房東調整後的租金,估算接案的加值稅與每季社保費,比較自己請病假和照顧病童的給付,估算租金調漲幅度與房東稅負,比較信件寄法，估算快遞郵資,把青年減稅與額外兩筆薪資算進年收入,依房屋估值和所在市鎮算每年房產稅,看看接案扣掉稅費和社保能留多少,分開算買房登記費與每年房產稅,比較離職假期結算與在職休假補貼,比較外籍專家方案與一般所得稅,入住前算清押金和預付租金,查離職與退租要提前多久通知,比較自願離職與遭資遣的結算金額,比較簡易稅制與累進課稅的稅額,賣房後有多少利得要課稅,比較實重與材積重，檢查超規附加費,比較公積金與銀行房貸方案,按薪資和出勤日數估算員工分紅,把房租分成多張支票，加總入住費用,用計費重量比較標準與快捷郵資,按房產或專業資格檢查簽證條件,拆分底薪與津貼，估算失業保費,試算加班費和累積年假天數,查房東能漲多少租金、何時前要通知,換算每日 UMA，對照各區最低工資,比較租金繳付週期，再加計仲介費,看看主動辭職會影響多少離職金,拆分底薪與住房津貼，估算社保費,換算兩種曆法，對照合約天數,試算加班收入和未休年假折現,依持股比例分算天課與企業所得稅",
  "ph-train-net": "ph train net PH TRAIN Net Salary Calc (Philippines) 菲律賓 TRAIN 稅與實領薪資 菲律宾 TRAIN 税与实领工资 Philippines 菲律賓 菲律宾 See how income tax and social contributions affect pay. 比較只買進與買賣並用，如何回到目標配置,按日別算加班費，按年資查年假,估算路稅和無理賠保費折扣,分開估算買房印花稅與賣房利得稅,依尺寸、重量和目的地估算包裹運費,從發票總額反推服務稅,用收入和現有負債推估可貸金額,試算扣除 PAYE、USC 和 PRSI 後的實領,按比例估算第 13 薪和離職補償,比較自營業採單一或累進稅率的稅額,分別估算買方印花稅與賣方利得稅,加班或假日出勤，夜班加給一起算,試算房貸月付金和 MP2 儲蓄累積額,比較兩種材積公式算出的計費重量,看看所得稅和社保如何影響實領薪資,量信封厚度，檢查適用的郵件規格,比較資本利得與 ETF 贖回的稅負,核對租金漲幅和通知期限,扣掉免稅額後估算投資帳戶稅負,試算有薪假天數和休假薪資,查解僱或退租的通知截止日,扣掉負債，估算資產要繳多少稅,查離職預告期和租屋押金限制,依尺寸和重量查國內郵資,試算扣掉累進稅與社保後的實領薪資,查看給付上限如何影響病假收入,比較兩種退休帳戶的節稅與提撥上限,轉換包裹方向，找出放得下的取件櫃,拆算含稅價，檢查是否須分帳付款,按病假類型與日數比較給付,核對離職預告期與未休年假折現,按孩子年齡試算家庭抵稅額,用月租核對租屋押金,預估創業優惠到期後的社保支出,按尺寸與重量查信件和包裹郵資,用健康指數核對房東調整後的租金,估算接案的加值稅與每季社保費,比較自己請病假和照顧病童的給付,估算租金調漲幅度與房東稅負,比較信件寄法，估算快遞郵資,把青年減稅與額外兩筆薪資算進年收入,依房屋估值和所在市鎮算每年房產稅,看看接案扣掉稅費和社保能留多少,分開算買房登記費與每年房產稅,比較離職假期結算與在職休假補貼,比較外籍專家方案與一般所得稅,入住前算清押金和預付租金,查離職與退租要提前多久通知,比較自願離職與遭資遣的結算金額,比較簡易稅制與累進課稅的稅額,賣房後有多少利得要課稅,比較實重與材積重，檢查超規附加費,比較公積金與銀行房貸方案,按薪資和出勤日數估算員工分紅,把房租分成多張支票，加總入住費用,用計費重量比較標準與快捷郵資,按房產或專業資格檢查簽證條件,拆分底薪與津貼，估算失業保費,試算加班費和累積年假天數,查房東能漲多少租金、何時前要通知,換算每日 UMA，對照各區最低工資,比較租金繳付週期，再加計仲介費,看看主動辭職會影響多少離職金,拆分底薪與住房津貼，估算社保費,換算兩種曆法，對照合約天數,試算加班收入和未休年假折現,依持股比例分算天課與企業所得稅",
  "ie-anpost-size": "ie anpost size An Post Size & Rate Calc (Ireland) 愛爾蘭 An Post 尺寸郵資 爱尔兰 An Post 尺寸资费 Ireland 愛爾蘭 爱尔兰 Check if a letter fits the envelope thickness limit. 比較只買進與買賣並用，如何回到目標配置,按日別算加班費，按年資查年假,估算路稅和無理賠保費折扣,分開估算買房印花稅與賣房利得稅,依尺寸、重量和目的地估算包裹運費,從發票總額反推服務稅,用收入和現有負債推估可貸金額,試算扣除 PAYE、USC 和 PRSI 後的實領,按比例估算第 13 薪和離職補償,比較自營業採單一或累進稅率的稅額,分別估算買方印花稅與賣方利得稅,加班或假日出勤，夜班加給一起算,試算房貸月付金和 MP2 儲蓄累積額,比較兩種材積公式算出的計費重量,看看所得稅和社保如何影響實領薪資,量信封厚度，檢查適用的郵件規格,比較資本利得與 ETF 贖回的稅負,核對租金漲幅和通知期限,扣掉免稅額後估算投資帳戶稅負,試算有薪假天數和休假薪資,查解僱或退租的通知截止日,扣掉負債，估算資產要繳多少稅,查離職預告期和租屋押金限制,依尺寸和重量查國內郵資,試算扣掉累進稅與社保後的實領薪資,查看給付上限如何影響病假收入,比較兩種退休帳戶的節稅與提撥上限,轉換包裹方向，找出放得下的取件櫃,拆算含稅價，檢查是否須分帳付款,按病假類型與日數比較給付,核對離職預告期與未休年假折現,按孩子年齡試算家庭抵稅額,用月租核對租屋押金,預估創業優惠到期後的社保支出,按尺寸與重量查信件和包裹郵資,用健康指數核對房東調整後的租金,估算接案的加值稅與每季社保費,比較自己請病假和照顧病童的給付,估算租金調漲幅度與房東稅負,比較信件寄法，估算快遞郵資,把青年減稅與額外兩筆薪資算進年收入,依房屋估值和所在市鎮算每年房產稅,看看接案扣掉稅費和社保能留多少,分開算買房登記費與每年房產稅,比較離職假期結算與在職休假補貼,比較外籍專家方案與一般所得稅,入住前算清押金和預付租金,查離職與退租要提前多久通知,比較自願離職與遭資遣的結算金額,比較簡易稅制與累進課稅的稅額,賣房後有多少利得要課稅,比較實重與材積重，檢查超規附加費,比較公積金與銀行房貸方案,按薪資和出勤日數估算員工分紅,把房租分成多張支票，加總入住費用,用計費重量比較標準與快捷郵資,按房產或專業資格檢查簽證條件,拆分底薪與津貼，估算失業保費,試算加班費和累積年假天數,查房東能漲多少租金、何時前要通知,換算每日 UMA，對照各區最低工資,比較租金繳付週期，再加計仲介費,看看主動辭職會影響多少離職金,拆分底薪與住房津貼，估算社保費,換算兩種曆法，對照合約天數,試算加班收入和未休年假折現,依持股比例分算天課與企業所得稅",
  "ie-cgt-exit": "ie cgt exit IE CGT 33% vs ETF Exit Tax 愛爾蘭 CGT 33% vs ETF 41% 稅負試算 爱尔兰 CGT 33% vs ETF 41% 税负计算 Ireland 愛爾蘭 爱尔兰 Compare taxes on capital gains and ETF withdrawals. 比較只買進與買賣並用，如何回到目標配置,按日別算加班費，按年資查年假,估算路稅和無理賠保費折扣,分開估算買房印花稅與賣房利得稅,依尺寸、重量和目的地估算包裹運費,從發票總額反推服務稅,用收入和現有負債推估可貸金額,試算扣除 PAYE、USC 和 PRSI 後的實領,按比例估算第 13 薪和離職補償,比較自營業採單一或累進稅率的稅額,分別估算買方印花稅與賣方利得稅,加班或假日出勤，夜班加給一起算,試算房貸月付金和 MP2 儲蓄累積額,比較兩種材積公式算出的計費重量,看看所得稅和社保如何影響實領薪資,量信封厚度，檢查適用的郵件規格,比較資本利得與 ETF 贖回的稅負,核對租金漲幅和通知期限,扣掉免稅額後估算投資帳戶稅負,試算有薪假天數和休假薪資,查解僱或退租的通知截止日,扣掉負債，估算資產要繳多少稅,查離職預告期和租屋押金限制,依尺寸和重量查國內郵資,試算扣掉累進稅與社保後的實領薪資,查看給付上限如何影響病假收入,比較兩種退休帳戶的節稅與提撥上限,轉換包裹方向，找出放得下的取件櫃,拆算含稅價，檢查是否須分帳付款,按病假類型與日數比較給付,核對離職預告期與未休年假折現,按孩子年齡試算家庭抵稅額,用月租核對租屋押金,預估創業優惠到期後的社保支出,按尺寸與重量查信件和包裹郵資,用健康指數核對房東調整後的租金,估算接案的加值稅與每季社保費,比較自己請病假和照顧病童的給付,估算租金調漲幅度與房東稅負,比較信件寄法，估算快遞郵資,把青年減稅與額外兩筆薪資算進年收入,依房屋估值和所在市鎮算每年房產稅,看看接案扣掉稅費和社保能留多少,分開算買房登記費與每年房產稅,比較離職假期結算與在職休假補貼,比較外籍專家方案與一般所得稅,入住前算清押金和預付租金,查離職與退租要提前多久通知,比較自願離職與遭資遣的結算金額,比較簡易稅制與累進課稅的稅額,賣房後有多少利得要課稅,比較實重與材積重，檢查超規附加費,比較公積金與銀行房貸方案,按薪資和出勤日數估算員工分紅,把房租分成多張支票，加總入住費用,用計費重量比較標準與快捷郵資,按房產或專業資格檢查簽證條件,拆分底薪與津貼，估算失業保費,試算加班費和累積年假天數,查房東能漲多少租金、何時前要通知,換算每日 UMA，對照各區最低工資,比較租金繳付週期，再加計仲介費,看看主動辭職會影響多少離職金,拆分底薪與住房津貼，估算社保費,換算兩種曆法，對照合約天數,試算加班收入和未休年假折現,依持股比例分算天課與企業所得稅",
  "ie-rtb-rent": "ie rtb rent IE RTB Rent & Notice Calc (Ireland) 愛爾蘭 RPZ 漲租與 RTB 通知期 爱尔兰 RPZ 涨租与 RTB 通知期 Ireland 愛爾蘭 爱尔兰 Check how much rent can rise and when notice is due. 比較只買進與買賣並用，如何回到目標配置,按日別算加班費，按年資查年假,估算路稅和無理賠保費折扣,分開估算買房印花稅與賣房利得稅,依尺寸、重量和目的地估算包裹運費,從發票總額反推服務稅,用收入和現有負債推估可貸金額,試算扣除 PAYE、USC 和 PRSI 後的實領,按比例估算第 13 薪和離職補償,比較自營業採單一或累進稅率的稅額,分別估算買方印花稅與賣方利得稅,加班或假日出勤，夜班加給一起算,試算房貸月付金和 MP2 儲蓄累積額,比較兩種材積公式算出的計費重量,看看所得稅和社保如何影響實領薪資,量信封厚度，檢查適用的郵件規格,比較資本利得與 ETF 贖回的稅負,核對租金漲幅和通知期限,扣掉免稅額後估算投資帳戶稅負,試算有薪假天數和休假薪資,查解僱或退租的通知截止日,扣掉負債，估算資產要繳多少稅,查離職預告期和租屋押金限制,依尺寸和重量查國內郵資,試算扣掉累進稅與社保後的實領薪資,查看給付上限如何影響病假收入,比較兩種退休帳戶的節稅與提撥上限,轉換包裹方向，找出放得下的取件櫃,拆算含稅價，檢查是否須分帳付款,按病假類型與日數比較給付,核對離職預告期與未休年假折現,按孩子年齡試算家庭抵稅額,用月租核對租屋押金,預估創業優惠到期後的社保支出,按尺寸與重量查信件和包裹郵資,用健康指數核對房東調整後的租金,估算接案的加值稅與每季社保費,比較自己請病假和照顧病童的給付,估算租金調漲幅度與房東稅負,比較信件寄法，估算快遞郵資,把青年減稅與額外兩筆薪資算進年收入,依房屋估值和所在市鎮算每年房產稅,看看接案扣掉稅費和社保能留多少,分開算買房登記費與每年房產稅,比較離職假期結算與在職休假補貼,比較外籍專家方案與一般所得稅,入住前算清押金和預付租金,查離職與退租要提前多久通知,比較自願離職與遭資遣的結算金額,比較簡易稅制與累進課稅的稅額,賣房後有多少利得要課稅,比較實重與材積重，檢查超規附加費,比較公積金與銀行房貸方案,按薪資和出勤日數估算員工分紅,把房租分成多張支票，加總入住費用,用計費重量比較標準與快捷郵資,按房產或專業資格檢查簽證條件,拆分底薪與津貼，估算失業保費,試算加班費和累積年假天數,查房東能漲多少租金、何時前要通知,換算每日 UMA，對照各區最低工資,比較租金繳付週期，再加計仲介費,看看主動辭職會影響多少離職金,拆分底薪與住房津貼，估算社保費,換算兩種曆法，對照合約天數,試算加班收入和未休年假折現,依持股比例分算天課與企業所得稅",
  "se-isk-skatt": "se isk skatt Sweden ISK Tax Calculator 瑞典 ISK 投資帳戶標準稅試算 瑞典 ISK 投资账户标准税试算 Sweden 瑞典 瑞典 Estimate account tax after the exempt allowance. 比較只買進與買賣並用，如何回到目標配置,按日別算加班費，按年資查年假,估算路稅和無理賠保費折扣,分開估算買房印花稅與賣房利得稅,依尺寸、重量和目的地估算包裹運費,從發票總額反推服務稅,用收入和現有負債推估可貸金額,試算扣除 PAYE、USC 和 PRSI 後的實領,按比例估算第 13 薪和離職補償,比較自營業採單一或累進稅率的稅額,分別估算買方印花稅與賣方利得稅,加班或假日出勤，夜班加給一起算,試算房貸月付金和 MP2 儲蓄累積額,比較兩種材積公式算出的計費重量,看看所得稅和社保如何影響實領薪資,量信封厚度，檢查適用的郵件規格,比較資本利得與 ETF 贖回的稅負,核對租金漲幅和通知期限,扣掉免稅額後估算投資帳戶稅負,試算有薪假天數和休假薪資,查解僱或退租的通知截止日,扣掉負債，估算資產要繳多少稅,查離職預告期和租屋押金限制,依尺寸和重量查國內郵資,試算扣掉累進稅與社保後的實領薪資,查看給付上限如何影響病假收入,比較兩種退休帳戶的節稅與提撥上限,轉換包裹方向，找出放得下的取件櫃,拆算含稅價，檢查是否須分帳付款,按病假類型與日數比較給付,核對離職預告期與未休年假折現,按孩子年齡試算家庭抵稅額,用月租核對租屋押金,預估創業優惠到期後的社保支出,按尺寸與重量查信件和包裹郵資,用健康指數核對房東調整後的租金,估算接案的加值稅與每季社保費,比較自己請病假和照顧病童的給付,估算租金調漲幅度與房東稅負,比較信件寄法，估算快遞郵資,把青年減稅與額外兩筆薪資算進年收入,依房屋估值和所在市鎮算每年房產稅,看看接案扣掉稅費和社保能留多少,分開算買房登記費與每年房產稅,比較離職假期結算與在職休假補貼,比較外籍專家方案與一般所得稅,入住前算清押金和預付租金,查離職與退租要提前多久通知,比較自願離職與遭資遣的結算金額,比較簡易稅制與累進課稅的稅額,賣房後有多少利得要課稅,比較實重與材積重，檢查超規附加費,比較公積金與銀行房貸方案,按薪資和出勤日數估算員工分紅,把房租分成多張支票，加總入住費用,用計費重量比較標準與快捷郵資,按房產或專業資格檢查簽證條件,拆分底薪與津貼，估算失業保費,試算加班費和累積年假天數,查房東能漲多少租金、何時前要通知,換算每日 UMA，對照各區最低工資,比較租金繳付週期，再加計仲介費,看看主動辭職會影響多少離職金,拆分底薪與住房津貼，估算社保費,換算兩種曆法，對照合約天數,試算加班收入和未休年假折現,依持股比例分算天課與企業所得稅",
  "se-semester-pay": "se semester pay Sweden Vacation & 12% Pay 瑞典年假與 12% 假期薪資 瑞典年假与 12% 假期工资 Sweden 瑞典 瑞典 Estimate paid leave days and vacation pay. 比較只買進與買賣並用，如何回到目標配置,按日別算加班費，按年資查年假,估算路稅和無理賠保費折扣,分開估算買房印花稅與賣房利得稅,依尺寸、重量和目的地估算包裹運費,從發票總額反推服務稅,用收入和現有負債推估可貸金額,試算扣除 PAYE、USC 和 PRSI 後的實領,按比例估算第 13 薪和離職補償,比較自營業採單一或累進稅率的稅額,分別估算買方印花稅與賣方利得稅,加班或假日出勤，夜班加給一起算,試算房貸月付金和 MP2 儲蓄累積額,比較兩種材積公式算出的計費重量,看看所得稅和社保如何影響實領薪資,量信封厚度，檢查適用的郵件規格,比較資本利得與 ETF 贖回的稅負,核對租金漲幅和通知期限,扣掉免稅額後估算投資帳戶稅負,試算有薪假天數和休假薪資,查解僱或退租的通知截止日,扣掉負債，估算資產要繳多少稅,查離職預告期和租屋押金限制,依尺寸和重量查國內郵資,試算扣掉累進稅與社保後的實領薪資,查看給付上限如何影響病假收入,比較兩種退休帳戶的節稅與提撥上限,轉換包裹方向，找出放得下的取件櫃,拆算含稅價，檢查是否須分帳付款,按病假類型與日數比較給付,核對離職預告期與未休年假折現,按孩子年齡試算家庭抵稅額,用月租核對租屋押金,預估創業優惠到期後的社保支出,按尺寸與重量查信件和包裹郵資,用健康指數核對房東調整後的租金,估算接案的加值稅與每季社保費,比較自己請病假和照顧病童的給付,估算租金調漲幅度與房東稅負,比較信件寄法，估算快遞郵資,把青年減稅與額外兩筆薪資算進年收入,依房屋估值和所在市鎮算每年房產稅,看看接案扣掉稅費和社保能留多少,分開算買房登記費與每年房產稅,比較離職假期結算與在職休假補貼,比較外籍專家方案與一般所得稅,入住前算清押金和預付租金,查離職與退租要提前多久通知,比較自願離職與遭資遣的結算金額,比較簡易稅制與累進課稅的稅額,賣房後有多少利得要課稅,比較實重與材積重，檢查超規附加費,比較公積金與銀行房貸方案,按薪資和出勤日數估算員工分紅,把房租分成多張支票，加總入住費用,用計費重量比較標準與快捷郵資,按房產或專業資格檢查簽證條件,拆分底薪與津貼，估算失業保費,試算加班費和累積年假天數,查房東能漲多少租金、何時前要通知,換算每日 UMA，對照各區最低工資,比較租金繳付週期，再加計仲介費,看看主動辭職會影響多少離職金,拆分底薪與住房津貼，估算社保費,換算兩種曆法，對照合約天數,試算加班收入和未休年假折現,依持股比例分算天課與企業所得稅",
  "se-uppsagning": "se uppsagning SE LAS Notice & Lease Date (Sweden) 瑞典 LAS 解僱期與退租日曆（瑞典） 瑞典 LAS 解雇期与退租日历（瑞典） Sweden 瑞典 瑞典 Find notice dates for dismissal or moving out. 比較只買進與買賣並用，如何回到目標配置,按日別算加班費，按年資查年假,估算路稅和無理賠保費折扣,分開估算買房印花稅與賣房利得稅,依尺寸、重量和目的地估算包裹運費,從發票總額反推服務稅,用收入和現有負債推估可貸金額,試算扣除 PAYE、USC 和 PRSI 後的實領,按比例估算第 13 薪和離職補償,比較自營業採單一或累進稅率的稅額,分別估算買方印花稅與賣方利得稅,加班或假日出勤，夜班加給一起算,試算房貸月付金和 MP2 儲蓄累積額,比較兩種材積公式算出的計費重量,看看所得稅和社保如何影響實領薪資,量信封厚度，檢查適用的郵件規格,比較資本利得與 ETF 贖回的稅負,核對租金漲幅和通知期限,扣掉免稅額後估算投資帳戶稅負,試算有薪假天數和休假薪資,查解僱或退租的通知截止日,扣掉負債，估算資產要繳多少稅,查離職預告期和租屋押金限制,依尺寸和重量查國內郵資,試算扣掉累進稅與社保後的實領薪資,查看給付上限如何影響病假收入,比較兩種退休帳戶的節稅與提撥上限,轉換包裹方向，找出放得下的取件櫃,拆算含稅價，檢查是否須分帳付款,按病假類型與日數比較給付,核對離職預告期與未休年假折現,按孩子年齡試算家庭抵稅額,用月租核對租屋押金,預估創業優惠到期後的社保支出,按尺寸與重量查信件和包裹郵資,用健康指數核對房東調整後的租金,估算接案的加值稅與每季社保費,比較自己請病假和照顧病童的給付,估算租金調漲幅度與房東稅負,比較信件寄法，估算快遞郵資,把青年減稅與額外兩筆薪資算進年收入,依房屋估值和所在市鎮算每年房產稅,看看接案扣掉稅費和社保能留多少,分開算買房登記費與每年房產稅,比較離職假期結算與在職休假補貼,比較外籍專家方案與一般所得稅,入住前算清押金和預付租金,查離職與退租要提前多久通知,比較自願離職與遭資遣的結算金額,比較簡易稅制與累進課稅的稅額,賣房後有多少利得要課稅,比較實重與材積重，檢查超規附加費,比較公積金與銀行房貸方案,按薪資和出勤日數估算員工分紅,把房租分成多張支票，加總入住費用,用計費重量比較標準與快捷郵資,按房產或專業資格檢查簽證條件,拆分底薪與津貼，估算失業保費,試算加班費和累積年假天數,查房東能漲多少租金、何時前要通知,換算每日 UMA，對照各區最低工資,比較租金繳付週期，再加計仲介費,看看主動辭職會影響多少離職金,拆分底薪與住房津貼，估算社保費,換算兩種曆法，對照合約天數,試算加班收入和未休年假折現,依持股比例分算天課與企業所得稅",
  "no-formuesskatt": "no formuesskatt Norway Wealth Tax (Formuesskatt) 挪威財富稅 Formuesskatt 挪威财富税 Formuesskatt Norway 挪威 挪威 Estimate wealth tax from assets and debt. 比較只買進與買賣並用，如何回到目標配置,按日別算加班費，按年資查年假,估算路稅和無理賠保費折扣,分開估算買房印花稅與賣房利得稅,依尺寸、重量和目的地估算包裹運費,從發票總額反推服務稅,用收入和現有負債推估可貸金額,試算扣除 PAYE、USC 和 PRSI 後的實領,按比例估算第 13 薪和離職補償,比較自營業採單一或累進稅率的稅額,分別估算買方印花稅與賣方利得稅,加班或假日出勤，夜班加給一起算,試算房貸月付金和 MP2 儲蓄累積額,比較兩種材積公式算出的計費重量,看看所得稅和社保如何影響實領薪資,量信封厚度，檢查適用的郵件規格,比較資本利得與 ETF 贖回的稅負,核對租金漲幅和通知期限,扣掉免稅額後估算投資帳戶稅負,試算有薪假天數和休假薪資,查解僱或退租的通知截止日,扣掉負債，估算資產要繳多少稅,查離職預告期和租屋押金限制,依尺寸和重量查國內郵資,試算扣掉累進稅與社保後的實領薪資,查看給付上限如何影響病假收入,比較兩種退休帳戶的節稅與提撥上限,轉換包裹方向，找出放得下的取件櫃,拆算含稅價，檢查是否須分帳付款,按病假類型與日數比較給付,核對離職預告期與未休年假折現,按孩子年齡試算家庭抵稅額,用月租核對租屋押金,預估創業優惠到期後的社保支出,按尺寸與重量查信件和包裹郵資,用健康指數核對房東調整後的租金,估算接案的加值稅與每季社保費,比較自己請病假和照顧病童的給付,估算租金調漲幅度與房東稅負,比較信件寄法，估算快遞郵資,把青年減稅與額外兩筆薪資算進年收入,依房屋估值和所在市鎮算每年房產稅,看看接案扣掉稅費和社保能留多少,分開算買房登記費與每年房產稅,比較離職假期結算與在職休假補貼,比較外籍專家方案與一般所得稅,入住前算清押金和預付租金,查離職與退租要提前多久通知,比較自願離職與遭資遣的結算金額,比較簡易稅制與累進課稅的稅額,賣房後有多少利得要課稅,比較實重與材積重，檢查超規附加費,比較公積金與銀行房貸方案,按薪資和出勤日數估算員工分紅,把房租分成多張支票，加總入住費用,用計費重量比較標準與快捷郵資,按房產或專業資格檢查簽證條件,拆分底薪與津貼，估算失業保費,試算加班費和累積年假天數,查房東能漲多少租金、何時前要通知,換算每日 UMA，對照各區最低工資,比較租金繳付週期，再加計仲介費,看看主動辭職會影響多少離職金,拆分底薪與住房津貼，估算社保費,換算兩種曆法，對照合約天數,試算加班收入和未休年假折現,依持股比例分算天課與企業所得稅",
  "no-oppsigelse": "no oppsigelse NO Notice Period & Deposit (Norway) 挪威解約通知期與押金規則 挪威解约通知期与押金规则 Norway 挪威 挪威 Check employment notice periods and rental deposits. 比較只買進與買賣並用，如何回到目標配置,按日別算加班費，按年資查年假,估算路稅和無理賠保費折扣,分開估算買房印花稅與賣房利得稅,依尺寸、重量和目的地估算包裹運費,從發票總額反推服務稅,用收入和現有負債推估可貸金額,試算扣除 PAYE、USC 和 PRSI 後的實領,按比例估算第 13 薪和離職補償,比較自營業採單一或累進稅率的稅額,分別估算買方印花稅與賣方利得稅,加班或假日出勤，夜班加給一起算,試算房貸月付金和 MP2 儲蓄累積額,比較兩種材積公式算出的計費重量,看看所得稅和社保如何影響實領薪資,量信封厚度，檢查適用的郵件規格,比較資本利得與 ETF 贖回的稅負,核對租金漲幅和通知期限,扣掉免稅額後估算投資帳戶稅負,試算有薪假天數和休假薪資,查解僱或退租的通知截止日,扣掉負債，估算資產要繳多少稅,查離職預告期和租屋押金限制,依尺寸和重量查國內郵資,試算扣掉累進稅與社保後的實領薪資,查看給付上限如何影響病假收入,比較兩種退休帳戶的節稅與提撥上限,轉換包裹方向，找出放得下的取件櫃,拆算含稅價，檢查是否須分帳付款,按病假類型與日數比較給付,核對離職預告期與未休年假折現,按孩子年齡試算家庭抵稅額,用月租核對租屋押金,預估創業優惠到期後的社保支出,按尺寸與重量查信件和包裹郵資,用健康指數核對房東調整後的租金,估算接案的加值稅與每季社保費,比較自己請病假和照顧病童的給付,估算租金調漲幅度與房東稅負,比較信件寄法，估算快遞郵資,把青年減稅與額外兩筆薪資算進年收入,依房屋估值和所在市鎮算每年房產稅,看看接案扣掉稅費和社保能留多少,分開算買房登記費與每年房產稅,比較離職假期結算與在職休假補貼,比較外籍專家方案與一般所得稅,入住前算清押金和預付租金,查離職與退租要提前多久通知,比較自願離職與遭資遣的結算金額,比較簡易稅制與累進課稅的稅額,賣房後有多少利得要課稅,比較實重與材積重，檢查超規附加費,比較公積金與銀行房貸方案,按薪資和出勤日數估算員工分紅,把房租分成多張支票，加總入住費用,用計費重量比較標準與快捷郵資,按房產或專業資格檢查簽證條件,拆分底薪與津貼，估算失業保費,試算加班費和累積年假天數,查房東能漲多少租金、何時前要通知,換算每日 UMA，對照各區最低工資,比較租金繳付週期，再加計仲介費,看看主動辭職會影響多少離職金,拆分底薪與住房津貼，估算社保費,換算兩種曆法，對照合約天數,試算加班收入和未休年假折現,依持股比例分算天課與企業所得稅",
  "no-posten-size": "no posten size Posten NO Size & Rate (Norway) 挪威 Posten 信件與包裹運費 挪威 Posten 信件与包裹运费 Norway 挪威 挪威 Check domestic postage by size and weight. 比較只買進與買賣並用，如何回到目標配置,按日別算加班費，按年資查年假,估算路稅和無理賠保費折扣,分開估算買房印花稅與賣房利得稅,依尺寸、重量和目的地估算包裹運費,從發票總額反推服務稅,用收入和現有負債推估可貸金額,試算扣除 PAYE、USC 和 PRSI 後的實領,按比例估算第 13 薪和離職補償,比較自營業採單一或累進稅率的稅額,分別估算買方印花稅與賣方利得稅,加班或假日出勤，夜班加給一起算,試算房貸月付金和 MP2 儲蓄累積額,比較兩種材積公式算出的計費重量,看看所得稅和社保如何影響實領薪資,量信封厚度，檢查適用的郵件規格,比較資本利得與 ETF 贖回的稅負,核對租金漲幅和通知期限,扣掉免稅額後估算投資帳戶稅負,試算有薪假天數和休假薪資,查解僱或退租的通知截止日,扣掉負債，估算資產要繳多少稅,查離職預告期和租屋押金限制,依尺寸和重量查國內郵資,試算扣掉累進稅與社保後的實領薪資,查看給付上限如何影響病假收入,比較兩種退休帳戶的節稅與提撥上限,轉換包裹方向，找出放得下的取件櫃,拆算含稅價，檢查是否須分帳付款,按病假類型與日數比較給付,核對離職預告期與未休年假折現,按孩子年齡試算家庭抵稅額,用月租核對租屋押金,預估創業優惠到期後的社保支出,按尺寸與重量查信件和包裹郵資,用健康指數核對房東調整後的租金,估算接案的加值稅與每季社保費,比較自己請病假和照顧病童的給付,估算租金調漲幅度與房東稅負,比較信件寄法，估算快遞郵資,把青年減稅與額外兩筆薪資算進年收入,依房屋估值和所在市鎮算每年房產稅,看看接案扣掉稅費和社保能留多少,分開算買房登記費與每年房產稅,比較離職假期結算與在職休假補貼,比較外籍專家方案與一般所得稅,入住前算清押金和預付租金,查離職與退租要提前多久通知,比較自願離職與遭資遣的結算金額,比較簡易稅制與累進課稅的稅額,賣房後有多少利得要課稅,比較實重與材積重，檢查超規附加費,比較公積金與銀行房貸方案,按薪資和出勤日數估算員工分紅,把房租分成多張支票，加總入住費用,用計費重量比較標準與快捷郵資,按房產或專業資格檢查簽證條件,拆分底薪與津貼，估算失業保費,試算加班費和累積年假天數,查房東能漲多少租金、何時前要通知,換算每日 UMA，對照各區最低工資,比較租金繳付週期，再加計仲介費,看看主動辭職會影響多少離職金,拆分底薪與住房津貼，估算社保費,換算兩種曆法，對照合約天數,試算加班收入和未休年假折現,依持股比例分算天課與企業所得稅",
  "no-skatt-netto": "no skatt netto NO Net Salary & Trinnskatt (Norway) 挪威 Trinnskatt 薪資實領（挪威） 挪威 Trinnskatt 薪资实领（挪威） Norway 挪威 挪威 See take-home pay after bracket tax and social insurance. 比較只買進與買賣並用，如何回到目標配置,按日別算加班費，按年資查年假,估算路稅和無理賠保費折扣,分開估算買房印花稅與賣房利得稅,依尺寸、重量和目的地估算包裹運費,從發票總額反推服務稅,用收入和現有負債推估可貸金額,試算扣除 PAYE、USC 和 PRSI 後的實領,按比例估算第 13 薪和離職補償,比較自營業採單一或累進稅率的稅額,分別估算買方印花稅與賣方利得稅,加班或假日出勤，夜班加給一起算,試算房貸月付金和 MP2 儲蓄累積額,比較兩種材積公式算出的計費重量,看看所得稅和社保如何影響實領薪資,量信封厚度，檢查適用的郵件規格,比較資本利得與 ETF 贖回的稅負,核對租金漲幅和通知期限,扣掉免稅額後估算投資帳戶稅負,試算有薪假天數和休假薪資,查解僱或退租的通知截止日,扣掉負債，估算資產要繳多少稅,查離職預告期和租屋押金限制,依尺寸和重量查國內郵資,試算扣掉累進稅與社保後的實領薪資,查看給付上限如何影響病假收入,比較兩種退休帳戶的節稅與提撥上限,轉換包裹方向，找出放得下的取件櫃,拆算含稅價，檢查是否須分帳付款,按病假類型與日數比較給付,核對離職預告期與未休年假折現,按孩子年齡試算家庭抵稅額,用月租核對租屋押金,預估創業優惠到期後的社保支出,按尺寸與重量查信件和包裹郵資,用健康指數核對房東調整後的租金,估算接案的加值稅與每季社保費,比較自己請病假和照顧病童的給付,估算租金調漲幅度與房東稅負,比較信件寄法，估算快遞郵資,把青年減稅與額外兩筆薪資算進年收入,依房屋估值和所在市鎮算每年房產稅,看看接案扣掉稅費和社保能留多少,分開算買房登記費與每年房產稅,比較離職假期結算與在職休假補貼,比較外籍專家方案與一般所得稅,入住前算清押金和預付租金,查離職與退租要提前多久通知,比較自願離職與遭資遣的結算金額,比較簡易稅制與累進課稅的稅額,賣房後有多少利得要課稅,比較實重與材積重，檢查超規附加費,比較公積金與銀行房貸方案,按薪資和出勤日數估算員工分紅,把房租分成多張支票，加總入住費用,用計費重量比較標準與快捷郵資,按房產或專業資格檢查簽證條件,拆分底薪與津貼，估算失業保費,試算加班費和累積年假天數,查房東能漲多少租金、何時前要通知,換算每日 UMA，對照各區最低工資,比較租金繳付週期，再加計仲介費,看看主動辭職會影響多少離職金,拆分底薪與住房津貼，估算社保費,換算兩種曆法，對照合約天數,試算加班收入和未休年假折現,依持股比例分算天課與企業所得稅",
  "no-sykepenger": "no sykepenger NO Sykepenger & 6G Cap 挪威病假給付與 6G 上限 挪威病假津贴与 6G 上限 Norway 挪威 挪威 Check how a pay cap affects sick leave benefits. 比較只買進與買賣並用，如何回到目標配置,按日別算加班費，按年資查年假,估算路稅和無理賠保費折扣,分開估算買房印花稅與賣房利得稅,依尺寸、重量和目的地估算包裹運費,從發票總額反推服務稅,用收入和現有負債推估可貸金額,試算扣除 PAYE、USC 和 PRSI 後的實領,按比例估算第 13 薪和離職補償,比較自營業採單一或累進稅率的稅額,分別估算買方印花稅與賣方利得稅,加班或假日出勤，夜班加給一起算,試算房貸月付金和 MP2 儲蓄累積額,比較兩種材積公式算出的計費重量,看看所得稅和社保如何影響實領薪資,量信封厚度，檢查適用的郵件規格,比較資本利得與 ETF 贖回的稅負,核對租金漲幅和通知期限,扣掉免稅額後估算投資帳戶稅負,試算有薪假天數和休假薪資,查解僱或退租的通知截止日,扣掉負債，估算資產要繳多少稅,查離職預告期和租屋押金限制,依尺寸和重量查國內郵資,試算扣掉累進稅與社保後的實領薪資,查看給付上限如何影響病假收入,比較兩種退休帳戶的節稅與提撥上限,轉換包裹方向，找出放得下的取件櫃,拆算含稅價，檢查是否須分帳付款,按病假類型與日數比較給付,核對離職預告期與未休年假折現,按孩子年齡試算家庭抵稅額,用月租核對租屋押金,預估創業優惠到期後的社保支出,按尺寸與重量查信件和包裹郵資,用健康指數核對房東調整後的租金,估算接案的加值稅與每季社保費,比較自己請病假和照顧病童的給付,估算租金調漲幅度與房東稅負,比較信件寄法，估算快遞郵資,把青年減稅與額外兩筆薪資算進年收入,依房屋估值和所在市鎮算每年房產稅,看看接案扣掉稅費和社保能留多少,分開算買房登記費與每年房產稅,比較離職假期結算與在職休假補貼,比較外籍專家方案與一般所得稅,入住前算清押金和預付租金,查離職與退租要提前多久通知,比較自願離職與遭資遣的結算金額,比較簡易稅制與累進課稅的稅額,賣房後有多少利得要課稅,比較實重與材積重，檢查超規附加費,比較公積金與銀行房貸方案,按薪資和出勤日數估算員工分紅,把房租分成多張支票，加總入住費用,用計費重量比較標準與快捷郵資,按房產或專業資格檢查簽證條件,拆分底薪與津貼，估算失業保費,試算加班費和累積年假天數,查房東能漲多少租金、何時前要通知,換算每日 UMA，對照各區最低工資,比較租金繳付週期，再加計仲介費,看看主動辭職會影響多少離職金,拆分底薪與住房津貼，估算社保費,換算兩種曆法，對照合約天數,試算加班收入和未休年假折現,依持股比例分算天課與企業所得稅",
  "pl-ikze-ike": "pl ikze ike PL IKE vs IKZE Tax Calc (Poland) 波蘭 IKE 與 IKZE 退休稅務試算 波兰 IKE 与 IKZE 退休税务试算 Poland 波蘭 波兰 Compare tax relief and contribution limits on both accounts. 比較只買進與買賣並用，如何回到目標配置,按日別算加班費，按年資查年假,估算路稅和無理賠保費折扣,分開估算買房印花稅與賣房利得稅,依尺寸、重量和目的地估算包裹運費,從發票總額反推服務稅,用收入和現有負債推估可貸金額,試算扣除 PAYE、USC 和 PRSI 後的實領,按比例估算第 13 薪和離職補償,比較自營業採單一或累進稅率的稅額,分別估算買方印花稅與賣方利得稅,加班或假日出勤，夜班加給一起算,試算房貸月付金和 MP2 儲蓄累積額,比較兩種材積公式算出的計費重量,看看所得稅和社保如何影響實領薪資,量信封厚度，檢查適用的郵件規格,比較資本利得與 ETF 贖回的稅負,核對租金漲幅和通知期限,扣掉免稅額後估算投資帳戶稅負,試算有薪假天數和休假薪資,查解僱或退租的通知截止日,扣掉負債，估算資產要繳多少稅,查離職預告期和租屋押金限制,依尺寸和重量查國內郵資,試算扣掉累進稅與社保後的實領薪資,查看給付上限如何影響病假收入,比較兩種退休帳戶的節稅與提撥上限,轉換包裹方向，找出放得下的取件櫃,拆算含稅價，檢查是否須分帳付款,按病假類型與日數比較給付,核對離職預告期與未休年假折現,按孩子年齡試算家庭抵稅額,用月租核對租屋押金,預估創業優惠到期後的社保支出,按尺寸與重量查信件和包裹郵資,用健康指數核對房東調整後的租金,估算接案的加值稅與每季社保費,比較自己請病假和照顧病童的給付,估算租金調漲幅度與房東稅負,比較信件寄法，估算快遞郵資,把青年減稅與額外兩筆薪資算進年收入,依房屋估值和所在市鎮算每年房產稅,看看接案扣掉稅費和社保能留多少,分開算買房登記費與每年房產稅,比較離職假期結算與在職休假補貼,比較外籍專家方案與一般所得稅,入住前算清押金和預付租金,查離職與退租要提前多久通知,比較自願離職與遭資遣的結算金額,比較簡易稅制與累進課稅的稅額,賣房後有多少利得要課稅,比較實重與材積重，檢查超規附加費,比較公積金與銀行房貸方案,按薪資和出勤日數估算員工分紅,把房租分成多張支票，加總入住費用,用計費重量比較標準與快捷郵資,按房產或專業資格檢查簽證條件,拆分底薪與津貼，估算失業保費,試算加班費和累積年假天數,查房東能漲多少租金、何時前要通知,換算每日 UMA，對照各區最低工資,比較租金繳付週期，再加計仲介費,看看主動辭職會影響多少離職金,拆分底薪與住房津貼，估算社保費,換算兩種曆法，對照合約天數,試算加班收入和未休年假折現,依持股比例分算天課與企業所得稅",
  "pl-inpost-size": "pl inpost size InPost Paczkomat Size Calc (PL) 波蘭 InPost Paczkomat 尺寸 波兰 InPost Paczkomat 尺寸 Poland 波蘭 波兰 Find which parcel locker fits a box in any orientation. 比較只買進與買賣並用，如何回到目標配置,按日別算加班費，按年資查年假,估算路稅和無理賠保費折扣,分開估算買房印花稅與賣房利得稅,依尺寸、重量和目的地估算包裹運費,從發票總額反推服務稅,用收入和現有負債推估可貸金額,試算扣除 PAYE、USC 和 PRSI 後的實領,按比例估算第 13 薪和離職補償,比較自營業採單一或累進稅率的稅額,分別估算買方印花稅與賣方利得稅,加班或假日出勤，夜班加給一起算,試算房貸月付金和 MP2 儲蓄累積額,比較兩種材積公式算出的計費重量,看看所得稅和社保如何影響實領薪資,量信封厚度，檢查適用的郵件規格,比較資本利得與 ETF 贖回的稅負,核對租金漲幅和通知期限,扣掉免稅額後估算投資帳戶稅負,試算有薪假天數和休假薪資,查解僱或退租的通知截止日,扣掉負債，估算資產要繳多少稅,查離職預告期和租屋押金限制,依尺寸和重量查國內郵資,試算扣掉累進稅與社保後的實領薪資,查看給付上限如何影響病假收入,比較兩種退休帳戶的節稅與提撥上限,轉換包裹方向，找出放得下的取件櫃,拆算含稅價，檢查是否須分帳付款,按病假類型與日數比較給付,核對離職預告期與未休年假折現,按孩子年齡試算家庭抵稅額,用月租核對租屋押金,預估創業優惠到期後的社保支出,按尺寸與重量查信件和包裹郵資,用健康指數核對房東調整後的租金,估算接案的加值稅與每季社保費,比較自己請病假和照顧病童的給付,估算租金調漲幅度與房東稅負,比較信件寄法，估算快遞郵資,把青年減稅與額外兩筆薪資算進年收入,依房屋估值和所在市鎮算每年房產稅,看看接案扣掉稅費和社保能留多少,分開算買房登記費與每年房產稅,比較離職假期結算與在職休假補貼,比較外籍專家方案與一般所得稅,入住前算清押金和預付租金,查離職與退租要提前多久通知,比較自願離職與遭資遣的結算金額,比較簡易稅制與累進課稅的稅額,賣房後有多少利得要課稅,比較實重與材積重，檢查超規附加費,比較公積金與銀行房貸方案,按薪資和出勤日數估算員工分紅,把房租分成多張支票，加總入住費用,用計費重量比較標準與快捷郵資,按房產或專業資格檢查簽證條件,拆分底薪與津貼，估算失業保費,試算加班費和累積年假天數,查房東能漲多少租金、何時前要通知,換算每日 UMA，對照各區最低工資,比較租金繳付週期，再加計仲介費,看看主動辭職會影響多少離職金,拆分底薪與住房津貼，估算社保費,換算兩種曆法，對照合約天數,試算加班收入和未休年假折現,依持股比例分算天課與企業所得稅",
  "pl-vat-split": "pl vat split PL VAT 23% & MPP (Poland) 波蘭 VAT 與 Split Payment 波兰 VAT 与 Split Payment Poland 波蘭 波兰 Split gross and net prices and check payment rules. 比較只買進與買賣並用，如何回到目標配置,按日別算加班費，按年資查年假,估算路稅和無理賠保費折扣,分開估算買房印花稅與賣房利得稅,依尺寸、重量和目的地估算包裹運費,從發票總額反推服務稅,用收入和現有負債推估可貸金額,試算扣除 PAYE、USC 和 PRSI 後的實領,按比例估算第 13 薪和離職補償,比較自營業採單一或累進稅率的稅額,分別估算買方印花稅與賣方利得稅,加班或假日出勤，夜班加給一起算,試算房貸月付金和 MP2 儲蓄累積額,比較兩種材積公式算出的計費重量,看看所得稅和社保如何影響實領薪資,量信封厚度，檢查適用的郵件規格,比較資本利得與 ETF 贖回的稅負,核對租金漲幅和通知期限,扣掉免稅額後估算投資帳戶稅負,試算有薪假天數和休假薪資,查解僱或退租的通知截止日,扣掉負債，估算資產要繳多少稅,查離職預告期和租屋押金限制,依尺寸和重量查國內郵資,試算扣掉累進稅與社保後的實領薪資,查看給付上限如何影響病假收入,比較兩種退休帳戶的節稅與提撥上限,轉換包裹方向，找出放得下的取件櫃,拆算含稅價，檢查是否須分帳付款,按病假類型與日數比較給付,核對離職預告期與未休年假折現,按孩子年齡試算家庭抵稅額,用月租核對租屋押金,預估創業優惠到期後的社保支出,按尺寸與重量查信件和包裹郵資,用健康指數核對房東調整後的租金,估算接案的加值稅與每季社保費,比較自己請病假和照顧病童的給付,估算租金調漲幅度與房東稅負,比較信件寄法，估算快遞郵資,把青年減稅與額外兩筆薪資算進年收入,依房屋估值和所在市鎮算每年房產稅,看看接案扣掉稅費和社保能留多少,分開算買房登記費與每年房產稅,比較離職假期結算與在職休假補貼,比較外籍專家方案與一般所得稅,入住前算清押金和預付租金,查離職與退租要提前多久通知,比較自願離職與遭資遣的結算金額,比較簡易稅制與累進課稅的稅額,賣房後有多少利得要課稅,比較實重與材積重，檢查超規附加費,比較公積金與銀行房貸方案,按薪資和出勤日數估算員工分紅,把房租分成多張支票，加總入住費用,用計費重量比較標準與快捷郵資,按房產或專業資格檢查簽證條件,拆分底薪與津貼，估算失業保費,試算加班費和累積年假天數,查房東能漲多少租金、何時前要通知,換算每日 UMA，對照各區最低工資,比較租金繳付週期，再加計仲介費,看看主動辭職會影響多少離職金,拆分底薪與住房津貼，估算社保費,換算兩種曆法，對照合約天數,試算加班收入和未休年假折現,依持股比例分算天課與企業所得稅",
  "pl-l4-chorobowe": "pl l4 chorobowe PL Sick Leave L4 Pay Calc (Poland) 波蘭病假 L4 給付試算（波蘭） 波兰病假 L4 津贴计算（波兰） Poland 波蘭 波兰 Compare sick pay by leave type and duration. 比較只買進與買賣並用，如何回到目標配置,按日別算加班費，按年資查年假,估算路稅和無理賠保費折扣,分開估算買房印花稅與賣房利得稅,依尺寸、重量和目的地估算包裹運費,從發票總額反推服務稅,用收入和現有負債推估可貸金額,試算扣除 PAYE、USC 和 PRSI 後的實領,按比例估算第 13 薪和離職補償,比較自營業採單一或累進稅率的稅額,分別估算買方印花稅與賣方利得稅,加班或假日出勤，夜班加給一起算,試算房貸月付金和 MP2 儲蓄累積額,比較兩種材積公式算出的計費重量,看看所得稅和社保如何影響實領薪資,量信封厚度，檢查適用的郵件規格,比較資本利得與 ETF 贖回的稅負,核對租金漲幅和通知期限,扣掉免稅額後估算投資帳戶稅負,試算有薪假天數和休假薪資,查解僱或退租的通知截止日,扣掉負債，估算資產要繳多少稅,查離職預告期和租屋押金限制,依尺寸和重量查國內郵資,試算扣掉累進稅與社保後的實領薪資,查看給付上限如何影響病假收入,比較兩種退休帳戶的節稅與提撥上限,轉換包裹方向，找出放得下的取件櫃,拆算含稅價，檢查是否須分帳付款,按病假類型與日數比較給付,核對離職預告期與未休年假折現,按孩子年齡試算家庭抵稅額,用月租核對租屋押金,預估創業優惠到期後的社保支出,按尺寸與重量查信件和包裹郵資,用健康指數核對房東調整後的租金,估算接案的加值稅與每季社保費,比較自己請病假和照顧病童的給付,估算租金調漲幅度與房東稅負,比較信件寄法，估算快遞郵資,把青年減稅與額外兩筆薪資算進年收入,依房屋估值和所在市鎮算每年房產稅,看看接案扣掉稅費和社保能留多少,分開算買房登記費與每年房產稅,比較離職假期結算與在職休假補貼,比較外籍專家方案與一般所得稅,入住前算清押金和預付租金,查離職與退租要提前多久通知,比較自願離職與遭資遣的結算金額,比較簡易稅制與累進課稅的稅額,賣房後有多少利得要課稅,比較實重與材積重，檢查超規附加費,比較公積金與銀行房貸方案,按薪資和出勤日數估算員工分紅,把房租分成多張支票，加總入住費用,用計費重量比較標準與快捷郵資,按房產或專業資格檢查簽證條件,拆分底薪與津貼，估算失業保費,試算加班費和累積年假天數,查房東能漲多少租金、何時前要通知,換算每日 UMA，對照各區最低工資,比較租金繳付週期，再加計仲介費,看看主動辭職會影響多少離職金,拆分底薪與住房津貼，估算社保費,換算兩種曆法，對照合約天數,試算加班收入和未休年假折現,依持股比例分算天課與企業所得稅",
  "pl-wypowiedzenie": "pl wypowiedzenie PL Notice & Ekwiwalent (Poland) 波蘭解約通知期與年假折現 波兰解约通知期与年假折现 Poland 波蘭 波兰 Check notice periods and cash for unused leave. 比較只買進與買賣並用，如何回到目標配置,按日別算加班費，按年資查年假,估算路稅和無理賠保費折扣,分開估算買房印花稅與賣房利得稅,依尺寸、重量和目的地估算包裹運費,從發票總額反推服務稅,用收入和現有負債推估可貸金額,試算扣除 PAYE、USC 和 PRSI 後的實領,按比例估算第 13 薪和離職補償,比較自營業採單一或累進稅率的稅額,分別估算買方印花稅與賣方利得稅,加班或假日出勤，夜班加給一起算,試算房貸月付金和 MP2 儲蓄累積額,比較兩種材積公式算出的計費重量,看看所得稅和社保如何影響實領薪資,量信封厚度，檢查適用的郵件規格,比較資本利得與 ETF 贖回的稅負,核對租金漲幅和通知期限,扣掉免稅額後估算投資帳戶稅負,試算有薪假天數和休假薪資,查解僱或退租的通知截止日,扣掉負債，估算資產要繳多少稅,查離職預告期和租屋押金限制,依尺寸和重量查國內郵資,試算扣掉累進稅與社保後的實領薪資,查看給付上限如何影響病假收入,比較兩種退休帳戶的節稅與提撥上限,轉換包裹方向，找出放得下的取件櫃,拆算含稅價，檢查是否須分帳付款,按病假類型與日數比較給付,核對離職預告期與未休年假折現,按孩子年齡試算家庭抵稅額,用月租核對租屋押金,預估創業優惠到期後的社保支出,按尺寸與重量查信件和包裹郵資,用健康指數核對房東調整後的租金,估算接案的加值稅與每季社保費,比較自己請病假和照顧病童的給付,估算租金調漲幅度與房東稅負,比較信件寄法，估算快遞郵資,把青年減稅與額外兩筆薪資算進年收入,依房屋估值和所在市鎮算每年房產稅,看看接案扣掉稅費和社保能留多少,分開算買房登記費與每年房產稅,比較離職假期結算與在職休假補貼,比較外籍專家方案與一般所得稅,入住前算清押金和預付租金,查離職與退租要提前多久通知,比較自願離職與遭資遣的結算金額,比較簡易稅制與累進課稅的稅額,賣房後有多少利得要課稅,比較實重與材積重，檢查超規附加費,比較公積金與銀行房貸方案,按薪資和出勤日數估算員工分紅,把房租分成多張支票，加總入住費用,用計費重量比較標準與快捷郵資,按房產或專業資格檢查簽證條件,拆分底薪與津貼，估算失業保費,試算加班費和累積年假天數,查房東能漲多少租金、何時前要通知,換算每日 UMA，對照各區最低工資,比較租金繳付週期，再加計仲介費,看看主動辭職會影響多少離職金,拆分底薪與住房津貼，估算社保費,換算兩種曆法，對照合約天數,試算加班收入和未休年假折現,依持股比例分算天課與企業所得稅",
  "at-familienbonus": "at familienbonus Austria Familienbonus Plus 奧地利 Familienbonus Plus 奥地利 Familienbonus Plus Austria 奧地利 奥地利 Estimate the child tax credit by age. 比較只買進與買賣並用，如何回到目標配置,按日別算加班費，按年資查年假,估算路稅和無理賠保費折扣,分開估算買房印花稅與賣房利得稅,依尺寸、重量和目的地估算包裹運費,從發票總額反推服務稅,用收入和現有負債推估可貸金額,試算扣除 PAYE、USC 和 PRSI 後的實領,按比例估算第 13 薪和離職補償,比較自營業採單一或累進稅率的稅額,分別估算買方印花稅與賣方利得稅,加班或假日出勤，夜班加給一起算,試算房貸月付金和 MP2 儲蓄累積額,比較兩種材積公式算出的計費重量,看看所得稅和社保如何影響實領薪資,量信封厚度，檢查適用的郵件規格,比較資本利得與 ETF 贖回的稅負,核對租金漲幅和通知期限,扣掉免稅額後估算投資帳戶稅負,試算有薪假天數和休假薪資,查解僱或退租的通知截止日,扣掉負債，估算資產要繳多少稅,查離職預告期和租屋押金限制,依尺寸和重量查國內郵資,試算扣掉累進稅與社保後的實領薪資,查看給付上限如何影響病假收入,比較兩種退休帳戶的節稅與提撥上限,轉換包裹方向，找出放得下的取件櫃,拆算含稅價，檢查是否須分帳付款,按病假類型與日數比較給付,核對離職預告期與未休年假折現,按孩子年齡試算家庭抵稅額,用月租核對租屋押金,預估創業優惠到期後的社保支出,按尺寸與重量查信件和包裹郵資,用健康指數核對房東調整後的租金,估算接案的加值稅與每季社保費,比較自己請病假和照顧病童的給付,估算租金調漲幅度與房東稅負,比較信件寄法，估算快遞郵資,把青年減稅與額外兩筆薪資算進年收入,依房屋估值和所在市鎮算每年房產稅,看看接案扣掉稅費和社保能留多少,分開算買房登記費與每年房產稅,比較離職假期結算與在職休假補貼,比較外籍專家方案與一般所得稅,入住前算清押金和預付租金,查離職與退租要提前多久通知,比較自願離職與遭資遣的結算金額,比較簡易稅制與累進課稅的稅額,賣房後有多少利得要課稅,比較實重與材積重，檢查超規附加費,比較公積金與銀行房貸方案,按薪資和出勤日數估算員工分紅,把房租分成多張支票，加總入住費用,用計費重量比較標準與快捷郵資,按房產或專業資格檢查簽證條件,拆分底薪與津貼，估算失業保費,試算加班費和累積年假天數,查房東能漲多少租金、何時前要通知,換算每日 UMA，對照各區最低工資,比較租金繳付週期，再加計仲介費,看看主動辭職會影響多少離職金,拆分底薪與住房津貼，估算社保費,換算兩種曆法，對照合約天數,試算加班收入和未休年假折現,依持股比例分算天課與企業所得稅",
  "at-miet-kaution": "at miet kaution AT Rent Kaution & MRG (Austria) 奧地利租屋押金與 MRG 試算 奥地利租房押金与 MRG 测算 Austria 奧地利 奥地利 Check a rental deposit against monthly rent. 比較只買進與買賣並用，如何回到目標配置,按日別算加班費，按年資查年假,估算路稅和無理賠保費折扣,分開估算買房印花稅與賣房利得稅,依尺寸、重量和目的地估算包裹運費,從發票總額反推服務稅,用收入和現有負債推估可貸金額,試算扣除 PAYE、USC 和 PRSI 後的實領,按比例估算第 13 薪和離職補償,比較自營業採單一或累進稅率的稅額,分別估算買方印花稅與賣方利得稅,加班或假日出勤，夜班加給一起算,試算房貸月付金和 MP2 儲蓄累積額,比較兩種材積公式算出的計費重量,看看所得稅和社保如何影響實領薪資,量信封厚度，檢查適用的郵件規格,比較資本利得與 ETF 贖回的稅負,核對租金漲幅和通知期限,扣掉免稅額後估算投資帳戶稅負,試算有薪假天數和休假薪資,查解僱或退租的通知截止日,扣掉負債，估算資產要繳多少稅,查離職預告期和租屋押金限制,依尺寸和重量查國內郵資,試算扣掉累進稅與社保後的實領薪資,查看給付上限如何影響病假收入,比較兩種退休帳戶的節稅與提撥上限,轉換包裹方向，找出放得下的取件櫃,拆算含稅價，檢查是否須分帳付款,按病假類型與日數比較給付,核對離職預告期與未休年假折現,按孩子年齡試算家庭抵稅額,用月租核對租屋押金,預估創業優惠到期後的社保支出,按尺寸與重量查信件和包裹郵資,用健康指數核對房東調整後的租金,估算接案的加值稅與每季社保費,比較自己請病假和照顧病童的給付,估算租金調漲幅度與房東稅負,比較信件寄法，估算快遞郵資,把青年減稅與額外兩筆薪資算進年收入,依房屋估值和所在市鎮算每年房產稅,看看接案扣掉稅費和社保能留多少,分開算買房登記費與每年房產稅,比較離職假期結算與在職休假補貼,比較外籍專家方案與一般所得稅,入住前算清押金和預付租金,查離職與退租要提前多久通知,比較自願離職與遭資遣的結算金額,比較簡易稅制與累進課稅的稅額,賣房後有多少利得要課稅,比較實重與材積重，檢查超規附加費,比較公積金與銀行房貸方案,按薪資和出勤日數估算員工分紅,把房租分成多張支票，加總入住費用,用計費重量比較標準與快捷郵資,按房產或專業資格檢查簽證條件,拆分底薪與津貼，估算失業保費,試算加班費和累積年假天數,查房東能漲多少租金、何時前要通知,換算每日 UMA，對照各區最低工資,比較租金繳付週期，再加計仲介費,看看主動辭職會影響多少離職金,拆分底薪與住房津貼，估算社保費,換算兩種曆法，對照合約天數,試算加班收入和未休年假折現,依持股比例分算天課與企業所得稅",
  "pl-zus-ulga": "pl zus ulga PL B2B ZUS Relief Ladder (Poland) 波蘭新創 B2B ZUS 優惠階梯 波兰新创 B2B ZUS 优惠阶梯 Poland 波蘭 波兰 Forecast how contributions change as start-up relief expires. 比較只買進與買賣並用，如何回到目標配置,按日別算加班費，按年資查年假,估算路稅和無理賠保費折扣,分開估算買房印花稅與賣房利得稅,依尺寸、重量和目的地估算包裹運費,從發票總額反推服務稅,用收入和現有負債推估可貸金額,試算扣除 PAYE、USC 和 PRSI 後的實領,按比例估算第 13 薪和離職補償,比較自營業採單一或累進稅率的稅額,分別估算買方印花稅與賣方利得稅,加班或假日出勤，夜班加給一起算,試算房貸月付金和 MP2 儲蓄累積額,比較兩種材積公式算出的計費重量,看看所得稅和社保如何影響實領薪資,量信封厚度，檢查適用的郵件規格,比較資本利得與 ETF 贖回的稅負,核對租金漲幅和通知期限,扣掉免稅額後估算投資帳戶稅負,試算有薪假天數和休假薪資,查解僱或退租的通知截止日,扣掉負債，估算資產要繳多少稅,查離職預告期和租屋押金限制,依尺寸和重量查國內郵資,試算扣掉累進稅與社保後的實領薪資,查看給付上限如何影響病假收入,比較兩種退休帳戶的節稅與提撥上限,轉換包裹方向，找出放得下的取件櫃,拆算含稅價，檢查是否須分帳付款,按病假類型與日數比較給付,核對離職預告期與未休年假折現,按孩子年齡試算家庭抵稅額,用月租核對租屋押金,預估創業優惠到期後的社保支出,按尺寸與重量查信件和包裹郵資,用健康指數核對房東調整後的租金,估算接案的加值稅與每季社保費,比較自己請病假和照顧病童的給付,估算租金調漲幅度與房東稅負,比較信件寄法，估算快遞郵資,把青年減稅與額外兩筆薪資算進年收入,依房屋估值和所在市鎮算每年房產稅,看看接案扣掉稅費和社保能留多少,分開算買房登記費與每年房產稅,比較離職假期結算與在職休假補貼,比較外籍專家方案與一般所得稅,入住前算清押金和預付租金,查離職與退租要提前多久通知,比較自願離職與遭資遣的結算金額,比較簡易稅制與累進課稅的稅額,賣房後有多少利得要課稅,比較實重與材積重，檢查超規附加費,比較公積金與銀行房貸方案,按薪資和出勤日數估算員工分紅,把房租分成多張支票，加總入住費用,用計費重量比較標準與快捷郵資,按房產或專業資格檢查簽證條件,拆分底薪與津貼，估算失業保費,試算加班費和累積年假天數,查房東能漲多少租金、何時前要通知,換算每日 UMA，對照各區最低工資,比較租金繳付週期，再加計仲介費,看看主動辭職會影響多少離職金,拆分底薪與住房津貼，估算社保費,換算兩種曆法，對照合約天數,試算加班收入和未休年假折現,依持股比例分算天課與企業所得稅",
  "be-bpost-size": "be bpost size bpost Size & Postage (BE) 比利時 bpost 尺寸郵資 比利时 bpost 尺寸邮资 Belgium 比利時 比利时 Match a letter or parcel to a domestic postage rate. 比較只買進與買賣並用，如何回到目標配置,按日別算加班費，按年資查年假,估算路稅和無理賠保費折扣,分開估算買房印花稅與賣房利得稅,依尺寸、重量和目的地估算包裹運費,從發票總額反推服務稅,用收入和現有負債推估可貸金額,試算扣除 PAYE、USC 和 PRSI 後的實領,按比例估算第 13 薪和離職補償,比較自營業採單一或累進稅率的稅額,分別估算買方印花稅與賣方利得稅,加班或假日出勤，夜班加給一起算,試算房貸月付金和 MP2 儲蓄累積額,比較兩種材積公式算出的計費重量,看看所得稅和社保如何影響實領薪資,量信封厚度，檢查適用的郵件規格,比較資本利得與 ETF 贖回的稅負,核對租金漲幅和通知期限,扣掉免稅額後估算投資帳戶稅負,試算有薪假天數和休假薪資,查解僱或退租的通知截止日,扣掉負債，估算資產要繳多少稅,查離職預告期和租屋押金限制,依尺寸和重量查國內郵資,試算扣掉累進稅與社保後的實領薪資,查看給付上限如何影響病假收入,比較兩種退休帳戶的節稅與提撥上限,轉換包裹方向，找出放得下的取件櫃,拆算含稅價，檢查是否須分帳付款,按病假類型與日數比較給付,核對離職預告期與未休年假折現,按孩子年齡試算家庭抵稅額,用月租核對租屋押金,預估創業優惠到期後的社保支出,按尺寸與重量查信件和包裹郵資,用健康指數核對房東調整後的租金,估算接案的加值稅與每季社保費,比較自己請病假和照顧病童的給付,估算租金調漲幅度與房東稅負,比較信件寄法，估算快遞郵資,把青年減稅與額外兩筆薪資算進年收入,依房屋估值和所在市鎮算每年房產稅,看看接案扣掉稅費和社保能留多少,分開算買房登記費與每年房產稅,比較離職假期結算與在職休假補貼,比較外籍專家方案與一般所得稅,入住前算清押金和預付租金,查離職與退租要提前多久通知,比較自願離職與遭資遣的結算金額,比較簡易稅制與累進課稅的稅額,賣房後有多少利得要課稅,比較實重與材積重，檢查超規附加費,比較公積金與銀行房貸方案,按薪資和出勤日數估算員工分紅,把房租分成多張支票，加總入住費用,用計費重量比較標準與快捷郵資,按房產或專業資格檢查簽證條件,拆分底薪與津貼，估算失業保費,試算加班費和累積年假天數,查房東能漲多少租金、何時前要通知,換算每日 UMA，對照各區最低工資,比較租金繳付週期，再加計仲介費,看看主動辭職會影響多少離職金,拆分底薪與住房津貼，估算社保費,換算兩種曆法，對照合約天數,試算加班收入和未休年假折現,依持股比例分算天課與企業所得稅",
  "be-huur-index": "be huur index BE Rent Indexation (Belgium) 比利時租屋指數調漲試算 比利时租房指数调涨计算器 Belgium 比利時 比利时 Use the health index to check your new rent. 比較只買進與買賣並用，如何回到目標配置,按日別算加班費，按年資查年假,估算路稅和無理賠保費折扣,分開估算買房印花稅與賣房利得稅,依尺寸、重量和目的地估算包裹運費,從發票總額反推服務稅,用收入和現有負債推估可貸金額,試算扣除 PAYE、USC 和 PRSI 後的實領,按比例估算第 13 薪和離職補償,比較自營業採單一或累進稅率的稅額,分別估算買方印花稅與賣方利得稅,加班或假日出勤，夜班加給一起算,試算房貸月付金和 MP2 儲蓄累積額,比較兩種材積公式算出的計費重量,看看所得稅和社保如何影響實領薪資,量信封厚度，檢查適用的郵件規格,比較資本利得與 ETF 贖回的稅負,核對租金漲幅和通知期限,扣掉免稅額後估算投資帳戶稅負,試算有薪假天數和休假薪資,查解僱或退租的通知截止日,扣掉負債，估算資產要繳多少稅,查離職預告期和租屋押金限制,依尺寸和重量查國內郵資,試算扣掉累進稅與社保後的實領薪資,查看給付上限如何影響病假收入,比較兩種退休帳戶的節稅與提撥上限,轉換包裹方向，找出放得下的取件櫃,拆算含稅價，檢查是否須分帳付款,按病假類型與日數比較給付,核對離職預告期與未休年假折現,按孩子年齡試算家庭抵稅額,用月租核對租屋押金,預估創業優惠到期後的社保支出,按尺寸與重量查信件和包裹郵資,用健康指數核對房東調整後的租金,估算接案的加值稅與每季社保費,比較自己請病假和照顧病童的給付,估算租金調漲幅度與房東稅負,比較信件寄法，估算快遞郵資,把青年減稅與額外兩筆薪資算進年收入,依房屋估值和所在市鎮算每年房產稅,看看接案扣掉稅費和社保能留多少,分開算買房登記費與每年房產稅,比較離職假期結算與在職休假補貼,比較外籍專家方案與一般所得稅,入住前算清押金和預付租金,查離職與退租要提前多久通知,比較自願離職與遭資遣的結算金額,比較簡易稅制與累進課稅的稅額,賣房後有多少利得要課稅,比較實重與材積重，檢查超規附加費,比較公積金與銀行房貸方案,按薪資和出勤日數估算員工分紅,把房租分成多張支票，加總入住費用,用計費重量比較標準與快捷郵資,按房產或專業資格檢查簽證條件,拆分底薪與津貼，估算失業保費,試算加班費和累積年假天數,查房東能漲多少租金、何時前要通知,換算每日 UMA，對照各區最低工資,比較租金繳付週期，再加計仲介費,看看主動辭職會影響多少離職金,拆分底薪與住房津貼，估算社保費,換算兩種曆法，對照合約天數,試算加班收入和未休年假折現,依持股比例分算天課與企業所得稅",
  "be-btw-freelance": "be btw freelance BE Freelancer BTW & RSZ (Belgium) 比利時自僱 BTW 與季度社保 比利时自雇 BTW 与季度社保 Belgium 比利時 比利时 Estimate VAT and quarterly social contributions. 比較只買進與買賣並用，如何回到目標配置,按日別算加班費，按年資查年假,估算路稅和無理賠保費折扣,分開估算買房印花稅與賣房利得稅,依尺寸、重量和目的地估算包裹運費,從發票總額反推服務稅,用收入和現有負債推估可貸金額,試算扣除 PAYE、USC 和 PRSI 後的實領,按比例估算第 13 薪和離職補償,比較自營業採單一或累進稅率的稅額,分別估算買方印花稅與賣方利得稅,加班或假日出勤，夜班加給一起算,試算房貸月付金和 MP2 儲蓄累積額,比較兩種材積公式算出的計費重量,看看所得稅和社保如何影響實領薪資,量信封厚度，檢查適用的郵件規格,比較資本利得與 ETF 贖回的稅負,核對租金漲幅和通知期限,扣掉免稅額後估算投資帳戶稅負,試算有薪假天數和休假薪資,查解僱或退租的通知截止日,扣掉負債，估算資產要繳多少稅,查離職預告期和租屋押金限制,依尺寸和重量查國內郵資,試算扣掉累進稅與社保後的實領薪資,查看給付上限如何影響病假收入,比較兩種退休帳戶的節稅與提撥上限,轉換包裹方向，找出放得下的取件櫃,拆算含稅價，檢查是否須分帳付款,按病假類型與日數比較給付,核對離職預告期與未休年假折現,按孩子年齡試算家庭抵稅額,用月租核對租屋押金,預估創業優惠到期後的社保支出,按尺寸與重量查信件和包裹郵資,用健康指數核對房東調整後的租金,估算接案的加值稅與每季社保費,比較自己請病假和照顧病童的給付,估算租金調漲幅度與房東稅負,比較信件寄法，估算快遞郵資,把青年減稅與額外兩筆薪資算進年收入,依房屋估值和所在市鎮算每年房產稅,看看接案扣掉稅費和社保能留多少,分開算買房登記費與每年房產稅,比較離職假期結算與在職休假補貼,比較外籍專家方案與一般所得稅,入住前算清押金和預付租金,查離職與退租要提前多久通知,比較自願離職與遭資遣的結算金額,比較簡易稅制與累進課稅的稅額,賣房後有多少利得要課稅,比較實重與材積重，檢查超規附加費,比較公積金與銀行房貸方案,按薪資和出勤日數估算員工分紅,把房租分成多張支票，加總入住費用,用計費重量比較標準與快捷郵資,按房產或專業資格檢查簽證條件,拆分底薪與津貼，估算失業保費,試算加班費和累積年假天數,查房東能漲多少租金、何時前要通知,換算每日 UMA，對照各區最低工資,比較租金繳付週期，再加計仲介費,看看主動辭職會影響多少離職金,拆分底薪與住房津貼，估算社保費,換算兩種曆法，對照合約天數,試算加班收入和未休年假折現,依持股比例分算天課與企業所得稅",
  "se-vab-sjuklon": "se vab sjuklon Sweden Sick Pay & VAB 瑞典病假扣減與 VAB 給付 瑞典病假扣减与 VAB 津贴 Sweden 瑞典 瑞典 Compare sick pay with benefits for caring for a child. 比較只買進與買賣並用，如何回到目標配置,按日別算加班費，按年資查年假,估算路稅和無理賠保費折扣,分開估算買房印花稅與賣房利得稅,依尺寸、重量和目的地估算包裹運費,從發票總額反推服務稅,用收入和現有負債推估可貸金額,試算扣除 PAYE、USC 和 PRSI 後的實領,按比例估算第 13 薪和離職補償,比較自營業採單一或累進稅率的稅額,分別估算買方印花稅與賣方利得稅,加班或假日出勤，夜班加給一起算,試算房貸月付金和 MP2 儲蓄累積額,比較兩種材積公式算出的計費重量,看看所得稅和社保如何影響實領薪資,量信封厚度，檢查適用的郵件規格,比較資本利得與 ETF 贖回的稅負,核對租金漲幅和通知期限,扣掉免稅額後估算投資帳戶稅負,試算有薪假天數和休假薪資,查解僱或退租的通知截止日,扣掉負債，估算資產要繳多少稅,查離職預告期和租屋押金限制,依尺寸和重量查國內郵資,試算扣掉累進稅與社保後的實領薪資,查看給付上限如何影響病假收入,比較兩種退休帳戶的節稅與提撥上限,轉換包裹方向，找出放得下的取件櫃,拆算含稅價，檢查是否須分帳付款,按病假類型與日數比較給付,核對離職預告期與未休年假折現,按孩子年齡試算家庭抵稅額,用月租核對租屋押金,預估創業優惠到期後的社保支出,按尺寸與重量查信件和包裹郵資,用健康指數核對房東調整後的租金,估算接案的加值稅與每季社保費,比較自己請病假和照顧病童的給付,估算租金調漲幅度與房東稅負,比較信件寄法，估算快遞郵資,把青年減稅與額外兩筆薪資算進年收入,依房屋估值和所在市鎮算每年房產稅,看看接案扣掉稅費和社保能留多少,分開算買房登記費與每年房產稅,比較離職假期結算與在職休假補貼,比較外籍專家方案與一般所得稅,入住前算清押金和預付租金,查離職與退租要提前多久通知,比較自願離職與遭資遣的結算金額,比較簡易稅制與累進課稅的稅額,賣房後有多少利得要課稅,比較實重與材積重，檢查超規附加費,比較公積金與銀行房貸方案,按薪資和出勤日數估算員工分紅,把房租分成多張支票，加總入住費用,用計費重量比較標準與快捷郵資,按房產或專業資格檢查簽證條件,拆分底薪與津貼，估算失業保費,試算加班費和累積年假天數,查房東能漲多少租金、何時前要通知,換算每日 UMA，對照各區最低工資,比較租金繳付週期，再加計仲介費,看看主動辭職會影響多少離職金,拆分底薪與住房津貼，估算社保費,換算兩種曆法，對照合約天數,試算加班收入和未休年假折現,依持股比例分算天課與企業所得稅",
  "pt-arrendamento": "pt arrendamento PT Rent Update & Tax (Portugal) 葡萄牙租屋漲幅與房東稅 葡萄牙租房涨幅与房东税 Portugal 葡萄牙 葡萄牙 Estimate the rent increase and the landlord’s tax. 比較只買進與買賣並用，如何回到目標配置,按日別算加班費，按年資查年假,估算路稅和無理賠保費折扣,分開估算買房印花稅與賣房利得稅,依尺寸、重量和目的地估算包裹運費,從發票總額反推服務稅,用收入和現有負債推估可貸金額,試算扣除 PAYE、USC 和 PRSI 後的實領,按比例估算第 13 薪和離職補償,比較自營業採單一或累進稅率的稅額,分別估算買方印花稅與賣方利得稅,加班或假日出勤，夜班加給一起算,試算房貸月付金和 MP2 儲蓄累積額,比較兩種材積公式算出的計費重量,看看所得稅和社保如何影響實領薪資,量信封厚度，檢查適用的郵件規格,比較資本利得與 ETF 贖回的稅負,核對租金漲幅和通知期限,扣掉免稅額後估算投資帳戶稅負,試算有薪假天數和休假薪資,查解僱或退租的通知截止日,扣掉負債，估算資產要繳多少稅,查離職預告期和租屋押金限制,依尺寸和重量查國內郵資,試算扣掉累進稅與社保後的實領薪資,查看給付上限如何影響病假收入,比較兩種退休帳戶的節稅與提撥上限,轉換包裹方向，找出放得下的取件櫃,拆算含稅價，檢查是否須分帳付款,按病假類型與日數比較給付,核對離職預告期與未休年假折現,按孩子年齡試算家庭抵稅額,用月租核對租屋押金,預估創業優惠到期後的社保支出,按尺寸與重量查信件和包裹郵資,用健康指數核對房東調整後的租金,估算接案的加值稅與每季社保費,比較自己請病假和照顧病童的給付,估算租金調漲幅度與房東稅負,比較信件寄法，估算快遞郵資,把青年減稅與額外兩筆薪資算進年收入,依房屋估值和所在市鎮算每年房產稅,看看接案扣掉稅費和社保能留多少,分開算買房登記費與每年房產稅,比較離職假期結算與在職休假補貼,比較外籍專家方案與一般所得稅,入住前算清押金和預付租金,查離職與退租要提前多久通知,比較自願離職與遭資遣的結算金額,比較簡易稅制與累進課稅的稅額,賣房後有多少利得要課稅,比較實重與材積重，檢查超規附加費,比較公積金與銀行房貸方案,按薪資和出勤日數估算員工分紅,把房租分成多張支票，加總入住費用,用計費重量比較標準與快捷郵資,按房產或專業資格檢查簽證條件,拆分底薪與津貼，估算失業保費,試算加班費和累積年假天數,查房東能漲多少租金、何時前要通知,換算每日 UMA，對照各區最低工資,比較租金繳付週期，再加計仲介費,看看主動辭職會影響多少離職金,拆分底薪與住房津貼，估算社保費,換算兩種曆法，對照合約天數,試算加班收入和未休年假折現,依持股比例分算天課與企業所得稅",
  "pt-ctt-size": "pt ctt size CTT Portugal Size & Rate (PT) 葡萄牙 CTT 郵政尺寸運費 葡萄牙 CTT 邮政尺寸运费 Portugal 葡萄牙 葡萄牙 Compare letter classes and estimate express postage. 比較只買進與買賣並用，如何回到目標配置,按日別算加班費，按年資查年假,估算路稅和無理賠保費折扣,分開估算買房印花稅與賣房利得稅,依尺寸、重量和目的地估算包裹運費,從發票總額反推服務稅,用收入和現有負債推估可貸金額,試算扣除 PAYE、USC 和 PRSI 後的實領,按比例估算第 13 薪和離職補償,比較自營業採單一或累進稅率的稅額,分別估算買方印花稅與賣方利得稅,加班或假日出勤，夜班加給一起算,試算房貸月付金和 MP2 儲蓄累積額,比較兩種材積公式算出的計費重量,看看所得稅和社保如何影響實領薪資,量信封厚度，檢查適用的郵件規格,比較資本利得與 ETF 贖回的稅負,核對租金漲幅和通知期限,扣掉免稅額後估算投資帳戶稅負,試算有薪假天數和休假薪資,查解僱或退租的通知截止日,扣掉負債，估算資產要繳多少稅,查離職預告期和租屋押金限制,依尺寸和重量查國內郵資,試算扣掉累進稅與社保後的實領薪資,查看給付上限如何影響病假收入,比較兩種退休帳戶的節稅與提撥上限,轉換包裹方向，找出放得下的取件櫃,拆算含稅價，檢查是否須分帳付款,按病假類型與日數比較給付,核對離職預告期與未休年假折現,按孩子年齡試算家庭抵稅額,用月租核對租屋押金,預估創業優惠到期後的社保支出,按尺寸與重量查信件和包裹郵資,用健康指數核對房東調整後的租金,估算接案的加值稅與每季社保費,比較自己請病假和照顧病童的給付,估算租金調漲幅度與房東稅負,比較信件寄法，估算快遞郵資,把青年減稅與額外兩筆薪資算進年收入,依房屋估值和所在市鎮算每年房產稅,看看接案扣掉稅費和社保能留多少,分開算買房登記費與每年房產稅,比較離職假期結算與在職休假補貼,比較外籍專家方案與一般所得稅,入住前算清押金和預付租金,查離職與退租要提前多久通知,比較自願離職與遭資遣的結算金額,比較簡易稅制與累進課稅的稅額,賣房後有多少利得要課稅,比較實重與材積重，檢查超規附加費,比較公積金與銀行房貸方案,按薪資和出勤日數估算員工分紅,把房租分成多張支票，加總入住費用,用計費重量比較標準與快捷郵資,按房產或專業資格檢查簽證條件,拆分底薪與津貼，估算失業保費,試算加班費和累積年假天數,查房東能漲多少租金、何時前要通知,換算每日 UMA，對照各區最低工資,比較租金繳付週期，再加計仲介費,看看主動辭職會影響多少離職金,拆分底薪與住房津貼，估算社保費,換算兩種曆法，對照合約天數,試算加班收入和未休年假折現,依持股比例分算天課與企業所得稅",
  "pt-irs-netto": "pt irs netto PT 14-Month Net & IRS (Portugal) 葡萄牙 14 薪與 IRS Jovem 實領 葡萄牙 14 薪与 IRS Jovem 实领 Portugal 葡萄牙 葡萄牙 Estimate annual take-home pay with youth tax relief. 比較只買進與買賣並用，如何回到目標配置,按日別算加班費，按年資查年假,估算路稅和無理賠保費折扣,分開估算買房印花稅與賣房利得稅,依尺寸、重量和目的地估算包裹運費,從發票總額反推服務稅,用收入和現有負債推估可貸金額,試算扣除 PAYE、USC 和 PRSI 後的實領,按比例估算第 13 薪和離職補償,比較自營業採單一或累進稅率的稅額,分別估算買方印花稅與賣方利得稅,加班或假日出勤，夜班加給一起算,試算房貸月付金和 MP2 儲蓄累積額,比較兩種材積公式算出的計費重量,看看所得稅和社保如何影響實領薪資,量信封厚度，檢查適用的郵件規格,比較資本利得與 ETF 贖回的稅負,核對租金漲幅和通知期限,扣掉免稅額後估算投資帳戶稅負,試算有薪假天數和休假薪資,查解僱或退租的通知截止日,扣掉負債，估算資產要繳多少稅,查離職預告期和租屋押金限制,依尺寸和重量查國內郵資,試算扣掉累進稅與社保後的實領薪資,查看給付上限如何影響病假收入,比較兩種退休帳戶的節稅與提撥上限,轉換包裹方向，找出放得下的取件櫃,拆算含稅價，檢查是否須分帳付款,按病假類型與日數比較給付,核對離職預告期與未休年假折現,按孩子年齡試算家庭抵稅額,用月租核對租屋押金,預估創業優惠到期後的社保支出,按尺寸與重量查信件和包裹郵資,用健康指數核對房東調整後的租金,估算接案的加值稅與每季社保費,比較自己請病假和照顧病童的給付,估算租金調漲幅度與房東稅負,比較信件寄法，估算快遞郵資,把青年減稅與額外兩筆薪資算進年收入,依房屋估值和所在市鎮算每年房產稅,看看接案扣掉稅費和社保能留多少,分開算買房登記費與每年房產稅,比較離職假期結算與在職休假補貼,比較外籍專家方案與一般所得稅,入住前算清押金和預付租金,查離職與退租要提前多久通知,比較自願離職與遭資遣的結算金額,比較簡易稅制與累進課稅的稅額,賣房後有多少利得要課稅,比較實重與材積重，檢查超規附加費,比較公積金與銀行房貸方案,按薪資和出勤日數估算員工分紅,把房租分成多張支票，加總入住費用,用計費重量比較標準與快捷郵資,按房產或專業資格檢查簽證條件,拆分底薪與津貼，估算失業保費,試算加班費和累積年假天數,查房東能漲多少租金、何時前要通知,換算每日 UMA，對照各區最低工資,比較租金繳付週期，再加計仲介費,看看主動辭職會影響多少離職金,拆分底薪與住房津貼，估算社保費,換算兩種曆法，對照合約天數,試算加班收入和未休年假折現,依持股比例分算天課與企業所得稅",
  "pt-imi-calc": "pt imi calc PT IMI Property Tax Calc (Portugal) 葡萄牙房產稅 IMI 試算 葡萄牙房产税 IMI 试算 Portugal 葡萄牙 葡萄牙 Estimate annual tax by municipality and property value. 比較只買進與買賣並用，如何回到目標配置,按日別算加班費，按年資查年假,估算路稅和無理賠保費折扣,分開估算買房印花稅與賣房利得稅,依尺寸、重量和目的地估算包裹運費,從發票總額反推服務稅,用收入和現有負債推估可貸金額,試算扣除 PAYE、USC 和 PRSI 後的實領,按比例估算第 13 薪和離職補償,比較自營業採單一或累進稅率的稅額,分別估算買方印花稅與賣方利得稅,加班或假日出勤，夜班加給一起算,試算房貸月付金和 MP2 儲蓄累積額,比較兩種材積公式算出的計費重量,看看所得稅和社保如何影響實領薪資,量信封厚度，檢查適用的郵件規格,比較資本利得與 ETF 贖回的稅負,核對租金漲幅和通知期限,扣掉免稅額後估算投資帳戶稅負,試算有薪假天數和休假薪資,查解僱或退租的通知截止日,扣掉負債，估算資產要繳多少稅,查離職預告期和租屋押金限制,依尺寸和重量查國內郵資,試算扣掉累進稅與社保後的實領薪資,查看給付上限如何影響病假收入,比較兩種退休帳戶的節稅與提撥上限,轉換包裹方向，找出放得下的取件櫃,拆算含稅價，檢查是否須分帳付款,按病假類型與日數比較給付,核對離職預告期與未休年假折現,按孩子年齡試算家庭抵稅額,用月租核對租屋押金,預估創業優惠到期後的社保支出,按尺寸與重量查信件和包裹郵資,用健康指數核對房東調整後的租金,估算接案的加值稅與每季社保費,比較自己請病假和照顧病童的給付,估算租金調漲幅度與房東稅負,比較信件寄法，估算快遞郵資,把青年減稅與額外兩筆薪資算進年收入,依房屋估值和所在市鎮算每年房產稅,看看接案扣掉稅費和社保能留多少,分開算買房登記費與每年房產稅,比較離職假期結算與在職休假補貼,比較外籍專家方案與一般所得稅,入住前算清押金和預付租金,查離職與退租要提前多久通知,比較自願離職與遭資遣的結算金額,比較簡易稅制與累進課稅的稅額,賣房後有多少利得要課稅,比較實重與材積重，檢查超規附加費,比較公積金與銀行房貸方案,按薪資和出勤日數估算員工分紅,把房租分成多張支票，加總入住費用,用計費重量比較標準與快捷郵資,按房產或專業資格檢查簽證條件,拆分底薪與津貼，估算失業保費,試算加班費和累積年假天數,查房東能漲多少租金、何時前要通知,換算每日 UMA，對照各區最低工資,比較租金繳付週期，再加計仲介費,看看主動辭職會影響多少離職金,拆分底薪與住房津貼，估算社保費,換算兩種曆法，對照合約天數,試算加班收入和未休年假折現,依持股比例分算天課與企業所得稅",
  "pt-recibos-verdes": "pt recibos verdes PT Recibos Verdes Calc (Portugal) 葡萄牙自由業者 Recibos Verdes 葡萄牙自由职业者 Recibos Verdes Portugal 葡萄牙 葡萄牙 See what remains after freelance tax and contributions. 比較只買進與買賣並用，如何回到目標配置,按日別算加班費，按年資查年假,估算路稅和無理賠保費折扣,分開估算買房印花稅與賣房利得稅,依尺寸、重量和目的地估算包裹運費,從發票總額反推服務稅,用收入和現有負債推估可貸金額,試算扣除 PAYE、USC 和 PRSI 後的實領,按比例估算第 13 薪和離職補償,比較自營業採單一或累進稅率的稅額,分別估算買方印花稅與賣方利得稅,加班或假日出勤，夜班加給一起算,試算房貸月付金和 MP2 儲蓄累積額,比較兩種材積公式算出的計費重量,看看所得稅和社保如何影響實領薪資,量信封厚度，檢查適用的郵件規格,比較資本利得與 ETF 贖回的稅負,核對租金漲幅和通知期限,扣掉免稅額後估算投資帳戶稅負,試算有薪假天數和休假薪資,查解僱或退租的通知截止日,扣掉負債，估算資產要繳多少稅,查離職預告期和租屋押金限制,依尺寸和重量查國內郵資,試算扣掉累進稅與社保後的實領薪資,查看給付上限如何影響病假收入,比較兩種退休帳戶的節稅與提撥上限,轉換包裹方向，找出放得下的取件櫃,拆算含稅價，檢查是否須分帳付款,按病假類型與日數比較給付,核對離職預告期與未休年假折現,按孩子年齡試算家庭抵稅額,用月租核對租屋押金,預估創業優惠到期後的社保支出,按尺寸與重量查信件和包裹郵資,用健康指數核對房東調整後的租金,估算接案的加值稅與每季社保費,比較自己請病假和照顧病童的給付,估算租金調漲幅度與房東稅負,比較信件寄法，估算快遞郵資,把青年減稅與額外兩筆薪資算進年收入,依房屋估值和所在市鎮算每年房產稅,看看接案扣掉稅費和社保能留多少,分開算買房登記費與每年房產稅,比較離職假期結算與在職休假補貼,比較外籍專家方案與一般所得稅,入住前算清押金和預付租金,查離職與退租要提前多久通知,比較自願離職與遭資遣的結算金額,比較簡易稅制與累進課稅的稅額,賣房後有多少利得要課稅,比較實重與材積重，檢查超規附加費,比較公積金與銀行房貸方案,按薪資和出勤日數估算員工分紅,把房租分成多張支票，加總入住費用,用計費重量比較標準與快捷郵資,按房產或專業資格檢查簽證條件,拆分底薪與津貼，估算失業保費,試算加班費和累積年假天數,查房東能漲多少租金、何時前要通知,換算每日 UMA，對照各區最低工資,比較租金繳付週期，再加計仲介費,看看主動辭職會影響多少離職金,拆分底薪與住房津貼，估算社保費,換算兩種曆法，對照合約天數,試算加班收入和未休年假折現,依持股比例分算天課與企業所得稅",
  "dk-bolig-skat": "dk bolig skat DK Deed Duty & Property Tax 丹麥買房登記費與房產稅 丹麦买房登记费与房产税 Denmark 丹麥 丹麦 Separate purchase registration costs from annual taxes. 比較只買進與買賣並用，如何回到目標配置,按日別算加班費，按年資查年假,估算路稅和無理賠保費折扣,分開估算買房印花稅與賣房利得稅,依尺寸、重量和目的地估算包裹運費,從發票總額反推服務稅,用收入和現有負債推估可貸金額,試算扣除 PAYE、USC 和 PRSI 後的實領,按比例估算第 13 薪和離職補償,比較自營業採單一或累進稅率的稅額,分別估算買方印花稅與賣方利得稅,加班或假日出勤，夜班加給一起算,試算房貸月付金和 MP2 儲蓄累積額,比較兩種材積公式算出的計費重量,看看所得稅和社保如何影響實領薪資,量信封厚度，檢查適用的郵件規格,比較資本利得與 ETF 贖回的稅負,核對租金漲幅和通知期限,扣掉免稅額後估算投資帳戶稅負,試算有薪假天數和休假薪資,查解僱或退租的通知截止日,扣掉負債，估算資產要繳多少稅,查離職預告期和租屋押金限制,依尺寸和重量查國內郵資,試算扣掉累進稅與社保後的實領薪資,查看給付上限如何影響病假收入,比較兩種退休帳戶的節稅與提撥上限,轉換包裹方向，找出放得下的取件櫃,拆算含稅價，檢查是否須分帳付款,按病假類型與日數比較給付,核對離職預告期與未休年假折現,按孩子年齡試算家庭抵稅額,用月租核對租屋押金,預估創業優惠到期後的社保支出,按尺寸與重量查信件和包裹郵資,用健康指數核對房東調整後的租金,估算接案的加值稅與每季社保費,比較自己請病假和照顧病童的給付,估算租金調漲幅度與房東稅負,比較信件寄法，估算快遞郵資,把青年減稅與額外兩筆薪資算進年收入,依房屋估值和所在市鎮算每年房產稅,看看接案扣掉稅費和社保能留多少,分開算買房登記費與每年房產稅,比較離職假期結算與在職休假補貼,比較外籍專家方案與一般所得稅,入住前算清押金和預付租金,查離職與退租要提前多久通知,比較自願離職與遭資遣的結算金額,比較簡易稅制與累進課稅的稅額,賣房後有多少利得要課稅,比較實重與材積重，檢查超規附加費,比較公積金與銀行房貸方案,按薪資和出勤日數估算員工分紅,把房租分成多張支票，加總入住費用,用計費重量比較標準與快捷郵資,按房產或專業資格檢查簽證條件,拆分底薪與津貼，估算失業保費,試算加班費和累積年假天數,查房東能漲多少租金、何時前要通知,換算每日 UMA，對照各區最低工資,比較租金繳付週期，再加計仲介費,看看主動辭職會影響多少離職金,拆分底薪與住房津貼，估算社保費,換算兩種曆法，對照合約天數,試算加班收入和未休年假折現,依持股比例分算天課與企業所得稅",
  "dk-feriepenge": "dk feriepenge DK Feriepenge Calculator (Denmark) 丹麥新假期法 12.5% 試算 丹麦新假期法 12.5% 试算 Denmark 丹麥 丹麦 Compare accrued holiday pay with a holiday supplement. 比較只買進與買賣並用，如何回到目標配置,按日別算加班費，按年資查年假,估算路稅和無理賠保費折扣,分開估算買房印花稅與賣房利得稅,依尺寸、重量和目的地估算包裹運費,從發票總額反推服務稅,用收入和現有負債推估可貸金額,試算扣除 PAYE、USC 和 PRSI 後的實領,按比例估算第 13 薪和離職補償,比較自營業採單一或累進稅率的稅額,分別估算買方印花稅與賣方利得稅,加班或假日出勤，夜班加給一起算,試算房貸月付金和 MP2 儲蓄累積額,比較兩種材積公式算出的計費重量,看看所得稅和社保如何影響實領薪資,量信封厚度，檢查適用的郵件規格,比較資本利得與 ETF 贖回的稅負,核對租金漲幅和通知期限,扣掉免稅額後估算投資帳戶稅負,試算有薪假天數和休假薪資,查解僱或退租的通知截止日,扣掉負債，估算資產要繳多少稅,查離職預告期和租屋押金限制,依尺寸和重量查國內郵資,試算扣掉累進稅與社保後的實領薪資,查看給付上限如何影響病假收入,比較兩種退休帳戶的節稅與提撥上限,轉換包裹方向，找出放得下的取件櫃,拆算含稅價，檢查是否須分帳付款,按病假類型與日數比較給付,核對離職預告期與未休年假折現,按孩子年齡試算家庭抵稅額,用月租核對租屋押金,預估創業優惠到期後的社保支出,按尺寸與重量查信件和包裹郵資,用健康指數核對房東調整後的租金,估算接案的加值稅與每季社保費,比較自己請病假和照顧病童的給付,估算租金調漲幅度與房東稅負,比較信件寄法，估算快遞郵資,把青年減稅與額外兩筆薪資算進年收入,依房屋估值和所在市鎮算每年房產稅,看看接案扣掉稅費和社保能留多少,分開算買房登記費與每年房產稅,比較離職假期結算與在職休假補貼,比較外籍專家方案與一般所得稅,入住前算清押金和預付租金,查離職與退租要提前多久通知,比較自願離職與遭資遣的結算金額,比較簡易稅制與累進課稅的稅額,賣房後有多少利得要課稅,比較實重與材積重，檢查超規附加費,比較公積金與銀行房貸方案,按薪資和出勤日數估算員工分紅,把房租分成多張支票，加總入住費用,用計費重量比較標準與快捷郵資,按房產或專業資格檢查簽證條件,拆分底薪與津貼，估算失業保費,試算加班費和累積年假天數,查房東能漲多少租金、何時前要通知,換算每日 UMA，對照各區最低工資,比較租金繳付週期，再加計仲介費,看看主動辭職會影響多少離職金,拆分底薪與住房津貼，估算社保費,換算兩種曆法，對照合約天數,試算加班收入和未休年假折現,依持股比例分算天課與企業所得稅",
  "dk-forskerordning": "dk forskerordning DK Expat Tax 32.84% (Denmark) 丹麥外籍專家 32.84% 平稅（丹麥） 丹麦外籍专家 32.84% 平税（丹麦） Denmark 丹麥 丹麦 Compare the expat tax scheme with ordinary income tax. 比較只買進與買賣並用，如何回到目標配置,按日別算加班費，按年資查年假,估算路稅和無理賠保費折扣,分開估算買房印花稅與賣房利得稅,依尺寸、重量和目的地估算包裹運費,從發票總額反推服務稅,用收入和現有負債推估可貸金額,試算扣除 PAYE、USC 和 PRSI 後的實領,按比例估算第 13 薪和離職補償,比較自營業採單一或累進稅率的稅額,分別估算買方印花稅與賣方利得稅,加班或假日出勤，夜班加給一起算,試算房貸月付金和 MP2 儲蓄累積額,比較兩種材積公式算出的計費重量,看看所得稅和社保如何影響實領薪資,量信封厚度，檢查適用的郵件規格,比較資本利得與 ETF 贖回的稅負,核對租金漲幅和通知期限,扣掉免稅額後估算投資帳戶稅負,試算有薪假天數和休假薪資,查解僱或退租的通知截止日,扣掉負債，估算資產要繳多少稅,查離職預告期和租屋押金限制,依尺寸和重量查國內郵資,試算扣掉累進稅與社保後的實領薪資,查看給付上限如何影響病假收入,比較兩種退休帳戶的節稅與提撥上限,轉換包裹方向，找出放得下的取件櫃,拆算含稅價，檢查是否須分帳付款,按病假類型與日數比較給付,核對離職預告期與未休年假折現,按孩子年齡試算家庭抵稅額,用月租核對租屋押金,預估創業優惠到期後的社保支出,按尺寸與重量查信件和包裹郵資,用健康指數核對房東調整後的租金,估算接案的加值稅與每季社保費,比較自己請病假和照顧病童的給付,估算租金調漲幅度與房東稅負,比較信件寄法，估算快遞郵資,把青年減稅與額外兩筆薪資算進年收入,依房屋估值和所在市鎮算每年房產稅,看看接案扣掉稅費和社保能留多少,分開算買房登記費與每年房產稅,比較離職假期結算與在職休假補貼,比較外籍專家方案與一般所得稅,入住前算清押金和預付租金,查離職與退租要提前多久通知,比較自願離職與遭資遣的結算金額,比較簡易稅制與累進課稅的稅額,賣房後有多少利得要課稅,比較實重與材積重，檢查超規附加費,比較公積金與銀行房貸方案,按薪資和出勤日數估算員工分紅,把房租分成多張支票，加總入住費用,用計費重量比較標準與快捷郵資,按房產或專業資格檢查簽證條件,拆分底薪與津貼，估算失業保費,試算加班費和累積年假天數,查房東能漲多少租金、何時前要通知,換算每日 UMA，對照各區最低工資,比較租金繳付週期，再加計仲介費,看看主動辭職會影響多少離職金,拆分底薪與住房津貼，估算社保費,換算兩種曆法，對照合約天數,試算加班收入和未休年假折現,依持股比例分算天課與企業所得稅",
  "dk-leje-depositum": "dk leje depositum DK Rent Depositum Check (Denmark) 丹麥租屋押金上限與退租清單 (丹麥) 丹麦租房押金上限与退租清单 (丹麦) Denmark 丹麥 丹麦 Add up rent in advance and the deposit before moving in. 比較只買進與買賣並用，如何回到目標配置,按日別算加班費，按年資查年假,估算路稅和無理賠保費折扣,分開估算買房印花稅與賣房利得稅,依尺寸、重量和目的地估算包裹運費,從發票總額反推服務稅,用收入和現有負債推估可貸金額,試算扣除 PAYE、USC 和 PRSI 後的實領,按比例估算第 13 薪和離職補償,比較自營業採單一或累進稅率的稅額,分別估算買方印花稅與賣方利得稅,加班或假日出勤，夜班加給一起算,試算房貸月付金和 MP2 儲蓄累積額,比較兩種材積公式算出的計費重量,看看所得稅和社保如何影響實領薪資,量信封厚度，檢查適用的郵件規格,比較資本利得與 ETF 贖回的稅負,核對租金漲幅和通知期限,扣掉免稅額後估算投資帳戶稅負,試算有薪假天數和休假薪資,查解僱或退租的通知截止日,扣掉負債，估算資產要繳多少稅,查離職預告期和租屋押金限制,依尺寸和重量查國內郵資,試算扣掉累進稅與社保後的實領薪資,查看給付上限如何影響病假收入,比較兩種退休帳戶的節稅與提撥上限,轉換包裹方向，找出放得下的取件櫃,拆算含稅價，檢查是否須分帳付款,按病假類型與日數比較給付,核對離職預告期與未休年假折現,按孩子年齡試算家庭抵稅額,用月租核對租屋押金,預估創業優惠到期後的社保支出,按尺寸與重量查信件和包裹郵資,用健康指數核對房東調整後的租金,估算接案的加值稅與每季社保費,比較自己請病假和照顧病童的給付,估算租金調漲幅度與房東稅負,比較信件寄法，估算快遞郵資,把青年減稅與額外兩筆薪資算進年收入,依房屋估值和所在市鎮算每年房產稅,看看接案扣掉稅費和社保能留多少,分開算買房登記費與每年房產稅,比較離職假期結算與在職休假補貼,比較外籍專家方案與一般所得稅,入住前算清押金和預付租金,查離職與退租要提前多久通知,比較自願離職與遭資遣的結算金額,比較簡易稅制與累進課稅的稅額,賣房後有多少利得要課稅,比較實重與材積重，檢查超規附加費,比較公積金與銀行房貸方案,按薪資和出勤日數估算員工分紅,把房租分成多張支票，加總入住費用,用計費重量比較標準與快捷郵資,按房產或專業資格檢查簽證條件,拆分底薪與津貼，估算失業保費,試算加班費和累積年假天數,查房東能漲多少租金、何時前要通知,換算每日 UMA，對照各區最低工資,比較租金繳付週期，再加計仲介費,看看主動辭職會影響多少離職金,拆分底薪與住房津貼，估算社保費,換算兩種曆法，對照合約天數,試算加班收入和未休年假折現,依持股比例分算天課與企業所得稅",
  "dk-opsigelse": "dk opsigelse DK Job & Rent Notice (Denmark) 丹麥白領解約與退租期 (DK) 丹麦白领解约与退租期 (DK) Denmark 丹麥 丹麦 Check notice dates for leaving a job or a lease. 比較只買進與買賣並用，如何回到目標配置,按日別算加班費，按年資查年假,估算路稅和無理賠保費折扣,分開估算買房印花稅與賣房利得稅,依尺寸、重量和目的地估算包裹運費,從發票總額反推服務稅,用收入和現有負債推估可貸金額,試算扣除 PAYE、USC 和 PRSI 後的實領,按比例估算第 13 薪和離職補償,比較自營業採單一或累進稅率的稅額,分別估算買方印花稅與賣方利得稅,加班或假日出勤，夜班加給一起算,試算房貸月付金和 MP2 儲蓄累積額,比較兩種材積公式算出的計費重量,看看所得稅和社保如何影響實領薪資,量信封厚度，檢查適用的郵件規格,比較資本利得與 ETF 贖回的稅負,核對租金漲幅和通知期限,扣掉免稅額後估算投資帳戶稅負,試算有薪假天數和休假薪資,查解僱或退租的通知截止日,扣掉負債，估算資產要繳多少稅,查離職預告期和租屋押金限制,依尺寸和重量查國內郵資,試算扣掉累進稅與社保後的實領薪資,查看給付上限如何影響病假收入,比較兩種退休帳戶的節稅與提撥上限,轉換包裹方向，找出放得下的取件櫃,拆算含稅價，檢查是否須分帳付款,按病假類型與日數比較給付,核對離職預告期與未休年假折現,按孩子年齡試算家庭抵稅額,用月租核對租屋押金,預估創業優惠到期後的社保支出,按尺寸與重量查信件和包裹郵資,用健康指數核對房東調整後的租金,估算接案的加值稅與每季社保費,比較自己請病假和照顧病童的給付,估算租金調漲幅度與房東稅負,比較信件寄法，估算快遞郵資,把青年減稅與額外兩筆薪資算進年收入,依房屋估值和所在市鎮算每年房產稅,看看接案扣掉稅費和社保能留多少,分開算買房登記費與每年房產稅,比較離職假期結算與在職休假補貼,比較外籍專家方案與一般所得稅,入住前算清押金和預付租金,查離職與退租要提前多久通知,比較自願離職與遭資遣的結算金額,比較簡易稅制與累進課稅的稅額,賣房後有多少利得要課稅,比較實重與材積重，檢查超規附加費,比較公積金與銀行房貸方案,按薪資和出勤日數估算員工分紅,把房租分成多張支票，加總入住費用,用計費重量比較標準與快捷郵資,按房產或專業資格檢查簽證條件,拆分底薪與津貼，估算失業保費,試算加班費和累積年假天數,查房東能漲多少租金、何時前要通知,換算每日 UMA，對照各區最低工資,比較租金繳付週期，再加計仲介費,看看主動辭職會影響多少離職金,拆分底薪與住房津貼，估算社保費,換算兩種曆法，對照合約天數,試算加班收入和未休年假折現,依持股比例分算天課與企業所得稅",
  "mx-finiquito": "mx finiquito MX Finiquito & Liquidación (Mexico) 墨西哥 Finiquito 與資遣費試算 (MX) 墨西哥 Finiquito 与遣散费计算 (MX) Mexico 墨西哥 墨西哥 Compare final pay after resignation and dismissal. 比較只買進與買賣並用，如何回到目標配置,按日別算加班費，按年資查年假,估算路稅和無理賠保費折扣,分開估算買房印花稅與賣房利得稅,依尺寸、重量和目的地估算包裹運費,從發票總額反推服務稅,用收入和現有負債推估可貸金額,試算扣除 PAYE、USC 和 PRSI 後的實領,按比例估算第 13 薪和離職補償,比較自營業採單一或累進稅率的稅額,分別估算買方印花稅與賣方利得稅,加班或假日出勤，夜班加給一起算,試算房貸月付金和 MP2 儲蓄累積額,比較兩種材積公式算出的計費重量,看看所得稅和社保如何影響實領薪資,量信封厚度，檢查適用的郵件規格,比較資本利得與 ETF 贖回的稅負,核對租金漲幅和通知期限,扣掉免稅額後估算投資帳戶稅負,試算有薪假天數和休假薪資,查解僱或退租的通知截止日,扣掉負債，估算資產要繳多少稅,查離職預告期和租屋押金限制,依尺寸和重量查國內郵資,試算扣掉累進稅與社保後的實領薪資,查看給付上限如何影響病假收入,比較兩種退休帳戶的節稅與提撥上限,轉換包裹方向，找出放得下的取件櫃,拆算含稅價，檢查是否須分帳付款,按病假類型與日數比較給付,核對離職預告期與未休年假折現,按孩子年齡試算家庭抵稅額,用月租核對租屋押金,預估創業優惠到期後的社保支出,按尺寸與重量查信件和包裹郵資,用健康指數核對房東調整後的租金,估算接案的加值稅與每季社保費,比較自己請病假和照顧病童的給付,估算租金調漲幅度與房東稅負,比較信件寄法，估算快遞郵資,把青年減稅與額外兩筆薪資算進年收入,依房屋估值和所在市鎮算每年房產稅,看看接案扣掉稅費和社保能留多少,分開算買房登記費與每年房產稅,比較離職假期結算與在職休假補貼,比較外籍專家方案與一般所得稅,入住前算清押金和預付租金,查離職與退租要提前多久通知,比較自願離職與遭資遣的結算金額,比較簡易稅制與累進課稅的稅額,賣房後有多少利得要課稅,比較實重與材積重，檢查超規附加費,比較公積金與銀行房貸方案,按薪資和出勤日數估算員工分紅,把房租分成多張支票，加總入住費用,用計費重量比較標準與快捷郵資,按房產或專業資格檢查簽證條件,拆分底薪與津貼，估算失業保費,試算加班費和累積年假天數,查房東能漲多少租金、何時前要通知,換算每日 UMA，對照各區最低工資,比較租金繳付週期，再加計仲介費,看看主動辭職會影響多少離職金,拆分底薪與住房津貼，估算社保費,換算兩種曆法，對照合約天數,試算加班收入和未休年假折現,依持股比例分算天課與企業所得稅",
  "mx-resico-tax": "mx resico tax MX RESICO 1–2.5% vs PFAE (Mexico) 墨西哥 RESICO 1–2.5% 稅比較 墨西哥 RESICO 1–2.5% 税比较 Mexico 墨西哥 墨西哥 Compare simplified and progressive income tax. 比較只買進與買賣並用，如何回到目標配置,按日別算加班費，按年資查年假,估算路稅和無理賠保費折扣,分開估算買房印花稅與賣房利得稅,依尺寸、重量和目的地估算包裹運費,從發票總額反推服務稅,用收入和現有負債推估可貸金額,試算扣除 PAYE、USC 和 PRSI 後的實領,按比例估算第 13 薪和離職補償,比較自營業採單一或累進稅率的稅額,分別估算買方印花稅與賣方利得稅,加班或假日出勤，夜班加給一起算,試算房貸月付金和 MP2 儲蓄累積額,比較兩種材積公式算出的計費重量,看看所得稅和社保如何影響實領薪資,量信封厚度，檢查適用的郵件規格,比較資本利得與 ETF 贖回的稅負,核對租金漲幅和通知期限,扣掉免稅額後估算投資帳戶稅負,試算有薪假天數和休假薪資,查解僱或退租的通知截止日,扣掉負債，估算資產要繳多少稅,查離職預告期和租屋押金限制,依尺寸和重量查國內郵資,試算扣掉累進稅與社保後的實領薪資,查看給付上限如何影響病假收入,比較兩種退休帳戶的節稅與提撥上限,轉換包裹方向，找出放得下的取件櫃,拆算含稅價，檢查是否須分帳付款,按病假類型與日數比較給付,核對離職預告期與未休年假折現,按孩子年齡試算家庭抵稅額,用月租核對租屋押金,預估創業優惠到期後的社保支出,按尺寸與重量查信件和包裹郵資,用健康指數核對房東調整後的租金,估算接案的加值稅與每季社保費,比較自己請病假和照顧病童的給付,估算租金調漲幅度與房東稅負,比較信件寄法，估算快遞郵資,把青年減稅與額外兩筆薪資算進年收入,依房屋估值和所在市鎮算每年房產稅,看看接案扣掉稅費和社保能留多少,分開算買房登記費與每年房產稅,比較離職假期結算與在職休假補貼,比較外籍專家方案與一般所得稅,入住前算清押金和預付租金,查離職與退租要提前多久通知,比較自願離職與遭資遣的結算金額,比較簡易稅制與累進課稅的稅額,賣房後有多少利得要課稅,比較實重與材積重，檢查超規附加費,比較公積金與銀行房貸方案,按薪資和出勤日數估算員工分紅,把房租分成多張支票，加總入住費用,用計費重量比較標準與快捷郵資,按房產或專業資格檢查簽證條件,拆分底薪與津貼，估算失業保費,試算加班費和累積年假天數,查房東能漲多少租金、何時前要通知,換算每日 UMA，對照各區最低工資,比較租金繳付週期，再加計仲介費,看看主動辭職會影響多少離職金,拆分底薪與住房津貼，估算社保費,換算兩種曆法，對照合約天數,試算加班收入和未休年假折現,依持股比例分算天課與企業所得稅",
  "pt-mais-valias": "pt mais valias PT Property Mais-Valias (Portugal) 葡萄牙賣房資本利得稅 葡萄牙卖房资本利得税 Portugal 葡萄牙 葡萄牙 Estimate taxable gains after selling a home. 比較只買進與買賣並用，如何回到目標配置,按日別算加班費，按年資查年假,估算路稅和無理賠保費折扣,分開估算買房印花稅與賣房利得稅,依尺寸、重量和目的地估算包裹運費,從發票總額反推服務稅,用收入和現有負債推估可貸金額,試算扣除 PAYE、USC 和 PRSI 後的實領,按比例估算第 13 薪和離職補償,比較自營業採單一或累進稅率的稅額,分別估算買方印花稅與賣方利得稅,加班或假日出勤，夜班加給一起算,試算房貸月付金和 MP2 儲蓄累積額,比較兩種材積公式算出的計費重量,看看所得稅和社保如何影響實領薪資,量信封厚度，檢查適用的郵件規格,比較資本利得與 ETF 贖回的稅負,核對租金漲幅和通知期限,扣掉免稅額後估算投資帳戶稅負,試算有薪假天數和休假薪資,查解僱或退租的通知截止日,扣掉負債，估算資產要繳多少稅,查離職預告期和租屋押金限制,依尺寸和重量查國內郵資,試算扣掉累進稅與社保後的實領薪資,查看給付上限如何影響病假收入,比較兩種退休帳戶的節稅與提撥上限,轉換包裹方向，找出放得下的取件櫃,拆算含稅價，檢查是否須分帳付款,按病假類型與日數比較給付,核對離職預告期與未休年假折現,按孩子年齡試算家庭抵稅額,用月租核對租屋押金,預估創業優惠到期後的社保支出,按尺寸與重量查信件和包裹郵資,用健康指數核對房東調整後的租金,估算接案的加值稅與每季社保費,比較自己請病假和照顧病童的給付,估算租金調漲幅度與房東稅負,比較信件寄法，估算快遞郵資,把青年減稅與額外兩筆薪資算進年收入,依房屋估值和所在市鎮算每年房產稅,看看接案扣掉稅費和社保能留多少,分開算買房登記費與每年房產稅,比較離職假期結算與在職休假補貼,比較外籍專家方案與一般所得稅,入住前算清押金和預付租金,查離職與退租要提前多久通知,比較自願離職與遭資遣的結算金額,比較簡易稅制與累進課稅的稅額,賣房後有多少利得要課稅,比較實重與材積重，檢查超規附加費,比較公積金與銀行房貸方案,按薪資和出勤日數估算員工分紅,把房租分成多張支票，加總入住費用,用計費重量比較標準與快捷郵資,按房產或專業資格檢查簽證條件,拆分底薪與津貼，估算失業保費,試算加班費和累積年假天數,查房東能漲多少租金、何時前要通知,換算每日 UMA，對照各區最低工資,比較租金繳付週期，再加計仲介費,看看主動辭職會影響多少離職金,拆分底薪與住房津貼，估算社保費,換算兩種曆法，對照合約天數,試算加班收入和未休年假折現,依持股比例分算天課與企業所得稅",
  "mx-envio-vol": "mx envio vol MX Parcel Vol Weight Calc (Mexico) 墨西哥國內快遞體積重試算 (MX) 墨西哥国内快递体积重试算 (MX) Mexico 墨西哥 墨西哥 Compare parcel weight with volumetric weight and check surcharges. 比較只買進與買賣並用，如何回到目標配置,按日別算加班費，按年資查年假,估算路稅和無理賠保費折扣,分開估算買房印花稅與賣房利得稅,依尺寸、重量和目的地估算包裹運費,從發票總額反推服務稅,用收入和現有負債推估可貸金額,試算扣除 PAYE、USC 和 PRSI 後的實領,按比例估算第 13 薪和離職補償,比較自營業採單一或累進稅率的稅額,分別估算買方印花稅與賣方利得稅,加班或假日出勤，夜班加給一起算,試算房貸月付金和 MP2 儲蓄累積額,比較兩種材積公式算出的計費重量,看看所得稅和社保如何影響實領薪資,量信封厚度，檢查適用的郵件規格,比較資本利得與 ETF 贖回的稅負,核對租金漲幅和通知期限,扣掉免稅額後估算投資帳戶稅負,試算有薪假天數和休假薪資,查解僱或退租的通知截止日,扣掉負債，估算資產要繳多少稅,查離職預告期和租屋押金限制,依尺寸和重量查國內郵資,試算扣掉累進稅與社保後的實領薪資,查看給付上限如何影響病假收入,比較兩種退休帳戶的節稅與提撥上限,轉換包裹方向，找出放得下的取件櫃,拆算含稅價，檢查是否須分帳付款,按病假類型與日數比較給付,核對離職預告期與未休年假折現,按孩子年齡試算家庭抵稅額,用月租核對租屋押金,預估創業優惠到期後的社保支出,按尺寸與重量查信件和包裹郵資,用健康指數核對房東調整後的租金,估算接案的加值稅與每季社保費,比較自己請病假和照顧病童的給付,估算租金調漲幅度與房東稅負,比較信件寄法，估算快遞郵資,把青年減稅與額外兩筆薪資算進年收入,依房屋估值和所在市鎮算每年房產稅,看看接案扣掉稅費和社保能留多少,分開算買房登記費與每年房產稅,比較離職假期結算與在職休假補貼,比較外籍專家方案與一般所得稅,入住前算清押金和預付租金,查離職與退租要提前多久通知,比較自願離職與遭資遣的結算金額,比較簡易稅制與累進課稅的稅額,賣房後有多少利得要課稅,比較實重與材積重，檢查超規附加費,比較公積金與銀行房貸方案,按薪資和出勤日數估算員工分紅,把房租分成多張支票，加總入住費用,用計費重量比較標準與快捷郵資,按房產或專業資格檢查簽證條件,拆分底薪與津貼，估算失業保費,試算加班費和累積年假天數,查房東能漲多少租金、何時前要通知,換算每日 UMA，對照各區最低工資,比較租金繳付週期，再加計仲介費,看看主動辭職會影響多少離職金,拆分底薪與住房津貼，估算社保費,換算兩種曆法，對照合約天數,試算加班收入和未休年假折現,依持股比例分算天課與企業所得稅",
  "mx-infonavit-pts": "mx infonavit pts MX Infonavit & Mortgage 墨西哥 Infonavit 公積金與房貸 墨西哥 Infonavit 公积金与房贷 Mexico 墨西哥 墨西哥 Compare an Infonavit mortgage with a bank loan. 比較只買進與買賣並用，如何回到目標配置,按日別算加班費，按年資查年假,估算路稅和無理賠保費折扣,分開估算買房印花稅與賣房利得稅,依尺寸、重量和目的地估算包裹運費,從發票總額反推服務稅,用收入和現有負債推估可貸金額,試算扣除 PAYE、USC 和 PRSI 後的實領,按比例估算第 13 薪和離職補償,比較自營業採單一或累進稅率的稅額,分別估算買方印花稅與賣方利得稅,加班或假日出勤，夜班加給一起算,試算房貸月付金和 MP2 儲蓄累積額,比較兩種材積公式算出的計費重量,看看所得稅和社保如何影響實領薪資,量信封厚度，檢查適用的郵件規格,比較資本利得與 ETF 贖回的稅負,核對租金漲幅和通知期限,扣掉免稅額後估算投資帳戶稅負,試算有薪假天數和休假薪資,查解僱或退租的通知截止日,扣掉負債，估算資產要繳多少稅,查離職預告期和租屋押金限制,依尺寸和重量查國內郵資,試算扣掉累進稅與社保後的實領薪資,查看給付上限如何影響病假收入,比較兩種退休帳戶的節稅與提撥上限,轉換包裹方向，找出放得下的取件櫃,拆算含稅價，檢查是否須分帳付款,按病假類型與日數比較給付,核對離職預告期與未休年假折現,按孩子年齡試算家庭抵稅額,用月租核對租屋押金,預估創業優惠到期後的社保支出,按尺寸與重量查信件和包裹郵資,用健康指數核對房東調整後的租金,估算接案的加值稅與每季社保費,比較自己請病假和照顧病童的給付,估算租金調漲幅度與房東稅負,比較信件寄法，估算快遞郵資,把青年減稅與額外兩筆薪資算進年收入,依房屋估值和所在市鎮算每年房產稅,看看接案扣掉稅費和社保能留多少,分開算買房登記費與每年房產稅,比較離職假期結算與在職休假補貼,比較外籍專家方案與一般所得稅,入住前算清押金和預付租金,查離職與退租要提前多久通知,比較自願離職與遭資遣的結算金額,比較簡易稅制與累進課稅的稅額,賣房後有多少利得要課稅,比較實重與材積重，檢查超規附加費,比較公積金與銀行房貸方案,按薪資和出勤日數估算員工分紅,把房租分成多張支票，加總入住費用,用計費重量比較標準與快捷郵資,按房產或專業資格檢查簽證條件,拆分底薪與津貼，估算失業保費,試算加班費和累積年假天數,查房東能漲多少租金、何時前要通知,換算每日 UMA，對照各區最低工資,比較租金繳付週期，再加計仲介費,看看主動辭職會影響多少離職金,拆分底薪與住房津貼，估算社保費,換算兩種曆法，對照合約天數,試算加班收入和未休年假折現,依持股比例分算天課與企業所得稅",
  "mx-ptu-calc": "mx ptu calc MX PTU Profit Sharing (Mexico) 墨西哥法定員工分紅 PTU 墨西哥法定员工分红 PTU Mexico 墨西哥 墨西哥 Estimate a profit share from pay and days worked. 比較只買進與買賣並用，如何回到目標配置,按日別算加班費，按年資查年假,估算路稅和無理賠保費折扣,分開估算買房印花稅與賣房利得稅,依尺寸、重量和目的地估算包裹運費,從發票總額反推服務稅,用收入和現有負債推估可貸金額,試算扣除 PAYE、USC 和 PRSI 後的實領,按比例估算第 13 薪和離職補償,比較自營業採單一或累進稅率的稅額,分別估算買方印花稅與賣方利得稅,加班或假日出勤，夜班加給一起算,試算房貸月付金和 MP2 儲蓄累積額,比較兩種材積公式算出的計費重量,看看所得稅和社保如何影響實領薪資,量信封厚度，檢查適用的郵件規格,比較資本利得與 ETF 贖回的稅負,核對租金漲幅和通知期限,扣掉免稅額後估算投資帳戶稅負,試算有薪假天數和休假薪資,查解僱或退租的通知截止日,扣掉負債，估算資產要繳多少稅,查離職預告期和租屋押金限制,依尺寸和重量查國內郵資,試算扣掉累進稅與社保後的實領薪資,查看給付上限如何影響病假收入,比較兩種退休帳戶的節稅與提撥上限,轉換包裹方向，找出放得下的取件櫃,拆算含稅價，檢查是否須分帳付款,按病假類型與日數比較給付,核對離職預告期與未休年假折現,按孩子年齡試算家庭抵稅額,用月租核對租屋押金,預估創業優惠到期後的社保支出,按尺寸與重量查信件和包裹郵資,用健康指數核對房東調整後的租金,估算接案的加值稅與每季社保費,比較自己請病假和照顧病童的給付,估算租金調漲幅度與房東稅負,比較信件寄法，估算快遞郵資,把青年減稅與額外兩筆薪資算進年收入,依房屋估值和所在市鎮算每年房產稅,看看接案扣掉稅費和社保能留多少,分開算買房登記費與每年房產稅,比較離職假期結算與在職休假補貼,比較外籍專家方案與一般所得稅,入住前算清押金和預付租金,查離職與退租要提前多久通知,比較自願離職與遭資遣的結算金額,比較簡易稅制與累進課稅的稅額,賣房後有多少利得要課稅,比較實重與材積重，檢查超規附加費,比較公積金與銀行房貸方案,按薪資和出勤日數估算員工分紅,把房租分成多張支票，加總入住費用,用計費重量比較標準與快捷郵資,按房產或專業資格檢查簽證條件,拆分底薪與津貼，估算失業保費,試算加班費和累積年假天數,查房東能漲多少租金、何時前要通知,換算每日 UMA，對照各區最低工資,比較租金繳付週期，再加計仲介費,看看主動辭職會影響多少離職金,拆分底薪與住房津貼，估算社保費,換算兩種曆法，對照合約天數,試算加班收入和未休年假折現,依持股比例分算天課與企業所得稅",
  "ae-ejari-chiller": "ae ejari chiller Dubai Rent & Ejari Costs (UAE) 杜拜租屋總成本與支票拆算（阿聯酋） 迪拜租房总成本与支票拆分（阿联酋） United Arab Emirates 阿拉伯聯合大公國 阿拉伯联合酋长国 Split rent into cheques and budget for move-in fees. 比較只買進與買賣並用，如何回到目標配置,按日別算加班費，按年資查年假,估算路稅和無理賠保費折扣,分開估算買房印花稅與賣房利得稅,依尺寸、重量和目的地估算包裹運費,從發票總額反推服務稅,用收入和現有負債推估可貸金額,試算扣除 PAYE、USC 和 PRSI 後的實領,按比例估算第 13 薪和離職補償,比較自營業採單一或累進稅率的稅額,分別估算買方印花稅與賣方利得稅,加班或假日出勤，夜班加給一起算,試算房貸月付金和 MP2 儲蓄累積額,比較兩種材積公式算出的計費重量,看看所得稅和社保如何影響實領薪資,量信封厚度，檢查適用的郵件規格,比較資本利得與 ETF 贖回的稅負,核對租金漲幅和通知期限,扣掉免稅額後估算投資帳戶稅負,試算有薪假天數和休假薪資,查解僱或退租的通知截止日,扣掉負債，估算資產要繳多少稅,查離職預告期和租屋押金限制,依尺寸和重量查國內郵資,試算扣掉累進稅與社保後的實領薪資,查看給付上限如何影響病假收入,比較兩種退休帳戶的節稅與提撥上限,轉換包裹方向，找出放得下的取件櫃,拆算含稅價，檢查是否須分帳付款,按病假類型與日數比較給付,核對離職預告期與未休年假折現,按孩子年齡試算家庭抵稅額,用月租核對租屋押金,預估創業優惠到期後的社保支出,按尺寸與重量查信件和包裹郵資,用健康指數核對房東調整後的租金,估算接案的加值稅與每季社保費,比較自己請病假和照顧病童的給付,估算租金調漲幅度與房東稅負,比較信件寄法，估算快遞郵資,把青年減稅與額外兩筆薪資算進年收入,依房屋估值和所在市鎮算每年房產稅,看看接案扣掉稅費和社保能留多少,分開算買房登記費與每年房產稅,比較離職假期結算與在職休假補貼,比較外籍專家方案與一般所得稅,入住前算清押金和預付租金,查離職與退租要提前多久通知,比較自願離職與遭資遣的結算金額,比較簡易稅制與累進課稅的稅額,賣房後有多少利得要課稅,比較實重與材積重，檢查超規附加費,比較公積金與銀行房貸方案,按薪資和出勤日數估算員工分紅,把房租分成多張支票，加總入住費用,用計費重量比較標準與快捷郵資,按房產或專業資格檢查簽證條件,拆分底薪與津貼，估算失業保費,試算加班費和累積年假天數,查房東能漲多少租金、何時前要通知,換算每日 UMA，對照各區最低工資,比較租金繳付週期，再加計仲介費,看看主動辭職會影響多少離職金,拆分底薪與住房津貼，估算社保費,換算兩種曆法，對照合約天數,試算加班收入和未休年假折現,依持股比例分算天課與企業所得稅",
  "ae-epg-size": "ae epg size Emirates Post Size & Rate (UAE) 阿聯酋郵政重量與體積重 (AE) 阿联酋邮政重量与体积重 (AE) United Arab Emirates 阿拉伯聯合大公國 阿拉伯联合酋长国 Compare standard and express rates by billable weight. 比較只買進與買賣並用，如何回到目標配置,按日別算加班費，按年資查年假,估算路稅和無理賠保費折扣,分開估算買房印花稅與賣房利得稅,依尺寸、重量和目的地估算包裹運費,從發票總額反推服務稅,用收入和現有負債推估可貸金額,試算扣除 PAYE、USC 和 PRSI 後的實領,按比例估算第 13 薪和離職補償,比較自營業採單一或累進稅率的稅額,分別估算買方印花稅與賣方利得稅,加班或假日出勤，夜班加給一起算,試算房貸月付金和 MP2 儲蓄累積額,比較兩種材積公式算出的計費重量,看看所得稅和社保如何影響實領薪資,量信封厚度，檢查適用的郵件規格,比較資本利得與 ETF 贖回的稅負,核對租金漲幅和通知期限,扣掉免稅額後估算投資帳戶稅負,試算有薪假天數和休假薪資,查解僱或退租的通知截止日,扣掉負債，估算資產要繳多少稅,查離職預告期和租屋押金限制,依尺寸和重量查國內郵資,試算扣掉累進稅與社保後的實領薪資,查看給付上限如何影響病假收入,比較兩種退休帳戶的節稅與提撥上限,轉換包裹方向，找出放得下的取件櫃,拆算含稅價，檢查是否須分帳付款,按病假類型與日數比較給付,核對離職預告期與未休年假折現,按孩子年齡試算家庭抵稅額,用月租核對租屋押金,預估創業優惠到期後的社保支出,按尺寸與重量查信件和包裹郵資,用健康指數核對房東調整後的租金,估算接案的加值稅與每季社保費,比較自己請病假和照顧病童的給付,估算租金調漲幅度與房東稅負,比較信件寄法，估算快遞郵資,把青年減稅與額外兩筆薪資算進年收入,依房屋估值和所在市鎮算每年房產稅,看看接案扣掉稅費和社保能留多少,分開算買房登記費與每年房產稅,比較離職假期結算與在職休假補貼,比較外籍專家方案與一般所得稅,入住前算清押金和預付租金,查離職與退租要提前多久通知,比較自願離職與遭資遣的結算金額,比較簡易稅制與累進課稅的稅額,賣房後有多少利得要課稅,比較實重與材積重，檢查超規附加費,比較公積金與銀行房貸方案,按薪資和出勤日數估算員工分紅,把房租分成多張支票，加總入住費用,用計費重量比較標準與快捷郵資,按房產或專業資格檢查簽證條件,拆分底薪與津貼，估算失業保費,試算加班費和累積年假天數,查房東能漲多少租金、何時前要通知,換算每日 UMA，對照各區最低工資,比較租金繳付週期，再加計仲介費,看看主動辭職會影響多少離職金,拆分底薪與住房津貼，估算社保費,換算兩種曆法，對照合約天數,試算加班收入和未休年假折現,依持股比例分算天課與企業所得稅",
  "ae-golden-visa": "ae golden visa UAE Golden Visa Checker (UAE) 阿聯酋 10 年黃金簽證資格自檢 阿联酋 10 年黄金签证资格自检 United Arab Emirates 阿拉伯聯合大公國 阿拉伯联合酋长国 Check visa criteria for property owners and professionals. 比較只買進與買賣並用，如何回到目標配置,按日別算加班費，按年資查年假,估算路稅和無理賠保費折扣,分開估算買房印花稅與賣房利得稅,依尺寸、重量和目的地估算包裹運費,從發票總額反推服務稅,用收入和現有負債推估可貸金額,試算扣除 PAYE、USC 和 PRSI 後的實領,按比例估算第 13 薪和離職補償,比較自營業採單一或累進稅率的稅額,分別估算買方印花稅與賣方利得稅,加班或假日出勤，夜班加給一起算,試算房貸月付金和 MP2 儲蓄累積額,比較兩種材積公式算出的計費重量,看看所得稅和社保如何影響實領薪資,量信封厚度，檢查適用的郵件規格,比較資本利得與 ETF 贖回的稅負,核對租金漲幅和通知期限,扣掉免稅額後估算投資帳戶稅負,試算有薪假天數和休假薪資,查解僱或退租的通知截止日,扣掉負債，估算資產要繳多少稅,查離職預告期和租屋押金限制,依尺寸和重量查國內郵資,試算扣掉累進稅與社保後的實領薪資,查看給付上限如何影響病假收入,比較兩種退休帳戶的節稅與提撥上限,轉換包裹方向，找出放得下的取件櫃,拆算含稅價，檢查是否須分帳付款,按病假類型與日數比較給付,核對離職預告期與未休年假折現,按孩子年齡試算家庭抵稅額,用月租核對租屋押金,預估創業優惠到期後的社保支出,按尺寸與重量查信件和包裹郵資,用健康指數核對房東調整後的租金,估算接案的加值稅與每季社保費,比較自己請病假和照顧病童的給付,估算租金調漲幅度與房東稅負,比較信件寄法，估算快遞郵資,把青年減稅與額外兩筆薪資算進年收入,依房屋估值和所在市鎮算每年房產稅,看看接案扣掉稅費和社保能留多少,分開算買房登記費與每年房產稅,比較離職假期結算與在職休假補貼,比較外籍專家方案與一般所得稅,入住前算清押金和預付租金,查離職與退租要提前多久通知,比較自願離職與遭資遣的結算金額,比較簡易稅制與累進課稅的稅額,賣房後有多少利得要課稅,比較實重與材積重，檢查超規附加費,比較公積金與銀行房貸方案,按薪資和出勤日數估算員工分紅,把房租分成多張支票，加總入住費用,用計費重量比較標準與快捷郵資,按房產或專業資格檢查簽證條件,拆分底薪與津貼，估算失業保費,試算加班費和累積年假天數,查房東能漲多少租金、何時前要通知,換算每日 UMA，對照各區最低工資,比較租金繳付週期，再加計仲介費,看看主動辭職會影響多少離職金,拆分底薪與住房津貼，估算社保費,換算兩種曆法，對照合約天數,試算加班收入和未休年假折現,依持股比例分算天課與企業所得稅",
  "ae-iloe-salary": "ae iloe salary UAE Salary Split & ILOE (UAE) 阿聯酋薪資結構與 ILOE 失業險 阿联酋薪资结构与 ILOE 失业险 United Arab Emirates 阿拉伯聯合大公國 阿拉伯联合酋长国 Separate allowances from base pay and check insurance costs. 比較只買進與買賣並用，如何回到目標配置,按日別算加班費，按年資查年假,估算路稅和無理賠保費折扣,分開估算買房印花稅與賣房利得稅,依尺寸、重量和目的地估算包裹運費,從發票總額反推服務稅,用收入和現有負債推估可貸金額,試算扣除 PAYE、USC 和 PRSI 後的實領,按比例估算第 13 薪和離職補償,比較自營業採單一或累進稅率的稅額,分別估算買方印花稅與賣方利得稅,加班或假日出勤，夜班加給一起算,試算房貸月付金和 MP2 儲蓄累積額,比較兩種材積公式算出的計費重量,看看所得稅和社保如何影響實領薪資,量信封厚度，檢查適用的郵件規格,比較資本利得與 ETF 贖回的稅負,核對租金漲幅和通知期限,扣掉免稅額後估算投資帳戶稅負,試算有薪假天數和休假薪資,查解僱或退租的通知截止日,扣掉負債，估算資產要繳多少稅,查離職預告期和租屋押金限制,依尺寸和重量查國內郵資,試算扣掉累進稅與社保後的實領薪資,查看給付上限如何影響病假收入,比較兩種退休帳戶的節稅與提撥上限,轉換包裹方向，找出放得下的取件櫃,拆算含稅價，檢查是否須分帳付款,按病假類型與日數比較給付,核對離職預告期與未休年假折現,按孩子年齡試算家庭抵稅額,用月租核對租屋押金,預估創業優惠到期後的社保支出,按尺寸與重量查信件和包裹郵資,用健康指數核對房東調整後的租金,估算接案的加值稅與每季社保費,比較自己請病假和照顧病童的給付,估算租金調漲幅度與房東稅負,比較信件寄法，估算快遞郵資,把青年減稅與額外兩筆薪資算進年收入,依房屋估值和所在市鎮算每年房產稅,看看接案扣掉稅費和社保能留多少,分開算買房登記費與每年房產稅,比較離職假期結算與在職休假補貼,比較外籍專家方案與一般所得稅,入住前算清押金和預付租金,查離職與退租要提前多久通知,比較自願離職與遭資遣的結算金額,比較簡易稅制與累進課稅的稅額,賣房後有多少利得要課稅,比較實重與材積重，檢查超規附加費,比較公積金與銀行房貸方案,按薪資和出勤日數估算員工分紅,把房租分成多張支票，加總入住費用,用計費重量比較標準與快捷郵資,按房產或專業資格檢查簽證條件,拆分底薪與津貼，估算失業保費,試算加班費和累積年假天數,查房東能漲多少租金、何時前要通知,換算每日 UMA，對照各區最低工資,比較租金繳付週期，再加計仲介費,看看主動辭職會影響多少離職金,拆分底薪與住房津貼，估算社保費,換算兩種曆法，對照合約天數,試算加班收入和未休年假折現,依持股比例分算天課與企業所得稅",
  "ae-ot-leave": "ae ot leave UAE Overtime & Leave Pay (UAE) 阿聯酋加班費與年假試算 (阿聯酋) 阿联酋加班费与年假计算器 (阿联酋) United Arab Emirates 阿拉伯聯合大公國 阿拉伯联合酋长国 Estimate overtime pay and accrued leave days. 比較只買進與買賣並用，如何回到目標配置,按日別算加班費，按年資查年假,估算路稅和無理賠保費折扣,分開估算買房印花稅與賣房利得稅,依尺寸、重量和目的地估算包裹運費,從發票總額反推服務稅,用收入和現有負債推估可貸金額,試算扣除 PAYE、USC 和 PRSI 後的實領,按比例估算第 13 薪和離職補償,比較自營業採單一或累進稅率的稅額,分別估算買方印花稅與賣方利得稅,加班或假日出勤，夜班加給一起算,試算房貸月付金和 MP2 儲蓄累積額,比較兩種材積公式算出的計費重量,看看所得稅和社保如何影響實領薪資,量信封厚度，檢查適用的郵件規格,比較資本利得與 ETF 贖回的稅負,核對租金漲幅和通知期限,扣掉免稅額後估算投資帳戶稅負,試算有薪假天數和休假薪資,查解僱或退租的通知截止日,扣掉負債，估算資產要繳多少稅,查離職預告期和租屋押金限制,依尺寸和重量查國內郵資,試算扣掉累進稅與社保後的實領薪資,查看給付上限如何影響病假收入,比較兩種退休帳戶的節稅與提撥上限,轉換包裹方向，找出放得下的取件櫃,拆算含稅價，檢查是否須分帳付款,按病假類型與日數比較給付,核對離職預告期與未休年假折現,按孩子年齡試算家庭抵稅額,用月租核對租屋押金,預估創業優惠到期後的社保支出,按尺寸與重量查信件和包裹郵資,用健康指數核對房東調整後的租金,估算接案的加值稅與每季社保費,比較自己請病假和照顧病童的給付,估算租金調漲幅度與房東稅負,比較信件寄法，估算快遞郵資,把青年減稅與額外兩筆薪資算進年收入,依房屋估值和所在市鎮算每年房產稅,看看接案扣掉稅費和社保能留多少,分開算買房登記費與每年房產稅,比較離職假期結算與在職休假補貼,比較外籍專家方案與一般所得稅,入住前算清押金和預付租金,查離職與退租要提前多久通知,比較自願離職與遭資遣的結算金額,比較簡易稅制與累進課稅的稅額,賣房後有多少利得要課稅,比較實重與材積重，檢查超規附加費,比較公積金與銀行房貸方案,按薪資和出勤日數估算員工分紅,把房租分成多張支票，加總入住費用,用計費重量比較標準與快捷郵資,按房產或專業資格檢查簽證條件,拆分底薪與津貼，估算失業保費,試算加班費和累積年假天數,查房東能漲多少租金、何時前要通知,換算每日 UMA，對照各區最低工資,比較租金繳付週期，再加計仲介費,看看主動辭職會影響多少離職金,拆分底薪與住房津貼，估算社保費,換算兩種曆法，對照合約天數,試算加班收入和未休年假折現,依持股比例分算天課與企業所得稅",
  "ae-rera-rent": "ae rera rent Dubai RERA Rent Cap Calc (UAE) 杜拜 RERA 漲租上限與 Ejari (阿聯) 迪拜 RERA 涨租上限与 Ejari (阿联酋) United Arab Emirates 阿拉伯聯合大公國 阿拉伯联合酋长国 Check a proposed rent rise and the notice deadline. 比較只買進與買賣並用，如何回到目標配置,按日別算加班費，按年資查年假,估算路稅和無理賠保費折扣,分開估算買房印花稅與賣房利得稅,依尺寸、重量和目的地估算包裹運費,從發票總額反推服務稅,用收入和現有負債推估可貸金額,試算扣除 PAYE、USC 和 PRSI 後的實領,按比例估算第 13 薪和離職補償,比較自營業採單一或累進稅率的稅額,分別估算買方印花稅與賣方利得稅,加班或假日出勤，夜班加給一起算,試算房貸月付金和 MP2 儲蓄累積額,比較兩種材積公式算出的計費重量,看看所得稅和社保如何影響實領薪資,量信封厚度，檢查適用的郵件規格,比較資本利得與 ETF 贖回的稅負,核對租金漲幅和通知期限,扣掉免稅額後估算投資帳戶稅負,試算有薪假天數和休假薪資,查解僱或退租的通知截止日,扣掉負債，估算資產要繳多少稅,查離職預告期和租屋押金限制,依尺寸和重量查國內郵資,試算扣掉累進稅與社保後的實領薪資,查看給付上限如何影響病假收入,比較兩種退休帳戶的節稅與提撥上限,轉換包裹方向，找出放得下的取件櫃,拆算含稅價，檢查是否須分帳付款,按病假類型與日數比較給付,核對離職預告期與未休年假折現,按孩子年齡試算家庭抵稅額,用月租核對租屋押金,預估創業優惠到期後的社保支出,按尺寸與重量查信件和包裹郵資,用健康指數核對房東調整後的租金,估算接案的加值稅與每季社保費,比較自己請病假和照顧病童的給付,估算租金調漲幅度與房東稅負,比較信件寄法，估算快遞郵資,把青年減稅與額外兩筆薪資算進年收入,依房屋估值和所在市鎮算每年房產稅,看看接案扣掉稅費和社保能留多少,分開算買房登記費與每年房產稅,比較離職假期結算與在職休假補貼,比較外籍專家方案與一般所得稅,入住前算清押金和預付租金,查離職與退租要提前多久通知,比較自願離職與遭資遣的結算金額,比較簡易稅制與累進課稅的稅額,賣房後有多少利得要課稅,比較實重與材積重，檢查超規附加費,比較公積金與銀行房貸方案,按薪資和出勤日數估算員工分紅,把房租分成多張支票，加總入住費用,用計費重量比較標準與快捷郵資,按房產或專業資格檢查簽證條件,拆分底薪與津貼，估算失業保費,試算加班費和累積年假天數,查房東能漲多少租金、何時前要通知,換算每日 UMA，對照各區最低工資,比較租金繳付週期，再加計仲介費,看看主動辭職會影響多少離職金,拆分底薪與住房津貼，估算社保費,換算兩種曆法，對照合約天數,試算加班收入和未休年假折現,依持股比例分算天課與企業所得稅",
  "mx-uma-convert": "mx uma convert Mexico UMA & Minimum Wage Converter 墨西哥 UMA 與最低工資換算 墨西哥 UMA 与最低工资换算 Mexico 墨西哥 墨西哥 Convert daily UMA amounts and compare minimum wages. 比較只買進與買賣並用，如何回到目標配置,按日別算加班費，按年資查年假,估算路稅和無理賠保費折扣,分開估算買房印花稅與賣房利得稅,依尺寸、重量和目的地估算包裹運費,從發票總額反推服務稅,用收入和現有負債推估可貸金額,試算扣除 PAYE、USC 和 PRSI 後的實領,按比例估算第 13 薪和離職補償,比較自營業採單一或累進稅率的稅額,分別估算買方印花稅與賣方利得稅,加班或假日出勤，夜班加給一起算,試算房貸月付金和 MP2 儲蓄累積額,比較兩種材積公式算出的計費重量,看看所得稅和社保如何影響實領薪資,量信封厚度，檢查適用的郵件規格,比較資本利得與 ETF 贖回的稅負,核對租金漲幅和通知期限,扣掉免稅額後估算投資帳戶稅負,試算有薪假天數和休假薪資,查解僱或退租的通知截止日,扣掉負債，估算資產要繳多少稅,查離職預告期和租屋押金限制,依尺寸和重量查國內郵資,試算扣掉累進稅與社保後的實領薪資,查看給付上限如何影響病假收入,比較兩種退休帳戶的節稅與提撥上限,轉換包裹方向，找出放得下的取件櫃,拆算含稅價，檢查是否須分帳付款,按病假類型與日數比較給付,核對離職預告期與未休年假折現,按孩子年齡試算家庭抵稅額,用月租核對租屋押金,預估創業優惠到期後的社保支出,按尺寸與重量查信件和包裹郵資,用健康指數核對房東調整後的租金,估算接案的加值稅與每季社保費,比較自己請病假和照顧病童的給付,估算租金調漲幅度與房東稅負,比較信件寄法，估算快遞郵資,把青年減稅與額外兩筆薪資算進年收入,依房屋估值和所在市鎮算每年房產稅,看看接案扣掉稅費和社保能留多少,分開算買房登記費與每年房產稅,比較離職假期結算與在職休假補貼,比較外籍專家方案與一般所得稅,入住前算清押金和預付租金,查離職與退租要提前多久通知,比較自願離職與遭資遣的結算金額,比較簡易稅制與累進課稅的稅額,賣房後有多少利得要課稅,比較實重與材積重，檢查超規附加費,比較公積金與銀行房貸方案,按薪資和出勤日數估算員工分紅,把房租分成多張支票，加總入住費用,用計費重量比較標準與快捷郵資,按房產或專業資格檢查簽證條件,拆分底薪與津貼，估算失業保費,試算加班費和累積年假天數,查房東能漲多少租金、何時前要通知,換算每日 UMA，對照各區最低工資,比較租金繳付週期，再加計仲介費,看看主動辭職會影響多少離職金,拆分底薪與住房津貼，估算社保費,換算兩種曆法，對照合約天數,試算加班收入和未休年假折現,依持股比例分算天課與企業所得稅",
  "sa-ejar-rent": "sa ejar rent Saudi Ejar Rent & Fees (SA) 沙烏地 Ejar 租約總成本檢核 (SA) 沙特 Ejar 租约总成本核验 (SA) Saudi Arabia 沙烏地阿拉伯 沙特阿拉伯 Compare payment schedules and add brokerage fees. 比較只買進與買賣並用，如何回到目標配置,按日別算加班費，按年資查年假,估算路稅和無理賠保費折扣,分開估算買房印花稅與賣房利得稅,依尺寸、重量和目的地估算包裹運費,從發票總額反推服務稅,用收入和現有負債推估可貸金額,試算扣除 PAYE、USC 和 PRSI 後的實領,按比例估算第 13 薪和離職補償,比較自營業採單一或累進稅率的稅額,分別估算買方印花稅與賣方利得稅,加班或假日出勤，夜班加給一起算,試算房貸月付金和 MP2 儲蓄累積額,比較兩種材積公式算出的計費重量,看看所得稅和社保如何影響實領薪資,量信封厚度，檢查適用的郵件規格,比較資本利得與 ETF 贖回的稅負,核對租金漲幅和通知期限,扣掉免稅額後估算投資帳戶稅負,試算有薪假天數和休假薪資,查解僱或退租的通知截止日,扣掉負債，估算資產要繳多少稅,查離職預告期和租屋押金限制,依尺寸和重量查國內郵資,試算扣掉累進稅與社保後的實領薪資,查看給付上限如何影響病假收入,比較兩種退休帳戶的節稅與提撥上限,轉換包裹方向，找出放得下的取件櫃,拆算含稅價，檢查是否須分帳付款,按病假類型與日數比較給付,核對離職預告期與未休年假折現,按孩子年齡試算家庭抵稅額,用月租核對租屋押金,預估創業優惠到期後的社保支出,按尺寸與重量查信件和包裹郵資,用健康指數核對房東調整後的租金,估算接案的加值稅與每季社保費,比較自己請病假和照顧病童的給付,估算租金調漲幅度與房東稅負,比較信件寄法，估算快遞郵資,把青年減稅與額外兩筆薪資算進年收入,依房屋估值和所在市鎮算每年房產稅,看看接案扣掉稅費和社保能留多少,分開算買房登記費與每年房產稅,比較離職假期結算與在職休假補貼,比較外籍專家方案與一般所得稅,入住前算清押金和預付租金,查離職與退租要提前多久通知,比較自願離職與遭資遣的結算金額,比較簡易稅制與累進課稅的稅額,賣房後有多少利得要課稅,比較實重與材積重，檢查超規附加費,比較公積金與銀行房貸方案,按薪資和出勤日數估算員工分紅,把房租分成多張支票，加總入住費用,用計費重量比較標準與快捷郵資,按房產或專業資格檢查簽證條件,拆分底薪與津貼，估算失業保費,試算加班費和累積年假天數,查房東能漲多少租金、何時前要通知,換算每日 UMA，對照各區最低工資,比較租金繳付週期，再加計仲介費,看看主動辭職會影響多少離職金,拆分底薪與住房津貼，估算社保費,換算兩種曆法，對照合約天數,試算加班收入和未休年假折現,依持股比例分算天課與企業所得稅",
  "sa-eosb-calc": "sa eosb calc Saudi EOSB Gratuity Calc (Saudi Arabia) 沙烏地離職金試算 (沙烏地阿拉伯) 沙特离职金试算 (沙特阿拉伯) Saudi Arabia 沙烏地阿拉伯 沙特阿拉伯 See how quitting affects your end-of-service benefit. 比較只買進與買賣並用，如何回到目標配置,按日別算加班費，按年資查年假,估算路稅和無理賠保費折扣,分開估算買房印花稅與賣房利得稅,依尺寸、重量和目的地估算包裹運費,從發票總額反推服務稅,用收入和現有負債推估可貸金額,試算扣除 PAYE、USC 和 PRSI 後的實領,按比例估算第 13 薪和離職補償,比較自營業採單一或累進稅率的稅額,分別估算買方印花稅與賣方利得稅,加班或假日出勤，夜班加給一起算,試算房貸月付金和 MP2 儲蓄累積額,比較兩種材積公式算出的計費重量,看看所得稅和社保如何影響實領薪資,量信封厚度，檢查適用的郵件規格,比較資本利得與 ETF 贖回的稅負,核對租金漲幅和通知期限,扣掉免稅額後估算投資帳戶稅負,試算有薪假天數和休假薪資,查解僱或退租的通知截止日,扣掉負債，估算資產要繳多少稅,查離職預告期和租屋押金限制,依尺寸和重量查國內郵資,試算扣掉累進稅與社保後的實領薪資,查看給付上限如何影響病假收入,比較兩種退休帳戶的節稅與提撥上限,轉換包裹方向，找出放得下的取件櫃,拆算含稅價，檢查是否須分帳付款,按病假類型與日數比較給付,核對離職預告期與未休年假折現,按孩子年齡試算家庭抵稅額,用月租核對租屋押金,預估創業優惠到期後的社保支出,按尺寸與重量查信件和包裹郵資,用健康指數核對房東調整後的租金,估算接案的加值稅與每季社保費,比較自己請病假和照顧病童的給付,估算租金調漲幅度與房東稅負,比較信件寄法，估算快遞郵資,把青年減稅與額外兩筆薪資算進年收入,依房屋估值和所在市鎮算每年房產稅,看看接案扣掉稅費和社保能留多少,分開算買房登記費與每年房產稅,比較離職假期結算與在職休假補貼,比較外籍專家方案與一般所得稅,入住前算清押金和預付租金,查離職與退租要提前多久通知,比較自願離職與遭資遣的結算金額,比較簡易稅制與累進課稅的稅額,賣房後有多少利得要課稅,比較實重與材積重，檢查超規附加費,比較公積金與銀行房貸方案,按薪資和出勤日數估算員工分紅,把房租分成多張支票，加總入住費用,用計費重量比較標準與快捷郵資,按房產或專業資格檢查簽證條件,拆分底薪與津貼，估算失業保費,試算加班費和累積年假天數,查房東能漲多少租金、何時前要通知,換算每日 UMA，對照各區最低工資,比較租金繳付週期，再加計仲介費,看看主動辭職會影響多少離職金,拆分底薪與住房津貼，估算社保費,換算兩種曆法，對照合約天數,試算加班收入和未休年假折現,依持股比例分算天課與企業所得稅",
  "sa-gosi-salary": "sa gosi salary Saudi GOSI & Salary Split (KSA) 沙烏地 GOSI 社保薪資拆算 沙特 GOSI 社保薪资拆算 Saudi Arabia 沙烏地阿拉伯 沙特阿拉伯 Separate salary and housing costs for social insurance. 比較只買進與買賣並用，如何回到目標配置,按日別算加班費，按年資查年假,估算路稅和無理賠保費折扣,分開估算買房印花稅與賣房利得稅,依尺寸、重量和目的地估算包裹運費,從發票總額反推服務稅,用收入和現有負債推估可貸金額,試算扣除 PAYE、USC 和 PRSI 後的實領,按比例估算第 13 薪和離職補償,比較自營業採單一或累進稅率的稅額,分別估算買方印花稅與賣方利得稅,加班或假日出勤，夜班加給一起算,試算房貸月付金和 MP2 儲蓄累積額,比較兩種材積公式算出的計費重量,看看所得稅和社保如何影響實領薪資,量信封厚度，檢查適用的郵件規格,比較資本利得與 ETF 贖回的稅負,核對租金漲幅和通知期限,扣掉免稅額後估算投資帳戶稅負,試算有薪假天數和休假薪資,查解僱或退租的通知截止日,扣掉負債，估算資產要繳多少稅,查離職預告期和租屋押金限制,依尺寸和重量查國內郵資,試算扣掉累進稅與社保後的實領薪資,查看給付上限如何影響病假收入,比較兩種退休帳戶的節稅與提撥上限,轉換包裹方向，找出放得下的取件櫃,拆算含稅價，檢查是否須分帳付款,按病假類型與日數比較給付,核對離職預告期與未休年假折現,按孩子年齡試算家庭抵稅額,用月租核對租屋押金,預估創業優惠到期後的社保支出,按尺寸與重量查信件和包裹郵資,用健康指數核對房東調整後的租金,估算接案的加值稅與每季社保費,比較自己請病假和照顧病童的給付,估算租金調漲幅度與房東稅負,比較信件寄法，估算快遞郵資,把青年減稅與額外兩筆薪資算進年收入,依房屋估值和所在市鎮算每年房產稅,看看接案扣掉稅費和社保能留多少,分開算買房登記費與每年房產稅,比較離職假期結算與在職休假補貼,比較外籍專家方案與一般所得稅,入住前算清押金和預付租金,查離職與退租要提前多久通知,比較自願離職與遭資遣的結算金額,比較簡易稅制與累進課稅的稅額,賣房後有多少利得要課稅,比較實重與材積重，檢查超規附加費,比較公積金與銀行房貸方案,按薪資和出勤日數估算員工分紅,把房租分成多張支票，加總入住費用,用計費重量比較標準與快捷郵資,按房產或專業資格檢查簽證條件,拆分底薪與津貼，估算失業保費,試算加班費和累積年假天數,查房東能漲多少租金、何時前要通知,換算每日 UMA，對照各區最低工資,比較租金繳付週期，再加計仲介費,看看主動辭職會影響多少離職金,拆分底薪與住房津貼，估算社保費,換算兩種曆法，對照合約天數,試算加班收入和未休年假折現,依持股比例分算天課與企業所得稅",
  "sa-hijri-date": "sa hijri date Saudi Hijri & Gregorian 沙烏地伊斯蘭曆與西曆換算 沙特伊斯兰历与公历换算 Saudi Arabia 沙烏地阿拉伯 沙特阿拉伯 Convert dates and compare contract lengths across calendars. 比較只買進與買賣並用，如何回到目標配置,按日別算加班費，按年資查年假,估算路稅和無理賠保費折扣,分開估算買房印花稅與賣房利得稅,依尺寸、重量和目的地估算包裹運費,從發票總額反推服務稅,用收入和現有負債推估可貸金額,試算扣除 PAYE、USC 和 PRSI 後的實領,按比例估算第 13 薪和離職補償,比較自營業採單一或累進稅率的稅額,分別估算買方印花稅與賣方利得稅,加班或假日出勤，夜班加給一起算,試算房貸月付金和 MP2 儲蓄累積額,比較兩種材積公式算出的計費重量,看看所得稅和社保如何影響實領薪資,量信封厚度，檢查適用的郵件規格,比較資本利得與 ETF 贖回的稅負,核對租金漲幅和通知期限,扣掉免稅額後估算投資帳戶稅負,試算有薪假天數和休假薪資,查解僱或退租的通知截止日,扣掉負債，估算資產要繳多少稅,查離職預告期和租屋押金限制,依尺寸和重量查國內郵資,試算扣掉累進稅與社保後的實領薪資,查看給付上限如何影響病假收入,比較兩種退休帳戶的節稅與提撥上限,轉換包裹方向，找出放得下的取件櫃,拆算含稅價，檢查是否須分帳付款,按病假類型與日數比較給付,核對離職預告期與未休年假折現,按孩子年齡試算家庭抵稅額,用月租核對租屋押金,預估創業優惠到期後的社保支出,按尺寸與重量查信件和包裹郵資,用健康指數核對房東調整後的租金,估算接案的加值稅與每季社保費,比較自己請病假和照顧病童的給付,估算租金調漲幅度與房東稅負,比較信件寄法，估算快遞郵資,把青年減稅與額外兩筆薪資算進年收入,依房屋估值和所在市鎮算每年房產稅,看看接案扣掉稅費和社保能留多少,分開算買房登記費與每年房產稅,比較離職假期結算與在職休假補貼,比較外籍專家方案與一般所得稅,入住前算清押金和預付租金,查離職與退租要提前多久通知,比較自願離職與遭資遣的結算金額,比較簡易稅制與累進課稅的稅額,賣房後有多少利得要課稅,比較實重與材積重，檢查超規附加費,比較公積金與銀行房貸方案,按薪資和出勤日數估算員工分紅,把房租分成多張支票，加總入住費用,用計費重量比較標準與快捷郵資,按房產或專業資格檢查簽證條件,拆分底薪與津貼，估算失業保費,試算加班費和累積年假天數,查房東能漲多少租金、何時前要通知,換算每日 UMA，對照各區最低工資,比較租金繳付週期，再加計仲介費,看看主動辭職會影響多少離職金,拆分底薪與住房津貼，估算社保費,換算兩種曆法，對照合約天數,試算加班收入和未休年假折現,依持股比例分算天課與企業所得稅",
  "sa-ot-leave": "sa ot leave Saudi OT 150% & Leave Pay (SA) 沙烏地 150% 加班與年假折現 (SA) 沙特 150% 加班与年假折现 (SA) Saudi Arabia 沙烏地阿拉伯 沙特阿拉伯 Compare overtime earnings and unused leave payouts. 比較只買進與買賣並用，如何回到目標配置,按日別算加班費，按年資查年假,估算路稅和無理賠保費折扣,分開估算買房印花稅與賣房利得稅,依尺寸、重量和目的地估算包裹運費,從發票總額反推服務稅,用收入和現有負債推估可貸金額,試算扣除 PAYE、USC 和 PRSI 後的實領,按比例估算第 13 薪和離職補償,比較自營業採單一或累進稅率的稅額,分別估算買方印花稅與賣方利得稅,加班或假日出勤，夜班加給一起算,試算房貸月付金和 MP2 儲蓄累積額,比較兩種材積公式算出的計費重量,看看所得稅和社保如何影響實領薪資,量信封厚度，檢查適用的郵件規格,比較資本利得與 ETF 贖回的稅負,核對租金漲幅和通知期限,扣掉免稅額後估算投資帳戶稅負,試算有薪假天數和休假薪資,查解僱或退租的通知截止日,扣掉負債，估算資產要繳多少稅,查離職預告期和租屋押金限制,依尺寸和重量查國內郵資,試算扣掉累進稅與社保後的實領薪資,查看給付上限如何影響病假收入,比較兩種退休帳戶的節稅與提撥上限,轉換包裹方向，找出放得下的取件櫃,拆算含稅價，檢查是否須分帳付款,按病假類型與日數比較給付,核對離職預告期與未休年假折現,按孩子年齡試算家庭抵稅額,用月租核對租屋押金,預估創業優惠到期後的社保支出,按尺寸與重量查信件和包裹郵資,用健康指數核對房東調整後的租金,估算接案的加值稅與每季社保費,比較自己請病假和照顧病童的給付,估算租金調漲幅度與房東稅負,比較信件寄法，估算快遞郵資,把青年減稅與額外兩筆薪資算進年收入,依房屋估值和所在市鎮算每年房產稅,看看接案扣掉稅費和社保能留多少,分開算買房登記費與每年房產稅,比較離職假期結算與在職休假補貼,比較外籍專家方案與一般所得稅,入住前算清押金和預付租金,查離職與退租要提前多久通知,比較自願離職與遭資遣的結算金額,比較簡易稅制與累進課稅的稅額,賣房後有多少利得要課稅,比較實重與材積重，檢查超規附加費,比較公積金與銀行房貸方案,按薪資和出勤日數估算員工分紅,把房租分成多張支票，加總入住費用,用計費重量比較標準與快捷郵資,按房產或專業資格檢查簽證條件,拆分底薪與津貼，估算失業保費,試算加班費和累積年假天數,查房東能漲多少租金、何時前要通知,換算每日 UMA，對照各區最低工資,比較租金繳付週期，再加計仲介費,看看主動辭職會影響多少離職金,拆分底薪與住房津貼，估算社保費,換算兩種曆法，對照合約天數,試算加班收入和未休年假折現,依持股比例分算天課與企業所得稅",
  "sa-zakat-cit": "sa zakat cit Saudi Zakat vs CIT & WHT 沙烏地 Zakat 2.5% vs CIT 20% 試算（SA） 沙特 Zakat 2.5% 与 CIT 20% 试算（SA） Saudi Arabia 沙烏地阿拉伯 沙特阿拉伯 Split zakat and corporate tax by ownership share. 比較只買進與買賣並用，如何回到目標配置,按日別算加班費，按年資查年假,估算路稅和無理賠保費折扣,分開估算買房印花稅與賣房利得稅,依尺寸、重量和目的地估算包裹運費,從發票總額反推服務稅,用收入和現有負債推估可貸金額,試算扣除 PAYE、USC 和 PRSI 後的實領,按比例估算第 13 薪和離職補償,比較自營業採單一或累進稅率的稅額,分別估算買方印花稅與賣方利得稅,加班或假日出勤，夜班加給一起算,試算房貸月付金和 MP2 儲蓄累積額,比較兩種材積公式算出的計費重量,看看所得稅和社保如何影響實領薪資,量信封厚度，檢查適用的郵件規格,比較資本利得與 ETF 贖回的稅負,核對租金漲幅和通知期限,扣掉免稅額後估算投資帳戶稅負,試算有薪假天數和休假薪資,查解僱或退租的通知截止日,扣掉負債，估算資產要繳多少稅,查離職預告期和租屋押金限制,依尺寸和重量查國內郵資,試算扣掉累進稅與社保後的實領薪資,查看給付上限如何影響病假收入,比較兩種退休帳戶的節稅與提撥上限,轉換包裹方向，找出放得下的取件櫃,拆算含稅價，檢查是否須分帳付款,按病假類型與日數比較給付,核對離職預告期與未休年假折現,按孩子年齡試算家庭抵稅額,用月租核對租屋押金,預估創業優惠到期後的社保支出,按尺寸與重量查信件和包裹郵資,用健康指數核對房東調整後的租金,估算接案的加值稅與每季社保費,比較自己請病假和照顧病童的給付,估算租金調漲幅度與房東稅負,比較信件寄法，估算快遞郵資,把青年減稅與額外兩筆薪資算進年收入,依房屋估值和所在市鎮算每年房產稅,看看接案扣掉稅費和社保能留多少,分開算買房登記費與每年房產稅,比較離職假期結算與在職休假補貼,比較外籍專家方案與一般所得稅,入住前算清押金和預付租金,查離職與退租要提前多久通知,比較自願離職與遭資遣的結算金額,比較簡易稅制與累進課稅的稅額,賣房後有多少利得要課稅,比較實重與材積重，檢查超規附加費,比較公積金與銀行房貸方案,按薪資和出勤日數估算員工分紅,把房租分成多張支票，加總入住費用,用計費重量比較標準與快捷郵資,按房產或專業資格檢查簽證條件,拆分底薪與津貼，估算失業保費,試算加班費和累積年假天數,查房東能漲多少租金、何時前要通知,換算每日 UMA，對照各區最低工資,比較租金繳付週期，再加計仲介費,看看主動辭職會影響多少離職金,拆分底薪與住房津貼，估算社保費,換算兩種曆法，對照合約天數,試算加班收入和未休年假折現,依持股比例分算天課與企業所得稅",
  "at-nova-car": "at nova car Austria Car NoVA & Motor Tax 奧地利購車 NoVA 與馬力稅 奥地利购车 NoVA 与马力税 Austria 奧地利 奥地利 Estimate both registration tax and monthly car tax. 分別估算新車登記稅與每月車稅,首購要準備多少自備款和移轉費",
  "ae-dld-buy": "ae dld buy Dubai DLD 4% & LTV Calc (UAE) 杜拜買房 DLD 4% 與首購 LTV（阿聯酋） 迪拜买房 DLD 4% 与首套 LTV（阿联酋） United Arab Emirates 阿拉伯聯合大公國 阿拉伯联合酋长国 Estimate transfer fees and cash needed for a first home. 分別估算新車登記稅與每月車稅,首購要準備多少自備款和移轉費",
  "at-svs-epu": "at svs epu Austria EPU SVS & €55k VAT 奧地利自僱 SVS 補繳與免稅試算 奥地利自雇 SVS 补缴与免税试算 Austria 奧地利 奥地利 Plan for extra SVS payments and check the VAT threshold. 預留社保補繳金，檢查加值稅免稅門檻,按定價、車齡與排放量試算配車福利,拆算社保和工作獎勵對實領的影響,一次比較三個地區的購屋登記稅,用地籍所得估算每年要繳的房產稅",
  "be-atn-car": "be atn car BE Company Car VAA·ATN (Belgium) 比利時公司車 ATN·VAA 福利稅 比利时公司车 ATN·VAA 福利税 Belgium 比利時 比利时 Estimate car benefits from list price, age and emissions. 預留社保補繳金，檢查加值稅免稅門檻,按定價、車齡與排放量試算配車福利,拆算社保和工作獎勵對實領的影響,一次比較三個地區的購屋登記稅,用地籍所得估算每年要繳的房產稅",
  "be-bruto-netto": "be bruto netto BE Bruto-Netto Salary 比利時薪資實領 (BE) 比利时税后工资 (BE) Belgium 比利時 比利时 See how social insurance and the work bonus affect pay. 預留社保補繳金，檢查加值稅免稅門檻,按定價、車齡與排放量試算配車福利,拆算社保和工作獎勵對實領的影響,一次比較三個地區的購屋登記稅,用地籍所得估算每年要繳的房產稅",
  "be-registratie": "be registratie BE Property Stamp Duty (Belgium) 比利時買房登記稅（三區比較） 比利时买房登记税（三区比较） Belgium 比利時 比利时 Compare registration tax in all three regions. 預留社保補繳金，檢查加值稅免稅門檻,按定價、車齡與排放量試算配車福利,拆算社保和工作獎勵對實領的影響,一次比較三個地區的購屋登記稅,用地籍所得估算每年要繳的房產稅",
  "be-kadastraal-ov": "be kadastraal ov BE Property Tax (OV) 比利時房產稅 OV 估算 比利时房产税 OV 估算 Belgium 比利時 比利时 Estimate annual property tax from cadastral income. 預留社保補繳金，檢查加值稅免稅門檻,按定價、車齡與排放量試算配車福利,拆算社保和工作獎勵對實領的影響,一次比較三個地區的購屋登記稅,用地籍所得估算每年要繳的房產稅",
  "ie-redundancy-pay": "ie redundancy pay IE Statutory Redundancy (Ireland) 愛爾蘭法定資遣費試算 爱尔兰法定裁员补偿试算 Ireland 愛爾蘭 爱尔兰 Estimate redundancy pay from weekly earnings and service. 按週薪和年資估算資遣費,對照印花稅與可用的首購補助,估算進口車的註冊稅與排放費,拆算含稅價，估算自營業應預留的稅費,算算假期獎金扣完稅費還剩多少,估算購屋稅費，檢查首購減免資格,試算扣除 ISR 與 IMSS 後的薪水,算出扣繳 IVA 與 ISR 後的接案實收",
  "ie-stamp-htb": "ie stamp htb IE Stamp Duty & HTB Calc (Ireland) 愛爾蘭印花稅與 Help to Buy 爱尔兰印花税与购房补贴 Ireland 愛爾蘭 爱尔兰 Compare stamp duty with available first-home support. 按週薪和年資估算資遣費,對照印花稅與可用的首購補助,估算進口車的註冊稅與排放費,拆算含稅價，估算自營業應預留的稅費,算算假期獎金扣完稅費還剩多少,估算購屋稅費，檢查首購減免資格,試算扣除 ISR 與 IMSS 後的薪水,算出扣繳 IVA 與 ISR 後的接案實收",
  "ie-vrt-import": "ie vrt import Ireland Car Import VRT & NOx 愛爾蘭進口車 VRT 與 NOx 稅試算 爱尔兰进口车 VRT 与 NOx 税试算 Ireland 愛爾蘭 爱尔兰 Estimate registration and emissions charges on an import. 按週薪和年資估算資遣費,對照印花稅與可用的首購補助,估算進口車的註冊稅與排放費,拆算含稅價，估算自營業應預留的稅費,算算假期獎金扣完稅費還剩多少,估算購屋稅費，檢查首購減免資格,試算扣除 ISR 與 IMSS 後的薪水,算出扣繳 IVA 與 ISR 後的接案實收",
  "se-moms-calc": "se moms calc Sweden Moms & Tax Reserve (SE) 瑞典 Moms 增值稅與自僱留存 (SE) 瑞典 Moms 增值税与自雇留存 (SE) Sweden 瑞典 瑞典 Split VAT and estimate a tax reserve for self-employment. 按週薪和年資估算資遣費,對照印花稅與可用的首購補助,估算進口車的註冊稅與排放費,拆算含稅價，估算自營業應預留的稅費,算算假期獎金扣完稅費還剩多少,估算購屋稅費，檢查首購減免資格,試算扣除 ISR 與 IMSS 後的薪水,算出扣繳 IVA 與 ISR 後的接案實收",
  "be-vakantiegeld": "be vakantiegeld BE Double Holiday Pay 比利時雙重假期薪資 (BE) 比利时双重假期工资 (BE) Belgium 比利時 比利时 Estimate holiday pay after deductions. 按週薪和年資估算資遣費,對照印花稅與可用的首購補助,估算進口車的註冊稅與排放費,拆算含稅價，估算自營業應預留的稅費,算算假期獎金扣完稅費還剩多少,估算購屋稅費，檢查首購減免資格,試算扣除 ISR 與 IMSS 後的薪水,算出扣繳 IVA 與 ISR 後的接案實收",
  "pt-imt-buy": "pt imt buy Portugal IMT & IMT Jovem Calc (PT) 葡萄牙買房 IMT 與首購免稅 (PT) 葡萄牙购房 IMT 与青年首套免税 (PT) Portugal 葡萄牙 葡萄牙 Estimate purchase taxes and check first-home relief. 按週薪和年資估算資遣費,對照印花稅與可用的首購補助,估算進口車的註冊稅與排放費,拆算含稅價，估算自營業應預留的稅費,算算假期獎金扣完稅費還剩多少,估算購屋稅費，檢查首購減免資格,試算扣除 ISR 與 IMSS 後的薪水,算出扣繳 IVA 與 ISR 後的接案實收",
  "mx-isr-neto": "mx isr neto MX ISR & IMSS Net Salary (Mexico) 墨西哥 ISR 與 IMSS 薪資實領 墨西哥 ISR 与 IMSS 薪资实领 Mexico 墨西哥 墨西哥 Check take-home pay after ISR and IMSS. 按週薪和年資估算資遣費,對照印花稅與可用的首購補助,估算進口車的註冊稅與排放費,拆算含稅價，估算自營業應預留的稅費,算算假期獎金扣完稅費還剩多少,估算購屋稅費，檢查首購減免資格,試算扣除 ISR 與 IMSS 後的薪水,算出扣繳 IVA 與 ISR 後的接案實收",
  "mx-iva-retencion": "mx iva retencion MX CFDI IVA & Retenciones (Mexico) 墨西哥自由業發票 IVA 預扣 墨西哥自由业发票 IVA 预扣 Mexico 墨西哥 墨西哥 Calculate the net fee after IVA and ISR withholding. 按週薪和年資估算資遣費,對照印花稅與可用的首購補助,估算進口車的註冊稅與排放費,拆算含稅價，估算自營業應預留的稅費,算算假期獎金扣完稅費還剩多少,估算購屋稅費，檢查首購減免資格,試算扣除 ISR 與 IMSS 後的薪水,算出扣繳 IVA 與 ISR 後的接案實收",
  "se-pantbrev-lagfart": "se pantbrev lagfart SE Lagfart & Pantbrev Fee 瑞典買房 Lagfart 與 Pantbrev 規費試算 瑞典买房 Lagfart 与 Pantbrev 规费计算器 Sweden 瑞典 瑞典 Budget for title registration and new mortgage deeds. 合計產權登記和新設抵押權的費用,看看裝修和家事服務的工資能抵多少",
  "se-rot-rut": "se rot rut Sweden ROT & RUT Deduction (SE) 瑞典 ROT 與 RUT 退稅試算（瑞典） 瑞典 ROT 与 RUT 退税计算（瑞典） Sweden 瑞典 瑞典 See how much labour cost qualifies for a deduction. 合計產權登記和新設抵押權的費用,看看裝修和家事服務的工資能抵多少",
  "at-kuendigung": "at kuendigung AT Notice & MRG Lease 奧地利解約通知期與 MRG 退租 奥地利解约通知期与 MRG 退租 Austria 奧地利 奥地利 Check notice dates for leaving a job or ending a lease. 查離職或退租要在哪天前通知,檢查加值稅登記門檻，試算企業稅,依薪資級距估算本國員工占比",
  "ae-vat-corp": "ae vat corp UAE VAT 5% & Corp Tax 9% 阿聯酋 VAT 5% 與企業稅 9% 阿联酋 VAT 5% 与企业税 9% United Arab Emirates 阿拉伯聯合大公國 阿拉伯联合酋长国 Check VAT registration and estimate corporate tax. 查離職或退租要在哪天前通知,檢查加值稅登記門檻，試算企業稅,依薪資級距估算本國員工占比",
  "sa-nitaqat-calc": "sa nitaqat calc Saudi Nitaqat Estimator (SA) 沙烏地 Nitaqat 沙化率估算（沙烏地） 沙特 Nitaqat 沙化率估算（沙特） Saudi Arabia 沙烏地阿拉伯 沙特阿拉伯 Estimate the share of local staff using wage bands. 查離職或退租要在哪天前通知,檢查加值稅登記門檻，試算企業稅,依薪資級距估算本國員工占比",
  "sa-maternity-sick": "sa maternity sick Saudi Maternity & Sick Leave Pay 2026 Calculator 沙烏地阿拉伯產假、GOSI 津貼與病假 2026 試算 沙特阿拉伯产假、GOSI 津贴与病假 2026 试算 サウジアラビア出産・GOSI・病気休暇 2026 計算機 사우디아라비아 출산·GOSI·병가 급여 2026 계산기 SA Calculate Saudi 2026 12-week maternity leave, GOSI M/273 compensation, 3-day paternity leave, and 120-day sick leave tiers. 試算沙烏地阿拉伯 2026 12 週產假、GOSI 津貼、3 天陪產假與 120 天病假分級薪資。",
  "sa-medical-copay": "sa medical copay Saudi CHI Medical Insurance Co-Payment & Cap Calculator (2026) 沙烏地阿拉伯 CHI 強制健保共付額與年度上限試算 (2026) 沙特阿拉伯 CHI 强制医保共付额与年度上限试算 (2026) サウジアラビア CHI 医療保険自己負担・年間上限計算機 (2026) 사우디아라비아 CHI 의료보험 본인부담금·연간한도 계산기 (2026) SA Estimate Saudi CHI health insurance co-payments, SAR 30 prescription cap, inpatient 0% cover, and SAR 1M annual limit. 試算沙烏地阿拉伯 CHI 強制健保門診共付額、處方藥 SAR 30 上限、住院 0% 與百萬里亞爾年上限。",
  "se-foraldrapenning": "se foraldrapenning Sweden Parental Benefit (Föräldrapenning) 2026 Calculator 瑞典育兒津貼（Föräldrapenning）2026 試算 瑞典育儿津贴（Föräldrapenning）2026 试算 スウェーデン育児手当（Föräldrapenning）2026 計算機 스웨덴 육아휴직 수당(Föräldrapenning) 2026 계산기 SE Calculate Swedish Föräldrapenning 2026 daily rates (PBB 59,200 kr, SGI cap), 480/660/840 days, double days, and union top-ups. 試算瑞典 2026 育兒津貼（SGI 上限與 59,200 kr 基準）、480/660/840 天額度、雙人同休日與集體協議補貼。",
  "se-kvartspris": "se kvartspris Sweden Kvartspris & Effekttariff Electricity Calculator (SE 2026) 瑞典 15 分鐘電價與尖峰功率費試算 (SE 2026) 瑞典 15 分钟电价与尖峰功率费计算器 (SE 2026) スウェーデン15分スポット電気料金・ピーク電力費計算 (SE 2026) 스웨덴 15분 스팟 전기요금·피크 전력요금 계산기 (SE 2026) SE Compare Swedish 15-minute spot electricity bills (SE1–SE4) with Ellevio peak-power fees, 50% night weight, energy tax, and 25% VAT. 比較瑞典 Nord Pool SE1–SE4 每 15 分鐘浮動電價、Ellevio 尖峰功率費（夜間半價權重）、能源稅與 25% 增值稅。",
  "se-lakemedel": "se lakemedel Sweden Prescription Drug Cap & High-Cost Staircase Calculator (2026) 瑞典處方藥高費用保護與自付階梯試算 (2026) 瑞典处方药高费用保护与自付阶梯试算 (2026) スウェーデン処方薬高額医療費保護計算機 (2026) 스웨덴 처방약 고액비용보호 상한 계산기 (2026) SE Calculate Swedish 2026 prescription drug high-cost cap (3,800 kr) and tiered discount steps (0% to 100%) over 12 months. 試算瑞典 2026 處方藥高費用保護 3,800 kr 上限、五階梯補助折扣與未滿 18 歲免自付規則。",
  "se-maxtaxa": "se maxtaxa Sweden Preschool & After-School Maxtaxa 2026 瑞典托育上限費 Maxtaxa 2026 瑞典托育上限费 Maxtaxa 2026 スウェーデン保育上限 Maxtaxa 2026 스웨덴 보육료 상한 Maxtaxa 2026 SE Calculate Swedish 2026 Maxtaxa preschool and fritidshem monthly caps (61,560 kr income ceiling) with sibling order & 525 free hours. 試算瑞典 2026 托育與課後照顧月費上限 Maxtaxa（61,560 kr 所得頂）、手足排序與 525 免費時數減免。",
  "se-tandvard": "se tandvard Sweden Dental Care & Tiotandvård 67+ Calculator (2026) 瑞典牙科補助與 67+ 十趴牙醫試算 (2026) 瑞典牙科补助与 67+ 十成牙医试算 (2026) スウェーデン歯科補助・67歳以上10%負担計算機 (2026) 스웨덴 치과 보조금·67+ 10% 본인부담 계산기 (2026) SE Estimate Swedish 2026 dental subsidy & 67+ Tiotandvård 10% patient share after reference price, clinic markup, ATB, and STB. 試算瑞典 2026 國家牙科補助與 67 歲以上 Tiotandvård 自付 10%（含參考價、診所加價與 ATB/STB 額度）。",
  "sg-medishield-gap": "sg medishield gap Singapore MediShield Life & MediSave Out-of-Pocket Gap Calculator (2026) 新加坡終身健保 MediShield Life 與 MediSave 現金缺口試算 (2026) 新加坡终身健保 MediShield Life 与 MediSave 现金缺口试算 (2026) シンガポール MediShield Life・MediSave 自己負担ギャップ計算機 (2026) 싱가포르 MediShield Life·MediSave 본인부담 갭 계산기 (2026) SG Calculate Singapore 2026 MediShield Life payouts, ward/surgical pro-ration, deductibles, MediSave limits, and cash gap. 試算新加坡 2026 終身健保 MediShield Life 理賠、病房比例、自付額、MediSave 提領上限與現金缺口。",
  "sg-shared-parental": "sg shared parental Singapore Shared Parental Leave Calculator 新加坡共享父母假計算器 新加坡共享父母假计算器 シンガポール共同育児休業計算ツール 싱가포르 공동 육아휴직 계산기 SG Plan Singapore 2025–2026 GPML (16w), mandatory GPPL (4w), and expanded 6w/10w Shared Parental Leave with S$2,500/wk caps. 規劃新加坡 2025–2026 16 週有薪產假、4 週強制陪產假與新制 6／10 週共享父母假（含每週 S$2,500 上限）。",
  "th-import-duty": "th import duty Thailand Import Duty & 7% VAT Calculator (2026) 泰國 2026 跨境網購進口關稅與 7% VAT 試算 泰国 2026 跨境网购进口关税与 7% VAT 计算器 タイ 2026 輸入関税・7% VAT 計算機 태국 2026 해외직구 관세·7% VAT 계산기 TH Calculate Thailand 2026 cross-border parcel import duty and 7% VAT after abolition of the THB 1,500 de minimis exemption. 試算泰國 2026 取消 1,500 泰銖免稅門檻後的跨境網購進口關稅、7% VAT 與郵政推算運保費。",
  "th-maternity-child": "th maternity child Thailand Maternity Leave & SSO Child Allowance Calculator 泰國產假與社保育兒津貼試算 泰国产假与社保育儿津贴试算 タイ産休・社会保険育児手当計算機 태국 출산휴가 및 사회보장 육아수당 계산기 TH Calculate Thailand 120-day maternity leave (60d employer pay), 15-day child-care/spouse leave, and 2569 SSO benefits (17,500 THB cap). 試算泰國 120 天產假（雇主給付 60 天）、15 天照顧病嬰／配偶假，以及 2569 年社保 17,500 泰銖上限津貼與育兒補助。",
  "tw-childcare-subsidy": "tw childcare subsidy Taiwan Childcare Subsidy & Parental Leave 台灣育嬰留停與托育補助試算 台湾育婴留停与托育补助试算 台湾 育児休業手当・保育補助 計算機 대만 육아휴직 수당·보육 보조금 계산기 TW Compare Taiwan 2026 parental leave allowance (80% pay, NT$36,640 cap, flexible daily leave) vs childcare & daycare subsidies. 台灣 2026（民國 115 年）育嬰留職停薪津貼（80% 上限 NT$36,640、彈性按日請領）、育兒津貼與公托／準公托雙薪試算。",
  "uk-maternity-pay": "uk maternity pay UK Statutory Maternity Pay & OMP Calculator 英國法定產假津貼與 OMP 試算 英国法定产假津贴与 OMP 试算 英国法定産休手当・OMP 計算機 영국 법정 출산휴가 수당·OMP 계산기 GB Calculate UK 2026/27 Statutory Maternity Pay (£194.32/wk flat rate, £129/wk LEL), employer OMP top-up, KIT days, and MA fallback. 試算英國 2026/27 法定產假津貼 SMP（週上限 £194.32、LEL £129）、雇主加給 OMP、KIT 返回工作日與 MA 備援。",
  "uk-ssp": "uk ssp UK Statutory Sick Pay (SSP) 英國法定病假薪資 (SSP) 試算 英国法定病假工资 (SSP) 试算 英国法定傷病手当 (SSP) 計算 영국 법정 병가 수당 (SSP) 계산기 GB Compare UK 2026/27 Day-1 Statutory Sick Pay reform (LEL abolished, lower of £123.25/wk or 80% AWE) vs legacy 2025/26 SSP. 比較英國 2026/27 新制首日即領法定病假薪資 SSP（取消 LEL 門檻、£123.25 或 80% AWE）與舊制差異。",
  "us-aca-cliff": "us aca cliff 2026 US ACA Subsidy Cliff & APTC Calculator 美國 ACA 健保補貼懸崖與 APTC 償還試算 (2026) 美国 ACA 医保补贴悬崖与 APTC 偿还试算 (2026) 米国 ACA 医療保険補助金クリフ・APTC返還計算機 (2026) 미국 ACA 건강보험 보조금 절벽 및 APTC 환수 계산기 (2026) US Check 2026 US ACA 400% FPL subsidy cliff, uncapped APTC clawback repayment, and Traditional IRA/HSA MAGI cliff-rescue strategies. 試算美國 2026 ACA 健保補貼 400% FPL 懸崖、APTC 全額追回與 IRA／HSA 降 MAGI 搶救補助門檻。",
  "us-ca-paid-leave": "us ca paid leave California Paid Family Leave & SDI Calculator 加州有薪家庭假與 SDI 試算 加州带薪家庭假与 SDI 试算 カリフォルニア州有給家族休暇・SDI 計算機 캘리포니아 유급가족휴가·SDI 계산기 US Calculate California 2026/2025 Paid Family Leave (8 wks) & SDI pregnancy disability under SB 951 (90%/70%, $1,765/wk cap) with PTO top-up. 試算加州 2026/2025 SB 951 有薪家庭假 PFL（8 週）與產假 SDI（90%/70%、週上限 $1,765）及雇主 PTO 補差。",
  "us-ca-unemployment": "us ca unemployment California Unemployment (EDD) 加州失業救濟金試算 加州失业救济金计算器 カリフォルニア失業保険計算 캘리포니아 실업수당 계산기 US Estimate California EDD 2026 weekly unemployment benefit ($40–$450/wk), maximum benefit (MBA), 1-week wait, and part-time earnings disregard. 試算加州 EDD 2026 失業救濟金週領額（$40–$450）、總給付上限 MBA、1 週等待期與兼職收入扣抵規則。",
  "vn-bhyt-cap": "vn bhyt cap Vietnam BHYT 5-Year Co-Payment Cap Calculator (2026) 越南健保 5 年連續免自付封頂試算 (2026) 越南医保 5 年连续免自付封顶试算 (2026) ベトナム健康保険5年連続自己負担上限計算機 (2026) 베트남 건강보험 5년 연속 본인부담 상한 계산기 (2026) VN Calculate Vietnam 2026 BHYT 5-year consecutive co-payment cap (14.04M / 15.18M VND), July transition formula, and 3 hospital tiers. 試算越南 2026 健保 BHYT 連續 5 年自付封頂門檻（上／下半年 14.04M／15.18M 越盾）、7 月過渡公式與三級醫院自付。",
  "vn-import-parcel": "vn import parcel Vietnam Cross-Border Import Parcel Duty & VAT Calculator (2026) 越南跨境包裹進口關稅與增值稅試算 (2026) 越南跨境包裹进口关税与增值税试算 (2026) ベトナム越境小包 輸入関税・VAT 計算機 (2026) 베트남 해외직구 소포 관세·부가가치세 계산기 (2026) VN Calculate Vietnam 2026 cross-border parcel import duty, SCT, 8%/10%/5% VAT, and Circular 86/2025 customs fees. 試算越南 2026 跨境包裹進口關稅、特別消費稅、8%/10%/5% 增值稅與第 86/2025 號通函清關費。",
  "vn-maternity-bhxh": "vn maternity bhxh Vietnam BHXH Maternity Benefit Calculator 越南社會保險（BHXH）生育津貼試算 越南社会保险（BHXH）生育津贴计算 ベトナム社会保険（BHXH）出産手当計算機 베트남 사회보험(BHXH) 출산수당 계산기 VN Calculate Vietnam 2026 BHXH maternity leave (6m/7m second child, 10d paternity), 2× reference allowance, and recovery pay. 試算越南 2026 社會保險 BHXH 生育津貼（含二胎 7 個月／陪產 10 天新規）、2 倍基準額一次性補助與產後休養金。",
  "shortcuts": "shortcuts iPhone Shortcuts iPhone 捷徑館 iPhone 快捷指令馆 iPhone ショートカット館 iPhone 단축어 도서관 Original, offline-first iPhone Shortcuts library with transparent safety reports, plain-language steps, and inspectable source code. 原創免聯網 iPhone 捷徑館：公開透明安全報告、白話步驟說明與可檢視原始碼。",
  "ae-dewa-bill": "ae dewa bill Dubai DEWA Bill Calculator 杜拜 DEWA 水電與市政費試算 迪拜 DEWA 水电与市政费计算器 ドバイ DEWA 光熱費・市政費計算機 두바이 DEWA 전기·수도 요금 계산기 AE Break down monthly Dubai DEWA bills across 4 electricity slabs, 3 water slabs (m³/IG), fuel surcharges, sewerage, 5% housing fee, and 5% VAT. 拆解杜拜每月 DEWA 帳單：4 段電費、3 段水費、燃料附加費、污水費、5% 市政住房費與 5% 增值稅。",
  "ae-nol-pass": "ae nol pass Dubai RTA Nol Pass Calculator 杜拜 RTA Nol 交通卡與月票試算 迪拜 RTA Nol 交通卡与通票计算器 ドバイ RTA Nol カード・定期券比較 두바이 RTA 놀 카드·정기권 비교 계산기 AE Compare Dubai RTA Nol Pay-As-You-Go vs 7/30/90/365-day Unlimited Travel Passes across Silver, Gold (2×), and Blue 50% Concession. 比較杜拜 RTA Nol 單程計次與 7／30／90／365 天無限月年票（涵蓋銀卡、2 倍金卡與藍卡 5 折優惠）。",
  "fr-navigo": "fr navigo Paris Navigo Mois vs Liberté+ 2026 Calculator 巴黎 Navigo 月票與 Liberté+ 交通費試算 巴黎 Navigo 月票与 Liberté+ 交通费计算器 パリ Navigo 月額定期 vs Liberté+ 比較計算 파리 나비고 월정기권 vs Liberté+ 비교 계산기 FR Compare Île-de-France 2026 Navigo Mois (€90.80 with 50%/75% employer refund), Navigo Liberté+, and single tickets offline. 比較巴黎大區 2026 Navigo Mois 月票（€90.80 含雇主補助 50%/75%）、Navigo Liberté+ 免費轉乘與單程票。",
  "ie-leap-taxsaver": "ie leap taxsaver Dublin Leap Cap vs TaxSaver 都柏林 Leap 交通上限與 TaxSaver 試算 都柏林 Leap 交通封顶与 TaxSaver 计算器 ダブリン Leap 上限・TaxSaver 比較 더블린 Leap 요금 상한·TaxSaver 계산기 IE Compare Dublin TFI Leap 90-minute fare & weekly cap (€24) against Employer TaxSaver passes with 20%/40% PAYE + PRSI + USC relief. 比較都柏林 TFI Leap 卡 90 分鐘轉乘／每週 €24 封頂與雇主 TaxSaver 月年票節稅方案（含 PAYE/PRSI/USC 減免）。",
  "nl-ns-dal": "nl ns dal Netherlands NS Flex 2026 Subscription Calculator 荷蘭 NS Flex 2026 火車月票方案試算 荷兰 NS Flex 2026 火车月票方案计算器 オランダ NS Flex 2026 鉄道定期比較計算 네덜란드 NS Flex 2026 기차 정기권 비교 계산기 NL Compare all 5 Netherlands NS Flex 2026 train subscriptions: Basis/OVpay, Dal Voordeel 40%, Weekend Vrij (+Dal), Dal Vrij, and Altijd Vrij. 比較荷蘭 2026 NS Flex 全五種火車訂閱方案：OVpay 原價、離峰 6 折 Dal Voordeel、週末／離峰／全時段無限搭乘與 65+ 敬老價。",
  "salary-offer": "salary offer Salary Offer — Total Compensation & True Hourly Comparator 工作 Offer 總包對照表 — 年薪配股特休通勤與真實時薪比較 工作 Offer 总包对照表 — 年薪配股年假通勤与真实时薪比较 オファー年収・実質時給比較表 — 総報酬・有給・通勤コスト対比 오퍼 총보상·실질시급 비교표 — 연봉·주식·연차·출퇴근 통합 대조 Compare two job offers side by side across total compensation, equity, PTO, commuting hours, work costs, true hourly pay, and break-even base. 並排比較兩份工作 Offer 的年薪、獎金配股、特休折現、通勤工時與開銷，算出真實時薪與跳槽損益平衡底薪。",
  "cashflow-calendar": "cashflow calendar Cashflow Calendar — Monthly Low-Water-Mark & Buffer Planner 家庭月度現金流日曆 — 發薪扣款最低水位與安全預備金試算 家庭月度现金流日历 — 发薪扣款最低水位与安全备用金试算 月次キャッシュフロー日めくり表 — 最低残高・引落タイミング資金計画 월간 현금흐름 달력 — 급여·자동이체 최저잔액 및 안전예비금 계산기 Track daily paychecks and auto-debits on a 31-day cashflow calendar to catch mid-month overdraft dips and solve your Day-1 buffer. 在 31 天家庭現金流日曆排入發薪與自動扣款日，抓出月中最低水位風險並算出月初最低安全預備金。",
  "ch-halbtax-plus": "ch halbtax plus Switzerland SBB Halbtax PLUS & GA 2026 Calculator 瑞士 SBB Halbtax PLUS 半價卡與 GA 年票試算 瑞士 SBB Halbtax PLUS 半价卡与 GA 年票计算器 スイス SBB Halbtax PLUS・GA 年間パス比較計算 스위스 SBB Halbtax PLUS·GA 패스 비교 계산기 CH Compare all 5 Swiss SBB 2026 transit options at once: Halbtax PAYG, Halbtax PLUS 1000/2000/3000 (deposit-first refund), and GA 2nd class. 一次比較瑞士 SBB 2026 五種方案：基本半價卡、Halbtax PLUS 1000/2000/3000（先扣自付與年底退餘額）與 GA 年票。",
  "debt-payoff": "debt payoff Debt Payoff — Snowball vs Avalanche Multi-Debt Planner 多筆債務清償表 — 雪球法 vs 雪崩法省息與提前還清試算 多笔债务清偿表 — 雪球法 vs 雪崩法省息与提前结清试算 借入返済プランナー — スノーボール vs アバランチ完済・利息比較 다중 부채 상환 플래너 — 눈덩이 vs 눈사태 완제·이자 절감 비교 Compare Debt Snowball vs Debt Avalanche vs minimum-only rollover across up to 4 debts to see exact interest saved and payoff months. 比較多筆債務的雪崩法（高利率優先）、雪球法（小額優先）與只繳最低還款順序、省息總額與提早還清月數。",
  "dk-pendler20": "dk pendler20 Denmark Pendler20 vs. Pendlerkort & Rejsekort Calculator (DK) 丹麥 Pendler20 與通勤月票／Rejsekort 損益試算 (DK) 丹麦 Pendler20 与通勤月票／Rejsekort 损益试算 (DK) デンマーク Pendler20・定期券・Rejsekort 損益分岐計算 (DK) 덴마크 Pendler20·정기권·Rejsekort 통근 손익분기 계산기 (DK) DK Compare Denmark DSB Pendler20 (20 flexible travel days in 60 days) vs 30-day Pendlerkort and Rejsekort with 20% off-peak discount. 比較丹麥 DSB Pendler20（60 天任選 20 日無限搭乘）、30 天通勤月票 Pendlerkort 與 Rejsekort 離峰 8 折損益。"
};

function matchesSearch(fields, query) {
  const fold = text => text.normalize('NFKC').toLowerCase();
  const haystack = fold(fields.join(' '));
  const compact = haystack.replace(/\s+/g, '');
  return fold(query).trim().split(/\s+/).every(word => haystack.includes(word) || compact.includes(word.replace(/\s+/g, '')));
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
const REGIONS = ['TW','JP','US','DE','GB','KR','FR','CA','AU','SG','HK','NL','CH','ES','IT','NZ','BR','ID','IN','TH','VN','MY','PH','IE','NO','SE','PL','AT','BE','PT','DK','MX','AE','SA'];
const REGION_NAMES = {
  en:     {label:'Regional', all:'All', TW:'Taiwan', JP:'Japan', US:'USA', DE:'Germany', GB:'UK', KR:'Korea', FR:'France', CA:'Canada', AU:'Australia', SG:'Singapore', HK:'Hong Kong', NL:'Netherlands', CH:'Switzerland', ES:'Spain', IT:'Italy', NZ:'New Zealand', BR:'Brazil', ID:'Indonesia', IN:'India', TH:'Thailand', VN:'Vietnam', MY:"Malaysia", PH:"Philippines", IE:"Ireland", NO:"Norway", SE:"Sweden", PL:"Poland", AT:"Austria", BE:"Belgium", PT:"Portugal", DK:"Denmark", MX:"Mexico", AE:"United Arab Emirates", SA:"Saudi Arabia"},
  'zh-TW':{label:'各國特化', all:'全部', TW:'台灣', JP:'日本', US:'美國', DE:'德國', GB:'英國', KR:'韓國', FR:'法國', CA:'加拿大', AU:'澳洲', SG:'新加坡', HK:'香港', NL:'荷蘭', CH:'瑞士', ES:'西班牙', IT:'義大利', NZ:'紐西蘭', BR:'巴西', ID:'印尼', IN:'印度', TH:'泰國', VN:'越南', MY:"馬來西亞", PH:"菲律賓", IE:"愛爾蘭", NO:"挪威", SE:"瑞典", PL:"波蘭", AT:"奧地利", BE:"比利時", PT:"葡萄牙", DK:"丹麥", MX:"墨西哥", AE:"阿拉伯聯合大公國", SA:"沙烏地阿拉伯"},
  'zh-CN':{label:'各国特化', all:'全部', TW:'台湾', JP:'日本', US:'美国', DE:'德国', GB:'英国', KR:'韩国', FR:'法国', CA:'加拿大', AU:'澳大利亚', SG:'新加坡', HK:'香港', NL:'荷兰', CH:'瑞士', ES:'西班牙', IT:'意大利', NZ:'新西兰', BR:'巴西', ID:'印度尼西亚', IN:'印度', TH:'泰国', VN:'越南', MY:"马来西亚", PH:"菲律宾", IE:"爱尔兰", NO:"挪威", SE:"瑞典", PL:"波兰", AT:"奥地利", BE:"比利时", PT:"葡萄牙", DK:"丹麦", MX:"墨西哥", AE:"阿拉伯联合酋长国", SA:"沙特阿拉伯"},
  ja:     {label:'地域特化', all:'すべて', TW:'台湾', JP:'日本', US:'米国', DE:'ドイツ', GB:'英国', KR:'韓国', FR:'フランス', CA:'カナダ', AU:'豪州', SG:'シンガポール', HK:'香港', NL:'オランダ', CH:'スイス', ES:'スペイン', IT:'イタリア', NZ:'NZ', BR:'ブラジル', ID:'インドネシア', IN:'インド', TH:'タイ', VN:'ベトナム', MY:"マレーシア", PH:"フィリピン", IE:"アイルランド", NO:"ノルウェー", SE:"スウェーデン", PL:"ポーランド", AT:"オーストリア", BE:"ベルギー", PT:"ポルトガル", DK:"デンマーク", MX:"メキシコ", AE:"アラブ首長国連邦", SA:"サウジアラビア"},
  ko:     {label:'지역 특화', all:'전체', TW:'대만', JP:'일본', US:'미국', DE:'독일', GB:'영국', KR:'한국', FR:'프랑스', CA:'캐나다', AU:'호주', SG:'싱가포르', HK:'홍콩', NL:'네덜란드', CH:'스위스', ES:'스페인', IT:'이탈리아', NZ:'뉴질랜드', BR:'브라질', ID:'인도네시아', IN:'인도', TH:'태국', VN:'베트남', MY:"말레이시아", PH:"필리핀", IE:"아일랜드", NO:"노르웨이", SE:"스웨덴", PL:"폴란드", AT:"오스트리아", BE:"벨기에", PT:"포르투갈", DK:"덴마크", MX:"멕시코", AE:"아랍에미리트", SA:"사우디아라비아"},
  es:     {label:'Regional', all:'Todos', TW:'Taiwán', JP:'Japón', US:'EE. UU.', DE:'Alemania', GB:'R. U.', KR:'Corea', FR:'Francia', CA:'Canadá', AU:'Australia', SG:'Singapur', HK:'Hong Kong', NL:'Países Bajos', CH:'Suiza', ES:'España', IT:'Italia', NZ:'N. Zelanda', BR:'Brasil', ID:'Indonesia', IN:'India', TH:'Tailandia', VN:'Vietnam', MY:"Malasia", PH:"Filipinas", IE:"Irlanda", NO:"Noruega", SE:"Suecia", PL:"Polonia", AT:"Austria", BE:"Bélgica", PT:"Portugal", DK:"Dinamarca", MX:"México", AE:"Emiratos Árabes Unidos", SA:"Arabia Saudí"},
  pt:     {label:'Regional', all:'Todos', TW:'Taiwan', JP:'Japão', US:'EUA', DE:'Alemanha', GB:'R. U.', KR:'Coreia', FR:'França', CA:'Canadá', AU:'Austrália', SG:'Singapura', HK:'Hong Kong', NL:'Holanda', CH:'Suíça', ES:'Espanha', IT:'Itália', NZ:'N. Zelândia', BR:'Brasil', ID:'Indonésia', IN:'Índia', TH:'Tailândia', VN:'Vietnã', MY:"Malásia", PH:"Filipinas", IE:"Irlanda", NO:"Noruega", SE:"Suécia", PL:"Polônia", AT:"Áustria", BE:"Bélgica", PT:"Portugal", DK:"Dinamarca", MX:"México", AE:"Emirados Árabes Unidos", SA:"Arábia Saudita"},
  fr:     {label:'Régional', all:'Tous', TW:'Taïwan', JP:'Japon', US:'USA', DE:'Allemagne', GB:'R.-U.', KR:'Corée', FR:'France', CA:'Canada', AU:'Australie', SG:'Singapour', HK:'Hong Kong', NL:'Pays-Bas', CH:'Suisse', ES:'Espagne', IT:'Italie', NZ:'N.-Zélande', BR:'Brésil', ID:'Indonésie', IN:'Inde', TH:'Thaïlande', VN:'Vietnam', MY:"Malaisie", PH:"Philippines", IE:"Irlande", NO:"Norvège", SE:"Suède", PL:"Pologne", AT:"Autriche", BE:"Belgique", PT:"Portugal", DK:"Danemark", MX:"Mexique", AE:"Émirats arabes unis", SA:"Arabie saoudite"},
  de:     {label:'Regional', all:'Alle', TW:'Taiwan', JP:'Japan', US:'USA', DE:'Deutschland', GB:'UK', KR:'Korea', FR:'Frankreich', CA:'Kanada', AU:'Australien', SG:'Singapur', HK:'Hongkong', NL:'Niederlande', CH:'Schweiz', ES:'Spanien', IT:'Italien', NZ:'Neuseeland', BR:'Brasilien', ID:'Indonesien', IN:'Indien', TH:'Thailand', VN:'Vietnam', MY:"Malaysia", PH:"Philippinen", IE:"Irland", NO:"Norwegen", SE:"Schweden", PL:"Polen", AT:"Österreich", BE:"Belgien", PT:"Portugal", DK:"Dänemark", MX:"Mexiko", AE:"Vereinigte Arabische Emirate", SA:"Saudi-Arabien"},
  it:     {label:'Regionale', all:'Tutti', TW:'Taiwan', JP:'Giappone', US:'USA', DE:'Germania', GB:'Regno Unito', KR:'Corea', FR:'Francia', CA:'Canada', AU:'Australia', SG:'Singapore', HK:'Hong Kong', NL:'Paesi Bassi', CH:'Svizzera', ES:'Spagna', IT:'Italia', NZ:'N. Zelanda', BR:'Brasile', ID:'Indonesia', IN:'India', TH:'Thailandia', VN:'Vietnam', MY:"Malaysia", PH:"Filippine", IE:"Irlanda", NO:"Norvegia", SE:"Svezia", PL:"Polonia", AT:"Austria", BE:"Belgio", PT:"Portogallo", DK:"Danimarca", MX:"Messico", AE:"Emirati Arabi Uniti", SA:"Arabia Saudita"},
  ru:     {label:'Регионы', all:'Все', TW:'Тайвань', JP:'Япония', US:'США', DE:'Германия', GB:'Великобритания', KR:'Корея', FR:'Франция', CA:'Канада', AU:'Австралия', SG:'Сингапур', HK:'Гонконг', NL:'Нидерланды', CH:'Швейцария', ES:'Испания', IT:'Италия', NZ:'Н. Зеландия', BR:'Бразилия', ID:'Индонезия', IN:'Индия', TH:'Таиланд', VN:'Вьетнам', MY:"Малайзия", PH:"Филиппины", IE:"Ирландия", NO:"Норвегия", SE:"Швеция", PL:"Польша", AT:"Австрия", BE:"Бельгия", PT:"Португалия", DK:"Дания", MX:"Мексика", AE:"ОАЭ", SA:"Саудовская Аравия"},
  tr:     {label:'Bölgesel', all:'Tümü', TW:'Tayvan', JP:'Japonya', US:'ABD', DE:'Almanya', GB:'BK', KR:'Kore', FR:'Fransa', CA:'Kanada', AU:'Avustralya', SG:'Singapur', HK:'Hong Kong', NL:'Hollanda', CH:'İsviçre', ES:'İspanya', IT:'İtalya', NZ:'Y. Zelanda', BR:'Brezilya', ID:'Endonezya', IN:'Hindistan', TH:'Tayland', VN:'Vietnam', MY:"Malezya", PH:"Filipinler", IE:"İrlanda", NO:"Norveç", SE:"İsveç", PL:"Polonya", AT:"Avusturya", BE:"Belçika", PT:"Portekiz", DK:"Danimarka", MX:"Meksika", AE:"Birleşik Arap Emirlikleri", SA:"Suudi Arabistan"},
  ar:     {label:'إقليمي', all:'الكل', TW:'تايوان', JP:'اليابان', US:'أمريكا', DE:'ألمانيا', GB:'بريطانيا', KR:'كوريا', FR:'فرنسا', CA:'كندا', AU:'أستراليا', SG:'سنغافورة', HK:'هونغ كونغ', NL:'هولندا', CH:'سويسرا', ES:'إسبانيا', IT:'إيطاليا', NZ:'نيوزيلندا', BR:'البرازيل', ID:'إندونيسيا', IN:'الهند', TH:'تايلاند', VN:'فيتنام', MY:"ماليزيا", PH:"الفلبين", IE:"أيرلندا", NO:"النرويج", SE:"السويد", PL:"بولندا", AT:"النمسا", BE:"بلجيكا", PT:"البرتغال", DK:"الدانمرك", MX:"المكسيك", AE:"الإمارات العربية المتحدة", SA:"المملكة العربية السعودية"},
  hi:     {label:'क्षेत्रीय', all:'सभी', TW:'ताइवान', JP:'जापान', US:'अमेरिका', DE:'जर्मनी', GB:'यूके', KR:'कोरिया', FR:'फ़्रांस', CA:'कनाडा', AU:'ऑस्ट्रेलिया', SG:'सिंगापुर', HK:'हांगकांग', NL:'नीदरलैंड', CH:'स्विट्ज़रलैंड', ES:'स्पेन', IT:'इटली', NZ:'न्यूज़ीलैंड', BR:'ब्राज़ील', ID:'इंडोनेशिया', IN:'भारत', TH:'थाईलैंड', VN:'वियतनाम', MY:"मलेशिया", PH:"फ़िलिपींस", IE:"आयरलैंड", NO:"नॉर्वे", SE:"स्वीडन", PL:"पोलैंड", AT:"ऑस्ट्रिया", BE:"बेल्जियम", PT:"पुर्तगाल", DK:"डेनमार्क", MX:"मैक्सिको", AE:"संयुक्त अरब अमीरात", SA:"सऊदी अरब"},
  bn:     {label:'আঞ্চলিক', all:'সব', TW:'তাইওয়ান', JP:'জাপান', US:'যুক্তরাষ্ট্র', DE:'জার্মানি', GB:'যুক্তরাজ্য', KR:'কোরিয়া', FR:'ফ্রান্স', CA:'কানাডা', AU:'অস্ট্রেলিয়া', SG:'সিঙ্গাপুর', HK:'হংকং', NL:'নেদারল্যান্ডস', CH:'সুইজারল্যান্ড', ES:'স্পেন', IT:'ইতালি', NZ:'নিউজিল্যান্ড', BR:'ব্রাজিল', ID:'ইন্দোনেশিয়া', IN:'ভারত', TH:'থাইল্যান্ড', VN:'ভিয়েতনাম', MY:"মালয়েশিয়া", PH:"ফিলিপাইন", IE:"আয়ারল্যান্ড", NO:"নরওয়ে", SE:"সুইডেন", PL:"পোল্যান্ড", AT:"অস্ট্রিয়া", BE:"বেলজিয়াম", PT:"পর্তুগাল", DK:"ডেনমার্ক", MX:"মেক্সিকো", AE:"সংযুক্ত আরব আমিরাত", SA:"সৌদি আরব"},
  id:     {label:'Regional', all:'Semua', TW:'Taiwan', JP:'Jepang', US:'AS', DE:'Jerman', GB:'Inggris', KR:'Korea', FR:'Prancis', CA:'Kanada', AU:'Australia', SG:'Singapura', HK:'Hong Kong', NL:'Belanda', CH:'Swiss', ES:'Spanyol', IT:'Italia', NZ:'Selandia Baru', BR:'Brasil', ID:'Indonesia', IN:'India', TH:'Thailand', VN:'Vietnam', MY:"Malaysia", PH:"Filipina", IE:"Irlandia", NO:"Norwegia", SE:"Swedia", PL:"Polandia", AT:"Austria", BE:"Belgia", PT:"Portugal", DK:"Denmark", MX:"Meksiko", AE:"Uni Emirat Arab", SA:"Arab Saudi"},
  vi:     {label:'Khu vực', all:'Tất cả', TW:'Đài Loan', JP:'Nhật Bản', US:'Mỹ', DE:'Đức', GB:'Anh', KR:'Hàn Quốc', FR:'Pháp', CA:'Canada', AU:'Úc', SG:'Singapore', HK:'Hồng Kông', NL:'Hà Lan', CH:'Thụy Sĩ', ES:'Tây Ban Nha', IT:'Ý', NZ:'New Zealand', BR:'Brazil', ID:'Indonesia', IN:'Ấn Độ', TH:'Thái Lan', VN:'Việt Nam', MY:"Malaysia", PH:"Philippines", IE:"Ireland", NO:"Na Uy", SE:"Thụy Điển", PL:"Ba Lan", AT:"Áo", BE:"Bỉ", PT:"Bồ Đào Nha", DK:"Đan Mạch", MX:"Mexico", AE:"Các Tiểu Vương quốc Ả Rập Thống nhất", SA:"Ả Rập Xê-út"},
  th:     {label:'เฉพาะประเทศ', all:'ทั้งหมด', TW:'ไต้หวัน', JP:'ญี่ปุ่น', US:'สหรัฐฯ', DE:'เยอรมนี', GB:'สหราชอาณาจักร', KR:'เกาหลีใต้', FR:'ฝรั่งเศส', CA:'แคนาดา', AU:'ออสเตรเลีย', SG:'สิงคโปร์', HK:'ฮ่องกง', NL:'เนเธอร์แลนด์', CH:'สวิตเซอร์แลนด์', ES:'สเปน', IT:'อิตาลี', NZ:'นิวซีแลนด์', BR:'บราซิล', ID:'อินโดนีเซีย', IN:'อินเดีย', TH:'ไทย', VN:'เวียดนาม', MY:"มาเลเซีย", PH:"ฟิลิปปินส์", IE:"ไอร์แลนด์", NO:"นอร์เวย์", SE:"สวีเดน", PL:"โปแลนด์", AT:"ออสเตรีย", BE:"เบลเยียม", PT:"โปรตุเกส", DK:"เดนมาร์ก", MX:"เม็กซิโก", AE:"สหรัฐอาหรับเอมิเรตส์", SA:"ซาอุดีอาระเบีย"}
};
const LANG_PREFERRED_REGIONS = {
  'zh-TW':['TW','HK'], 'zh-CN':['HK','SG','TW'], ja:['JP'], ko:['KR'],
  de:['DE','CH','AT'], fr:['FR','CH','CA','BE'], es:['ES','MX'], it:['IT','CH'],
  pt:['BR','PT'], ar:['AE','SA'], id:['ID'], hi:['IN'], bn:['IN'], th:['TH'], vi:['VN'], en:['US','GB','CA','AU','NZ','SG','IN','IE','MY','PH']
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

const AUDIENCES = ['elders','kids','students','work','creators'];
const AUDIENCE_SETS = {
  elders: new Set(['big-text-board','face-to-face','remote-guide','day-clock','bp-logbook','bp-log','pill-relay','sos-card','safe-lock-check','lock-check','clear-loupe','freeze-glass','simple-calculator','simple-stopwatch','sudoku-zen','xiangqi','dark-chess','taiwan-mahjong','note-paper','clock','countdown','chess','gomoku','mahjong-solitaire','wash-label','id-photo-crop','print-sheet']),
  kids: new Set(['mental-math','times-grid','column-math','frac-slice','time-dial','balance-beam','net-fold','voxel-view','angle-bench','recorder-board','dictation-box','typing-studio','origami-fold-guide','lightbox','note-paper','drinks','dice','lucky-top','flipbook-anim','sudoku-zen','xiangqi','chess','othello','gomoku','connect-four','mancala','dark-chess','pocket-kalimba','ear-wordle','sight-read','block-zen','make-ten']),
  students: new Set(['scratch-paper','flash-deck','mask-study','focus-clock','sound-nest','typing-studio','kana-drill','auto-echo','citation-forge','graph-calc','mind-map','pocket-omr','dictation-box','note-paper','pdf-forge','print-sheet','id-photo-crop','resume-craft','text-diff','word-guess-daily','schulte-chain','brain-pulse','countdown','typing-test-zh','typing-test-en','zh-convert','md-studio']),
  work: new Set(['at-kuendigung','ae-vat-corp','sa-nitaqat-calc','se-pantbrev-lagfart','se-rot-rut','ie-redundancy-pay','ie-stamp-htb','ie-vrt-import','se-moms-calc','be-vakantiegeld','pt-imt-buy','mx-isr-neto','mx-iva-retencion','at-svs-epu','be-atn-car','be-bruto-netto','be-registratie','be-kadastraal-ov','at-nova-car','ae-dld-buy','rebalance-calc','my-ea-ot-leave','my-roadtax-calc','my-stamp-rpgt','my-poslaju-size','my-sst-invoice','my-dsr-loan','ie-paye-usc','ph-13th-separation','ph-bir-8pct','ph-cgt-dst','ph-ot-nightdiff','ph-pagibig-loan','ph-post-size','ph-train-net','ie-anpost-size','ie-cgt-exit','ie-rtb-rent','se-isk-skatt','se-semester-pay','se-uppsagning','no-formuesskatt','no-oppsigelse','no-posten-size','no-skatt-netto','no-sykepenger','pl-ikze-ike','pl-inpost-size','pl-vat-split','pl-l4-chorobowe','pl-wypowiedzenie','at-familienbonus','at-miet-kaution','pl-zus-ulga','be-bpost-size','be-huur-index','be-btw-freelance','se-vab-sjuklon','pt-arrendamento','pt-ctt-size','pt-irs-netto','pt-imi-calc','pt-recibos-verdes','dk-bolig-skat','dk-feriepenge','dk-forskerordning','dk-leje-depositum','dk-opsigelse','mx-finiquito','mx-resico-tax','pt-mais-valias','mx-envio-vol','mx-infonavit-pts','mx-ptu-calc','ae-ejari-chiller','ae-epg-size','ae-golden-visa','ae-iloe-salary','ae-ot-leave','ae-rera-rent','mx-uma-convert','sa-ejar-rent','sa-eosb-calc','sa-gosi-salary','sa-hijri-date','sa-ot-leave','sa-zakat-cit','se-bolan-amortering','dk-lon-netto','my-epf-pcb','pl-pit-netto','se-lone-netto','pack-list','th-post-calc','vn-pit-refund','vn-post-size','vn-property-fee','vn-tet-bonus','vn-trc-183day','vn-vat-invoice','th-income-tax','th-land-transfer','th-ot-calc','th-rental-law','th-severance-pay','th-sso-salary','th-vat-wht','th-visa-90day','vn-ot-calc','vn-severance-pay','my-income-tax','my-tenancy-stamp','my-zakat-rebate','ph-rent-control','ph-retirement-ra7641','ie-bik-car','ie-pension-relief','ie-vat-split','ph-vat-ewt','no-feriepenger','se-postnord-size','no-ask-skatt','no-bolig-doc','no-elbil-mva','no-mva-enk','pl-uop-vs-b2b','pl-najem-ryczalt','pl-pcc-buy','at-brutto-netto','at-abfertigung','at-kaufnebenkosten','at-pendlerpauschale','at-post-paket','be-opzeg-notice','be-ecocheque-meal','pt-nhr-ifici','pt-iva-calc','pt-rescisao-calc','dk-aktieskat','dk-korselsfradrag','dk-moms-freelance','dk-postnord-size','mx-aguinaldo-vac','mx-isai-buy','ae-gratuity-eos','ae-traffic-salik','sa-iqama-fees','sa-rett-vat','sa-spl-size','pdf-forge','sign-local','watermark-shield','resume-craft','print-sheet','doc-cam','text-diff','list-match','teleprompter','quick-quote','labor-receipt','kanban-board','world-meet','table-to-csv','note-paper','focus-clock','sound-nest','typing-studio','typing-test-zh','typing-test-en','snap-polish','chat-blur','id-photo-crop','bill-split','time-tracker','ics-builder','mind-map','flow-chart','zh-convert','text-cleaner','regex-lab','sa-maternity-sick','sa-medical-copay','se-foraldrapenning','se-kvartspris','se-lakemedel','se-maxtaxa','se-tandvard','sg-medishield-gap','sg-shared-parental','th-import-duty','th-maternity-child','tw-childcare-subsidy','uk-maternity-pay','uk-ssp','us-aca-cliff','us-ca-paid-leave','us-ca-unemployment','vn-bhyt-cap','vn-import-parcel','vn-maternity-bhxh','shortcuts','ae-dewa-bill','ae-nol-pass','fr-navigo','ie-leap-taxsaver','nl-ns-dal','salary-offer','cashflow-calendar','ch-halbtax-plus','debt-payoff','dk-pendler20']),
  creators: new Set(['scratch-paper','same-frame','fill-light','snap-polish','batch-pix','film-carousel','id-photo-crop','stitch-long','palette-extract','neg-loupe','camera-lucida','clapperboard','thumbnail-composer','svg-trace','svg-trace-vector','lightbox','note-paper','teleprompter','scrolling-text','big-text-board','chat-blur','watermark-shield','print-sheet','collage-grid','device-mockup','carousel-maker','before-after-wipe','flipbook-anim','photo-grid-split','meme-caption','exif-stripper','img-kb-fit','film-lut-lab','pod-recorder','audio-trim','shortcuts'])
};
const AUDIENCE_ALL = new Set(Object.values(AUDIENCE_SETS).flatMap(s => [...s]));
const AUDIENCE_NAMES = {
  en:     {all:'All groups', elders:'Seniors', kids:'Kids & Family', students:'Students', work:'Work & Office', creators:'Photo & Creators'},
  'zh-TW':{all:'全部族群', elders:'長輩友善', kids:'小孩與親子', students:'學生與考生', work:'職場與上班族', creators:'攝影與創作者'},
  'zh-CN':{all:'全部人群', elders:'长辈友好', kids:'儿童与亲子', students:'学生与备考', work:'职场与办公', creators:'摄影与创作者'},
  ja:     {all:'すべて', elders:'シニア向け', kids:'子ども・親子', students:'学生・受験', work:'仕事・オフィス', creators:'写真・クリエイター'},
  ko:     {all:'전체 대상', elders:'어르신 친화', kids:'어린이·가족', students:'학생·수험생', work:'직장·업무', creators:'사진·크리에이터'},
  es:     {all:'Todos', elders:'Mayores', kids:'Niños y familia', students:'Estudiantes', work:'Oficina', creators:'Foto y creadores'},
  pt:     {all:'Todos', elders:'Idosos', kids:'Crianças', students:'Estudantes', work:'Trabalho', creators:'Foto e criadores'},
  fr:     {all:'Tous', elders:'Seniors', kids:'Enfants & famille', students:'Étudiants', work:'Bureau', creators:'Photo & créateurs'},
  de:     {all:'Alle', elders:'Senioren', kids:'Kinder & Familie', students:'Studierende', work:'Büro & Job', creators:'Foto & Kreative'},
  it:     {all:'Tutti', elders:'Anziani', kids:'Bambini', students:'Studenti', work:'Ufficio', creators:'Foto e creatori'},
  ru:     {all:'Все группы', elders:'Для пожилых', kids:'Детям и семье', students:'Студентам', work:'Для работы', creators:'Фото и авторам'},
  tr:     {all:'Tüm gruplar', elders:'Yaşlı dostu', kids:'Çocuk ve aile', students:'Öğrenciler', work:'İş ve ofis', creators:'Fotoğraf ve üretim'},
  ar:     {all:'كل الفئات', elders:'كبار السن', kids:'الأطفال والأسرة', students:'الطلاب', work:'العمل والمكتب', creators:'التصوير والمبدعون'},
  hi:     {all:'सभी वर्ग', elders:'वरिष्ठजन', kids:'बच्चे और परिवार', students:'छात्र', work:'ऑफ़िस व काम', creators:'फ़ोटो व क्रिएटर'},
  bn:     {all:'সব দল', elders:'বয়স্ক বান্ধব', kids:'শিশু ও পরিবার', students:'শিক্ষার্থী', work:'অফিস ও কাজ', creators:'ফটো ও ক্রিয়েটর'},
  id:     {all:'Semua', elders:'Lansia', kids:'Anak & keluarga', students:'Pelajar', work:'Kerja & kantor', creators:'Foto & kreator'},
  vi:     {all:'Mọi nhóm', elders:'Người lớn tuổi', kids:'Trẻ em & gia đình', students:'Học sinh', work:'Công sở', creators:'Ảnh & sáng tạo'},
  th:     {all:'ทุกกลุ่ม', elders:'ผู้สูงอายุ', kids:'เด็กและครอบครัว', students:'นักเรียนนักศึกษา', work:'คนทำงาน', creators:'ถ่ายภาพและครีเอเตอร์'}
};
function readInitialAudience() {
  if (typeof location === 'undefined') return '';
  const search = location.search || '';
  const fromQuery = typeof URLSearchParams === 'function'
    ? new URLSearchParams(search).get('audience')
    : (search.match(/(?:^\?|&)audience=([a-z]+)(?:&|$)/i) || [])[1];
  const fromHash = ((location.hash || '').match(/(?:^|[#&])audience=([a-z]+)(?:&|$)/i) || [])[1];
  const raw = (fromQuery || fromHash || '').toLowerCase();
  return AUDIENCES.includes(raw) ? raw : '';
}
let activeAudience = readInitialAudience();


const TAGS = ["board","master-ai","brilliant","typing","notes","present","data","security","plan","calc","mahjong","cards","puzzle","retroGames","party","calm","quotes","pdf","photo","study","time","music","finance","law","measure","care","utility","audience","regional"];

const FEATURED_SLUGS = [
  'img-kb-fit', 'sync-check',
  'xiangqi-master', 'chess-master', 'gomoku-master', 'riichi-mahjong', 'texas-holdem', 'note-paper', 'simple-stopwatch', 'big-text-board', 'countdown', 'same-frame', 'find-me', 'dice', 'mental-math', 'mental-bullets', 'us-plan-showdown'
];

const FEATURED_I18N = {
  en:     { title:'Featured picks', jump:'Explore all {n}', explore:'Explore all tools', hideBeta:'Stable only', regionalSummary:'Regional tools ({n} · {c} regions)' },
  'zh-TW':{ title:'精選代表作', jump:'探索全部 {n} 款', explore:'探索全部工具', hideBeta:'僅看正式版', regionalSummary:'各國特化工具（{n} 款 · {c} 國）' },
  'zh-CN':{ title:'精选代表作', jump:'探索全部 {n} 款', explore:'探索全部工具', hideBeta:'仅看正式版', regionalSummary:'各国特化工具（{n} 款 · {c} 国）' },
  ja:     { title:'おすすめ', jump:'全 {n} 件を見る', explore:'すべてのツール', hideBeta:'正式版のみ', regionalSummary:'地域特化ツール（{n} 件・{c} 地域）' },
  ko:     { title:'추천 앱', jump:'전체 {n}개 보기', explore:'전체 도구 탐색', hideBeta:'정식 버전만', regionalSummary:'지역 특화 도구 ({n}개 · {c}개국)' },
  es:     { title:'Destacados', jump:'Ver las {n} apps', explore:'Explorar todas', hideBeta:'Solo estables', regionalSummary:'Herramientas regionales ({n} · {c} países)' },
  pt:     { title:'Destaques', jump:'Explorar {n} apps', explore:'Explorar tudo', hideBeta:'Só estáveis', regionalSummary:'Ferramentas regionais ({n} · {c} países)' },
  fr:     { title:'Notre sélection', jump:'Voir les {n} outils', explore:'Tout explorer', hideBeta:'Stables uniquement', regionalSummary:'Outils régionaux ({n} · {c} pays)' },
  de:     { title:'Empfehlungen', jump:'Alle {n} ansehen', explore:'Alle Tools entdecken', hideBeta:'Nur stabil', regionalSummary:'Regionale Tools ({n} · {c} Länder)' },
  it:     { title:'In evidenza', jump:'Esplora tutti ({n})', explore:'Esplora tutti', hideBeta:'Solo stabili', regionalSummary:'Strumenti regionali ({n} · {c} paesi)' },
  ru:     { title:'Рекомендуем', jump:'Все {n} инстр.', explore:'Все инструменты', hideBeta:'Без Beta', regionalSummary:'Региональные ({n} · {c} стран)' },
  tr:     { title:'Öne çıkanlar', jump:'Tüm {n} araç', explore:'Tüm araçları keşfet', hideBeta:'Yalnızca kararlı', regionalSummary:'Bölgesel araçlar ({n} · {c} ülke)' },
  ar:     { title:'مختارات', jump:'استكشف الكل ({n})', explore:'استكشف جميع الأدوات', hideBeta:'المستقرة فقط', regionalSummary:'أدوات إقليمية ({n} · {c} دولة)' },
  hi:     { title:'चुनिंदा ऐप्स', jump:'सभी {n} देखें', explore:'सभी टूल देखें', hideBeta:'केवल स्थिर', regionalSummary:'क्षेत्रीय टूल ({n} · {c} देश)' },
  bn:     { title:'নির্বাচিত অ্যাপ', jump:'সব {n}টি দেখুন', explore:'সব টুল দেখুন', hideBeta:'শুধু স্থিতিশীল', regionalSummary:'আঞ্চলিক টুল ({n}টি · {c} দেশ)' },
  id:     { title:'Pilihan', jump:'Lihat semua {n}', explore:'Jelajahi semua alat', hideBeta:'Stabil saja', regionalSummary:'Alat regional ({n} · {c} negara)' },
  vi:     { title:'Ứng dụng nổi bật', jump:'Xem tất cả {n}', explore:'Khám phá tất cả', hideBeta:'Chỉ bản chính thức', regionalSummary:'Công cụ theo khu vực ({n} · {c} quốc gia)' },
  th:     { title:'แอปแนะนำ', jump:'ดูทั้งหมด {n} รายการ', explore:'สำรวจเครื่องมือทั้งหมด', hideBeta:'เฉพาะรุ่นเสถียร', regionalSummary:'เครื่องมือเฉพาะประเทศ ({n} · {c} ประเทศ)' }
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
    "retroGames": "Retro Mini-Games",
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
    "retroGames": "懷舊小遊戲",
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
    "retroGames": "怀旧小游戏",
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
    "retroGames": "レトロミニゲーム",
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
    "retroGames": "레트로 미니게임",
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
    "retroGames": "Minijuegos retro",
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
    "retroGames": "Minijogos retrô",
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
    "retroGames": "Mini-jeux rétro",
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
    "retroGames": "Retro-Minispiele",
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
    "retroGames": "Minigiochi retrò",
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
    "retroGames": "Ретро-мини-игры",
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
    "retroGames": "Retro Mini Oyunlar",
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
    "retroGames": "ألعاب صغيرة كلاسيكية",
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
    "retroGames": "रेट्रो मिनी-गेम",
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
    "retroGames": "রেট্রো মিনি গেম",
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
    "retroGames": "Gim Mini Retro",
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
    "retroGames": "Trò chơi nhỏ hoài cổ",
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
    "retroGames": "มินิเกมย้อนยุค",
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

// TAG_NAMES_EXTRA_PATCH
for (const [c, m] of Object.entries({"en":{"calm":"Calm & Relax","quotes":"Quotes & Notes","audience":"By Audience"},"zh-TW":{"calm":"療癒舒壓","quotes":"語錄小語","audience":"族群專區"},"zh-CN":{"calm":"治愈解压","quotes":"语录小语","audience":"人群专区"},"ja":{"calm":"癒やし","quotes":"名言・小語","audience":"対象別"},"ko":{"calm":"힐링・휴식","quotes":"명언・한마디","audience":"대상별"},"es":{"calm":"Calma","quotes":"Frases","audience":"Por público"},"pt":{"calm":"Calma","quotes":"Frases","audience":"Por público"},"fr":{"calm":"Détente","quotes":"Citations","audience":"Par public"},"de":{"calm":"Entspannung","quotes":"Zitate","audience":"Zielgruppen"},"it":{"calm":"Relax","quotes":"Citazioni","audience":"Per pubblico"},"ru":{"calm":"Антистресс","quotes":"Цитаты","audience":"Для кого"},"tr":{"calm":"Rahatlama","quotes":"Sözler","audience":"Kitleye göre"},"ar":{"calm":"هدوء واسترخاء","quotes":"اقتباسات","audience":"حسب الفئة"},"hi":{"calm":"शांति","quotes":"सुविचार","audience":"वर्ग अनुसार"},"bn":{"calm":"শান্তি","quotes":"উক্তি","audience":"গোষ্ঠী অনুযায়ী"},"id":{"calm":"Relaksasi","quotes":"Kutipan","audience":"Untuk siapa"},"vi":{"calm":"Thư giãn","quotes":"Trích dẫn","audience":"Theo đối tượng"},"th":{"calm":"ผ่อนคลาย","quotes":"คำคม","audience":"ตามกลุ่มผู้ใช้"}})) Object.assign(TAG_NAMES[c], m);

const topicLabels = {
  "en": ["Games","Learning & creation","Work","Daily life","Wellbeing","Money & law","Jump to category","Brilliant moves"],
  "zh-TW": ["遊戲娛樂","學習創作","辦公工具","日常生活","身心陪伴","金錢制度","跳至分類","妙手系列"],
  "zh-CN": ["游戏娱乐","学习创作","办公工具","日常生活","身心陪伴","金钱制度","跳至分类","妙手系列"],
  "ja": ["ゲーム","学習と創作","仕事","暮らし","心と体","お金と制度","分類へ移動","妙手シリーズ"],
  "ko": ["게임","학습과 창작","업무","일상","건강과 휴식","금융과 제도","분류로 이동","묘수 시리즈"],
  "es": ["Juegos","Aprendizaje y creación","Trabajo","Vida diaria","Bienestar","Dinero y leyes","Ir a categoría","Jugadas brillantes"],
  "pt": ["Jogos","Aprender e criar","Trabalho","Dia a dia","Bem-estar","Dinheiro e leis","Ir à categoria","Jogadas brilhantes"],
  "fr": ["Jeux","Apprendre et créer","Travail","Quotidien","Bien-être","Argent et droit","Aller à la catégorie","Coups brillants"],
  "de": ["Spiele","Lernen & Gestalten","Arbeit","Alltag","Wohlbefinden","Geld & Recht","Zur Kategorie","Glanzzüge"],
  "it": ["Giochi","Studio e creatività","Lavoro","Vita quotidiana","Benessere","Finanze e leggi","Vai alla categoria","Mosse brillanti"],
  "ru": ["Игры","Учёба и творчество","Работа","Быт","Самочувствие","Деньги и право","К категории","Блестящие ходы"],
  "tr": ["Oyunlar","Öğrenme ve yaratıcılık","İş","Günlük yaşam","Sağlık","Para ve hukuk","Kategoriye git","Parlak hamleler"],
  "ar": ["ألعاب","التعلم والإبداع","العمل","الحياة اليومية","العافية","المال والقانون","انتقل إلى فئة","نقلات رائعة"],
  "hi": ["खेल","सीखना और रचना","काम","दैनिक जीवन","सेहत","धन और कानून","श्रेणी चुनें","शानदार चालें"],
  "bn": ["খেলা","শেখা ও সৃজন","কাজ","দৈনন্দিন জীবন","সুস্থতা","অর্থ ও আইন","বিভাগে যান","দারুণ চাল"],
  "id": ["Permainan","Belajar dan berkarya","Kerja","Keseharian","Kesehatan","Uang dan hukum","Ke kategori","Langkah brilian"],
  "vi": ["Trò chơi","Học và sáng tạo","Công việc","Đời sống","Sức khỏe","Tiền và luật","Đến danh mục","Nước đi xuất sắc"],
  "th": ["เกม","เรียนรู้และสร้างสรรค์","งาน","ชีวิตประจำวัน","สุขภาวะ","การเงินและกฎหมาย","ไปที่หมวดหมู่","เดินหมากยอดเยี่ยม"],
};
const topicTags = [
  ['board','master-ai','brilliant','mahjong','cards','puzzle','retroGames','party'],
  ['study','typing','music','photo'],
  ['notes','pdf','present','data','security'],
  ['time','plan','measure','utility'],
  ['care','calm','quotes'],
  ['calc','finance','law']
];
const browseTags = ['typing','notes','present','data','security','plan','calc'];
const TAG_SETS = {
  calm: new Set(['sound-nest','breath-halo','breath-pacer','incense-timer','sand-glass','sand-frame','ink-stone','wind-chime','warm-cup','pocket-radio','sky-swatch','music-strip','offline-answering','night-light','drinks','talisman-maker','ink-calligraphy','mood-pixels','dot-year','stretch-flow','chaos-pendulum','gilt-steed','hourglass','liquid-hourglass','newton-cradle','oil-drop','prayer-wheel','swinging-sticks','tensegrity-table','optical-prism']),
  quotes: new Set(['one-verse','world-words','letter-shards','atelier-notes','serendipity-log','mental-bullets','reframe-ask','nature-heuristics','lucky-top','door-note','prism-letter','off-duty-slip','owe-you-one','iching-coins','attachment-style','rest-deficit','money-script']),
  picks: new Set(["typing-studio","img-kb-fit","sync-check","xiangqi-master","chess-master","note-paper","mental-math","big-text-board","find-me","dice"]),
  board: new Set(['chess-brilliant','xiangqi-brilliant','shogi-brilliant','go-9x9-brilliant','go-19x19-brilliant','checkers-brilliant','dots-and-boxes-brilliant','draughts','draughts-brilliant','draughts-master','gomoku-brilliant','hex-brilliant','othello-brilliant','quoridor-brilliant','hive-brilliant',"xiangqi","xiangqi-master","chess","chess-master","othello","othello-master","gomoku","gomoku-master","connect-four","battleship","amazons","checkers","dark-chess","go-19x19","go-19x19-master","go-9x9","go-9x9-master","mancala","quoridor","shogi","shogi-master","backgammon","backgammon-master","dots-and-boxes","hive","nine-mens-morris","hex","hex-master","quarto","stratego","ultimate-ttt","chinese-checkers","chess-clock"]),
  mahjong: new Set(["taiwan-mahjong","riichi-mahjong","hongkong-mahjong","mcr-mahjong","sichuan-mahjong"]),
  cards: new Set(["big-two","texas-holdem","omaha","pick-red","chinese-poker","belote","canasta","cheat","daifugo","durak","five-card-draw","five-card-stud","oh-hell","old-maid","pyramid-solitaire","blackjack","bridge","color-wild","crazy-eights","cribbage","dou-dizhu","euchre","freecell","gin-rummy","hearts","ninety-nine","rummy-500","sevens","skat","solitaire","spades","spider-solitaire","teen-patti","ten-and-half","tractor","tripeaks-solitaire","twenty-four","chip-tray","solitaire-klondike","tarot-spread"]),
  puzzle: new Set(["chroma-daily","word-guess-daily","sudoku-zen","beam-daily","fold-clap","daily-cut","brim-drop","orbit-golf","last-sliver","dodge-99","make-ten","block-zen","one-stroke","ray-mirror","table-mines","sand-sort","slide-wood","schulte-chain","brain-pulse","still-here","align-dial","pixel-peel","nature-heuristics","mental-bullets","ear-wordle","echo-ring","pitch-snipe","twenty-four","freecell","solitaire","spider-solitaire","pyramid-solitaire","tripeaks-solitaire","mental-math","letter-shards","net-fold","voxel-view","block-blast-zen","nonogram-picross","solitaire-klondike","water-sort-zen","mahjong-solitaire","minesweeper-pro","origami-fold-guide","color-collapse","fib-slide","lights-out","mini-sokoban","mono-drop","pipe-panic","twin-drop"]),
  retroGames: new Set(["lane-rush","fib-slide","twin-drop","vector-swarm","mono-drop","grid-snake","bounce-grid","mini-sokoban","shaft-99","cross-beat","color-collapse","lights-out","pipe-panic","pocket-rings","last-train","pinball-line","lcd-beat","breakfast-rush",'salvo-dos','six-frames','goldfish-net','defrag-98','pocket-pet','critter-swap','tile-2048','gold-claw','bubble-pop','slime-volley','tank-bastion','sky-raider','side-viper','pong-72','star-rocks','maze-chomp','barrel-climb','dig-tunnel','bomb-grid','duck-target','jump-world','missile-guard','simon-tone','whack-mole','wire-loop','pixel-fighter','bubble-trap','lunar-pad','centi-grid','qbert-hop','excite-hill','rope-swing','retro-pairs','pixel-rpg','street-brawl','line-claim','air-hockey','mini-town','taiko-tap','topdown-quest']),
  party: new Set(["rock-paper-scissors","liars-dice","dice","drinks","lucky-top","stage-draw","sync-check","undercover-pass","finger-roulette","tilt-charades","high-low-stage","blackbox-bomb","blind-arrow","stand-up-crowd","stage-buzzer","flip-score","bingo-cage","quiz-buzzer","split-clash","code-defuse","doodle-relay","hot-word","secret-ballot","blind-ten","stage-cue","iching-coins","scrolling-text","chip-tray","big-text-board","face-to-face","bill-split","charades-headband","mbti-test","turn-timer","meme-caption",'coin-flip','decision-wheel','dice-tray','list-shuffle','lucky-numbers','pick-a-stick','secret-match','team-maker']),
  pdf: new Set(["pdf-forge","sign-local","print-sheet","doc-cam","quick-quote","resume-craft","jp-rirekisho","text-diff","watermark-shield","labor-receipt","desk-stand","list-match","de-kuendigung","de-nebenkosten-check","de-kleinunternehmer","de-mietminderung","uk-flight-uk261","uk-section21-notice","uk-deposit-check","fr-preavis-lettre","tw-legal-letter","us-deposit-law","us-medbill-shield","sos-card","parcel-board","spot-report","off-duty-slip","owe-you-one","emboss-label","fr-cerfa-attestation","file-locker","lead-sheet","md-studio","pdf-to-cbz","table-to-csv","text-cleaner"]),
  photo: new Set(["same-frame","snap-polish","batch-pix","film-carousel","id-photo-crop","night-light","fill-light","lightbox","chat-blur","sky-swatch","delay-mirror","swatch-fan","screen-check","neg-loupe","camera-lucida","personal-color","handsfree-log","doc-cam","print-sheet","watermark-shield","clapperboard","booth-caliper","pin-guide","meter-pair","pulse-read","clear-loupe","freeze-glass","film-lut-lab","collage-grid","device-mockup","exif-stripper","pixel-sprite-pad","redaction-pen","carousel-maker","before-after-wipe","flipbook-anim","palette-extract","photo-grid-split","thumbnail-composer","favicon-forge","img-kb-fit","meme-caption","pdf-to-cbz","stitch-long","svg-trace","svg-trace-vector"]),
  study: new Set(["typing-studio","typing-test-zh","typing-test-en","flash-deck","mask-study","mental-math","dictation-box","pocket-omr","world-words","letter-shards","prism-letter","zh-convert","one-verse","column-math","times-grid","frac-slice","balance-beam","time-dial","net-fold","voxel-view","atelier-notes","recorder-board","sight-read","ear-wordle","auto-echo","teleprompter","nature-heuristics","schulte-chain","brain-pulse","mental-bullets","reframe-ask","serendipity-log","note-paper","twenty-four","uk-student-loan","jp-noshi-guide","angle-bench","audio-speed","ink-calligraphy","mbti-test","mind-map","chord-guitar","citation-forge","flow-chart","free-board","graph-calc","kana-drill","sketch-whiteboard","sql-sandbox","chord-flow","md-studio","origami-fold-guide","polyrhythm-lab","srt-studio","au-hecs-help",'probability-lab','seat-draw']),
  time: new Set(['sa-hijri-date','vn-trc-183day','th-visa-90day',"clock","countdown","timer","focus-clock","stopwatch","simple-stopwatch","hiit-tabata","snap-urgency","dot-year","life-dial","incense-timer","sand-glass","day-clock","finish-together","breath-halo","warm-cup","ink-stone","sand-frame","us-183-test","tw-roc-date","ca-pr-citizenship","jp-wareki-lens","kr-annual-leave","kr-age-man","chess-clock","sound-nest","night-light","blind-tempo","blind-ten","off-duty-slip","stage-cue","de-elterngeld","uk-isa-split","us-1099-tax","us-ot-audit","fr-rupture-conv","jp-furusato","pill-relay","cycle-private","ca-cpp-oas","fasting-clock","mood-pixels","breath-pacer","caffeine-half","coffee-brew","gym-log","habit-grid","kanban-board","sleep-cycle","stretch-flow","sub-radar","trial-countdown","turn-timer","world-meet","cron-craft","ics-builder","leave-time","park-pin","time-tracker","totp-lab","ch-kuendigung","it-affitto-notice","nz-healthy-homes","nz-rental-bond","id-kitas-183","th-buddhist-year",'cashflow-calendar']),
  music: new Set(["tempo","tuner","ear-wordle","sound-nest","sight-read","blind-tempo","pocket-radio","tone-wheel","pocket-kalimba","auto-echo","beat-echo","echo-ring","music-strip","wind-chime","pitch-snipe","recorder-board","audio-speed","ring-cut","chord-guitar","step-beat","audio-trim","chord-flow","lead-sheet","pod-recorder","polyrhythm-lab",'harmonic-lab','scale-keys','chord-ear','interval-ear','mode-palette','melody-dictation']),
  finance: new Set(['at-kuendigung','ae-vat-corp','sa-nitaqat-calc','se-pantbrev-lagfart','se-rot-rut','ie-redundancy-pay','ie-stamp-htb','ie-vrt-import','se-moms-calc','be-vakantiegeld','pt-imt-buy','mx-isr-neto','mx-iva-retencion','at-svs-epu','be-atn-car','be-bruto-netto','be-registratie','be-kadastraal-ov','at-nova-car','ae-dld-buy','rebalance-calc','my-ea-ot-leave','my-roadtax-calc','my-stamp-rpgt','my-sst-invoice','my-dsr-loan','ie-paye-usc','ph-13th-separation','ph-bir-8pct','ph-cgt-dst','ph-ot-nightdiff','ph-pagibig-loan','ph-train-net','ie-cgt-exit','ie-rtb-rent','se-isk-skatt','se-semester-pay','se-uppsagning','no-formuesskatt','no-oppsigelse','no-skatt-netto','no-sykepenger','pl-ikze-ike','pl-vat-split','pl-l4-chorobowe','pl-wypowiedzenie','at-familienbonus','at-miet-kaution','pl-zus-ulga','be-huur-index','be-btw-freelance','se-vab-sjuklon','pt-arrendamento','pt-irs-netto','pt-imi-calc','pt-recibos-verdes','dk-bolig-skat','dk-feriepenge','dk-forskerordning','dk-leje-depositum','dk-opsigelse','mx-finiquito','mx-resico-tax','pt-mais-valias','mx-infonavit-pts','mx-ptu-calc','ae-ejari-chiller','ae-golden-visa','ae-iloe-salary','ae-ot-leave','ae-rera-rent','mx-uma-convert','sa-ejar-rent','sa-eosb-calc','sa-gosi-salary','sa-hijri-date','sa-ot-leave','sa-zakat-cit','se-bolan-amortering','dk-lon-netto','my-epf-pcb','pl-pit-netto','se-lone-netto','vn-pit-refund','vn-property-fee','vn-tet-bonus','vn-trc-183day','vn-vat-invoice','th-income-tax','th-land-transfer','th-ot-calc','th-rental-law','th-severance-pay','th-sso-salary','th-vat-wht','th-visa-90day','vn-ot-calc','vn-severance-pay','my-income-tax','my-tenancy-stamp','my-zakat-rebate','ph-rent-control','ph-retirement-ra7641','ie-bik-car','ie-pension-relief','ie-vat-split','ph-vat-ewt','no-feriepenger','no-ask-skatt','no-bolig-doc','no-elbil-mva','no-mva-enk','pl-uop-vs-b2b','pl-najem-ryczalt','pl-pcc-buy','at-brutto-netto','at-abfertigung','at-kaufnebenkosten','at-pendlerpauschale','be-opzeg-notice','be-ecocheque-meal','pt-nhr-ifici','pt-iva-calc','pt-rescisao-calc','dk-aktieskat','dk-korselsfradrag','dk-moms-freelance','mx-aguinaldo-vac','mx-isai-buy','ae-gratuity-eos','ae-traffic-salik','sa-iqama-fees','sa-rett-vat',"calculator","simple-calculator","counter","trip-tax","bill-split","cart-split","fire-planner","mortgage-lab","tax-radar","labor-receipt","change-tray","quick-quote","owe-you-one","chip-tray","jp-invoice-calc","jp-income-wall","jp-furusato","jp-med-cap","us-plan-showdown","us-ss-breakeven","us-mileage-log","us-1099-tax","us-w2-vs-1099","de-sepa-qr","de-kleinunternehmer","de-minijob-midijob","de-elterngeld","de-steuerklasse","de-rundfunk-check","uk-100k-trap","uk-sdlt-calc","uk-ir35-rate","uk-student-loan","uk-state-pension-ni","uk-isa-split","kr-card-25","kr-salary-net","kr-brokerage-fee","kr-wolse-convert","kr-gift-tax","tw-car-tax","tw-house-closing","tw-income-tax","tw-nhi-family","tw-red-envelope","tw-traffic-settle","fr-auto-entrepreneur","fr-brut-net","fr-depot-garantie","fr-frais-km","fr-frais-notaire","fr-quotient-familial","unit-price-pk","ca-ccb-check","ca-cpp-oas","ca-gst-hst","ca-land-transfer","ca-prov-tax","ca-rent-increase","ca-rrsp-tfsa","ca-t2125-home","buy-vs-rent","compound-lab","discount-stack","ledger-lite","fx-pocket-cheat","sub-radar","trial-countdown","csv-join","time-tracker","au-bond-notice","au-hecs-help","au-leave-loading","au-medicare-mls","au-abn-bas","au-negative-gear","au-redundancy-pay","au-stamp-duty","au-super-tax","sg-absd-stamp","sg-bto-grant","sg-cdc-gst","sg-coe-parf","sg-compass-check","sg-cpf-split","sg-income-tax","sg-mom-notice","sg-tenancy-stamp","hk-freelance-tax","hk-gov-rates","hk-mortgage-stress","hk-mpf-offset","hk-public-housing","hk-salary-tax","hk-severance-pay","hk-stamp-duty","hk-tenancy-guard","nl-30-ruling","nl-box3-tax","nl-bruto-netto","nl-eigen-risico","nl-huurprijs","nl-hypotheek-max","nl-toeslagen-check","nl-transitie-pay","nl-zzp-tax","ch-cross-border","ch-hypothek-trag","ch-krankenkasse","ch-lohn-netto","ch-mwst-check","ch-pillar-3a","ch-quellensteuer","ch-rent-ref","es-alquiler-fianza","es-autonomo-fee","es-baja-medica","es-beckham-law","es-correos-size","es-finiquito","es-irpf-neto","es-itp-buy","es-iva-trimestre","es-paro-check","it-affitto-notice","it-cedolare-secca","it-forfettario","it-imu-calc","it-naspi-calc","it-poste-size","it-prima-casa","it-ral-netto","it-rientro-cervelli","it-tfr-calc","nz-brightline-tax","nz-first-home","nz-gst-provisional","nz-holiday-pay","nz-nzpost-size","nz-paye-kiwi","nz-rental-bond","nz-super-pension","nz-working-families","br-aluguel-igpm","br-clt-vs-pj","br-correios-size","br-decimo-terceiro","br-ferias-calc","br-fgts-saque","br-inss-irrf","br-itbi-buy","br-mei-das","br-rescisao","id-bphtb-buy","id-bpjs-net","id-lembur-calc","id-pesangon","id-jne-vol","id-pph21-ter","id-ppn-calc","id-thr-calc","id-umkm-tax","in-capital-gains","in-ctc-inhand","in-gratuity-epf","in-gst-invoice","in-hra-exempt","in-indiapost-size","in-nps-ppf","in-rent-agreement","in-stamp-duty","in-tax-regime","vn-bhxh-lump","vn-gross-net",'apr-lab','real-hourly','au-ccs-cost','tw-crossborder-duty','uk-child-benefit-charge','uk-taxfree-childcare','ie-drug-cap','ie-ncs-childcare','ae-customs-import','br-remessa-conforme','ch-einkaufszoll','ch-paket-zoll','id-import-parcel','in-customs-baggage','kr-overseas-duty','mx-importacion-express','my-lvg-import','ph-boc-import','sa-import-duty','at-kinderbetreuungsgeld','be-kinderopvang','ca-cwelcc-childcare','ch-kita-subvention','dk-friplads','es-maternidad-guarderia','fr-cmg-garde','it-bonus-nido','kr-idolbom-cost','no-barnehage','nz-familyboost','pl-aktywny-rodzic','sa-maternity-sick','se-foraldrapenning','se-maxtaxa','sg-medishield-gap','sg-shared-parental','th-import-duty','th-maternity-child','tw-childcare-subsidy','uk-maternity-pay','uk-ssp','us-aca-cliff','us-ca-paid-leave','us-ca-unemployment','vn-import-parcel','vn-maternity-bhxh','ie-leap-taxsaver','salary-offer','cashflow-calendar','ch-halbtax-plus','debt-payoff','uk-iht-inheritance','au-payg-net','ca-grocery-cwb','ch-ahv-13','fr-prime-activite','hk-working-family','ie-myfuturefund','in-freelance-presumptive','jp-tedori-calc','nz-pie-fif-tax','th-sso-pension','uk-paye-net','uk-universal-credit','at-familienbeihilfe','at-geringfuegig-kombi','au-import-gst','au-novated-ev','be-eindejaarspremie','be-import-bpost','br-renda-fixa-cdb-lci','ca-cbbsa-customs','ca-resp-grant','de-brutto-netto','de-erbschaftsteuer']),
  law: new Set(['at-kuendigung','ae-vat-corp','sa-nitaqat-calc','se-pantbrev-lagfart','se-rot-rut','ie-redundancy-pay','ie-stamp-htb','ie-vrt-import','se-moms-calc','be-vakantiegeld','pt-imt-buy','mx-isr-neto','mx-iva-retencion','at-svs-epu','be-atn-car','be-bruto-netto','be-registratie','be-kadastraal-ov','at-nova-car','ae-dld-buy','rebalance-calc','my-ea-ot-leave','my-roadtax-calc','my-stamp-rpgt','my-sst-invoice','my-dsr-loan','ie-paye-usc','ph-13th-separation','ph-bir-8pct','ph-cgt-dst','ph-ot-nightdiff','ph-pagibig-loan','ph-train-net','ie-cgt-exit','ie-rtb-rent','se-isk-skatt','se-semester-pay','se-uppsagning','no-formuesskatt','no-oppsigelse','no-skatt-netto','no-sykepenger','pl-ikze-ike','pl-vat-split','pl-l4-chorobowe','pl-wypowiedzenie','at-familienbonus','at-miet-kaution','pl-zus-ulga','be-huur-index','be-btw-freelance','se-vab-sjuklon','pt-arrendamento','pt-irs-netto','pt-imi-calc','pt-recibos-verdes','dk-bolig-skat','dk-feriepenge','dk-forskerordning','dk-leje-depositum','dk-opsigelse','mx-finiquito','mx-resico-tax','pt-mais-valias','mx-infonavit-pts','mx-ptu-calc','ae-ejari-chiller','ae-golden-visa','ae-iloe-salary','ae-ot-leave','ae-rera-rent','mx-uma-convert','sa-ejar-rent','sa-eosb-calc','sa-gosi-salary','sa-hijri-date','sa-ot-leave','sa-zakat-cit','se-bolan-amortering','dk-lon-netto','my-epf-pcb','pl-pit-netto','se-lone-netto','vn-pit-refund','vn-property-fee','vn-tet-bonus','vn-trc-183day','vn-vat-invoice','th-income-tax','th-land-transfer','th-ot-calc','th-rental-law','th-severance-pay','th-sso-salary','th-vat-wht','th-visa-90day','vn-ot-calc','vn-severance-pay','my-income-tax','my-tenancy-stamp','my-zakat-rebate','ph-rent-control','ph-retirement-ra7641','ie-bik-car','ie-pension-relief','ie-vat-split','ph-vat-ewt','no-feriepenger','no-ask-skatt','no-bolig-doc','no-elbil-mva','no-mva-enk','pl-uop-vs-b2b','pl-najem-ryczalt','pl-pcc-buy','at-brutto-netto','at-abfertigung','at-kaufnebenkosten','be-opzeg-notice','be-ecocheque-meal','pt-nhr-ifici','pt-iva-calc','pt-rescisao-calc','dk-aktieskat','dk-moms-freelance','mx-aguinaldo-vac','mx-isai-buy','ae-gratuity-eos','sa-iqama-fees','sa-rett-vat',"rent-power","labor-receipt","jp-rent-audit","jp-taikyo-check","jp-rirekisho","us-183-test","us-deposit-law","us-medbill-shield","us-ot-audit","de-kuendigung","de-nebenkosten-check","de-mietminderung","de-minijob-midijob","de-elterngeld","uk-flight-uk261","uk-section21-notice","uk-deposit-check","uk-ir35-rate","fr-preavis-lettre","fr-rupture-conv","ca-pr-citizenship","kr-jeonse-guard","kr-severance-calc","kr-annual-leave","kr-brokerage-fee","tw-labor-audit","tw-legal-letter","text-diff","sign-local","tw-house-closing","tw-income-tax","tw-traffic-settle","fr-auto-entrepreneur","fr-cerfa-attestation","fr-depot-garantie","fr-frais-notaire","fr-quotient-familial","ca-land-transfer","ca-rent-increase","ca-t2125-home","au-bond-notice","au-leave-loading","au-redundancy-pay","au-stamp-duty","sg-absd-stamp","sg-bto-grant","sg-compass-check","sg-mom-notice","sg-tenancy-stamp","hk-mpf-offset","hk-public-housing","hk-severance-pay","hk-stamp-duty","hk-tenancy-guard","nl-huurprijs","nl-transitie-pay","ch-cross-border","ch-kuendigung","ch-rent-ref","es-alquiler-fianza","es-baja-medica","es-beckham-law","es-finiquito","es-itp-buy","es-paro-check","it-affitto-notice","it-cedolare-secca","it-imu-calc","it-naspi-calc","it-prima-casa","it-rientro-cervelli","it-tfr-calc","nz-brightline-tax","nz-healthy-homes","nz-holiday-pay","nz-rental-bond","br-aluguel-igpm","br-itbi-buy","br-rescisao","id-bphtb-buy","id-kitas-183","id-lembur-calc","id-pesangon","id-thr-calc","in-rent-agreement","in-stamp-duty","vn-bhxh-lump",'au-parental-pay','ie-maternity-benefit','dk-dagpenge','es-subsidio-sepe','pl-bezrobotny','pt-subsidio-desemprego','ae-maternity-sick','be-ouderschapsverlof','ca-ei-parental','ch-mutterschaft-eo','de-alg1','dk-barsel-plan','es-permiso-nacimiento','it-congedo-parentale','jp-childcare-benefit','kr-parental-leave','nl-ouderschapsverlof','no-foreldrepenger','nz-parental-pay','ph-sss-maternity','pl-macierzynski','pt-licenca-parental','sa-maternity-sick','se-foraldrapenning','sg-shared-parental','th-import-duty','th-maternity-child','tw-childcare-subsidy','uk-maternity-pay','uk-ssp','us-ca-paid-leave','us-ca-unemployment','vn-import-parcel','vn-maternity-bhxh','au-rent-assistance','au-retail-award','ca-on-overtime','hk-fdh-helper','mx-horas-extra','nz-accommodation-js','nz-public-holiday','ph-minwage-audit','pl-dodatek-mieszkanie','uk-carer-earnings','at-geringfuegig-kombi','at-wohnbeihilfe-wien','au-novated-ev','be-capaciteitstarief','be-eindejaarspremie','be-zonnepanelen','br-conta-luz','br-horas-extras-dsr','ch-betreuungsurlaub','de-brutto-netto','de-pv-eeg','de-wohngeld','dk-boligstoette']),
  measure: new Set(['my-poslaju-size','ph-post-size','ie-anpost-size','no-posten-size','pl-inpost-size','be-bpost-size','pt-ctt-size','mx-envio-vol','ae-epg-size','pack-list','th-post-calc','vn-post-size','se-postnord-size','at-post-paket','dk-postnord-size','sa-spl-size',"find-me","clinometer","sound-meter","booth-caliper","pulse-read","meter-pair","pin-guide","screen-ruler","angle-bench","volvelle","pocket-tape","sun-compass","screw-mat","equal-tape","pan-scale","recipe-scale","jp-post-size","us-ship-box","de-pfand-porto","uk-royalmail-size","kr-delivery-box","align-dial","still-here","tw-car-tax","tw-post-calc","fr-colissimo-size","unit-price-pk","ca-post-box","dead-pixel","mic-cam-check","gamepad-check","graph-calc","oven-convert","tdee-macro","weight-trend","hearing-hz","plate-calc","plug-voltage","recipe-scaler","room-floorplan","au-auspost-size","sg-singpost-size","hk-hkpost-calc","nl-postnl-size","ch-post-paket","es-correos-size","it-poste-size","nz-nzpost-size","br-correios-size","id-jne-vol","in-indiapost-size",'tw-crossborder-duty','ae-customs-import','br-remessa-conforme','ch-paket-zoll','id-import-parcel','kr-overseas-duty','mx-importacion-express','my-lvg-import','ph-boc-import','sa-import-duty','th-import-duty','vn-import-parcel','au-import-gst','be-import-bpost','ca-cbbsa-customs']),
  care: new Set(["big-text-board","face-to-face","remote-guide","sos-card","pill-relay","bp-logbook","cycle-private","lock-check","safe-lock-check","clear-loupe","freeze-glass","simple-stopwatch","simple-calculator","day-clock","jp-med-cap","us-medbill-shield","breath-halo","talisman-maker","tw-nhi-family","ca-ccb-check","fasting-clock","ink-calligraphy","mood-pixels","pet-toxic-check","breath-pacer","caffeine-half","gym-log","habit-grid","bp-log","skincare-routine","sleep-cycle","stretch-flow","tdee-macro","weight-trend","hearing-hz","laundry-care","plate-calc","au-medicare-mls","nl-eigen-risico","nl-toeslagen-check","ch-krankenkasse","es-baja-medica","nz-super-pension","nz-working-families",'hk-medical-cap','ie-drug-cap','at-rezeptgebuehr','be-maximumfactuur','ca-dental-gap','ch-ipv-praemien','de-zuzahlung','dk-medicintilskud','es-copago-farmacia','fr-remboursement-sante','in-pmjay-cover','no-frikort','ph-philhealth-gap','sa-maternity-sick','sa-medical-copay','se-lakemedel','se-tandvard','sg-medishield-gap','th-maternity-child','us-aca-cliff','us-ca-paid-leave','vn-bhyt-cap','sport-muscle-map','hk-care-voucher','in-medicine-ceiling','jp-hoken-retire','mx-imss-familia','vn-bhyt-family','at-pflegegeld','au-aged-care','ch-betreuungsurlaub','de-pflege-kombi']),
  utility: new Set(['my-poslaju-size','ph-post-size','ie-anpost-size','no-posten-size','pl-inpost-size','be-bpost-size','pt-ctt-size','mx-envio-vol','ae-epg-size','pack-list','th-post-calc','vn-post-size','se-postnord-size','at-post-paket','dk-postnord-size','sa-spl-size','scratch-paper',"note-paper","scrolling-text","qr-maker","zh-convert","parcel-board","spot-report","list-match","desk-stand","emboss-label","teleprompter","off-duty-slip","door-note","offline-answering","shelf-pick","wash-label","filter-tag","screen-check","night-light","handsfree-log","secret-scale","life-dial","snap-urgency","jp-noshi-guide","tw-roc-date","jp-wareki-lens","kr-age-man","de-sepa-qr","de-rundfunk-check","talisman-maker","tw-post-calc","tw-red-envelope","fr-colissimo-size","film-lut-lab","pass-forge","ca-post-box","collage-grid","device-mockup","dead-pixel","exif-stripper","json-forge","mic-cam-check","mind-map","pet-toxic-check","pixel-sprite-pad","qr-studio","redaction-pen","ring-cut","carousel-maker","citation-forge","flow-chart","before-after-wipe","coffee-brew","file-locker","flipbook-anim","free-board","gamepad-check","kanban-board","oven-convert","palette-extract","batch-renamer","fx-pocket-cheat","gap-checker","sketch-whiteboard","sql-sandbox","tarot-spread","thumbnail-composer","world-meet","audio-trim","cron-craft","csv-join","favicon-forge","hash-verify","ics-builder","img-kb-fit","laundry-care","leave-time","log-lens","park-pin","plug-voltage","pod-recorder","recipe-scaler","room-floorplan","srt-studio","stitch-long","svg-trace","svg-trace-vector","table-to-csv","text-cleaner","time-tracker","totp-lab","sg-cdc-gst","es-correos-size","it-poste-size","nz-healthy-homes","nz-nzpost-size","br-correios-size","id-kitas-183","id-jne-vol","in-indiapost-size","in-rent-agreement","th-buddhist-year",'de-deutschlandticket','random-date','be-flex-train','br-vale-transporte','es-abono-unico','id-jak-transit','no-ruter-reis','nz-at-hop-cap','pl-bilet-miejski','in-delhi-metro','it-atm-milano','mx-metrobus','my-my50-pass','ph-lrt-mrt-fare','pt-passe-verde','sa-riyadh-pass','se-sl-kort','th-bts-mrt-pass','vn-metro-pass','au-ccs-cost','au-solar-dmo','hk-electric-bill','ie-smart-energy','nz-power-plan','uk-child-benefit-charge','uk-energy-cap','uk-taxfree-childcare','us-ca-power-tou','ie-ncs-childcare','at-strom-snap','ch-einkaufszoll','ch-strom-gemeinde','id-pln-token','in-customs-baggage','jp-electricity-tier','kr-kepco-bill','my-tnb-bill','nl-energie-dynamisch','th-power-ft','vn-evn-bill','at-kinderbetreuungsgeld','be-kinderopvang','ca-cwelcc-childcare','ch-kita-subvention','dk-friplads','es-luz-2td','es-maternidad-guarderia','fr-cmg-garde','it-bonus-nido','it-luce-fasce','jp-childcare-benefit','kr-idolbom-cost','no-barnehage','nz-familyboost','pl-aktywny-rodzic','pt-luz-potencia','sa-electricity','se-kvartspris','se-maxtaxa','shortcuts','ae-dewa-bill','ae-nol-pass','fr-navigo','ie-leap-taxsaver','nl-ns-dal','ch-halbtax-plus','dk-pendler20','be-groeipakket','nl-zonnepanelen','at-familienbeihilfe','at-pflegegeld','au-aged-care','au-flight-consumer','be-capaciteitstarief','be-flight-eu261','be-zonnepanelen','br-bolsa-familia','br-cartao-rotativo','br-conta-luz','br-renda-fixa-cdb-lci','ca-flight-appr','ca-resp-grant','ch-flight-eu261','de-flight-eu261','de-kinderzuschlag','de-pv-eeg','dk-flight-eu261','dk-storebaelt'])
};
const CAT_FALLBACK = {
  twoPlayer:'board', cardGames:'cards', partyGames:'party', originalGames:'puzzle', puzzles:'puzzle', retroGames:'retroGames',
  mathTools:'finance', writingTools:'pdf', timeTools:'time', typingTools:'study',
  lights:'photo', measures:'measure', music:'music', fun:'care', calm:'calm', quotes:'quotes', other:'utility'
};
function computeTags(slug, region) {
  const out = [];
  if (TAG_SETS.board.has(slug)) out.push('board');
  if (slug.endsWith('-brilliant')) out.push('brilliant');
  const section = browseIndex.get(slug)?.key;
  if (browseTags.includes(section)) out.push(section);
  if (slug.endsWith('-master')) out.push('master-ai');
  for (const tag of TAGS) {
    if (tag === 'board' || tag === 'master-ai' || tag === 'regional' || tag === 'audience') continue;
    if (TAG_SETS[tag]?.has(slug)) out.push(tag);
  }
  if (AUDIENCE_ALL.has(slug)) out.push('audience');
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
  return new Set(raw.split(',').map(value => TAGS.find(tag => tag.toLowerCase() === value.trim().toLowerCase())).filter(Boolean));
}
let activeTags = readInitialTags();

const query = el('query');
// Keep the whole native link for keyboard, context menu and new-tab actions.
for (const [lang,labels] of Object.entries(TAG_NAMES)) {
  labels.brilliant = topicLabels[lang][7];
  for (const key of browseTags) labels[key] = browseHeading(key,lang,labels);
}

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

// Build curated picks + Explore bar + compact tag filter bar.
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

// Two classroom entry points, separate from the ordinary tool link and its copy target.
const typingFeature = document.createElement('div');
typingFeature.className = 'typing-feature';
const typingIntro = document.createElement('a');
const typingPractice = document.createElement('a');
const typingLesson = document.createElement('a');
const typingDiagram = document.createElement('a');
typingDiagram.className = 'typing-diagram';
typingDiagram.append(document.getElementById('typingKeys').content.cloneNode(true));
typingFeature.append(typingIntro, typingDiagram, typingPractice, typingLesson);
featuredSection.append(typingFeature);
/* Keyboard illustration adapted from TaiOne Typing Studio v032.
MIT License (Applies to Original Source Code Only)

Copyright (c) 2026 peterkuo
Copyright (c) 2026 TaiOne (original contributions)

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
*/
const typingLayouts = {
  "en": ["en_qwerty",["Q","W","E","R","T","Y","U","I","O","P","A","S","D","F","G","H","J","K","L",";","Z","X","C","V","B","N","M",",",".","/"],"standard","ri"],
  "zh-TW": ["zhuyin",["ㄆ","ㄊ","ㄍ","ㄐ","ㄔ","ㄗ","ㄧ","ㄛ","ㄟ","ㄣ","ㄇ","ㄋ","ㄎ","ㄑ","ㄕ","ㄘ","ㄨ","ㄜ","ㄠ","ㄤ","ㄈ","ㄌ","ㄏ","ㄒ","ㄖ","ㄙ","ㄩ","ㄝ","ㄡ","ㄥ"],"standard","ri"],
  "zh-CN": ["zh_pinyin",["Q","W","E","R","T","Y","U","I","O","P","A","S","D","F","G","H","J","K","L",";","Z","X","C","V","B","N","M",",",".","/"],"standard","ri"],
  "ja": ["ja_romaji",["Q","W","E","R","T","Y","U","I","O","P","A","S","D","F","G","H","J","K","L",";","Z","X","C","V","B","N","M",",",".","/"],"standard","ri"],
  "ko": ["ko_2set",["ㅂ","ㅈ","ㄷ","ㄱ","ㅅ","ㅛ","ㅕ","ㅑ","ㅐ","ㅔ","ㅁ","ㄴ","ㅇ","ㄹ","ㅎ","ㅗ","ㅓ","ㅏ","ㅣ",";","ㅋ","ㅌ","ㅊ","ㅍ","ㅠ","ㅜ","ㅡ",",",".","/"],"offset","ri"],
  "es": ["es_qwerty",["Q","W","E","R","T","Y","U","I","O","P","A","S","D","F","G","H","J","K","L","Ñ","Z","X","C","V","B","N","M",",",".","/"],"standard","ri"],
  "pt": ["pt_qwerty",["Q","W","E","R","T","Y","U","I","O","P","A","S","D","F","G","H","J","K","L","Ç","Z","X","C","V","B","N","M",",",".","/"],"standard","ri"],
  "fr": ["fr_azerty",["A","Z","E","R","T","Y","U","I","O","P","Q","S","D","F","G","H","J","K","L","M","W","X","C","V","B","N",",",",",".","/"],"standard","ri"],
  "de": ["de_qwertz",["Q","W","E","R","T","Z","U","I","O","P","A","S","D","F","G","H","J","K","L","Ö","Y","X","C","V","B","N","M",",",".","/"],"standard","lp"],
  "it": ["it_qwerty",["Q","W","E","R","T","Y","U","I","O","P","A","S","D","F","G","H","J","K","L",";","Z","X","C","V","B","N","M",",",".","/"],"standard","ri"],
  "ru": ["ru_jcuken",["Й","Ц","У","К","Е","Н","Г","Ш","Щ","З","Ф","Ы","В","А","П","Р","О","Л","Д","Ж","Я","Ч","С","М","И","Т","Ь","Б","Ю","/"],"standard","ri"],
  "tr": ["tr_q",["Q","W","E","R","T","Y","U","I","O","P","A","S","D","F","G","H","J","K","L","Ş","Z","X","C","V","B","N","M","Ö","Ç","/"],"standard","ri"],
  "ar": ["ar_101",["ض","ص","ث","ق","ف","غ","ع","ه","خ","ح","ش","س","ي","ب","ل","ا","ت","ن","م","ك","ئ","ء","ؤ","ر","لا","ى","ة","و","ز","ظ"],"standard","ri"],
  "hi": ["hi_inscript",["ौ","ै","ा","ी","ू","ब","ह","ग","द","ज","ो","े","्","ि","ु","प","र","क","त","च","ॆ","ं","म","न","व","ल","स",",",".","य"],"offset","ri"],
  "bn": ["en_qwerty",["Q","W","E","R","T","Y","U","I","O","P","A","S","D","F","G","H","J","K","L",";","Z","X","C","V","B","N","M",",",".","/"],"standard","ri"],
  "id": ["id_qwerty",["Q","W","E","R","T","Y","U","I","O","P","A","S","D","F","G","H","J","K","L",";","Z","X","C","V","B","N","M",",",".","/"],"standard","ri"],
  "vi": ["vi_telex",["Q","W","E","R","T","Y","U","I","O","P","A","S","D","F","G","H","J","K","L",";","Z","X","C","V","B","N","M",",",".","/"],"standard","ri"],
  "th": ["th_kedmanee",["ๆ","ไ","ำ","พ","ะ","ั","ี","ร","น","ย","ฟ","ห","ก","ด","เ","้","่","า","ส","ว","ผ","ป","แ","อ","ิ","ื","ท","ม","ใ","ฝ"],"offset","ri"]
};
const typingGeometry = {
  "standard": {"centers":[[62.5,105.4],[138,105.4],[213.5,105.4],[289,105.4],[364.4,105.4],[439.9,105.4],[515.4,105.4],[590.8,105.4],[666.3,105.4],[741.8,105.4],[78.9,178.1],[154.3,178.1],[229.8,178.1],[305.3,178.1],[380.8,178.1],[456.2,178.1],[531.7,178.1],[607.2,178.1],[682.6,178.1],[758.1,178.1],[102,250.8],[177.5,250.8],[252.9,250.8],[328.4,250.8],[403.9,250.8],[479.3,250.8],[554.8,250.8],[630.3,250.8],[705.8,250.8],[781.2,250.8]],"palms":["M 80.9 265.0 Q 192.1 251.0 303.3 263.0 L 309.3 293.0 Q 192.1 368.7 78.9 354.7 Z","M 533.7 263.0 Q 644.9 251.0 756.1 265.0 L 758.1 354.7 Q 644.9 368.7 527.7 293.0 Z"],"fingers":[["lp","M 74.8 269.2 L 64.5 180.0 A 14.5 14.5 0 1 1 93.2 176.2 L 107.0 264.9 Z",78.9,178.1],["lr","M 145.2 260.4 L 139.9 179.4 A 14.5 14.5 0 1 1 168.8 176.9 L 177.5 257.6 Z",154.3,178.1],["lm","M 212.6 256.8 L 215.3 177.9 A 14.5 14.5 0 1 1 244.3 178.3 L 245.1 257.2 Z",229.8,178.1],["li","M 277.2 261.8 L 290.9 176.1 A 14.5 14.5 0 1 1 319.6 180.1 L 309.4 266.3 Z",305.3,178.1],["lthumb","M 297.6 281.1 L 334.5 307.0 A 15.1 15.1 0 1 1 318.5 332.6 L 279.0 310.9 Z",326.5,319.8],["rthumb","M 554.4 312.6 L 485.5 334.1 A 15.1 15.1 0 1 1 475.5 305.6 L 542.9 279.5 Z",480.5,319.8],["ri","M 527.6 266.3 L 517.3 180.1 A 14.5 14.5 0 1 1 546.0 176.1 L 559.8 261.8 Z",531.7,178.1],["rm","M 591.9 257.2 L 592.7 178.3 A 14.5 14.5 0 1 1 621.7 177.9 L 624.4 256.8 Z",607.2,178.1],["rr","M 659.4 257.6 L 668.2 176.9 A 14.5 14.5 0 1 1 697.1 179.4 L 691.8 260.4 Z",682.6,178.1],["rp","M 730.0 264.9 L 743.7 176.2 A 14.5 14.5 0 1 1 772.5 180.0 L 762.2 269.2 Z",758.1,178.1]]},
  "offset": {"centers":[[62.5,105.4],[138,105.4],[213.5,105.4],[289,105.4],[364.4,105.4],[439.9,105.4],[515.4,105.4],[590.8,105.4],[666.3,105.4],[741.8,105.4],[78.9,178.1],[154.3,178.1],[229.8,178.1],[305.3,178.1],[380.8,178.1],[456.2,178.1],[531.7,178.1],[607.2,178.1],[682.6,178.1],[758.1,178.1],[121.7,250.8],[197.2,250.8],[272.6,250.8],[348.1,250.8],[423.6,250.8],[499,250.8],[574.5,250.8],[650,250.8],[725.5,250.8],[800.9,250.8]],"palms":["M 80.9 265.0 Q 192.1 251.0 303.3 263.0 L 309.3 293.0 Q 192.1 368.7 78.9 354.7 Z","M 533.7 263.0 Q 644.9 251.0 756.1 265.0 L 758.1 354.7 Q 644.9 368.7 527.7 293.0 Z"],"fingers":[["lp","M 74.8 269.2 L 64.5 180.0 A 14.5 14.5 0 1 1 93.2 176.2 L 107.0 264.9 Z",78.9,178.1],["lr","M 145.2 260.4 L 139.9 179.4 A 14.5 14.5 0 1 1 168.8 176.9 L 177.5 257.6 Z",154.3,178.1],["lm","M 212.6 256.8 L 215.3 177.9 A 14.5 14.5 0 1 1 244.3 178.3 L 245.1 257.2 Z",229.8,178.1],["li","M 277.2 261.8 L 290.9 176.1 A 14.5 14.5 0 1 1 319.6 180.1 L 309.4 266.3 Z",305.3,178.1],["lthumb","M 295.0 279.8 L 352.2 305.9 A 15.1 15.1 0 1 1 340.8 333.8 L 281.7 312.3 Z",346.5,319.8],["rthumb","M 556.4 311.8 L 507.2 333.3 A 15.1 15.1 0 1 1 493.8 306.3 L 540.9 280.3 Z",500.5,319.8],["ri","M 527.6 266.3 L 517.3 180.1 A 14.5 14.5 0 1 1 546.0 176.1 L 559.8 261.8 Z",531.7,178.1],["rm","M 591.9 257.2 L 592.7 178.3 A 14.5 14.5 0 1 1 621.7 177.9 L 624.4 256.8 Z",607.2,178.1],["rr","M 659.4 257.6 L 668.2 176.9 A 14.5 14.5 0 1 1 697.1 179.4 L 691.8 260.4 Z",682.6,178.1],["rp","M 730.0 264.9 L 743.7 176.2 A 14.5 14.5 0 1 1 772.5 180.0 L 762.2 269.2 Z",758.1,178.1]]}
};
const typingGuides = {
  "ri": {"curve":"M 531.7 178.1 Q 485.8 116.0 439.9 105.4","accent":"#e11d48","target":5},
  "lp": {"curve":"M 78.9 178.1 Q 90.5 197.7 102.0 250.8","accent":"#d97706","target":20}
};

// Typing Studio v032 standard desktop hand geometry, cropped to the letter rows.
// Keys are indexed by physical position, never by translated character.
function drawTypingGuide(code) {
  const [layout, labels, geometry, zone] = typingLayouts[code];
  const {centers, palms, fingers} = typingGeometry[geometry];
  const {curve, accent, target} = typingGuides[zone];
  const svg = typingDiagram.querySelector('svg');
  const group = svg.querySelector('.key-demo');
  group.replaceChildren();
  const add = (tag, attrs) => {
    const node = document.createElementNS(svg.namespaceURI, tag);
    for (const [name, value] of Object.entries(attrs)) node.setAttribute(name, value);
    group.append(node);
    return node;
  };
  const key = labels[target];
  svg.dataset.layout = layout;
  svg.dataset.finger = zone;
  svg.querySelector('marker path').setAttribute('fill', accent);
  centers.forEach(([x,y], i) => {
    const active = i === target;
    add('rect', {x:x-34, y:y-32, width:68, height:64, rx:10, fill:active ? accent : '#fff'});
    const text = add('text', {x, y:y+10, 'font-size':active && key !== 'Y' ? 29 : 33,
      'font-weight':active ? 800 : 600, fill:active ? 'white' : '#244c42'});
    text.textContent = active && key !== 'Y' ? 'Y' + key : labels[i];
  });
  for (const d of palms) add('path', {d, stroke:'#48746c', 'stroke-width':4});
  for (const [finger,d,cx,cy] of fingers) {
    const active = finger === zone;
    add('path', {d, stroke:active ? accent : '#48746c', 'stroke-width':active ? 6 : 4});
    if (active) add('circle', {cx,cy,r:7,fill:accent,stroke:'white','stroke-width':2});
  }
  add('path', {d:curve, stroke:accent, 'stroke-width':5, 'marker-end':'url(#typingArrow)'});
  // Keep legends legible beneath the transparent finger outlines at phone sizes.
  for (const text of group.querySelectorAll('text')) {
    text.setAttribute('paint-order','stroke');
    text.setAttribute('stroke', text.getAttribute('fill') === 'white' ? accent : 'white');
    text.setAttribute('stroke-width','3');
    group.append(text);
  }
  const from = labels[zone === 'lp' ? 10 : 16];
  const name = code === 'zh-TW' ? '右手食指從 J 移到 Y（ㄗ）' :
    code === 'en' ? 'Right index finger from J to Y' :
    code === 'de' ? 'Linker kleiner Finger von A nach Y' : from + ' → ' + key;
  typingDiagram.title = messages[code].app14 + ' · ' + name;
  typingDiagram.setAttribute('aria-label', typingDiagram.title);
  return layout;
}

const typingTaglines = {
  en: 'See the keys on screen without looking down',
  'zh-TW': '鍵盤就在螢幕裡，不再低頭找半天',
  'zh-CN': '键位就在屏幕上，不用低头找键',
  ja: 'キーの位置は画面で確認。手元を見ずに練習',
  ko: '고개를 숙이지 않고 화면에서 키 위치를 확인하세요',
  es: 'Mira las teclas en pantalla sin bajar la vista',
  pt: 'Veja as teclas na tela sem baixar os olhos',
  fr: 'Repérez les touches à l’écran sans baisser les yeux',
  de: 'Alle Tasten im Blick – direkt auf dem Bildschirm',
  it: 'Trova i tasti sullo schermo senza abbassare lo sguardo',
  ru: 'Клавиши видны на экране — не нужно смотреть вниз',
  tr: 'Aşağı bakmadan tuşları ekranda görün',
  ar: 'شاهد أماكن المفاتيح على الشاشة دون أن تنظر إلى أسفل',
  hi: 'नीचे देखे बिना स्क्रीन पर ही कुंजियों की जगह देखें',
  bn: 'নিচে না তাকিয়ে স্ক্রিনেই দেখুন কোন কী কোথায়',
  id: 'Lihat letak tombol di layar tanpa menunduk',
  vi: 'Xem vị trí phím trên màn hình, không cần cúi đầu',
  th: 'ดูตำแหน่งปุ่มบนหน้าจอได้เลย ไม่ต้องก้มมองแป้นพิมพ์'
};

function updateTypingFeature(code) {
  const zh = code === 'zh-TW';
  const classroom = location.protocol !== 'file:' && (zh || code === 'en');
  const layout = drawTypingGuide(code);
  const base = 'https://peterkuo.github.io/';
  typingLesson.hidden = !classroom;
  typingPractice.hidden = !classroom;
  const name = code === 'en' ? 'Typing Studio' : messages[code].app14;
  typingIntro.textContent = name + (code.startsWith('zh') ? '｜' : ' · ') + typingTaglines[code];
  typingIntro.setAttribute('href', base + 'webApps/about/' + (zh ? 'zh-tw/' : '') + 'typing-studio/');
  const practice = base + 'typing-studio/?lang=' + code + '&kb=' + layout;
  typingDiagram.setAttribute('href', practice);
  if (!classroom) typingIntro.setAttribute('href', practice);
  typingPractice.textContent = zh ? '開始練注音' : 'Start typing';
  typingPractice.setAttribute('href', practice);
  typingLesson.textContent = zh ? '40 分鐘教案' : 'Teacher guide';
  typingLesson.setAttribute('href', base + 'typing-studio/teachers/' + (zh ? 'zh-tw/' : ''));
}



const featuredCards = [];
{
  const grid = document.createElement('div');
  grid.className = 'featured-grid';
  for (const slug of FEATURED_SLUGS) {
    const origin = entryBySlug.get(slug);
    if (!origin) continue;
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
  featuredSection.append(grid);
}
featuredCount.textContent = String(featuredCards.length + 1);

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
  if (activeRegion) url.searchParams.set('region',activeRegion);
  else url.searchParams.delete('region');
  if (activePurpose) url.searchParams.set('purpose',activePurpose);
  else url.searchParams.delete('purpose');
  if (activeTags.size) url.searchParams.set('tag', [...activeTags].join(','));
  else url.searchParams.delete('tag');
  if (/(tag|region)=/i.test(url.hash)) url.hash = '';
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
        activeRegion = ''; activePurpose = ''; purposeFirst = false;
        if (typeof location !== 'undefined' && location.protocol !== 'file:') {
          const url = new URL(location.href);
          url.searchParams.delete('region');
          if (/region=/i.test(url.hash)) url.hash = '';
          history.replaceState(null, '', url);
        }
      }
      if (tag === 'audience') {
        activeAudience = '';
        if (typeof location !== 'undefined' && location.protocol !== 'file:') {
          const url = new URL(location.href);
          url.searchParams.delete('audience');
          if (/audience=/i.test(url.hash)) url.hash = '';
          history.replaceState(null, '', url);
        }
      }
    } else {
      activeTags.add(tag);
    }
    syncTagURL();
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
  openTopic = -1;
  activeTags.clear();
  activeRegion = ''; activePurpose = ''; purposeFirst = false;
  activeAudience = '';
  syncTagURL();
  if (typeof location !== 'undefined' && location.protocol !== 'file:') {
    const url = new URL(location.href);
    url.searchParams.delete('region');
    url.searchParams.delete('audience');
    if (/(?:region|audience)=/i.test(url.hash)) url.hash = '';
    history.replaceState(null, '', url);
  }
  filter();
  // Restoring featured cards above the filters can displace Explore on mobile.
  exploreBar.scrollIntoView({ block: 'start', behavior: 'instant' });
};
// Expand one topic at a time. Active filters remain accessible across topics.
let openTopic = topicTags.findIndex(tags => tags.some(tag => activeTags.has(tag)));
const topics = document.createElement('div');
topics.className = 'topics';
const topicButtons = topicTags.map((tags,i) => {
  const button = document.createElement('button');
  button.type = 'button';
  button.setAttribute('aria-controls','topicFilters');
  button.onclick = () => {
    openTopic = openTopic === i ? -1 : i;
    showTopics();
  };
  topics.append(button);
  return button;
});
const choices = document.createElement('div');
choices.id = 'topicFilters';
const facetIcons = {
  "audience": "<svg aria-hidden=\"true\" xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='1.8' stroke-linecap='round'><circle cx='9' cy='8' r='3.5'/><path d='M2 20v-1a7 5 0 0 1 14 0v1M16 5a3 3 0 0 1 0 6m2 4q4 1 4 5'/></svg>",
  "regional": "<svg aria-hidden=\"true\" xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='1.7'><circle cx='12' cy='12' r='10'/><ellipse cx='12' cy='12' rx='4.5' ry='10'/><path d='M2 12h20'/></svg>"
};
const facets = document.createElement('div');
facets.className = 'facets';
for (const [tag,button] of tagButtons) {
  if (tag === 'regional' || tag === 'audience') {
    button.className = 'facet-entry';
    button.setAttribute('aria-controls',tag === 'regional' ? 'regionSubBar' : 'audienceSubBar');
    facets.append(button);
  } else choices.append(button);
}
tagBar.append(topics,choices);
exploreLeft.append(tagClearBtn);
function showTopics() {
  const text = topicLabels[document.documentElement.lang] || topicLabels.en;
  topicButtons.forEach((button,i) => {
    button.textContent = text[i];
    button.setAttribute('aria-expanded',String(i === openTopic));
  });
  let shown = false;
  for (const [tag,button] of tagButtons) {
    if (button.parentElement !== choices) continue;
    button.hidden = !activeTags.has(tag) && !topicTags[openTopic]?.includes(tag);
    if (!button.hidden) shown = true;
  }
  choices.hidden = !shown;
}

const jump = document.createElement('aside');
jump.className = 'jump';
const jumpSelect = document.createElement('select');
const jumpList = document.createElement('div');
const jumpBack = document.createElement('button');
jumpBack.type = 'button';
jumpBack.onclick = () => {
  exploreTitle.tabIndex = -1;
  exploreTitle.focus({preventScroll:true});
  exploreBar.scrollIntoView({block:'start'});
};
jump.append(jumpBack,jumpSelect,jumpList);
const results = document.createElement('div');
results.className = 'results-layout';
const directoryNav = document.querySelector('nav');
directoryNav.before(results);
results.append(jump,directoryNav);
function updateJump(headings,regional,lang) {
  const title = (topicLabels[lang] || topicLabels.en)[6];
  jumpBack.textContent = '↑ ' + TAG_NAMES[lang].label;
  jump.setAttribute('aria-label',title);
  jumpSelect.setAttribute('aria-label',title);
  jumpSelect.replaceChildren(new Option(title,''));
  jumpList.replaceChildren();
  const targets = [];
  function add(target,label) {
    const n = targets.push(target);
    jumpSelect.add(new Option(label,String(n)));
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = label;
    button.onclick = () => go(target);
    jumpList.append(button);
  }
  function go(target) {
    if (target.disabled && target.id === 'regionalToggle') target = regionSubBar.hidden ? target.parentElement : regionSubBar;
    if (target.tagName !== 'BUTTON') target.tabIndex = -1;
    target.focus({preventScroll:true});
    target.scrollIntoView({block:'start'});
  }
  for (const [key,h] of headings) {
    if (!h.hidden && !key.startsWith('region_')) {
      add(h,h.firstChild.textContent + ' · ' + h.querySelector('.group-count').textContent);
    }
  }
  if (regional && !regional.parentElement.hidden) add(regional,TAG_NAMES[lang].regional);
  jumpSelect.onchange = () => {
    const target = targets[Number(jumpSelect.value)-1];
    jumpSelect.value = '';
    if (target) go(target);
  };
  jumpSelect.hidden = targets.length < 2;
  jumpList.hidden = jumpSelect.hidden;
  jump.hidden = !targets.length;
}


// Expandable country sub-bar (only visible when 'regional' tag or ?region= is active).
const regionalUses = {
  pay: 'labor-receipt tw-labor-audit jp-income-wall us-w2-vs-1099 us-ot-audit de-minijob-midijob de-steuerklasse uk-ir35-rate fr-brut-net kr-salary-net au-leave-loading hk-salary-tax nl-bruto-netto ch-lohn-netto es-irpf-neto it-ral-netto nz-paye-kiwi nz-holiday-pay br-clt-vs-pj br-decimo-terceiro br-ferias-calc br-inss-irrf id-bpjs-net id-lembur-calc id-thr-calc in-ctc-inhand th-sso-salary th-ot-calc vn-gross-net vn-ot-calc vn-tet-bonus my-epf-pcb my-ea-ot-leave ph-train-net ph-ot-nightdiff ph-13th-separation ie-paye-usc ie-bik-car no-skatt-netto no-feriepenger se-lone-netto se-semester-pay pl-pit-netto pl-uop-vs-b2b at-brutto-netto be-bruto-netto be-ecocheque-meal be-atn-car be-vakantiegeld pt-irs-netto dk-lon-netto dk-feriepenge mx-isr-neto mx-aguinaldo-vac mx-ptu-calc ae-iloe-salary ae-ot-leave sa-gosi-salary sa-ot-leave au-payg-net ch-ahv-13 fr-prime-activite hk-working-family ie-myfuturefund jp-tedori-calc th-sso-pension uk-paye-net uk-universal-credit'.split(' '),
  work: 'tw-labor-audit jp-rirekisho us-ot-audit fr-rupture-conv kr-annual-leave kr-severance-calc au-leave-loading au-redundancy-pay sg-compass-check sg-mom-notice hk-severance-pay hk-mpf-offset nl-transitie-pay ch-kuendigung es-baja-medica es-finiquito es-paro-check it-tfr-calc it-naspi-calc nz-holiday-pay br-ferias-calc br-rescisao id-lembur-calc id-pesangon in-gratuity-epf th-ot-calc th-severance-pay vn-ot-calc vn-severance-pay my-ea-ot-leave ph-ot-nightdiff ph-13th-separation ph-retirement-ra7641 ie-redundancy-pay no-feriepenger no-sykepenger no-oppsigelse se-semester-pay se-vab-sjuklon se-uppsagning pl-l4-chorobowe pl-wypowiedzenie at-abfertigung at-kuendigung be-vakantiegeld be-opzeg-notice pt-rescisao-calc dk-feriepenge dk-opsigelse mx-aguinaldo-vac mx-finiquito ae-ot-leave ae-gratuity-eos sa-ot-leave sa-eosb-calc sa-nitaqat-calc au-parental-pay ie-maternity-benefit dk-dagpenge es-subsidio-sepe pl-bezrobotny pt-subsidio-desemprego ae-maternity-sick be-ouderschapsverlof ca-ei-parental ch-mutterschaft-eo de-alg1 dk-barsel-plan es-permiso-nacimiento it-congedo-parentale jp-childcare-benefit kr-parental-leave nl-ouderschapsverlof no-foreldrepenger nz-parental-pay ph-sss-maternity pl-macierzynski pt-licenca-parental sa-maternity-sick se-foraldrapenning sg-shared-parental th-maternity-child tw-childcare-subsidy uk-maternity-pay uk-ssp us-ca-paid-leave us-ca-unemployment vn-maternity-bhxh au-retail-award ca-on-overtime hk-fdh-helper mx-horas-extra nz-public-holiday ph-minwage-audit uk-carer-earnings at-geringfuegig-kombi au-novated-ev be-eindejaarspremie br-horas-extras-dsr ch-betreuungsurlaub de-brutto-netto'.split(' '),
  tax: 'labor-receipt tw-income-tax tw-car-tax jp-income-wall jp-furusato jp-med-cap us-1099-tax us-mileage-log de-steuerklasse uk-100k-trap fr-frais-km fr-quotient-familial ca-prov-tax ca-t2125-home kr-card-25 kr-gift-tax au-medicare-mls au-negative-gear sg-income-tax hk-salary-tax nl-30-ruling nl-box3-tax ch-cross-border ch-quellensteuer es-beckham-law it-rientro-cervelli it-cedolare-secca nz-brightline-tax br-inss-irrf id-pph21-ter in-tax-regime in-hra-exempt in-capital-gains th-income-tax vn-pit-refund my-income-tax my-zakat-rebate ie-paye-usc ie-pension-relief ie-cgt-exit no-skatt-netto no-formuesskatt no-ask-skatt se-isk-skatt se-rot-rut pl-najem-ryczalt at-pendlerpauschale at-familienbonus pt-irs-netto pt-nhr-ifici pt-mais-valias dk-korselsfradrag dk-forskerordning dk-aktieskat au-ccs-cost tw-crossborder-duty uk-child-benefit-charge uk-taxfree-childcare ie-drug-cap ie-ncs-childcare ae-customs-import br-remessa-conforme ch-einkaufszoll ch-paket-zoll id-import-parcel in-customs-baggage kr-overseas-duty mx-importacion-express my-lvg-import ph-boc-import sa-import-duty at-kinderbetreuungsgeld be-kinderopvang ca-cwelcc-childcare ch-kita-subvention dk-friplads es-maternidad-guarderia fr-cmg-garde it-bonus-nido kr-idolbom-cost no-barnehage nz-familyboost pl-aktywny-rodzic se-foraldrapenning th-import-duty us-aca-cliff vn-import-parcel ie-leap-taxsaver uk-iht-inheritance ca-grocery-cwb in-freelance-presumptive nz-pie-fif-tax at-familienbeihilfe at-geringfuegig-kombi au-import-gst au-novated-ev be-eindejaarspremie be-import-bpost br-renda-fixa-cdb-lci ca-cbbsa-customs ca-resp-grant de-brutto-netto de-erbschaftsteuer'.split(' '),
  business: 'labor-receipt tax-radar jp-invoice-calc us-w2-vs-1099 us-1099-tax de-kleinunternehmer uk-ir35-rate fr-auto-entrepreneur ca-t2125-home au-abn-bas hk-freelance-tax nl-zzp-tax es-autonomo-fee es-iva-trimestre it-forfettario nz-gst-provisional br-clt-vs-pj br-mei-das id-umkm-tax th-vat-wht vn-vat-invoice my-sst-invoice ph-bir-8pct ph-vat-ewt ie-vat-split no-mva-enk se-moms-calc pl-uop-vs-b2b pl-zus-ulga pl-vat-split at-svs-epu be-btw-freelance pt-recibos-verdes dk-moms-freelance mx-resico-tax mx-iva-retencion ae-vat-corp sa-nitaqat-calc sa-zakat-cit'.split(' '),
  vat: 'jp-invoice-calc de-kleinunternehmer ca-gst-hst au-abn-bas sg-cdc-gst ch-mwst-check es-iva-trimestre nz-gst-provisional id-ppn-calc in-gst-invoice th-vat-wht vn-vat-invoice my-sst-invoice ph-vat-ewt ie-vat-split no-mva-enk no-elbil-mva se-moms-calc pl-vat-split be-btw-freelance pt-iva-calc dk-moms-freelance mx-iva-retencion ae-vat-corp sa-rett-vat'.split(' '),
  rent: 'rent-power jp-rent-audit jp-taikyo-check us-deposit-law de-mietminderung de-nebenkosten-check de-rundfunk-check uk-section21-notice uk-deposit-check fr-preavis-lettre fr-depot-garantie ca-rent-increase kr-jeonse-guard kr-wolse-convert kr-brokerage-fee au-bond-notice sg-tenancy-stamp hk-tenancy-guard nl-huurprijs ch-kuendigung ch-rent-ref es-alquiler-fianza it-affitto-notice it-cedolare-secca nz-rental-bond nz-healthy-homes br-aluguel-igpm in-hra-exempt in-rent-agreement th-rental-law my-tenancy-stamp ph-rent-control ie-rtb-rent no-oppsigelse se-uppsagning pl-najem-ryczalt at-kuendigung at-miet-kaution be-huur-index pt-arrendamento dk-opsigelse dk-leje-depositum ae-ejari-chiller ae-rera-rent sa-ejar-rent au-rent-assistance nz-accommodation-js pl-dodatek-mieszkanie at-wohnbeihilfe-wien be-capaciteitstarief be-zonnepanelen br-conta-luz de-pv-eeg de-wohngeld dk-boligstoette'.split(' '),
  property: 'tw-house-closing uk-sdlt-calc fr-frais-notaire ca-land-transfer kr-brokerage-fee au-negative-gear au-stamp-duty sg-bto-grant sg-absd-stamp hk-public-housing hk-mortgage-stress hk-stamp-duty hk-gov-rates nl-hypotheek-max ch-hypothek-trag es-itp-buy it-prima-casa it-imu-calc nz-first-home nz-brightline-tax br-itbi-buy id-bphtb-buy in-stamp-duty th-land-transfer vn-property-fee my-dsr-loan my-stamp-rpgt ph-pagibig-loan ph-cgt-dst ie-stamp-htb no-bolig-doc se-bolan-amortering se-pantbrev-lagfart se-rot-rut pl-pcc-buy at-kaufnebenkosten be-registratie be-kadastraal-ov pt-imt-buy pt-imi-calc dk-bolig-skat mx-infonavit-pts mx-isai-buy ae-dld-buy sa-rett-vat'.split(' '),
  invest: 'tw-income-tax us-ss-breakeven uk-state-pension-ni uk-isa-split ca-cpp-oas ca-rrsp-tfsa au-super-tax sg-cpf-split hk-mpf-offset nl-box3-tax ch-pillar-3a it-tfr-calc nz-paye-kiwi nz-super-pension br-fgts-saque in-gratuity-epf in-capital-gains in-nps-ppf vn-bhxh-lump my-epf-pcb my-stamp-rpgt ph-retirement-ra7641 ie-pension-relief ie-cgt-exit no-formuesskatt no-ask-skatt se-isk-skatt pl-ikze-ike pt-mais-valias dk-aktieskat'.split(' '),
  health: 'tw-nhi-family jp-med-cap us-ss-breakeven us-plan-showdown us-medbill-shield de-elterngeld uk-student-loan fr-quotient-familial ca-cpp-oas ca-ccb-check au-hecs-help au-medicare-mls sg-bto-grant hk-public-housing nl-eigen-risico nl-toeslagen-check ch-krankenkasse es-baja-medica es-paro-check it-naspi-calc nz-super-pension nz-working-families br-fgts-saque id-bpjs-net th-sso-salary vn-bhxh-lump no-sykepenger se-vab-sjuklon pl-l4-chorobowe at-familienbonus ae-iloe-salary sa-gosi-salary hk-medical-cap ie-drug-cap at-rezeptgebuehr be-maximumfactuur ca-dental-gap ch-ipv-praemien de-zuzahlung dk-medicintilskud es-copago-farmacia fr-remboursement-sante in-pmjay-cover no-frikort ph-philhealth-gap sa-maternity-sick sa-medical-copay se-lakemedel se-tandvard sg-medishield-gap th-maternity-child uk-ssp us-aca-cliff us-ca-paid-leave us-ca-unemployment vn-bhyt-cap vn-maternity-bhxh hk-care-voucher in-medicine-ceiling jp-hoken-retire mx-imss-familia vn-bhyt-family at-pflegegeld au-aged-care ch-betreuungsurlaub de-pflege-kombi'.split(' '),
  transport: 'tw-car-tax tw-traffic-settle us-mileage-log uk-flight-uk261 fr-frais-km sg-coe-parf my-roadtax-calc ie-bik-car ie-vrt-import no-elbil-mva at-pendlerpauschale at-nova-car be-atn-car dk-korselsfradrag ae-traffic-salik de-deutschlandticket be-flex-train br-vale-transporte es-abono-unico id-jak-transit no-ruter-reis nz-at-hop-cap pl-bilet-miejski in-delhi-metro it-atm-milano mx-metrobus my-my50-pass ph-lrt-mrt-fare pt-passe-verde sa-riyadh-pass se-sl-kort th-bts-mrt-pass vn-metro-pass ae-nol-pass fr-navigo ie-leap-taxsaver nl-ns-dal ch-halbtax-plus dk-pendler20 au-flight-consumer be-flight-eu261 ca-flight-appr ch-flight-eu261 de-flight-eu261 dk-flight-eu261 dk-storebaelt'.split(' '),
  post: 'tw-post-calc jp-post-size us-ship-box de-pfand-porto uk-royalmail-size fr-colissimo-size ca-post-box kr-delivery-box au-auspost-size sg-singpost-size hk-hkpost-calc nl-postnl-size ch-post-paket es-correos-size it-poste-size nz-nzpost-size br-correios-size id-jne-vol in-indiapost-size th-post-calc vn-post-size my-poslaju-size ph-post-size ie-anpost-size no-posten-size se-postnord-size pl-inpost-size at-post-paket be-bpost-size pt-ctt-size dk-postnord-size mx-envio-vol ae-epg-size sa-spl-size tw-crossborder-duty ae-customs-import br-remessa-conforme ch-paket-zoll id-import-parcel kr-overseas-duty mx-importacion-express my-lvg-import ph-boc-import sa-import-duty th-import-duty vn-import-parcel au-import-gst be-import-bpost ca-cbbsa-customs'.split(' '),
  residency: 'us-183-test ca-pr-citizenship sg-compass-check nl-30-ruling ch-cross-border es-beckham-law it-rientro-cervelli id-kitas-183 th-visa-90day vn-trc-183day pt-nhr-ifici dk-forskerordning ae-golden-visa sa-iqama-fees'.split(' '),
  daily: 'tw-red-envelope tw-roc-date tw-legal-letter jp-rirekisho jp-wareki-lens jp-noshi-guide de-kuendigung de-rundfunk-check de-sepa-qr fr-cerfa-attestation kr-age-man th-buddhist-year mx-uma-convert sa-hijri-date au-ccs-cost au-solar-dmo hk-electric-bill ie-smart-energy nz-power-plan uk-child-benefit-charge uk-energy-cap uk-taxfree-childcare us-ca-power-tou ie-ncs-childcare at-strom-snap ch-einkaufszoll ch-strom-gemeinde id-pln-token in-customs-baggage jp-electricity-tier kr-kepco-bill my-tnb-bill nl-energie-dynamisch th-power-ft vn-evn-bill at-kinderbetreuungsgeld be-kinderopvang ca-cwelcc-childcare ch-kita-subvention dk-friplads es-luz-2td es-maternidad-guarderia fr-cmg-garde it-bonus-nido it-luce-fasce jp-childcare-benefit kr-idolbom-cost no-barnehage nz-familyboost pl-aktywny-rodzic pt-luz-potencia sa-electricity se-kvartspris se-maxtaxa tw-childcare-subsidy ae-dewa-bill be-groeipakket nl-zonnepanelen at-familienbeihilfe at-pflegegeld au-aged-care be-capaciteitstarief be-zonnepanelen br-bolsa-familia br-cartao-rotativo br-conta-luz br-renda-fixa-cdb-lci ca-resp-grant de-kinderzuschlag de-pv-eeg dk-storebaelt'.split(' '),
};
const usesById = new Map();
for (const [key,ids] of Object.entries(regionalUses)) {
  for (const id of ids) {
    if (!usesById.has(id)) usesById.set(id,[]);
    usesById.get(id).push(key);
  }
}
const purposeKeys = ['pay','work','tax','business','vat','rent','property','invest','health','transport','post','residency','daily'];
const purposeNames = {
  "en": ["By country","By purpose","All purposes","Pay & deductions","Employment & leave","Personal tax","Business & freelancing","VAT / GST & sales tax","Rent & deposits","Property & mortgages","Pensions & investing","Health & benefits","Vehicles & travel","Post & shipping","Visas & residency","Daily life & documents"],
  "zh-TW": ["依國家或地區","依用途","全部用途","薪資與扣款","勞動權益與休假","個人稅務","營業與接案","VAT、GST 與消費稅","租屋與押金","房產與房貸","退休與投資","醫療與福利","車輛與交通","郵資與寄件","簽證與居留","生活與文件"],
  "zh-CN": ["按国家或地区","按用途","全部用途","工资与扣款","劳动权益与休假","个人税务","经营与接单","VAT、GST 与消费税","租房与押金","房产与房贷","退休与投资","医疗与福利","车辆与交通","邮费与寄件","签证与居留","生活与文件"],
  "ja": ["国・地域別","用途別","すべての用途","給与と控除","雇用と休暇","個人の税金","事業とフリーランス","VAT・GST・消費税","賃貸と敷金","不動産と住宅ローン","年金と投資","医療と福祉","車と交通","郵便と配送","ビザと居住","暮らしと書類"],
  "ko": ["국가·지역별","용도별","모든 용도","급여와 공제","고용과 휴가","개인 세금","사업과 프리랜서","VAT·GST·소비세","임대와 보증금","부동산과 주택 대출","연금과 투자","의료와 복지","차량과 교통","우편과 배송","비자와 거주","생활과 서류"],
  "es": ["Por país o región","Por uso","Todos los usos","Salario y deducciones","Empleo y permisos","Impuestos personales","Negocios y autónomos","IVA, GST y ventas","Alquiler y fianza","Vivienda e hipotecas","Pensiones e inversión","Salud y ayudas","Vehículos y transporte","Correo y envíos","Visados y residencia","Vida diaria y documentos"],
  "pt": ["Por país ou região","Por finalidade","Todas as finalidades","Salário e descontos","Emprego e licenças","Impostos pessoais","Negócios e autônomos","IVA, GST e vendas","Aluguel e caução","Imóveis e financiamento","Aposentadoria e investimentos","Saúde e benefícios","Veículos e transporte","Correio e envios","Vistos e residência","Cotidiano e documentos"],
  "fr": ["Par pays ou région","Par usage","Tous les usages","Salaire et retenues","Emploi et congés","Fiscalité personnelle","Entreprises et indépendants","TVA, TPS et ventes","Location et caution","Immobilier et prêts","Retraite et placements","Santé et aides","Véhicules et transports","Poste et envois","Visas et résidence","Quotidien et documents"],
  "de": ["Nach Land oder Region","Nach Zweck","Alle Zwecke","Gehalt und Abzüge","Arbeit und Urlaub","Persönliche Steuern","Gewerbe und Selbstständigkeit","MwSt., GST und Umsatzsteuer","Miete und Kaution","Immobilien und Kredite","Rente und Anlagen","Gesundheit und Sozialleistungen","Fahrzeuge und Verkehr","Post und Versand","Visa und Aufenthalt","Alltag und Dokumente"],
  "it": ["Per paese o area","Per uso","Tutti gli usi","Stipendi e trattenute","Lavoro e ferie","Imposte personali","Imprese e autonomi","IVA, GST e vendite","Affitto e cauzione","Immobili e mutui","Pensioni e investimenti","Salute e sussidi","Veicoli e trasporti","Posta e spedizioni","Visti e residenza","Vita quotidiana e documenti"],
  "ru": ["По стране или региону","По назначению","Все задачи","Зарплата и удержания","Работа и отпуск","Личные налоги","Бизнес и фриланс","НДС и налог с продаж","Аренда и залог","Недвижимость и ипотека","Пенсия и инвестиции","Здоровье и пособия","Авто и транспорт","Почта и доставка","Визы и проживание","Быт и документы"],
  "tr": ["Ülke veya bölgeye göre","Amaca göre","Tüm amaçlar","Maaş ve kesintiler","İş ve izin","Kişisel vergiler","İşletme ve serbest çalışma","KDV, GST ve satış vergisi","Kira ve depozito","Emlak ve konut kredisi","Emeklilik ve yatırım","Sağlık ve yardımlar","Araç ve ulaşım","Posta ve kargo","Vize ve ikamet","Günlük yaşam ve belgeler"],
  "ar": ["حسب البلد أو المنطقة","حسب الغرض","كل الأغراض","الرواتب والاقتطاعات","العمل والإجازات","الضرائب الشخصية","الأعمال والعمل الحر","ضريبة القيمة المضافة والمبيعات","الإيجار والتأمين","العقارات والرهن","التقاعد والاستثمار","الصحة والإعانات","المركبات والنقل","البريد والشحن","التأشيرات والإقامة","الحياة اليومية والوثائق"],
  "hi": ["देश या क्षेत्र के अनुसार","उद्देश्य के अनुसार","सभी उद्देश्य","वेतन और कटौती","रोज़गार और छुट्टी","व्यक्तिगत कर","व्यवसाय और फ्रीलांस","वैट, जीएसटी और बिक्री कर","किराया और जमा","संपत्ति और गृह ऋण","पेंशन और निवेश","स्वास्थ्य और लाभ","वाहन और परिवहन","डाक और शिपिंग","वीज़ा और निवास","दैनिक जीवन और दस्तावेज़"],
  "bn": ["দেশ বা অঞ্চল অনুযায়ী","উদ্দেশ্য অনুযায়ী","সব উদ্দেশ্য","বেতন ও কর্তন","চাকরি ও ছুটি","ব্যক্তিগত কর","ব্যবসা ও ফ্রিল্যান্স","ভ্যাট, জিএসটি ও বিক্রয় কর","ভাড়া ও জামানত","সম্পত্তি ও গৃহঋণ","পেনশন ও বিনিয়োগ","স্বাস্থ্য ও ভাতা","যানবাহন ও পরিবহন","ডাক ও সরবরাহ","ভিসা ও বসবাস","দৈনন্দিন জীবন ও নথি"],
  "id": ["Menurut negara atau wilayah","Menurut tujuan","Semua tujuan","Gaji dan potongan","Pekerjaan dan cuti","Pajak pribadi","Usaha dan pekerja lepas","PPN, GST dan pajak penjualan","Sewa dan deposit","Properti dan KPR","Pensiun dan investasi","Kesehatan dan tunjangan","Kendaraan dan transportasi","Pos dan pengiriman","Visa dan izin tinggal","Kehidupan dan dokumen"],
  "vi": ["Theo quốc gia hoặc khu vực","Theo mục đích","Mọi mục đích","Lương và khấu trừ","Việc làm và nghỉ phép","Thuế cá nhân","Kinh doanh và làm tự do","VAT, GST và thuế bán hàng","Thuê nhà và đặt cọc","Bất động sản và vay mua nhà","Hưu trí và đầu tư","Y tế và phúc lợi","Xe và giao thông","Bưu chính và vận chuyển","Thị thực và cư trú","Đời sống và giấy tờ"],
  "th": ["ตามประเทศหรือภูมิภาค","ตามวัตถุประสงค์","ทุกวัตถุประสงค์","เงินเดือนและรายการหัก","งานและวันลา","ภาษีบุคคล","ธุรกิจและฟรีแลนซ์","VAT, GST และภาษีขาย","ค่าเช่าและเงินประกัน","อสังหาริมทรัพย์และสินเชื่อ","บำนาญและการลงทุน","สุขภาพและสวัสดิการ","รถและการเดินทาง","ไปรษณีย์และการจัดส่ง","วีซ่าและถิ่นที่อยู่","ชีวิตประจำวันและเอกสาร"],
};
function readPurpose() {
  const key = new URLSearchParams(location.search).get('purpose');
  return purposeKeys.includes(key) ? key : '';
}
let activePurpose = readPurpose();
let purposeFirst = !!activePurpose;
if (activeRegion || activePurpose) activeTags.add('regional');
const regionSubBar = document.createElement('section');
regionSubBar.id = 'regionSubBar';
regionSubBar.hidden = true;
const routeSwitch = document.createElement('div');
routeSwitch.className = 'route-switch';
const routeButtons = [false,true].map(first => {
  const button = document.createElement('button');
  button.type = 'button';
  button.onclick = () => { purposeFirst = first; syncRegionUI(); };
  routeSwitch.append(button);
  return button;
});
const routeFields = document.createElement('div');
routeFields.className = 'route-fields';
function makeField(id) {
  const select = document.createElement('select');
  select.id = id;
  const label = document.createElement('label');
  const title = document.createElement('span');
  label.append(title,select);
  routeFields.append(label);
  return {select,label,title};
}
const countryField = makeField('countryChoice');
const purposeField = makeField('purposeChoice');
regionSubBar.append(routeSwitch,routeFields);
function applyRoute() {
  activeRegion = countryField.select.value;
  activePurpose = purposeField.select.value;
  activeTags.add('regional');
  syncTagURL();
  filter();
}

function renderRoute(lang,preferred,candidates) {
  const countries = REGION_NAMES[lang] || REGION_NAMES.en;
  const names = purposeNames[lang] || purposeNames.en;
  const codes = [...new Set([...preferred,...REGIONS])].filter(code=>REGIONS.includes(code));
  const order = purposeFirst ? [purposeField,countryField] : [countryField,purposeField];
  if (routeFields.firstChild !== order[0].label) routeFields.prepend(order[0].label);
  routeButtons.forEach((button,i) => {
    button.textContent = names[i];
    button.setAttribute('aria-pressed',String(Boolean(i) === purposeFirst));
  });
  for (const [step,field] of order.entries()) {
    const byPurpose = field === purposeField;
    const selected = byPurpose ? activePurpose : activeRegion;
    const available = candidates.filter(([region,uses]) => step === 0 || (byPurpose
      ? !activeRegion || region === activeRegion
      : !activePurpose || uses.includes(activePurpose)));
    const keys = byPurpose ? purposeKeys : codes;
    const counts = new Map(keys.map(key=>[key,0]));
    for (const [region,uses] of available) {
      for (const key of byPurpose ? uses : [region]) counts.set(key,counts.get(key)+1);
    }
    field.title.textContent = (step+1)+' · '+names[Number(byPurpose)];
    const caption = byPurpose ? names[2] : countries.all;
    field.select.replaceChildren(new Option(caption+' ('+available.length+')',''));
    for (const [key,count] of counts) {
      if (!count && key !== selected) continue;
      const name = byPurpose ? names[3+keys.indexOf(key)] : key+' · '+(countries[key] || key);
      field.select.add(new Option(name+' ('+count+')',key));
    }
    field.select.value = selected;
  }
  // A change to the first field can invalidate the second choice.
  const first = order[0].select, second = order[1].select;
  first.onchange = () => {
    if (first.value && second.value && !candidates.some(([r,uses]) =>
      r === countryField.select.value && uses.includes(purposeField.select.value))) second.value = '';
    applyRoute();
  };
  second.onchange = applyRoute;
}
// Expandable audience sub-bar (visible when 'audience' tag or ?audience= is active).
const audienceSubBar = document.createElement('div');
audienceSubBar.id = 'audienceSubBar';
audienceSubBar.className = 'region-sub-bar audience-sub-bar';
audienceSubBar.hidden = true;
const audienceSubButtons = new Map();
function makeAudienceSubPill(aud) {
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'region-pill';
  btn.dataset.audience = aud;
  btn.onclick = () => {
    activeAudience = activeAudience === aud ? '' : aud;
    if (activeAudience) activeTags.add('audience');
    if (typeof location !== 'undefined' && location.protocol !== 'file:') {
      const url = new URL(location.href);
      if (activeAudience) url.searchParams.set('audience', activeAudience);
      else url.searchParams.delete('audience');
      if (/audience=/i.test(url.hash)) url.hash = '';
      history.replaceState(null, '', url);
    }
    syncTagURL();
    filter();
  };
  audienceSubBar.append(btn);
  audienceSubButtons.set(aud, btn);
}
makeAudienceSubPill('');
for (const aud of AUDIENCES) makeAudienceSubPill(aud);

document.querySelector('.tools')?.after(featuredSection, exploreBar, facets, audienceSubBar, regionSubBar, tagBar);

// Device preference badges (only for tools with clear hardware/screen preference) & compact filter.
const DEVICE_SETS = {
  mobile: new Set(['same-frame','doc-cam','clinometer','sound-meter','find-me','sun-compass','finger-roulette','dice','liars-dice','tilt-charades','undercover-pass','hot-word','blackbox-bomb','split-clash','fill-light','night-light','clear-loupe','freeze-glass','neg-loupe','camera-lucida','booth-caliper','pulse-read','meter-pair','pin-guide','handsfree-log','pocket-omr','tax-radar','big-text-board','face-to-face','scrolling-text','sos-card','screen-ruler','equal-tape','delay-mirror','charades-headband','fx-pocket-cheat','park-pin','drinks','sand-glass','sand-frame','prism-letter','table-mines','secret-scale','blind-arrow','secret-ballot','life-dial','code-defuse','orbit-golf','beat-echo','pocket-kalimba','spot-report','shelf-pick','snap-urgency','parcel-board','pill-relay','mask-study','chat-blur','stitch-long','clapperboard','chess-clock','quiz-buzzer','turn-timer','lock-check','safe-lock-check','warm-cup','ink-stone','pocket-tape','auto-echo','bp-logbook','bp-log','cycle-private','gym-log','change-tray','unit-price-pk','bill-split']),
  desktop: new Set(['typing-studio','typing-test-zh','typing-test-en','gamepad-check']),
  large: new Set(['chess-brilliant','xiangqi-brilliant','shogi-brilliant','go-9x9-brilliant','go-19x19-brilliant','checkers-brilliant','dots-and-boxes-brilliant','draughts','draughts-brilliant','draughts-master','gomoku-brilliant','hex-brilliant','othello-brilliant','quoridor-brilliant','hive-brilliant','go-19x19','go-19x19-master','go-9x9-master','xiangqi-master','chess-master','shogi-master','othello-master','gomoku-master','hex-master','backgammon-master','taiwan-mahjong','riichi-mahjong','hongkong-mahjong','mcr-mahjong','sichuan-mahjong','lightbox','note-paper','pdf-forge','print-sheet','sign-local','resume-craft','jp-rirekisho','tw-legal-letter','batch-pix','snap-polish','text-diff','fire-planner','mortgage-lab','film-lut-lab','collage-grid','device-mockup','json-forge','mind-map','pixel-sprite-pad','carousel-maker','flow-chart','before-after-wipe','flipbook-anim','free-board','kanban-board','batch-renamer','sketch-whiteboard','sql-sandbox','regex-lab','thumbnail-composer','audio-trim','csv-join','favicon-forge','lead-sheet','log-lens','md-studio','pdf-to-cbz','pod-recorder','room-floorplan','srt-studio','stage-draw','stand-up-crowd','high-low-stage','pixel-peel','stage-buzzer','stage-cue','teleprompter','svg-trace','svg-trace-vector','table-to-csv','list-match','step-beat','ink-calligraphy','mahjong-solitaire','nonogram-picross','day-clock','flip-score'])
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
  showTopics();
  const lang = document.documentElement.lang || 'en';
  const labels = TAG_NAMES[lang] || TAG_NAMES.en;
  tagLabelEl.textContent = labels.label;
  tagClearBtn.textContent = '× ' + labels.clear;
  tagClearBtn.hidden = activeTags.size === 0 && !activeRegion && !activeAudience;
  const counts = Object.fromEntries(TAGS.map(t => [t, 0]));
  for (const entry of entries) {
    if (query.value.trim() && !searchHits.has(entry)) continue;
    if (hideBeta && isBetaEntry(entry)) continue;
    const r = (entry.dataset.region || '').toUpperCase();
    if (activeRegion && r !== activeRegion) continue;
    const slug = new URL(entry.href).pathname.split('/')[1];
    if (activePurpose && !usesById.get(slug)?.includes(activePurpose)) continue;
    if (activeAudience && !AUDIENCE_SETS[activeAudience]?.has(slug)) continue;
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
    if (btn.parentElement === facets) btn.setAttribute('aria-expanded',String(on || !!(tag === 'audience' ? activeAudience : activeRegion)));
    btn.innerHTML = `${facetIcons[tag] || ""}<span>${labels[tag]}</span> <small>${count}</small>`;
  }
}


function syncAudienceUI() {
  const lang = document.documentElement.lang || 'en';
  const labels = AUDIENCE_NAMES[lang] || AUDIENCE_NAMES.en;
  const showSub = activeTags.has('audience') || !!activeAudience;
  audienceSubBar.hidden = !showSub;
  if (!showSub) return;
  const counts = Object.fromEntries(AUDIENCES.map(a => [a, 0]));
  let totalAud = 0;
  for (const entry of entries) {
    if (query.value.trim() && !searchHits.has(entry)) continue;
    if (hideBeta && isBetaEntry(entry)) continue;
    const slug = new URL(entry.href).pathname.split('/')[1];
    if (activeRegion && (entry.dataset.region || '').toUpperCase() !== activeRegion) continue;
    if (activePurpose && !usesById.get(slug)?.includes(activePurpose)) continue;
    if (!AUDIENCE_ALL.has(slug)) continue;
    if (!deviceMatches(deviceOf(slug))) continue;
    const tags = entryTags.get(entry) || [];
    let ok = true;
    for (const t of activeTags) if (t !== 'audience' && !tags.includes(t)) { ok = false; break; }
    if (!ok) continue;
    totalAud++;
    for (const a of AUDIENCES) if (AUDIENCE_SETS[a].has(slug)) counts[a]++;
  }
  for (const code of ['', ...AUDIENCES]) {
    const btn = audienceSubButtons.get(code);
    if (!btn) continue;
    btn.setAttribute('aria-pressed', String(activeAudience === code));
    if (!code) btn.innerHTML = `${labels.all} <small>${totalAud}</small>`;
    else btn.innerHTML = `${labels[code] || code} <small>${counts[code]}</small>`;
  }
}

function syncRegionUI() {
  const lang = document.documentElement.lang || 'en';
  const labels = REGION_NAMES[lang] || REGION_NAMES.en;
  const showSub = activeTags.has('regional') || !!activeRegion;
  regionSubBar.hidden = !showSub;
  const preferred = LANG_PREFERRED_REGIONS[lang] || [];
  if (showSub) {
    const candidates = [];
    for (const entry of entries) {
      if (query.value.trim() && !searchHits.has(entry)) continue;
      if (hideBeta && isBetaEntry(entry)) continue;
      const r = (entry.dataset.region || '').toUpperCase();
      if (!r || !REGIONS.includes(r)) continue;
      const slug = new URL(entry.href).pathname.split('/')[1];
      if (activeAudience && !AUDIENCE_SETS[activeAudience]?.has(slug)) continue;
      if (!deviceMatches(deviceOf(slug))) continue;
      const tags = entryTags.get(entry) || [];
      let ok = true;
      for (const t of activeTags) if (!tags.includes(t)) { ok = false; break; }
      if (!ok) continue;
      candidates.push([r,usesById.get(slug) || []]);
    }
    renderRoute(lang,preferred,candidates);
  }
  for (const entry of entries) {
    const r = (entry.dataset.region || '').toUpperCase();
    const row = entry.parentElement;
    if (row) row.classList.toggle('region-deprioritized', !activeRegion && !!r && !preferred.includes(r));
  }
}

const BY_TAG_LABEL = {
  en:'By tag (cross-listed)', 'zh-TW':'依標籤分組（跨區）', 'zh-CN':'按标签分组（跨区）',
  ja:'タグ別（重複表示）', ko:'태그별 (중복 표시)', es:'Por etiqueta (cruzado)',
  pt:'Por tag (cruzado)', fr:'Par étiquette (croisé)', de:'Nach Tag (bereichsübergreifend)',
  it:'Per tag (incrociato)', ru:'По тегам (перекрёстно)', tr:'Etikete göre (çapraz)',
  ar:'حسب الوسم (متقاطع)', hi:'टैग के अनुसार (क्रॉस)', bn:'ট্যাগ অনুযায়ী (ক্রস)',
  id:'Per tag (lintas kategori)', vi:'Theo thẻ (chéo nhóm)', th:'ตามแท็ก (แสดงข้ามหมวด)'
};
const MORE_RELATED_LABEL = {
  en:'+ {n} more related →', 'zh-TW':'＋ 另有 {n} 款相關 →', 'zh-CN':'＋ 另有 {n} 款相关 →',
  ja:'＋ 関連ツール 他 {n} 件 →', ko:'＋ 관련 앱 {n}개 더보기 →', es:'+ {n} más relacionados →',
  pt:'+ {n} mais relacionados →', fr:'+ {n} autres liés →', de:'+ {n} weitere passende →',
  it:'+ altri {n} correlati →', ru:'+ ещё {n} по теме →', tr:'+ {n} ilgili daha →',
  ar:'+ {n} أدوات ذات صلة →', hi:'+ {n} और संबंधित →', bn:'+ আরও {n}টি সম্পর্কিত →',
  id:'+ {n} terkait lainnya →', vi:'+ {n} công cụ liên quan →', th:'+ อีก {n} รายการที่เกี่ยวข้อง →'
};
const CAT_TO_TAG = Object.fromEntries(TAGS.map(tag => [tag,tag]));

const view = directoryView(document.querySelector('nav'),'webApps.view.','category',{
  updateJump,
  regionalRouteLabel: code => (purposeNames[code] || purposeNames.en)[1],
  openRegionalRoute: () => {
    activeTags.add('regional');
    purposeFirst = true;
    syncTagURL();
    filter();
    regionSubBar.scrollIntoView({block:'start'});
    purposeField.select.focus({preventScroll:true});
  },
  routeVisible: () => activeTags.has('regional'),
  regionalBrowse: () => activeTags.has('regional') || activeTags.has('audience') || !!activeAudience,
  shouldExpandRegional: () => Boolean(query.value.trim() || activeRegion || activeAudience || activeTags.has('audience') || activeTags.has('regional')),
  isSearching: () => Boolean(query.value.trim()),
  tagOrder: TAGS.filter(t => t !== 'regional' && t !== 'audience'),
  browseHeading: (key, code) => browseHeading(key, code, TAG_NAMES[code] || TAG_NAMES.en),
  tagHeading: (tag, code) => (TAG_NAMES[code] || TAG_NAMES.en)[tag] || tag,
  modeLabel: (m, code) => m === 'byTag' ? (BY_TAG_LABEL[code] || BY_TAG_LABEL.en) : m,
  categoryMore: (catKey, visibleItems, code) => {
    if (query.value.trim() || activeRegion) return null;
    const tag = CAT_TO_TAG[catKey];
    if (!tag || activeTags.has(tag)) return null;
    let extra = 0;
    for (const item of visibleItems) {
      if (!item.region && item.category !== catKey && item.tags.includes(tag)) extra++;
    }
    if (!extra) return null;
    const tpl = MORE_RELATED_LABEL[code] || MORE_RELATED_LABEL.en;
    return { count: extra, label: tpl.replace('{n}', extra) };
  },
  onSelectCategoryTag: catKey => {
    const tag = CAT_TO_TAG[catKey];
    if (!tag) return;
    activeTags.clear();
    activeTags.add(tag);
    activeRegion = ''; activePurpose = ''; purposeFirst = false;
    if (typeof location !== 'undefined' && location.protocol !== 'file:') {
      const url = new URL(location.href);
      url.searchParams.delete('region');
      if (/region=/i.test(url.hash)) url.hash = '';
      history.replaceState(null, '', url);
    }
    syncTagURL();
    filter();
    document.getElementById('exploreAll')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  },
  bindClone: (copy, item) => {
    const btn = copy.querySelector('.copy');
    const orig = item.row.querySelector('.copy');
    if (btn && orig) btn.onclick = () => orig.click();
  },
  regionalSummary: (n, c, code) => {
    const fi = FEATURED_I18N[code] || FEATURED_I18N.en;
    return fi.regionalSummary.replace('{n}', n).replace('{c}', c);
  },
  regionLabel: (regionCode, code) => {
    const labels = REGION_NAMES[code] || REGION_NAMES.en;
    return labels[regionCode] || regionCode;
  },
  regionAllLabel: code => {
    const labels = REGION_NAMES[code] || REGION_NAMES.en;
    return labels.all || 'All';
  },
  regionHeading: (regionCode, code) => {
    const labels = REGION_NAMES[code] || REGION_NAMES.en;
    return `${regionCode} · ${labels[regionCode] || regionCode}`;
  },
  onModeChange: () => syncFeaturedVisibility()
});

function syncFeaturedVisibility() {
  const browsingDefault = view.getMode() === 'category' && !query.value.trim() &&
    activeTags.size === 0 && !activeRegion && !activeAudience && activeDevice === 'all' && !hideBeta;
  featuredSection.hidden = !browsingDefault || featuredCards.length === 0;
}

let searchHits = new WeakSet();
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
  if (query.value.trim()) {
    if (!matchesEntry(item,group)) return false;
    searchHits.add(item.entry);
  }
  if (hideBeta && item.beta) return false;
  if (activeRegion && item.region !== activeRegion) return false;
  if (activePurpose && !usesById.get(item.id)?.includes(activePurpose)) return false;
  if (activeAudience && !AUDIENCE_SETS[activeAudience]?.has(item.id)) return false;
  if (!deviceMatches(item.device)) return false;
  for (const t of activeTags) if (!item.tags.includes(t)) return false;
  return true;
});

function matchesEntry(item,group) {
  const lang = document.documentElement.lang || 'en';
  const tNames = TAG_NAMES[lang] || TAG_NAMES.en;
  const tagWords = item.tags.map(t => t + ' ' + (tNames[t] || '') + ' ' + (TAG_NAMES.en[t] || '')).join(' ');
  const text = [item.name(), englishLabels['app'+item.i], item.id, item.region, tagWords, item.tags.includes('retroGames') ? '懷舊小遊戲 懷舊遊戲 電玩史 復古 街機 retro arcade 8-bit' : '', item.beta ? 'beta' : '', group, searchTerms[item.id],
    item.entry.querySelector('small').textContent, englishLabels['summary'+item.i],
    item.entry.href, item.entry.querySelector('code').textContent];
  return matchesSearch(text,query.value);
}

window.addEventListener('hashchange', () => {
  let changed = false;
  const nextRegion = readInitialRegion();
  if (nextRegion !== activeRegion) { activeRegion = nextRegion; changed = true; }
  const nextAud = readInitialAudience();
  if (nextAud !== activeAudience) { activeAudience = nextAud; changed = true; }
  const nextTags = readInitialTags();
  if (activeRegion || activePurpose) nextTags.add('regional');
  if (nextTags.size !== activeTags.size || [...nextTags].some(t => !activeTags.has(t))) {
    activeTags = nextTags;
    changed = true;
  }
  if (changed) { filter(); }
});

function filter() {
  searchHits = new WeakSet();
  const total = view.filter();
  syncAudienceUI();
  syncRegionUI();
  syncTagUI();
  el('total').textContent = total;
  exploreCount.textContent = String(total);
  el('empty').hidden = !!total;
  el('reset').hidden = !query.value;
  syncFeaturedVisibility();
}
query.oninput = filter;
el('reset').onclick = () => { query.value=''; filter(); query.focus(); };
window.addEventListener('pageshow',filter);

function translate(code) {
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
      for (const tag of tags.filter(t => t !== 'audience').slice(0, 3)) {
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
  updateTypingFeature(code);
  for (const item of featuredCards) {
    const titleKey = item.origin.querySelector('strong')?.dataset.text;
    const sumKey = item.origin.querySelector('small')?.dataset.text;
    item.strong.textContent = (titleKey && t[titleKey]) || item.origin.querySelector('strong')?.textContent || item.slug;
    if (isBetaEntry(item.origin)) {
      const badge = document.createElement('span');
      badge.className = 'beta-badge';
      badge.textContent = 'Beta';
      item.strong.append(badge);
    }
    item.small.textContent = (sumKey && t[sumKey]) || item.origin.querySelector('small')?.textContent || '';
    item.card.setAttribute('href', directoryURL(item.origin.href, code));
  }
  syncDeviceUI();
  view.translate(code,t);
  filter();
}
let languageRequest = 0;
async function changeLanguage(next, automatic = false) {
  const request = ++languageRequest;
  const code = next || detectLanguage(navigator.languages, navigator.language);
  try {
    if (directoryStart.load) await directoryStart.load(code);
  } catch {
    if (request === languageRequest) language.value = choice || 'auto';
    return;
  }
  if (request !== languageRequest) return;
  choice = next;
  if (automatic) return translate(code);
  try {
    if (choice) localStorage.setItem(storageKey, choice);
    else localStorage.removeItem(storageKey);
  } catch {}
  if (location.protocol !== 'file:') {
    const url = new URL(location.href);
    url.searchParams.delete('lang');
    history.replaceState(null,'',url);
  }
  translate(code);
}
language.onchange = () => changeLanguage(matchLanguage(language.value));
window.addEventListener('languagechange',()=>{ if (!choice) changeLanguage(undefined, true); });
el('help').onclick = () => dialog.showModal();
translate(directoryStart.code);
document.documentElement.classList.remove('startup-failed');
directoryStart.reveal();
