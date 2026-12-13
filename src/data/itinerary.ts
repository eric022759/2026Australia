import type {
  Activity,
  ActivityPeriod,
  DayItinerary,
  MealInfo,
  Status,
  Transport,
} from "@/types/trip";

const LAST_REVIEWED_AT = "2026-12-13";
const SOURCE = "Eric 與媽媽的《2026/12 雪梨》行程表";

/** Google Maps search link for a well-known, unambiguous place name. */
export function mapsSearchUrl(query: string): string {
  const params = new URLSearchParams({ api: "1", query });
  return `https://www.google.com/maps/search/?${params.toString()}`;
}

function activity(
  name: string,
  description: string,
  period: ActivityPeriod,
  destinationId: string | undefined,
  mapsQuery: string | undefined,
  status: Status = "confirmed",
): Activity {
  return {
    name,
    description,
    period,
    destinationId,
    mapsQuery,
    mapsUrl: mapsQuery ? mapsSearchUrl(mapsQuery) : undefined,
    status,
    sourceReference: SOURCE,
  };
}

function meals(entry: Omit<MealInfo, "sourceReference">): MealInfo {
  return { ...entry, sourceReference: SOURCE };
}

function transport(
  type: string,
  description: string,
  status: Status = "confirmed",
  notes?: string,
): Transport {
  return { type, description, notes, status, sourceReference: SOURCE };
}

const hotel = {
  name: "Ace Hotel Sydney",
  cityOrRegion: "雪梨",
  notes: "47 Wentworth Ave, Surry Hills，位在市中心東南側。15:00 後入住，4 晚，住宿費入住時付。",
  mapsUrl: mapsSearchUrl("Ace Hotel Sydney, 47 Wentworth Ave, Surry Hills NSW"),
  status: "confirmed" as const,
  sourceReference: SOURCE,
};

export const itinerary: DayItinerary[] = [
  {
    day: 0,
    date: "2026-12-16",
    title: "桃園夜班機飛往雪梨",
    summary: "晚上到桃園機場第二航廈報到，搭中華航空夜班機直飛雪梨，隔天中午抵達。",
    startLocation: "桃園機場 T2",
    endLocation: "飛往雪梨",
    activities: [
      activity(
        "21:00 前抵達桃園機場第二航廈報到",
        "每人托運行李 2 件。",
        "evening",
        undefined,
        "Taoyuan International Airport Terminal 2",
      ),
      activity(
        "23:50 中華航空 CI51 起飛",
        "桃園 T2 → 雪梨 T1，飛行約 9 小時 25 分，隔天 12:15 抵達。",
        "evening",
        undefined,
        undefined,
      ),
    ],
    transport: [
      transport("航班 CI51", "TPE 23:50 → SYD 12:15（+1）", "confirmed", "托運行李 2PC｜飛行 9h25"),
    ],
    weatherLocationIds: [],
    status: "confirmed",
    sourceReference: SOURCE,
    lastReviewedAt: LAST_REVIEWED_AT,
  },
  {
    day: 1,
    date: "2026-12-17",
    title: "抵達雪梨｜CBD 古典拱廊與港灣夕陽",
    summary:
      "中午抵達後搭機場快線進城，先把行李寄放飯店。下午從維多利亞時期的購物拱廊走到市政廳，傍晚沿環形碼頭進岩石區，登天文台山看港灣大橋，最後在歌劇院旁的 Opera Bar 等夕陽。長途飛行後的第一天，節奏放慢。",
    startLocation: "雪梨機場 T1",
    endLocation: "雪梨",
    activities: [
      activity(
        "12:15 抵達雪梨機場 T1，入境",
        "入境後依指標前往機場火車站。",
        "afternoon",
        undefined,
        "Sydney Airport International Terminal T1",
      ),
      activity(
        "Airport Link 火車到 Museum 站",
        "車程約 15–20 分，出站步行約 5 分到 Ace Hotel，先寄放行李（15:00 後入住）。",
        "afternoon",
        undefined,
        "Museum Station Sydney",
      ),
      activity(
        "維多利亞女王大廈 QVB",
        "1898 年完工的羅馬復興式建築，原為市場，今日是精品購物廊。",
        "afternoon",
        "cbd",
        "Queen Victoria Building Sydney",
      ),
      activity(
        "The Strand Arcade",
        "1892 年的維多利亞式拱廊，彩色玻璃屋頂與木造樓梯保存完整。",
        "afternoon",
        "cbd",
        "The Strand Arcade Sydney",
      ),
      activity("馬丁廣場", "雪梨的市民廣場，旁邊就是 GPO 郵政總局。", "afternoon", "cbd", "Martin Place Sydney"),
      activity("雪梨市政廳", "就在 QVB 對面，1889 年完工。", "afternoon", "cbd", "Sydney Town Hall"),
      activity("環形碼頭 → 岩石區", "沿港邊散步進入雪梨最早的殖民街區。", "evening", "circular-quay-rocks", "The Rocks Sydney"),
      activity(
        "天文台山看雪梨港灣大橋",
        "從山丘草坪看大橋全景，坡道與階梯較多，慢慢走。",
        "evening",
        "circular-quay-rocks",
        "Observatory Hill Sydney",
      ),
      activity(
        "Opera Bar 看夕陽",
        "12 月日落約 20:00，坐在歌劇院下方面向港灣與大橋。",
        "evening",
        "circular-quay-rocks",
        "Opera Bar Sydney",
      ),
    ],
    transport: [
      transport("Airport Link 火車", "雪梨機場 → Museum 站，約 15–20 分，出站步行約 5 分到飯店"),
    ],
    meals: meals({
      breakfast: "飛機上",
      lunch: "Mr. Wong（廣東料理，CBD），或 Lune Croissanterie Sydney CBD 簡單吃",
      cafe: "Gumption by Coffee Alchemy（Strand Arcade 內）／T2 Tea（QVB）",
      dinner: "Opera Bar（小食配歌劇院夜景），或岩石區的 Pancakes On The Rocks／Shuk The Rocks",
    }),
    accommodation: hotel,
    shopping: ["kikki.K、T2 Tea（QVB）", "The UGG Shop（The Galeries）", "Woolworths Town Hall 買水和零食"],
    notes: ["第一天長途飛行，行程放鬆，趁天黑前慢慢逛港灣。"],
    weatherLocationIds: ["cbd", "circular-quay-rocks"],
    status: "confirmed",
    sourceReference: SOURCE,
    lastReviewedAt: LAST_REVIEWED_AT,
  },
  {
    day: 2,
    date: "2026-12-18",
    title: "達令港｜水族館、野生動物園與雪梨塔夜景",
    summary:
      "用 KKday 3 景點通票串起達令港：上午看水族館與隔壁的野生動物園，午餐後可彈性加入海事博物館，傍晚上雪梨塔看日落與夜景。週五晚上中國城有夜市，可以順路逛。",
    startLocation: "雪梨",
    endLocation: "雪梨",
    activities: [
      activity(
        "09:30 SEA LIFE 雪梨水族館",
        "KKday 3 景點通票（固定日 12/18），手機出示電子憑證。",
        "morning",
        "darling-harbour",
        "SEA LIFE Sydney Aquarium",
      ),
      activity(
        "WILD LIFE 雪梨動物園",
        "就在水族館隔壁，可近距離看無尾熊、袋鼠等澳洲動物。",
        "morning",
        "darling-harbour",
        "WILD LIFE Sydney Zoo",
      ),
      activity(
        "澳洲國家海事博物館",
        "常設展免費，不在通票內，視體力彈性安排。",
        "afternoon",
        "darling-harbour",
        "Australian National Maritime Museum",
        "optional",
      ),
      activity(
        "達令港散步、走 Pyrmont Bridge",
        "1902 年的平旋橋，現為行人步道。",
        "afternoon",
        "darling-harbour",
        "Pyrmont Bridge Sydney",
      ),
      activity(
        "傍晚 Sydney Tower Eye",
        "通票第 3 個景點，看日落與夜景。最後入場時間通常在 20:00 前，出發前再確認。",
        "evening",
        "cbd",
        "Sydney Tower Eye",
      ),
      activity("達令港夜景", "回到港邊看夜景。", "evening", "darling-harbour", "Darling Harbour Sydney"),
    ],
    meals: meals({
      breakfast: "Edition Roasters Wynyard，或 Black Star Pastry Sydney CBD",
      lunch: "Brew Bros Licenced Eatery（60 Darling Dr，達令港旁）",
      cafe: "Yo-Chi（霜凍優格）",
      dinner: "Jordon's Seafood（達令港海鮮）",
    }),
    accommodation: hotel,
    shopping: ["Chinatown／Haymarket（週五有 Chinatown Night Market）"],
    notes: [
      "3 個景點是建議組合（水族館、野生動物園、Sydney Tower Eye），請對照 KKday 憑證上可用的景點。",
      "出發前確認各館最後入場時間，Tower Eye 通常 20:00 前。",
    ],
    weatherLocationIds: ["darling-harbour"],
    status: "confirmed",
    sourceReference: SOURCE,
    lastReviewedAt: LAST_REVIEWED_AT,
  },
  {
    day: 3,
    date: "2026-12-19",
    title: "魚市場、植物園與歌劇院導覽＋黃昏遊船",
    summary:
      "上午到新落成的雪梨魚市場吃生蠔和海鮮早午餐，下午穿過皇家植物園到麥奎利夫人座椅拍歌劇院與大橋。16:00 參加歌劇院 1 小時中文導覽，接著用餐券在 Midden 吃原住民料理，晚上搭黃昏雞尾酒遊船看港灣日落。",
    startLocation: "雪梨",
    endLocation: "雪梨",
    activities: [
      activity(
        "雪梨魚市場：生蠔與海鮮早午餐",
        "建議 10:00 前到，吃飽一點。新魚市場 2026 年 1 月已在 Blackwattle Bay 開幕（1 Bridge Rd, Glebe），可搭 L1 輕軌到 Wentworth Park 站，步行約 400 公尺。",
        "morning",
        "darling-harbour",
        "Sydney Fish Market, 1 Bridge Rd, Glebe NSW",
      ),
      activity("輕軌或 Uber 回環形碼頭", "", "morning", "circular-quay-rocks", "Circular Quay Sydney"),
      activity(
        "雪梨皇家植物園",
        "1816 年開園，免費入園，沿港邊步道走向東側岬角。",
        "afternoon",
        "circular-quay-rocks",
        "Royal Botanic Garden Sydney",
      ),
      activity(
        "麥奎利夫人座椅：拍歌劇院＋大橋",
        "同一個畫面拍到歌劇院與港灣大橋的經典角度。",
        "afternoon",
        "circular-quay-rocks",
        "Mrs Macquarie's Chair Sydney",
      ),
      activity(
        "15:30 歌劇院 Welcome Centre 報到、領 Dine 餐券",
        "位於 Lower Concourse，Winnie's 旁。",
        "afternoon",
        "circular-quay-rocks",
        "Sydney Opera House Welcome Centre",
      ),
      activity(
        "15:45 導覽集合",
        "提早 15 分鐘到；集合點以活動前 3 天寄來的票券為準（Welcome Centre 或主階梯下 Forecourt）。",
        "afternoon",
        "circular-quay-rocks",
        undefined,
      ),
      activity(
        "16:00–17:00 歌劇院 1 小時中文導覽",
        "Tour and Dine，2 人。導覽約 300 階樓梯；大於 A4 的包包需寄放 Bag Drop。",
        "afternoon",
        "circular-quay-rocks",
        "Sydney Opera House",
      ),
      activity(
        "17:05 Midden by Mark Olive 晚餐",
        "原住民料理。導覽結束直接過去，先出示票券再入座，不用訂位；餐券最後兌換 17:30。",
        "evening",
        "circular-quay-rocks",
        "Midden by Mark Olive Sydney Opera House",
      ),
      activity("18:30 散步到環形碼頭", "", "evening", "circular-quay-rocks", undefined),
      activity(
        "19:30–21:30 Captain Cook 黃昏雞尾酒遊船",
        "環形碼頭 Wharf 6 上船，19:15 前到；日落約 20:05。行程表註明尚未訂位，訂位時確認 12/19 班次。",
        "evening",
        "circular-quay-rocks",
        "Circular Quay Wharf 6 Sydney",
        "pending",
      ),
    ],
    transport: [
      transport("L1 輕軌", "往返魚市場可搭 L1 Dulwich Hill 線（Wentworth Park 站），或改搭 Uber"),
    ],
    meals: meals({
      breakfast: "魚市場解決",
      lunch: "魚市場早午餐吃飽，午餐不另排；餓的話下午吃 Four Frogs Crêperie 墊胃",
      cafe: "Four Frogs Crêperie（Circular Quay）",
      dinner: "Midden by Mark Olive（17:05，Tour & Dine 餐券）：主餐 3 選 1＋飲料 1 杯，菜單見下方",
    }),
    accommodation: hotel,
    notes: [
      "Midden 餐券主餐 3 選 1：脆皮尖吻鱸、檸檬香桃木放牧雞胸、炭烤花椰菜（素），另含飲料 1 杯（house wine、啤酒、汽水或果汁）。",
      "餐券能否折抵其他單點菜色官網沒寫，現場詢問。菜名取自 Midden 官網（2026/11/24 查），菜單依季節調整。",
      "若導覽延誤趕不上 17:30：改到 Opera Bar 或 Winnie's，吧台兌換到 18:00。",
      "黃昏遊船每人 AUD 73（線上特價）至 82，含雞尾酒 1 杯、飲料 1 杯與兩人共享起司冷肉盤；12 月可能用特別時刻表。",
    ],
    weatherLocationIds: ["circular-quay-rocks"],
    status: "confirmed",
    sourceReference: SOURCE,
    lastReviewedAt: LAST_REVIEWED_AT,
  },
  {
    day: 4,
    date: "2026-12-20",
    title: "邦代海灘、海岸步道與週日市集＋美術館",
    summary:
      "搭 333 公車到邦代海灘，在 Icebergs 海水泳池拍照，沿 Bondi to Bronte 海岸步道走一段，再逛週日才有的 Bondi Markets。下午回市區看免費的新南威爾斯美術館、聖瑪莉主教座堂與海德公園軍營，最後到州立圖書館。",
    startLocation: "雪梨",
    endLocation: "雪梨",
    activities: [
      activity("搭 333 公車到邦代海灘", "", "morning", "bondi", "Bondi Beach"),
      activity(
        "Bondi Icebergs Pool 拍照",
        "海灘南端 1929 年成立的海水泳池俱樂部。",
        "morning",
        "bondi",
        "Bondi Icebergs Pool",
      ),
      activity(
        "Bondi to Bronte 海岸步道走一段",
        "全段約 2.5 公里，部分路段有階梯，依體力折返。",
        "morning",
        "bondi",
        "Bondi to Bronte Coastal Walk",
      ),
      activity(
        "Bondi Markets（週日）",
        "Bondi Beach Public School，10:00–16:00。",
        "morning",
        "bondi",
        "Bondi Markets, Bondi Beach Public School",
      ),
      activity(
        "新南威爾斯美術館",
        "免費常設展，含 2022 年開幕的新館 Naala Badu。",
        "afternoon",
        "hyde-park",
        "Art Gallery of New South Wales",
      ),
      activity("聖瑪莉主教座堂", "", "afternoon", "hyde-park", "St Mary's Cathedral Sydney"),
      activity(
        "海德公園軍營",
        "UNESCO「澳洲罪犯流放遺址」之一。",
        "afternoon",
        "hyde-park",
        "Hyde Park Barracks Museum",
      ),
      activity(
        "新南威爾斯州立圖書館",
        "週日 10:00–17:00。",
        "afternoon",
        "hyde-park",
        "State Library of New South Wales",
      ),
    ],
    transport: [transport("333 公車", "市區往返邦代海灘")],
    meals: meals({
      breakfast: "Paramount Coffee Project，或 A.P Supply（A.P Bakery, Surry Hills）",
      lunch: "Totti's（Bondi，義式）",
      cafe: "COMMON SUPPLY.（Bondi）／Yo-Chi Bondi",
      dinner: "Poly（Surry Hills，澳洲菜），或 Primi Italian",
    }),
    accommodation: hotel,
    shopping: ["回程順路 Paddington：Aesop Paddington、Berkelouw Paddington 書店"],
    notes: ["美術館、圖書館週日都有開（到 17:00），先逛美術館再去圖書館。"],
    weatherLocationIds: ["hyde-park", "bondi"],
    status: "confirmed",
    sourceReference: SOURCE,
    lastReviewedAt: LAST_REVIEWED_AT,
  },
  {
    day: 5,
    date: "2026-12-21",
    title: "雪梨大學、Newtown 與市區購物｜晚班機回台",
    summary:
      "退房後把行李寄放飯店。上午走進雪梨大學的砂岩主樓與免費的 Chau Chak Wing 博物館，再到 Newtown 逛 King Street。下午回市區買伴手禮，17:30 回飯店取行李，搭機場快線到 T1 搭晚班機回台灣。",
    startLocation: "雪梨",
    endLocation: "雪梨機場 T1",
    activities: [
      activity("退房、行李寄放飯店", "", "morning", undefined, undefined),
      activity(
        "雪梨大學 Quadrangle",
        "1850 年創校，澳洲最古老的大學。",
        "morning",
        "newtown-usyd",
        "The Quadrangle University of Sydney",
      ),
      activity(
        "Chau Chak Wing Museum",
        "免費，週一有開（平日 10:00–17:00）。",
        "morning",
        "newtown-usyd",
        "Chau Chak Wing Museum",
      ),
      activity("Newtown 逛 King Street", "", "morning", "newtown-usyd", "King Street Newtown"),
      activity("QVB", "", "afternoon", "cbd", "Queen Victoria Building Sydney"),
      activity("Pitt Street Mall／Westfield Sydney", "", "afternoon", "cbd", "Westfield Sydney"),
      activity("天使廣場 Angel Place", "", "afternoon", "cbd", "Angel Place Sydney"),
      activity("中央郵政總局 GPO（馬丁廣場）", "", "afternoon", "cbd", "General Post Office Sydney"),
      activity("17:30 回飯店取行李", "", "evening", undefined, "Ace Hotel Sydney"),
      activity(
        "18:30 出發去機場",
        "Museum 站搭 Airport Link 約 15 分，19:00 前到 T1。",
        "evening",
        undefined,
        "Sydney Airport International Terminal T1",
      ),
      activity("22:10 中華航空 CI52 起飛", "雪梨 T1 → 桃園 T2，隔天 04:20 抵達。", "evening", undefined, undefined),
    ],
    transport: [
      transport("Airport Link 火車", "Museum 站 → 雪梨機場，約 15 分"),
      transport("航班 CI52", "SYD 22:10 → TPE 04:20（+1）"),
    ],
    meals: meals({
      breakfast: "Four Ate Five（Surry Hills）",
      lunch: "Campos Coffee Newtown＋Black Star Pastry，或 Mad Mex UTS",
      cafe: "Toby's Estate Flagship Café（Westfield Sydney）",
      dinner: "Ragazzi 或 24 York（CBD，18:00 前吃完），或在機場吃",
    }),
    shopping: ["QVB、Strand Arcade、Westfield Sydney", "UGG", "Josophan's Fine Chocolates"],
    notes: [
      "國際線建議起飛前 3 小時到 T1。",
      "退稅 TRS：同一家店消費滿 AUD 300 可退，在機場出境後辦理。",
    ],
    weatherLocationIds: ["newtown-usyd", "cbd"],
    status: "confirmed",
    sourceReference: SOURCE,
    lastReviewedAt: LAST_REVIEWED_AT,
  },
  {
    day: 6,
    date: "2026-12-22",
    title: "清晨抵達桃園",
    summary: "04:20 抵達桃園機場第二航廈，旅程結束。",
    startLocation: "飛往桃園",
    endLocation: "桃園機場 T2",
    activities: [
      activity("04:20 抵達桃園機場第二航廈", "", "morning", undefined, "Taoyuan International Airport Terminal 2"),
    ],
    meals: meals({ breakfast: "飛機上" }),
    weatherLocationIds: [],
    status: "confirmed",
    sourceReference: SOURCE,
    lastReviewedAt: LAST_REVIEWED_AT,
  },
];

export const backupPlans = [
  "藍山一日遊：Katoomba、Scenic World、藍山纜車、Echo Point 三姊妹岩、Scenic Walkway、Leura（Lily's Pad Cafe、The Yellow Deli、Josophan's）",
  "塔龍加動物園",
  "雪梨月神公園",
  "鸚鵡島",
  "Sydney By Kayak 划獨木舟",
  "Birkenhead Point Outlet",
  "Werri Beach",
] as const;

export const middenMenu = {
  voucher: [
    { name: "脆皮尖吻鱸", english: "Crispy Skin Humpty Doo Barramundi", detail: "防風草泥・沙漠萊姆醬汁", price: "單點 $45" },
    { name: "檸檬香桃木放牧雞胸", english: "Lemon Myrtle Free Range Chicken Breast", detail: "", price: "單點 $42" },
    { name: "炭烤花椰菜（素）", english: "Wildfire Roasted Cauliflower", detail: "叢林番茄醬・海濱多肉植物", price: "單點 $36" },
  ],
  alaCarte: [
    { name: "叢林麵包", english: "Damper", detail: "原生香草・Geraldton wax 煙燻奶油", price: "$9" },
    { name: "雪梨岩蠔", english: "Sydney Rock Oysters", detail: "手指萊姆", price: "$7.5／顆" },
    { name: "原住民拼盤", english: "Indigenous Australian Grazing Plate", detail: "煙燻袋鼠、鴯鶓、坦都里鱷魚、NSW 起司", price: "$44" },
    { name: "袋鼠生火腿", english: "Kangaroo Prosciutto", detail: "濱藜", price: "$31" },
    { name: "旭蟹塔", english: "Spanner Crab Tart", detail: "lemon aspen 美乃滋", price: "$35" },
    { name: "金合歡籽袋鼠菲力", english: "Wattle Seed Rubbed Kangaroo Fillet", detail: "叢林蜂蜜紅蘿蔔・胡椒莓醬汁", price: "$49" },
    { name: "河薄荷濱藜羊排", english: "Rivermint & Saltbush Crusted Lamb Rack", detail: "", price: "$52" },
    { name: "原住民沙拉", english: "Indigenous Fattoush", detail: "riberries、檸檬香桃木油醋", price: "$18" },
    { name: "叢林帕芙洛娃", english: "Mark Olive's Bush Pavlova", detail: "原生水果醬・金合歡籽奶油", price: "$25" },
    { name: "金合歡籽提拉米蘇", english: "Wattle Seed Tiramisu", detail: "strawberry gum 馬斯卡彭", price: "$25" },
    { name: "開心果河薄荷塔", english: "Pistacchio Rivermint Flan", detail: "Davidson's plum 白巧克力", price: "$26" },
  ],
  sets: "Pre-theatre 套餐：2 道 $95／3 道 $115（含 house wine 1 杯、共享沙拉、水）",
  source: "Midden 官網與雪梨歌劇院官網（2026/11/24 查），菜單依季節調整，價格為澳幣。",
} as const;

export default itinerary;
