import type { Metadata } from "next";

import { ScenicPageShell } from "@/components/site/ScenicPageShell";
import { EmergencyContactCard } from "@/components/trip/EmergencyContactCard";
import { StatusBadge } from "@/components/site/StatusBadge";
import { imageCredits } from "@/data/images";
import { trip } from "@/data/trip";
import { getTripTimeZoneOffset } from "@/lib/timezones";
import {
  BookOpenCheck,
  Camera,
  CloudSun,
  ExternalLink,
  Globe2,
} from "lucide-react";

export const metadata: Metadata = {
  title: "實用資訊",
  description:
    "雪梨 5 日旅程的航班、住宿、已訂票券、時差、交通、電源、小費、退稅與資料來源。",
};

const tripFacts = [
  { label: "去程", value: "12/16（三）CI51｜桃園 T2 23:50 → 雪梨 T1 12:15（+1）" },
  { label: "回程", value: "12/21（一）CI52｜雪梨 T1 22:10 → 桃園 T2 04:20（+1）" },
  { label: "住宿", value: "Ace Hotel Sydney｜47 Wentworth Ave, Surry Hills｜15:00 後入住，12/17 起 4 晚" },
  { label: "取消政策", value: "訂房可免費取消至 12/15 23:59" },
  { label: "已訂票券", value: "12/18 KKday 雪梨 3 景點通票；12/19 歌劇院 Tour and Dine 16:00" },
  { label: "待確認", value: "12/19 晚上港灣遊船尚未預訂" },
] as const;

const localBasics = [
  { label: "貨幣", value: "AUD 澳幣。多數商店、交通都能刷感應卡或手機。" },
  { label: "交通", value: "火車、公車、輕軌、渡輪上下車都要感應；一張卡只付一個人。2026 年每日上限：週一至週四 AUD 19.30，週五至週日 AUD 9.65。機場站另收車站使用費。" },
  { label: "電源", value: "230V，八字型扁腳（Type I）插座。" },
  { label: "小費", value: "非必要；高級餐廳服務好時給約 10% 即可。" },
  { label: "飲水", value: "自來水可以生飲，帶水瓶隨時補水。" },
  { label: "海灘", value: "只在紅黃旗之間下水，那是救生員看守的區域。" },
  { label: "日照", value: "12 月平均高溫約 25°C、低溫約 18°C，日落約 20:00。UV 3 以上就要防曬。" },
  { label: "退稅 TRS", value: "同一 ABN 商家 60 天內累計滿 AUD 300（含 GST），憑英文稅務發票，在機場 TRS 櫃台辦理，最晚起飛前 30 分鐘，商品要隨身帶著。" },
] as const;

const statusDefinitions = [
  {
    status: "confirmed" as const,
    title: "已確認",
    description: "已訂好或依行程表核對過的安排；實際以票券與官方公告為準。",
  },
  {
    status: "pending" as const,
    title: "待確認",
    description: "還沒預訂或仍在決定的安排，出發前要再處理。",
  },
  {
    status: "optional" as const,
    title: "彈性安排",
    description: "看體力、天氣與時間決定要不要去，不影響主行程。",
  },
] as const;

const researchSources = [
  { name: "Transport for NSW（交通與 Opal）", url: "https://transportnsw.info/" },
  { name: "Australian Border Force（退稅 TRS）", url: "https://www.abf.gov.au/" },
  { name: "Bureau of Meteorology（氣候平均）", url: "http://www.bom.gov.au/" },
  { name: "Beachsafe（海灘安全）", url: "https://beachsafe.org.au/" },
  { name: "Sydney Fish Market（新魚市場）", url: "https://www.sydneyfishmarket.com.au/" },
] as const;

function formatReviewedDate(date: string) {
  const [year, month, day] = date.split("-").map(Number);
  return `${year} 年 ${month} 月 ${day} 日`;
}

const linkClass =
  "inline-flex min-h-11 items-center gap-2 font-semibold text-[var(--pine-700)] underline decoration-[var(--brass-400)] underline-offset-4";

export default function InfoPage() {
  const sydneyOffset = getTripTimeZoneOffset("Australia/Sydney", trip.startDate, trip.endDate);

  return (
    <ScenicPageShell background="info">
      <header className="page-hero">
        <div className="site-container py-16 sm:py-20 lg:py-24">
          <p className="eyebrow">Practical information</p>
          <h1 className="display-title mt-4">實用資訊</h1>
          <p className="lede mt-6 max-w-3xl">
            集中查看航班、住宿與已訂票券，以及雪梨的交通、電源、小費與退稅須知。
          </p>
          <div className="mt-8 inline-flex flex-wrap items-center gap-3 rounded-full border border-[var(--stone-200)] bg-[var(--snow)] px-5 py-3 text-sm text-[var(--stone-700)]">
            <span className="font-semibold text-[var(--pine-900)]">最後更新日期</span>
            <time dateTime={trip.lastReviewedAt}>{formatReviewedDate(trip.lastReviewedAt)}</time>
            <StatusBadge status={trip.status} />
          </div>
        </div>
      </header>

      <div className="site-container space-y-16 py-14 sm:space-y-20 sm:py-20">
        <section aria-labelledby="trip-facts-title">
          <p className="eyebrow">Trip essentials</p>
          <h2 id="trip-facts-title" className="section-title mt-3">
            航班、住宿與票券
          </h2>
          <dl className="mt-7 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {tripFacts.map(({ label, value }) => (
              <div key={label} className="surface-card p-5">
                <dt className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--brass-500)]">{label}</dt>
                <dd className="mt-3 text-sm font-semibold leading-6 text-[var(--pine-950)]">{value}</dd>
              </div>
            ))}
          </dl>
          <p className="text-muted mt-4 text-sm leading-6">
            訂位代號、訂單編號與付款金額不放在公開網站上，請以手機中的確認信與票券為準。
          </p>
        </section>

        <section aria-labelledby="status-title">
          <h2 id="status-title" className="section-title">
            狀態怎麼看
          </h2>
          <div className="mt-7 grid gap-5 md:grid-cols-3">
            {statusDefinitions.map(({ status, title, description }) => (
              <article key={status} className="surface-card p-6">
                <StatusBadge status={status} />
                <h3 className="mt-4 font-serif text-2xl font-semibold text-[var(--pine-950)]">{title}</h3>
                <p className="text-muted mt-3 leading-7">{description}</p>
              </article>
            ))}
          </div>
        </section>

        <EmergencyContactCard />

        <section aria-labelledby="timezone-title">
          <div className="flex items-center gap-4">
            <span className="grid h-12 w-12 place-items-center rounded-full bg-[var(--mist-100)] text-[var(--pine-700)]">
              <Globe2 aria-hidden="true" className="h-6 w-6" />
            </span>
            <div>
              <p className="eyebrow">Local basics</p>
              <h2 id="timezone-title" className="section-title mt-2">
                當地生活須知
              </h2>
            </div>
          </div>
          <dl className="mt-7 grid gap-4 md:grid-cols-2">
            <div className="surface-card p-5">
              <dt className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--brass-500)]">時差</dt>
              <dd className="mt-3 text-sm font-semibold leading-6 text-[var(--pine-950)]">
                Australia/Sydney（夏令時間 {sydneyOffset.utcOffset}），比台灣快 3 小時。
              </dd>
            </div>
            {localBasics.map(({ label, value }) => (
              <div key={label} className="surface-card p-5">
                <dt className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--brass-500)]">{label}</dt>
                <dd className="mt-3 text-sm font-semibold leading-6 text-[var(--pine-950)]">{value}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section aria-labelledby="sources-title" className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr]">
          <div>
            <p className="eyebrow">Sources & review</p>
            <h2 id="sources-title" className="section-title mt-3">
              資料來源
            </h2>
            <p className="text-muted mt-5 max-w-xl leading-8">
              行程以我們自己的 Google 試算表行程表為主；分區導覽與生活須知參考下列官方與公開資料。費用、營業時間可能變動，出發前請再確認。
            </p>
          </div>
          <div className="space-y-4">
            <article className="surface-card p-6">
              <div className="flex items-start gap-4">
                <BookOpenCheck aria-hidden="true" className="mt-1 h-6 w-6 shrink-0 text-[var(--pine-700)]" />
                <ul className="space-y-1">
                  {researchSources.map(({ name, url }) => (
                    <li key={url}>
                      <a href={url} target="_blank" rel="noopener noreferrer" className={linkClass}>
                        {name}
                        <ExternalLink aria-hidden="true" className="h-4 w-4" />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
            <article className="surface-card p-6">
              <div className="flex items-start gap-4">
                <CloudSun aria-hidden="true" className="mt-1 h-6 w-6 shrink-0 text-[var(--pine-700)]" />
                <div>
                  <h3 className="text-lg font-semibold text-[var(--pine-950)]">天氣資料：Open-Meteo（僅供參考）</h3>
                  <p className="text-muted mt-2 leading-7">只在展開天氣面板後查詢近期預報；超出預報範圍的日期不會顯示假預報。</p>
                  <a href="https://open-meteo.com/" target="_blank" rel="noopener noreferrer" className={`mt-3 ${linkClass}`}>
                    Open-Meteo
                    <ExternalLink aria-hidden="true" className="h-4 w-4" />
                  </a>
                </div>
              </div>
            </article>
          </div>
        </section>

        <section aria-labelledby="image-credits-title">
          <div className="flex items-center gap-4">
            <span className="grid h-12 w-12 place-items-center rounded-full bg-[var(--mist-100)] text-[var(--pine-700)]">
              <Camera aria-hidden="true" className="h-6 w-6" />
            </span>
            <h2 id="image-credits-title" className="section-title">
              圖片來源
            </h2>
          </div>
          <ul className="mt-7 grid gap-3 md:grid-cols-2">
            {imageCredits.map((image) => (
              <li key={image.id} className="surface-card p-5 text-sm leading-6">
                <p className="font-semibold text-[var(--pine-950)]">{image.alt}</p>
                <p className="text-muted mt-1">
                  {image.author}｜{image.licenseOrUsageNote}
                </p>
                <a href={image.sourceUrl} target="_blank" rel="noopener noreferrer" className={linkClass}>
                  Wikimedia Commons
                  <ExternalLink aria-hidden="true" className="h-4 w-4" />
                </a>
              </li>
            ))}
          </ul>
        </section>
      </div>

      <footer className="border-t border-[var(--stone-200)] bg-[var(--pine-950)] text-[var(--snow)]">
        <div className="site-container py-8 text-base leading-7">
          本網站為私人旅行輔助工具；最終行程、航班與票券資訊以確認信、票券與官方公告為準。
        </div>
      </footer>
    </ScenicPageShell>
  );
}
