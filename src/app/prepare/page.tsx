import type { Metadata } from "next";

import { ScenicPageShell } from "@/components/site/ScenicPageShell";
import {
  PackingChecklist,
  type PackingChecklistGroup,
} from "@/components/trip/PackingChecklist";
import { Footprints, HeartHandshake, Ship, Waves } from "lucide-react";

export const metadata: Metadata = {
  title: "行前準備",
  description:
    "雪梨 12 月夏季旅行的證件、票券、防曬、衣物、電源與裝置本機行李清單。",
};

const packingGroups = [
  {
    id: "documents",
    title: "證件與票券",
    description: "正本放隨身包，票券與訂房確認先存成離線版本。",
    items: [
      { id: "passport", label: "護照正本", note: "確認效期，正本與影本分開收納。" },
      { id: "eta", label: "澳洲電子簽證（ETA）核准紀錄", note: "出發前再確認兩人都已核准。" },
      { id: "flight", label: "CI51／CI52 電子機票", note: "去程 12/16 23:50 桃園 T2，回程 12/21 22:10 雪梨 T1。" },
      { id: "kkday", label: "KKday 雪梨 3 景點通票電子憑證", note: "固定日 12/18，手機出示。" },
      { id: "opera", label: "歌劇院 Tour and Dine 票券", note: "活動前 3 天會寄來，確認集合點。" },
      { id: "hotel", label: "Ace Hotel 訂房確認", note: "住宿費入住時付。" },
      { id: "insurance", label: "旅遊保險文件", note: "保單與緊急協助電話一起存一份。" },
      { id: "cards", label: "兩張可感應付款的信用卡", note: "雪梨火車、公車、輕軌可直接刷感應卡，但一張卡只能付一個人。" },
    ],
  },
  {
    id: "clothing",
    title: "夏季衣物",
    description: "12 月雪梨平均高溫約 25°C、低溫約 18°C，白天曬、晚上港邊有風。",
    items: [
      { id: "light-tops", label: "透氣短袖與薄長袖", note: "薄長袖可防曬，也能應付室內冷氣。" },
      { id: "light-jacket", label: "防風薄外套", note: "傍晚遊船與看夜景時用得到。" },
      { id: "walking-shoes", label: "已穿習慣的好走鞋", note: "每天步行量大，海岸步道與歌劇院導覽都要走階梯。" },
      { id: "hat", label: "寬邊帽與太陽眼鏡", note: "紫外線極強，戶外行程必備。" },
      { id: "swimwear", label: "泳衣（若想下水）", note: "邦代海灘請在紅黃旗之間下水。" },
      { id: "dinner-outfit", label: "一套稍微體面的休閒服", note: "歌劇院晚餐與遊船時穿。" },
    ],
  },
  {
    id: "health",
    title: "防曬與身體照顧",
    description: "藥品需求因人而異；處方藥與用藥問題請先詢問醫師或藥師。",
    items: [
      { id: "sunscreen", label: "SPF50+ 防曬乳", note: "UV 指數 3 以上就要防曬，10:00 至 16:00 最強。" },
      { id: "regular-medicine", label: "足量常備藥與處方藥", note: "保留原包裝並放隨身行李。" },
      { id: "medicine-list", label: "藥名、劑量與過敏資訊清單", note: "紙本與手機各留一份。" },
      { id: "water-bottle", label: "可重複使用的水瓶", note: "澳洲自來水可以生飲，市區有公共飲水機。" },
      { id: "first-aid", label: "小型護理包", note: "OK 繃、足部用品等個人常用物品。" },
    ],
  },
  {
    id: "power-tech",
    title: "電源與手機",
    description: "所有設備在家先試裝一次。",
    items: [
      { id: "power-adapter", label: "八字型扁腳（Type I）轉接頭", note: "澳洲電壓 230V，確認設備支援寬電壓。" },
      { id: "chargers", label: "手機與相機充電線", note: "收在同一個有標示的小袋中。" },
      { id: "power-bank", label: "行動電源", note: "鋰電池不得托運，依航空公司規定放隨身行李。" },
      { id: "connectivity", label: "漫遊或 eSIM 上網方案", note: "出發前啟用並記下設定方式。" },
      { id: "offline-files", label: "離線地圖與重要文件", note: "先下載，再切換飛航模式測試能否開啟。" },
    ],
  },
  {
    id: "shopping",
    title: "購物與退稅",
    description: "想辦退稅（TRS）的商品，最後一天要一起帶到機場。",
    items: [
      { id: "tax-invoices", label: "保留英文正本稅務發票", note: "同一店家累計滿 AUD 300 才能退；單張 AUD 1,000 以上的發票要印上護照姓名。" },
      { id: "trs-goods", label: "退稅商品放隨身行李", note: "出境後在機場 TRS 櫃台辦理，最晚在起飛前 30 分鐘。" },
      { id: "space", label: "行李預留伴手禮空間", note: "UGG、T2 茶葉、巧克力都在購物清單上。" },
    ],
  },
] satisfies readonly PackingChecklistGroup[];

const scenarioAdvice = [
  {
    title: "港灣與遊船",
    icon: Ship,
    points: ["傍晚港邊風大，遊船前先加一件薄外套。", "12 月日落約 20:00，看夕陽的位置建議提早到。", "歌劇院導覽約 300 階，大於 A4 的包包要寄放 Bag Drop。"],
  },
  {
    title: "海灘與海岸步道",
    icon: Waves,
    points: ["下水請在紅黃旗之間，那是救生員看守的區域。", "海岸步道部分路段有陡階，依體力折返就好。", "帽子、防曬、水一樣都不能少。"],
  },
  {
    title: "城市步行與交通",
    icon: Footprints,
    points: ["火車、公車、輕軌上下車都要感應（tap on／off）。", "一張卡只能付一個人，媽媽和我各用一張卡或一支手機。", "機場站另收車站使用費，刷卡時會自動扣。"],
  },
] as const;

export default function PreparePage() {
  return (
    <ScenicPageShell background="prepare">
      <header className="page-hero">
        <div className="site-container py-16 sm:py-20 lg:py-24">
          <p className="eyebrow">Travel preparation</p>
          <h1 className="display-title mt-4">行前準備</h1>
          <p className="lede mt-6 max-w-3xl">
            把證件、票券、防曬、衣物與電源一次整理好。每一項都能在這台裝置上勾選，慢慢準備就好。
          </p>
          <p className="mt-5 max-w-3xl text-sm leading-6 text-[var(--stone-500)]">
            本頁為 12 月雪梨的一般行前建議，不是行程當日的精準天氣預報；出發前請再查看近期天氣。
          </p>
        </div>
      </header>

      <div className="site-container space-y-16 py-14 sm:space-y-20 sm:py-20">
        <PackingChecklist groups={packingGroups} />

        <section aria-labelledby="scenario-title">
          <p className="eyebrow">依場景放進隨身包</p>
          <h2 id="scenario-title" className="section-title mt-3">
            三種旅程情境
          </h2>
          <div className="mt-8 grid gap-6 lg:grid-cols-3">
            {scenarioAdvice.map(({ title, icon: Icon, points }) => (
              <article key={title} className="surface-card p-6 sm:p-7">
                <span className="grid h-12 w-12 place-items-center rounded-full bg-[var(--mist-100)] text-[var(--pine-700)]">
                  <Icon aria-hidden="true" className="h-6 w-6" />
                </span>
                <h3 className="mt-5 font-serif text-2xl font-semibold text-[var(--pine-950)]">{title}</h3>
                <ul className="mt-4 space-y-3 text-base leading-7 text-[var(--stone-700)]">
                  {points.map((point) => (
                    <li key={point} className="flex gap-3">
                      <span aria-hidden="true" className="mt-3 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--brass-500)]" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <aside
          aria-labelledby="mother-reminder-title"
          className="overflow-hidden rounded-[var(--radius-card)] border border-[var(--brass-400)]/60 bg-[var(--pine-900)] p-7 text-[var(--snow)] shadow-[var(--shadow-soft)] sm:p-10 lg:p-12"
        >
          <div className="grid gap-8 lg:grid-cols-[0.65fr_1.35fr] lg:items-start">
            <div>
              <HeartHandshake aria-hidden="true" className="h-10 w-10 text-[var(--brass-300)]" />
              <p className="mt-5 text-sm font-semibold uppercase tracking-[0.2em] text-[var(--brass-300)]">Gentle reminder</p>
              <h2 id="mother-reminder-title" className="mt-3 font-serif text-4xl font-semibold sm:text-5xl">
                給媽媽的小提醒
              </h2>
            </div>
            <ul className="grid gap-4 text-xl leading-8 sm:text-2xl sm:leading-9">
              <li>鞋子先穿過。不要帶全新的鞋出門。</li>
              <li>藥、護照、手機放隨身包。不要托運。</li>
              <li>太陽很大，帽子、防曬每天都要帶。</li>
              <li>覺得累，就坐下休息。旅程不用趕。</li>
              <li>每天出門前，摸一摸：手機、房卡、交通卡。</li>
              <li>想喝水就喝，雪梨的自來水可以生飲。</li>
            </ul>
          </div>
        </aside>
      </div>
    </ScenicPageShell>
  );
}
