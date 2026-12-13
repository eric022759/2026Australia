import { mapsSearchUrl } from "@/data/itinerary";
import type { Destination } from "@/types/trip";

const REVIEWED = "2026-12-13";
const TZ = "Australia/Sydney";
const SOURCE = "各景點官方網站、Destination NSW、Transport for NSW 與 Wikipedia（2026/12/13 查核）";

export const destinations: Destination[] = [
  {
    id: "cbd",
    name: "雪梨市中心 CBD",
    country: "澳洲",
    cityOrRegion: "Sydney CBD",
    latitude: -33.8704,
    longitude: 151.2089,
    timezone: TZ,
    mapsQuery: "Sydney CBD",
    mapsUrl: mapsSearchUrl("Queen Victoria Building Sydney"),
    relatedDays: [1, 2, 5],
    introduction:
      "雪梨的商業與購物核心，以 George Street 與 Pitt Street 兩條南北主軸串起。19 世紀淘金熱留下的砂岩建築與玻璃帷幕高樓比鄰而立：維多利亞女王大廈、The Strand Arcade 與 GPO 郵政總局，見證這座城市從殖民港口走向國際都會的百年轉變。",
    highlights: [
      "維多利亞女王大廈 QVB：建築師 George McRae 設計，1898 年完工的羅馬復興式建築，長 190 公尺，原為市場，今日是雪梨最優雅的購物廊。",
      "The Strand Arcade：1892 年落成，雪梨僅存的同類維多利亞式拱廊，三層樓的木造樓梯、鑄鐵欄杆與彩色玻璃屋頂保存完整。",
      "馬丁廣場與 GPO：GPO 由殖民地建築師 James Barnet 主導設計，被譽為新州最佳的維多利亞義大利文藝復興式建築；廣場上有 1927 年的一戰紀念碑。",
      "雪梨市政廳：1889 年完工，正門台階是在地人約見面的地標，就在 QVB 對面。",
      "Sydney Tower Eye：1981 年啟用，總高 309 公尺，觀景台位於 250 公尺高，可環視整座城市與港灣。",
    ],
    foodAndDrink: [
      "QVB 與 Strand Arcade 內有傳統茶室與咖啡館，適合逛街途中坐下休息。",
      "CBD 餐廳選擇多元，從廣東菜 Mr. Wong 到可頌名店 Lune 都在步行範圍內。",
    ],
    cultureAndEtiquette: [
      "澳洲商店不議價；部分商家刷卡會加收手續費，結帳前留意收銀台告示。",
      "Pitt Street Mall 是 Market St 與 King St 之間的行人徒步購物街，週末人潮多，貴重物品貼身收好。",
    ],
    clothingAdvice: [
      "市區以步行為主，穿已經穿習慣的好走鞋；室內商場冷氣較強，帶一件薄外套。",
    ],
    gettingThere: [
      "Town Hall、Wynyard、Martin Place 站都在範圍內，從飯店步行即可到 QVB。",
    ],
    sourceReference: SOURCE,
    sourceUrls: [
      "https://en.wikipedia.org/wiki/Queen_Victoria_Building",
      "https://en.wikipedia.org/wiki/The_Strand_Arcade",
      "https://en.wikipedia.org/wiki/Sydney_Tower",
    ],
    status: "confirmed",
    lastReviewedAt: REVIEWED,
  },
  {
    id: "circular-quay-rocks",
    name: "環形碼頭與岩石區",
    country: "澳洲",
    cityOrRegion: "Circular Quay",
    latitude: -33.8568,
    longitude: 151.2151,
    timezone: TZ,
    mapsQuery: "Circular Quay Sydney",
    mapsUrl: mapsSearchUrl("Circular Quay Sydney"),
    relatedDays: [1, 3],
    introduction:
      "雪梨的門戶，也是城市的起點。環形碼頭位於 Sydney Cove，一側是歌劇院所在的 Bennelong Point，另一側是 1788 年殖民後最早形成的岩石區。這裡集渡輪、火車與輕軌於一處，從歌劇院、港灣大橋到皇家植物園，雪梨最經典的明信片風景都在步行範圍。",
    highlights: [
      "雪梨歌劇院：丹麥建築師 Jørn Utzon 於 1957 年贏得國際競圖，1973 年 10 月 20 日開幕，2007 年列入 UNESCO 世界遺產，每年約 35 萬人參加導覽。",
      "雪梨港灣大橋：1932 年通車，暱稱「衣架」，拱頂距水面 134 公尺，是全球最高的鋼拱橋。",
      "岩石區：原住民 Cadigal 族稱此地 Tallawoladah；1970 年代居民與工會以「綠色禁令」擋下拆除計畫，才保住今日的砂岩老街。",
      "天文台山：1859 年建成的雪梨天文台就在山頂，草坪是欣賞大橋全景的好位置。",
      "皇家植物園與麥奎利夫人座椅：1816 年開園，澳洲最古老的科學機構，免費入園；園區東端 1810 年罪犯手鑿的砂岩長椅，是同時拍下歌劇院與大橋的經典角度。",
    ],
    foodAndDrink: [
      "岩石區有不少百年老酒館與週末市集，環形碼頭沿岸則是面向港灣的景觀餐廳。",
      "歌劇院下方的 Opera Bar 是看夕陽與夜景的熱門地點，傍晚建議提早到。",
    ],
    cultureAndEtiquette: [
      "12 月日落約 20:00，港灣在傍晚最美；岩石區與天文台山坡道、階梯多，陪長輩請放慢腳步。",
      "歌劇院導覽約需爬 300 階，大於 A4 的包包要寄放 Bag Drop。",
    ],
    clothingAdvice: [
      "港邊入夜風大，遊船或看夜景時帶一件防風薄外套。",
    ],
    gettingThere: [
      "火車、渡輪與輕軌都到 Circular Quay。",
    ],
    sourceReference: SOURCE,
    sourceUrls: [
      "https://en.wikipedia.org/wiki/Sydney_Opera_House",
      "https://en.wikipedia.org/wiki/Sydney_Harbour_Bridge",
      "https://en.wikipedia.org/wiki/The_Rocks,_New_South_Wales",
      "https://en.wikipedia.org/wiki/Royal_Botanic_Garden,_Sydney",
    ],
    status: "confirmed",
    lastReviewedAt: REVIEWED,
  },
  {
    id: "darling-harbour",
    name: "達令港與魚市場",
    country: "澳洲",
    cityOrRegion: "Darling Harbour",
    latitude: -33.872,
    longitude: 151.199,
    timezone: TZ,
    mapsQuery: "Darling Harbour Sydney",
    mapsUrl: mapsSearchUrl("Darling Harbour Sydney"),
    relatedDays: [2, 3],
    introduction:
      "達令港原名 Long Cove，北起中國城，沿 Cockle Bay 兩岸延伸到 King Street Wharf 與 Pyrmont，是雪梨最大的行人休閒區。水族館、動物園、海事博物館與餐廳集中在港灣兩側，適合帶長輩慢慢逛上一整天；往西一站輕軌，就是 2026 年初全新開幕的雪梨魚市場。",
    highlights: [
      "SEA LIFE 雪梨水族館：1988 年開館，700 多種、逾 13,000 隻海洋生物，以大堡礁展區和儒艮最受歡迎。",
      "WILD LIFE 雪梨動物園：2006 年開幕，就在水族館隔壁，在市中心就能看到無尾熊與袋鼠。",
      "澳洲國家海事博物館：1991 年開館，可登上奮進號複製船、驅逐艦 HMAS Vampire 與潛艦 HMAS Onslow。",
      "Pyrmont Bridge：1902 年啟用的平旋橋，1981 年起只供行人與單車通行。",
      "雪梨魚市場：新館 2026 年 1 月 19 日在 Blackwattle Bay 開幕（1 Bridge Rd, Glebe），由丹麥 3XN 設計，波浪形屋頂長 200 公尺，40 多家商家，每天 7:00–22:00。",
    ],
    foodAndDrink: [
      "魚市場以雪梨岩蠔、生魚片與現煮海鮮著稱，早上人少、選擇多。",
      "達令港沿岸有海鮮餐廳與啤酒餐廳，週五晚上可順路逛中國城夜市。",
    ],
    cultureAndEtiquette: [
      "魚市場官網表示目前沒有渡輪到新館，請搭 L1 輕軌（Wentworth Park 站步行約 400 公尺）或計程車。",
      "熱門景點最後入場時間通常比閉館早，出發前查看當天時間。",
    ],
    clothingAdvice: [
      "港邊日曬強，戶外散步記得帽子與防曬；館內冷氣強，帶薄外套。",
    ],
    gettingThere: [
      "從市中心步行或搭 L1 輕軌；魚市場最近的輕軌站是 Wentworth Park，也可搭 378、501 號公車。",
    ],
    sourceReference: SOURCE,
    sourceUrls: [
      "https://www.sydneyfishmarket.com.au/plan-your-visit/",
      "https://en.wikipedia.org/wiki/Darling_Harbour",
      "https://en.wikipedia.org/wiki/Australian_National_Maritime_Museum",
    ],
    status: "confirmed",
    lastReviewedAt: REVIEWED,
  },
  {
    id: "hyde-park",
    name: "海德公園與博物館區",
    country: "澳洲",
    cityOrRegion: "Hyde Park",
    latitude: -33.873,
    longitude: 151.212,
    timezone: TZ,
    mapsQuery: "Hyde Park Sydney",
    mapsUrl: mapsSearchUrl("Hyde Park Sydney"),
    relatedDays: [4],
    introduction:
      "海德公園是澳洲最古老的公共公園，無花果樹林蔭大道一路向北連到 The Domain 與皇家植物園。公園周邊聚集了美術館、主教座堂、罪犯軍營與州立圖書館，是一條能讀懂澳洲兩百多年歷史的文化散步路線，而且多數場館免費。",
    highlights: [
      "新南威爾斯美術館：1872 年創立，2022 年 12 月開放由 SANAA 設計的新館 Naala Badu；一般展區免費，每天 10:00–17:00。",
      "聖瑪莉主教座堂：建築師 William Wardell 設計，1866 至 1928 年興建的哥德復興式教堂。",
      "海德公園軍營：1819 年由罪犯出身的建築師 Francis Greenway 設計，是 2010 年列入世界遺產的「澳洲罪犯流放遺址」之一。",
      "新南威爾斯州立圖書館：1869 年設立，Mitchell 翼樓由 Walter Liberty Vernon 設計，1910 年完工。",
    ],
    foodAndDrink: [
      "美術館內附咖啡館與餐廳，逛累了可以直接在館內休息。",
    ],
    cultureAndEtiquette: [
      "進入主教座堂請保持安靜、衣著得體；彌撒進行中避免拍照。",
    ],
    clothingAdvice: [
      "公園以樹蔭為主，但往返場館間仍會曬到太陽，帽子與水不可少。",
    ],
    gettingThere: [
      "St James 與 Museum 站就在公園兩端；從飯店步行即可到達。",
    ],
    sourceReference: SOURCE,
    sourceUrls: [
      "https://www.artgallery.nsw.gov.au/visit/",
      "https://en.wikipedia.org/wiki/Hyde_Park_Barracks,_Sydney",
      "https://en.wikipedia.org/wiki/State_Library_of_New_South_Wales",
    ],
    status: "confirmed",
    lastReviewedAt: REVIEWED,
  },
  {
    id: "bondi",
    name: "邦代海灘",
    country: "澳洲",
    cityOrRegion: "Bondi",
    latitude: -33.891,
    longitude: 151.277,
    timezone: TZ,
    mapsQuery: "Bondi Beach",
    mapsUrl: mapsSearchUrl("Bondi Beach"),
    relatedDays: [4],
    introduction:
      "距市中心東邊約 7 公里，是全澳最多人造訪的海灘，也是電視節目《Bondi Rescue》的拍攝地。金黃沙灘、衝浪客與南端的 Icebergs 海水泳池構成雪梨最具代表性的夏日畫面；沿著懸崖海岸步道往南走，還能一路看到 Tamarama 與 Bronte 的小海灣。",
    highlights: [
      "Bondi Icebergs：1929 年成立的冬泳俱樂部，浪花打進海水泳池的畫面是經典拍照點。",
      "Bondi to Bronte 海岸步道：約 2.5 公里，一般約 1 小時；部分路段有陡階，不適合推車與輪椅。",
      "Bondi Markets：每週日 10:00–16:00 在 Bondi Beach Public School 舉行，有設計師服飾、飾品與古著。",
    ],
    foodAndDrink: [
      "Campbell Parade 一帶咖啡館與早午餐店林立，Totti's 是熱門的義式餐廳。",
    ],
    cultureAndEtiquette: [
      "下水請在紅黃旗之間，那是救生員看守的區域。",
      "紫外線極強，UV 指數 3 以上就要防曬，10:00 至 16:00 是高峰。",
    ],
    clothingAdvice: [
      "SPF50+ 防曬乳、寬邊帽、太陽眼鏡與薄長袖；步道沿途有飲水機與公廁，仍建議自備水。",
    ],
    gettingThere: [
      "333 公車往返市區與邦代海灘。",
    ],
    sourceReference: SOURCE,
    sourceUrls: [
      "https://www.sydney.com/things-to-do/nature-and-parks/walks/bondi-to-coogee-coastal-walk",
      "https://bondimarkets.com.au/bondi-markets",
      "https://beachsafe.org.au/surf-safety/flags-and-signs",
    ],
    status: "confirmed",
    lastReviewedAt: REVIEWED,
  },
  {
    id: "surry-hills-paddington",
    name: "Surry Hills 與 Paddington",
    country: "澳洲",
    cityOrRegion: "Surry Hills",
    latitude: -33.885,
    longitude: 151.212,
    timezone: TZ,
    mapsQuery: "Surry Hills Sydney",
    mapsUrl: mapsSearchUrl("Crown Street Surry Hills"),
    relatedDays: [4, 5],
    introduction:
      "這趟住的 Ace Hotel 就在 Surry Hills 與市中心交界。Surry Hills 以 Crown Street 為軸，是雪梨咖啡與餐廳最密集的街區之一；往東 3 公里的 Paddington 則以維多利亞式連棟屋與 Oxford Street 的設計小店聞名，適合散步、買書與保養品。",
    highlights: [
      "Crown Street：餐廳、酒館與咖啡館一家接一家，也與當地葡萄牙社群淵源深厚。",
      "Paddington 與 Oxford Street：維多利亞式連棟屋街景，Aesop、Berkelouw 書店等小店都在這一帶。",
    ],
    foodAndDrink: [
      "早餐可以在飯店附近解決：Paramount Coffee Project、A.P Bakery、Four Ate Five 都在 Surry Hills。",
    ],
    cultureAndEtiquette: [
      "澳洲咖啡點法與台灣不同：Flat White 是奶泡較薄的拿鐵，Long Black 類似美式但更濃。",
      "帳單不含服務費，小費隨意；服務好的餐廳常見給 10%。",
    ],
    clothingAdvice: [
      "以休閒穿搭為主，晚餐到熱門餐廳也不需正式服裝。",
    ],
    gettingThere: [
      "從飯店步行可到 Crown Street；Paddington 可搭 Oxford Street 方向的公車或叫車。",
    ],
    sourceReference: SOURCE,
    sourceUrls: [
      "https://en.wikipedia.org/wiki/Surry_Hills",
      "https://en.wikipedia.org/wiki/Paddington,_New_South_Wales",
    ],
    status: "confirmed",
    lastReviewedAt: REVIEWED,
  },
  {
    id: "newtown-usyd",
    name: "雪梨大學與 Newtown",
    country: "澳洲",
    cityOrRegion: "Newtown",
    latitude: -33.886,
    longitude: 151.189,
    timezone: TZ,
    mapsQuery: "University of Sydney",
    mapsUrl: mapsSearchUrl("The Quadrangle University of Sydney"),
    relatedDays: [5],
    introduction:
      "雪梨大學 1850 年創校，是澳洲最古老的大學，屬於澳洲的「砂岩大學」，主樓 Quadrangle 是校園的地標。校園南側的 Newtown 則是雪梨最有個性的街區，King Street 與 Enmore Road 合計 600 多間店面，是全澳最長、保存最完整的維多利亞晚期商業街。",
    highlights: [
      "Quadrangle：雪梨大學的砂岩主樓與中庭，是校園最上鏡的角落。",
      "Chau Chak Wing Museum：2020 年由三座校內博物館合併而成，免費入館，平日 10:00–17:00、週末 12:00–16:00。",
      "King Street：被媒體稱為「Eat Street」，多國料理、二手書店與街頭壁畫並存。",
    ],
    foodAndDrink: [
      "Campos Coffee 的 Newtown 店是雪梨精品咖啡的代表之一，附近也有 Black Star Pastry。",
    ],
    cultureAndEtiquette: [
      "大學是上課中的校園，參觀時保持安靜，不要進入教室與管制區域。",
    ],
    clothingAdvice: [
      "校園與 King Street 都要走不少路，好走的鞋最重要。",
    ],
    gettingThere: [
      "搭火車到 Newtown 站，或從市中心搭公車或叫車。",
    ],
    sourceReference: SOURCE,
    sourceUrls: [
      "https://www.sydney.edu.au/museum/",
      "https://en.wikipedia.org/wiki/University_of_Sydney",
      "https://en.wikipedia.org/wiki/Newtown,_New_South_Wales",
    ],
    status: "confirmed",
    lastReviewedAt: REVIEWED,
  },
];

export default destinations;
