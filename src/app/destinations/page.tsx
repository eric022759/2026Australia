import type { Metadata } from "next";

import { ScenicPageShell } from "@/components/site/ScenicPageShell";
import { WeatherPanel } from "@/components/weather/WeatherPanel";
import { StatusBadge } from "@/components/site/StatusBadge";
import { destinations } from "@/data/destinations";
import { backupPlans } from "@/data/itinerary";
import type { Destination } from "@/types/trip";
import {
  BookOpenText,
  CalendarDays,
  CloudSun,
  ExternalLink,
  Landmark,
  MapPin,
  Shirt,
  TrainFront,
  Sparkles,
  UtensilsCrossed,
  UsersRound,
} from "lucide-react";

export const metadata: Metadata = {
  title: "雪梨分區導覽",
  description:
    "雪梨 5 日旅程走訪的七個街區：歷史背景、代表景點、餐飲特色、旅行禮儀、交通與近期天氣。",
};

function DetailList({
  title,
  items,
  icon: Icon,
}: {
  title: string;
  items: readonly string[];
  icon: typeof Landmark;
}) {
  return (
    <section>
      <h4 className="flex items-center gap-2 text-base font-semibold text-[var(--pine-950)]">
        <Icon aria-hidden="true" className="h-5 w-5 text-[var(--brass-500)]" />
        {title}
      </h4>
      <ul className="mt-3 space-y-2 text-sm leading-6 text-[var(--stone-700)]">
        {items.map((item) => (
          <li key={item} className="flex gap-2">
            <span aria-hidden="true" className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--brass-500)]" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

function DestinationCard({ destination }: { destination: Destination }) {
  return (
    <article className="surface-card flex min-w-0 flex-col overflow-hidden" id={destination.id}>
      <div className="border-b border-[var(--stone-200)] bg-[var(--stone-50)] p-6 sm:p-8">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="eyebrow">{destination.cityOrRegion}</p>
            <h3 className="mt-2 font-serif text-3xl font-semibold leading-tight text-[var(--pine-950)] sm:text-4xl">
              {destination.name}
            </h3>
          </div>
          <StatusBadge status={destination.status} />
        </div>

        <div className="mt-5 flex flex-wrap gap-x-5 gap-y-3 text-sm font-medium text-[var(--stone-700)]">
          <span className="inline-flex items-center gap-2">
            <CalendarDays aria-hidden="true" className="h-4 w-4 text-[var(--pine-700)]" />
            關聯 Day {destination.relatedDays.join("、")}
          </span>
          <span className="inline-flex items-center gap-2">
            <MapPin aria-hidden="true" className="h-4 w-4 text-[var(--pine-700)]" />
            {destination.timezone}
          </span>
        </div>
      </div>

      <div className="flex flex-1 flex-col p-6 sm:p-8">
        <section>
          <h4 className="flex items-center gap-2 text-base font-semibold text-[var(--pine-950)]">
            <BookOpenText aria-hidden="true" className="h-5 w-5 text-[var(--brass-500)]" />
            街區簡介
          </h4>
          <p className="mt-3 text-base leading-8 text-[var(--stone-700)]">{destination.introduction}</p>
        </section>

        <div className="mt-7 grid gap-7 border-y border-[var(--stone-200)] py-7 sm:grid-cols-2">
          <DetailList title="代表景點" items={destination.highlights} icon={Landmark} />
          <DetailList title="食物與飲品" items={destination.foodAndDrink} icon={UtensilsCrossed} />
          <DetailList title="文化與禮儀" items={destination.cultureAndEtiquette} icon={UsersRound} />
          <DetailList title="12 月穿著提醒" items={destination.clothingAdvice} icon={Shirt} />
          {destination.gettingThere?.length ? (
            <DetailList title="怎麼去" items={destination.gettingThere} icon={TrainFront} />
          ) : null}
        </div>

        <p className="mt-5 text-sm leading-6 text-[var(--stone-500)]">
          穿著內容為一般行前建議，不是行程當日的精準天氣預報。
        </p>

        <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <a
            href={destination.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="button-secondary min-h-11 self-start"
          >
            <MapPin aria-hidden="true" className="h-4 w-4" />
            在 Google Maps 開啟
            <ExternalLink aria-hidden="true" className="h-4 w-4" />
          </a>
          <p className="text-sm text-[var(--stone-500)]">資料查核：{destination.lastReviewedAt}</p>
        </div>

        {destination.sourceUrls?.length ? (
          <p className="mt-4 break-words text-xs leading-5 text-[var(--stone-500)]">
            參考來源：
            {destination.sourceUrls.map((url, index) => (
              <span key={url}>
                {index > 0 ? "、" : ""}
                <a className="underline underline-offset-2" href={url} target="_blank" rel="noopener noreferrer">
                  {new URL(url).hostname.replace(/^www\./, "")}
                </a>
              </span>
            ))}
          </p>
        ) : null}

        <details className="mt-6 rounded-2xl border border-[var(--stone-200)] bg-[var(--mist-100)] p-1">
          <summary className="flex min-h-12 cursor-pointer list-none items-center gap-3 rounded-xl px-4 py-3 font-semibold text-[var(--pine-950)] marker:hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--brass-500)]">
            <CloudSun aria-hidden="true" className="h-5 w-5 text-[var(--pine-700)]" />
            展開近期天氣
            <span className="ml-auto text-sm font-normal text-[var(--stone-500)]">開啟後才載入</span>
          </summary>
          <div className="p-3 sm:p-4">
            <WeatherPanel destination={destination} />
          </div>
        </details>

      </div>
    </article>
  );
}

export default function DestinationsPage() {
  return (
    <ScenicPageShell background="destinations">
      <header className="page-hero">
        <div className="site-container py-16 sm:py-20 lg:py-24">
          <p className="eyebrow">Sydney neighbourhood guide</p>
          <h1 className="display-title mt-4">雪梨分區導覽</h1>
          <p className="lede mt-6 max-w-3xl">
            依照這趟 5 天實際走訪的街區整理：從 1788 年殖民起點的岩石區，到太平洋岸的邦代海灘，每一區的歷史背景、必看景點、餐飲特色與旅行禮儀，一次留在手邊。
          </p>
          <nav aria-label="街區快速導覽" className="mt-8 flex flex-wrap gap-3">
            {destinations.map((destination) => (
              <a key={destination.id} href={`#${destination.id}`} className="button-secondary min-h-11">
                {destination.name}
              </a>
            ))}
          </nav>
        </div>
      </header>

      <div className="site-container space-y-16 py-14 sm:py-20">
        <section aria-labelledby="sydney-overview" className="grid gap-8 border-b border-[var(--stone-200)] pb-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-end">
          <div>
            <p className="eyebrow">New South Wales · Australia</p>
            <h2 id="sydney-overview" className="section-title mt-3">
              認識雪梨
            </h2>
            <p className="mt-3 text-sm font-semibold text-[var(--pine-700)]">行程涵蓋 {destinations.length} 個街區</p>
          </div>
          <div className="space-y-4 text-lg leading-8 text-[var(--stone-700)]">
            <p>
              雪梨是新南威爾斯州首府，城市圍繞著天然深水港傑克森港展開。1788 年英國第一艦隊在 Sydney Cove 登陸，岩石區由此成形；兩百多年後，歌劇院與港灣大橋成為整個澳洲的象徵。
            </p>
            <p>
              12 月正值南半球夏季，雪梨天文台山測站的 12 月平均高溫約 25°C、低溫約 18°C，晚上 8 點才日落，白天很長，非常適合沿港灣與海岸散步；紫外線極強，防曬是每天的必備功課。
            </p>
          </div>
        </section>

        <div className="grid gap-8 xl:grid-cols-2">
          {destinations.map((destination) => (
            <DestinationCard key={destination.id} destination={destination} />
          ))}
        </div>

        <aside className="rounded-[var(--radius-card)] border border-[var(--brass-400)]/50 bg-[var(--mist-100)] p-5 sm:p-6">
          <h2 className="flex items-center gap-2 font-serif text-2xl font-semibold text-[var(--pine-950)]">
            <Sparkles aria-hidden="true" className="h-5 w-5 text-[var(--brass-500)]" />
            若有自由時間：行程表上的備案
          </h2>
          <ul className="mt-3 grid gap-2 text-base leading-7 text-[var(--stone-700)] sm:grid-cols-2">
            {backupPlans.map((plan) => (
              <li key={plan} className="flex gap-2">
                <span aria-hidden="true" className="mt-3 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--brass-500)]" />
                <span>{plan}</span>
              </li>
            ))}
          </ul>
          <p className="mt-3 text-sm leading-6 text-[var(--stone-500)]">
            以上是地圖清單中未排入的備選地點，不是正式行程。
          </p>
        </aside>
      </div>
    </ScenicPageShell>
  );
}
