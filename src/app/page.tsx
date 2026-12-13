import { ArrowRight, Compass, MapPin } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { RouteLine } from "@/components/site/RouteLine";
import { StatusBadge } from "@/components/site/StatusBadge";
import { TripModeBanner } from "@/components/trip/TripModeBanner";
import { destinations } from "@/data/destinations";
import { imageById } from "@/data/images";
import { itinerary } from "@/data/itinerary";
import { trip } from "@/data/trip";
import { formatTripDate } from "@/lib/dates";
import { assetPath } from "@/lib/paths";

const routeStops = [
  { day: 0, days: "12/16 · Day 0", area: "台北", place: "桃園出發", note: "CI51 夜班機直飛" },
  { day: 1, days: "12/17 · Day 1", area: "CBD · 岩石區", place: "古典拱廊與港灣", note: "QVB、天文台山、Opera Bar 夕陽" },
  { day: 2, days: "12/18 · Day 2", area: "達令港", place: "水族館與雪梨塔", note: "3 景點通票一日串起" },
  { day: 3, days: "12/19 · Day 3", area: "環形碼頭", place: "歌劇院一日", note: "魚市場、中文導覽、黃昏遊船" },
  { day: 4, days: "12/20 · Day 4", area: "Bondi · 博物館區", place: "海灘與美術館", note: "海岸步道、週日市集" },
  { day: 5, days: "12/21 · Day 5", area: "雪梨大學 · Newtown", place: "校園與伴手禮", note: "CI52 晚班機回台" },
] as const;

const highlightPlan = [
  { day: 3, name: "16:00–17:00 歌劇院 1 小時中文導覽", kicker: "Opera House" },
  { day: 3, name: "17:05 Midden by Mark Olive 晚餐", kicker: "First Nations dining" },
  { day: 2, name: "WILD LIFE 雪梨動物園", kicker: "Australian wildlife" },
  { day: 4, name: "Bondi Icebergs Pool 拍照", kicker: "Ocean pool" },
] as const;

const highlights = highlightPlan.flatMap((highlight) => {
  const day = itinerary.find((candidate) => candidate.day === highlight.day);
  const activity = day?.activities.find((candidate) => candidate.name === highlight.name);
  return activity && day ? [{ ...highlight, activity }] : [];
});

const heroImage = imageById("opera-house-hero");
const harbourImage = imageById("view-from-opera-house");
const bondiImage = imageById("bondi");
const harbour = destinations.find((destination) => destination.id === "circular-quay-rocks");
const bondi = destinations.find((destination) => destination.id === "bondi");

const startDate = formatTripDate(trip.startDate, { year: "numeric", month: "long", day: "numeric" });
const endDate = formatTripDate(trip.endDate, { month: "long", day: "numeric" });

export default function HomePage() {
  return (
    <main>
      <section className="home-hero" aria-labelledby="home-title">
        <Image
          className="home-hero__image"
          src={assetPath(heroImage.src)}
          alt={heroImage.alt}
          fill
          priority
          sizes="100vw"
        />
        <div className="home-hero__veil" aria-hidden />

        <div className="site-container home-hero__inner">
          <div className="home-hero__copy">
            <p className="home-hero__eyebrow">Sydney with Mom · December 2026</p>
            <h1 id="home-title" className="home-hero__title">
              {trip.title}
            </h1>
            <p className="home-hero__lede">
              在南半球的夏天，從維多利亞時期的拱廊走到港灣，看歌劇院的夕陽、邦代的浪花，一冊為我和媽媽整理的雪梨旅行手記。
            </p>

            <dl className="home-hero__facts" aria-label="旅行基本資料">
              <div>
                <dt>日期</dt>
                <dd>
                  <time dateTime={trip.startDate}>{startDate}</time>
                  <span aria-hidden> — </span>
                  <time dateTime={trip.endDate}>{endDate}</time>
                </dd>
              </div>
              <div>
                <dt>旅程</dt>
                <dd>雪梨 5 天 · 含去回航班</dd>
              </div>
              <div>
                <dt>同行</dt>
                <dd>我和媽媽</dd>
              </div>
            </dl>

            <p className="home-hero__countries">澳洲 · 雪梨</p>

            <div className="home-hero__actions">
              <Link className="home-button-light" href="/itinerary">
                查看每日行程
                <ArrowRight className="size-4" aria-hidden />
              </Link>
              <Link className="home-button-outline" href="/destinations">
                雪梨分區導覽
                <Compass className="size-4" aria-hidden />
              </Link>
            </div>
          </div>

          <div className="home-hero__mode">
            <TripModeBanner trip={trip} itinerary={itinerary} destinations={destinations} />
          </div>
        </div>

        <a className="home-hero__scroll" href="#route">
          沿著旅程向下
          <span aria-hidden>↓</span>
        </a>
      </section>

      <section id="route" className="home-section" aria-labelledby="route-title">
        <div className="site-container">
          <header className="home-section__header">
            <div>
              <p className="eyebrow">Route · 12/16 — 12/22</p>
              <h2 id="route-title" className="section-title">
                五天雪梨，一天一個港灣表情
              </h2>
            </div>
            <p className="home-section__intro">
              行程依我們的行程表整理；點選節點可直接前往對應的 Day。
            </p>
          </header>

          <div className="surface-card home-route-card">
            <RouteLine stops={routeStops.length} />
            <ol className="home-route-list">
              {routeStops.map((stop, index) => (
                <li key={stop.day}>
                  <Link
                    className="home-route-stop"
                    href={`/itinerary#day-${stop.day}`}
                    aria-label={`${stop.days} ${stop.area} ${stop.place}：${stop.note}`}
                  >
                    <span className="home-route-stop__index">{String(index + 1).padStart(2, "0")}</span>
                    <span className="home-route-stop__country">
                      {stop.area} · {stop.days}
                    </span>
                    <strong>{stop.place}</strong>
                    <span className="home-route-stop__note">{stop.note}</span>
                    <span className="home-route-stop__link">
                      前往行程
                      <ArrowRight className="size-3.5" aria-hidden />
                    </span>
                  </Link>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="home-section home-section--mist" aria-labelledby="highlights-title">
        <div className="site-container">
          <header className="home-section__header">
            <div>
              <p className="eyebrow">Highlights</p>
              <h2 id="highlights-title" className="section-title">
                這趟最期待的四個片段
              </h2>
            </div>
            <p className="home-section__intro">
              場館開放時間與集合地點，出發前仍以票券與官方公告為準。
            </p>
          </header>

          <ol className="home-highlight-grid">
            {highlights.map((highlight) => (
              <li className="surface-card home-highlight" key={highlight.name}>
                <div className="home-highlight__topline">
                  <span>{highlight.kicker}</span>
                  <StatusBadge status={highlight.activity.status} />
                </div>
                <p className="home-highlight__day">Day {highlight.day}</p>
                <h3>{highlight.activity.name}</h3>
                <p>{highlight.activity.description}</p>
                <Link href={`/itinerary#day-${highlight.day}`}>
                  閱讀 Day {highlight.day}
                  <ArrowRight className="size-4" aria-hidden />
                </Link>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="home-journal" aria-labelledby="journal-title">
        <div className="site-container">
          <header className="home-journal__heading">
            <p className="eyebrow">An editorial journey</p>
            <h2 id="journal-title" className="section-title">
              從港灣的帆，走到太平洋的浪
            </h2>
            <p className="lede">
              每一區都以行程日、地圖與背景故事相互連結，出發前就能和媽媽一起想像每天會看到的風景。
            </p>
          </header>

          {harbour ? (
            <article className="home-story">
              <figure className="home-story__figure">
                <Image
                  className="home-story__image"
                  src={assetPath(harbourImage.src)}
                  alt={harbourImage.alt}
                  width={harbourImage.width}
                  height={harbourImage.height}
                  sizes="(min-width: 64rem) 55vw, 100vw"
                />
                <figcaption>環形碼頭 · 雪梨歌劇院</figcaption>
              </figure>
              <div className="home-story__copy">
                <p className="home-story__number">01 · Harbour</p>
                <h3>白色風帆與鋼拱大橋，雪梨的第一印象</h3>
                <p>{harbour.introduction}</p>
                <div className="home-story__links">
                  <Link href="/itinerary#day-3">
                    查看 Day 3
                    <ArrowRight className="size-4" aria-hidden />
                  </Link>
                  <a href={harbour.mapsUrl} target="_blank" rel="noopener noreferrer">
                    <MapPin className="size-4" aria-hidden />
                    Google Maps
                  </a>
                </div>
              </div>
            </article>
          ) : null}

          {bondi ? (
            <article className="home-story home-story--reverse">
              <figure className="home-story__figure">
                <Image
                  className="home-story__image"
                  src={assetPath(bondiImage.src)}
                  alt={bondiImage.alt}
                  width={bondiImage.width}
                  height={bondiImage.height}
                  sizes="(min-width: 64rem) 55vw, 100vw"
                />
                <figcaption>邦代海灘 · Icebergs</figcaption>
              </figure>
              <div className="home-story__copy">
                <p className="home-story__number">02 · Ocean</p>
                <h3>沿著懸崖步道，走進雪梨的夏日海岸</h3>
                <p>{bondi.introduction}</p>
                <div className="home-story__links">
                  <Link href="/itinerary#day-4">
                    查看 Day 4
                    <ArrowRight className="size-4" aria-hidden />
                  </Link>
                  <a href={bondi.mapsUrl} target="_blank" rel="noopener noreferrer">
                    <MapPin className="size-4" aria-hidden />
                    Google Maps
                  </a>
                </div>
              </div>
            </article>
          ) : null}
        </div>
      </section>

      <section className="home-closing" aria-labelledby="closing-title">
        <div className="site-container home-closing__inner">
          <p className="home-closing__eyebrow">5 days · Sydney · mom and me</p>
          <h2 id="closing-title">慢慢走，把雪梨的夏天帶回家。</h2>
          <p>
            從 12/16 晚上出發到 12/22 清晨回到桃園，逐日查看交通、餐廳、住宿、地圖與雪梨即時天氣。
          </p>
          <Link className="home-button-light" href="/itinerary">
            開始閱讀完整行程
            <ArrowRight className="size-4" aria-hidden />
          </Link>
        </div>
      </section>
      <style>{`
        .home-hero {
          position: relative;
          isolation: isolate;
          display: grid;
          min-height: calc(100svh - var(--header-height));
          align-items: end;
          overflow: hidden;
          background: var(--pine-950);
          color: var(--snow);
        }

        .home-hero__image {
          z-index: -3;
          object-fit: cover;
          object-position: center 48%;
          animation: home-hero-settle 9s cubic-bezier(0.22, 1, 0.36, 1) both;
        }

        .home-hero__veil {
          position: absolute;
          z-index: -2;
          inset: 0;
          background:
            linear-gradient(90deg, rgba(5, 20, 17, 0.9) 0%, rgba(5, 20, 17, 0.58) 49%, rgba(5, 20, 17, 0.24) 100%),
            linear-gradient(0deg, rgba(5, 20, 17, 0.76) 0%, transparent 52%);
        }

        .home-hero__inner {
          display: grid;
          gap: 2rem;
          align-items: end;
          padding-block: clamp(4rem, 9vw, 7.5rem) clamp(6.5rem, 9vw, 8rem);
        }

        .home-hero__copy {
          max-width: 52rem;
        }

        .home-hero__copy > * {
          animation: home-fade-up 700ms cubic-bezier(0.22, 1, 0.36, 1) both;
        }

        .home-hero__copy > :nth-child(2) { animation-delay: 100ms; }
        .home-hero__copy > :nth-child(3) { animation-delay: 180ms; }
        .home-hero__copy > :nth-child(4) { animation-delay: 260ms; }
        .home-hero__copy > :nth-child(5) { animation-delay: 320ms; }
        .home-hero__copy > :nth-child(6) { animation-delay: 380ms; }

        .home-hero__eyebrow,
        .home-closing__eyebrow {
          color: var(--brass-300);
          font-size: 0.72rem;
          font-weight: 800;
          letter-spacing: 0.18em;
          text-transform: uppercase;
        }

        .home-hero__title {
          max-width: 11ch;
          margin-top: 1rem;
          font-family: var(--font-display);
          font-size: clamp(3rem, 8.5vw, 7.2rem);
          font-weight: 500;
          letter-spacing: -0.05em;
          line-height: 0.93;
          text-shadow: 0 0.2rem 2rem rgba(0, 0, 0, 0.2);
        }

        .home-hero__lede {
          max-width: 43rem;
          margin-top: 1.35rem;
          color: rgba(248, 247, 242, 0.9);
          font-size: clamp(1rem, 1.7vw, 1.2rem);
          line-height: 1.8;
        }

        .home-hero__facts {
          display: flex;
          flex-wrap: wrap;
          gap: 0.8rem 2.5rem;
          margin-top: 1.75rem;
        }

        .home-hero__facts div {
          display: grid;
          gap: 0.15rem;
        }

        .home-hero__facts dt {
          color: var(--brass-300);
          font-size: 0.67rem;
          font-weight: 800;
          letter-spacing: 0.14em;
          text-transform: uppercase;
        }

        .home-hero__facts dd {
          font-size: 0.92rem;
          font-weight: 650;
        }

        .home-hero__countries {
          margin-top: 1rem;
          color: rgba(248, 247, 242, 0.75);
          font-size: 0.78rem;
          font-weight: 700;
          letter-spacing: 0.12em;
        }

        .home-hero__actions,
        .home-story__links {
          display: flex;
          flex-wrap: wrap;
          gap: 0.75rem;
          margin-top: 1.75rem;
        }

        .home-button-light,
        .home-button-outline {
          display: inline-flex;
          min-height: 3rem;
          align-items: center;
          justify-content: center;
          gap: 0.55rem;
          padding: 0.75rem 1.25rem;
          border: 1px solid var(--snow);
          border-radius: 999px;
          font-size: 0.9rem;
          font-weight: 800;
          text-decoration: none;
          transition: transform var(--transition-standard), background-color var(--transition-standard), color var(--transition-standard);
        }

        .home-button-light {
          background: var(--snow);
          color: var(--pine-950);
        }

        .home-button-outline {
          background: rgba(11, 37, 32, 0.18);
          color: var(--snow);
        }

        .home-button-light:hover,
        .home-button-outline:hover {
          transform: translateY(-2px);
        }

        .home-button-outline:hover {
          background: rgba(248, 247, 242, 0.12);
        }

        .home-hero__mode {
          width: min(100%, 28rem);
        }

        .home-hero__scroll {
          position: absolute;
          right: 1.25rem;
          bottom: 1.25rem;
          display: none;
          align-items: center;
          gap: 0.7rem;
          color: rgba(248, 247, 242, 0.75);
          font-size: 0.7rem;
          font-weight: 750;
          letter-spacing: 0.12em;
          text-decoration: none;
          text-transform: uppercase;
          writing-mode: vertical-rl;
        }

        .home-section {
          padding-block: clamp(4.5rem, 10vw, 8rem);
        }

        .home-section--mist {
          background: var(--mist-100);
        }

        .home-section__header {
          display: grid;
          gap: 1.5rem;
          align-items: end;
          margin-bottom: clamp(2.25rem, 5vw, 4rem);
        }

        .home-section__header .section-title {
          max-width: 15ch;
          margin-top: 0.8rem;
        }

        .home-section__intro {
          max-width: 34rem;
          color: var(--stone-700);
          line-height: 1.8;
        }

        .home-route-card {
          padding: clamp(1.25rem, 3vw, 2.5rem);
          overflow: hidden;
        }

        .home-route-list {
          display: grid;
          gap: 0.75rem;
          margin: 1rem 0 0;
          padding: 0;
          list-style: none;
        }

        .home-route-stop {
          display: grid;
          min-height: 12rem;
          align-content: start;
          padding: 1.1rem;
          border: 1px solid var(--stone-200);
          border-radius: 1rem;
          background: var(--stone-50);
          text-decoration: none;
          transition: transform var(--transition-standard), border-color var(--transition-standard), background-color var(--transition-standard);
        }

        .home-route-stop:hover {
          transform: translateY(-3px);
          border-color: var(--brass-400);
          background: white;
        }

        .home-route-stop__index {
          color: var(--brass-500);
          font-family: var(--font-display);
          font-size: 1.4rem;
        }

        .home-route-stop__country,
        .home-highlight__day,
        .home-story__number {
          margin-top: 0.5rem;
          color: var(--brass-500);
          font-size: 0.68rem;
          font-weight: 800;
          letter-spacing: 0.13em;
          text-transform: uppercase;
        }

        .home-route-stop strong {
          margin-top: 0.35rem;
          font-family: var(--font-display);
          font-size: 1.35rem;
          line-height: 1.15;
        }

        .home-route-stop__note {
          margin-top: 0.5rem;
          color: var(--stone-500);
          font-size: 0.78rem;
          line-height: 1.5;
        }

        .home-route-stop__link {
          display: inline-flex;
          align-items: center;
          gap: 0.35rem;
          margin-top: auto;
          padding-top: 1rem;
          color: var(--pine-700);
          font-size: 0.76rem;
          font-weight: 800;
        }

        .home-highlight-grid {
          display: grid;
          gap: 1rem;
          margin: 0;
          padding: 0;
          list-style: none;
        }

        .home-highlight {
          display: flex;
          min-height: 19rem;
          flex-direction: column;
          padding: clamp(1.25rem, 3vw, 2rem);
        }

        .home-highlight__topline {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 1rem;
          color: var(--stone-500);
          font-size: 0.67rem;
          font-weight: 750;
          letter-spacing: 0.12em;
          text-transform: uppercase;
        }

        .home-highlight h3 {
          margin-top: 0.7rem;
          font-family: var(--font-display);
          font-size: clamp(1.65rem, 3vw, 2.15rem);
          font-weight: 600;
          line-height: 1.12;
        }

        .home-highlight > p:last-of-type {
          margin-top: 1rem;
          color: var(--stone-700);
          font-size: 0.9rem;
          line-height: 1.75;
        }

        .home-highlight > a {
          display: inline-flex;
          align-items: center;
          gap: 0.45rem;
          width: fit-content;
          margin-top: auto;
          padding-top: 1.25rem;
          color: var(--pine-700);
          font-size: 0.82rem;
          font-weight: 800;
          text-decoration-color: var(--brass-400);
        }

        .home-journal {
          padding-block: clamp(5rem, 11vw, 9rem);
        }

        .home-journal__heading {
          max-width: 52rem;
          margin-bottom: clamp(3rem, 8vw, 6rem);
        }

        .home-journal__heading .section-title {
          margin-top: 0.8rem;
        }

        .home-story {
          display: grid;
          gap: clamp(2rem, 5vw, 5rem);
          align-items: center;
        }

        .home-story + .home-story {
          margin-top: clamp(5rem, 12vw, 10rem);
        }

        .home-story__figure {
          overflow: hidden;
          border-radius: var(--radius-card);
          background: var(--stone-100);
          box-shadow: var(--shadow-soft);
        }

        .home-story__image {
          width: 100%;
          aspect-ratio: 4 / 3;
          object-fit: cover;
          transition: transform 600ms cubic-bezier(0.22, 1, 0.36, 1);
        }

        .home-story__figure:hover .home-story__image {
          transform: scale(1.025);
        }

        .home-story__figure figcaption {
          padding: 0.8rem 1rem;
          color: var(--stone-500);
          font-size: 0.7rem;
          font-weight: 700;
          letter-spacing: 0.08em;
        }

        .home-story__copy h3 {
          margin-top: 0.75rem;
          font-family: var(--font-display);
          font-size: clamp(2rem, 4vw, 3.4rem);
          font-weight: 550;
          letter-spacing: -0.035em;
          line-height: 1.08;
        }

        .home-story__copy > p:last-of-type {
          margin-top: 1.25rem;
          color: var(--stone-700);
          line-height: 1.9;
        }

        .home-story__links a {
          display: inline-flex;
          min-height: 2.75rem;
          align-items: center;
          gap: 0.45rem;
          color: var(--pine-700);
          font-size: 0.85rem;
          font-weight: 800;
          text-decoration-color: var(--brass-400);
        }

        .home-closing {
          position: relative;
          overflow: hidden;
          padding-block: clamp(5rem, 10vw, 8rem);
          background: var(--pine-900);
          color: var(--snow);
        }

        .home-closing::after {
          position: absolute;
          right: -8rem;
          bottom: -13rem;
          width: 28rem;
          aspect-ratio: 1;
          border: 1px solid rgba(209, 180, 123, 0.18);
          border-radius: 50%;
          content: "";
        }

        .home-closing__inner {
          position: relative;
          z-index: 1;
        }

        .home-closing h2 {
          max-width: 15ch;
          margin-top: 0.8rem;
          font-family: var(--font-display);
          font-size: clamp(2.4rem, 6vw, 5.25rem);
          font-weight: 500;
          letter-spacing: -0.04em;
          line-height: 1.02;
        }

        .home-closing p:not(.home-closing__eyebrow) {
          max-width: 42rem;
          margin-top: 1.25rem;
          color: var(--mist-100);
        }

        .home-closing .home-button-light {
          margin-top: 2rem;
        }

        @keyframes home-hero-settle {
          from { transform: scale(1.065) translate3d(0, -0.4%, 0); }
          to { transform: scale(1.01) translate3d(0, 0, 0); }
        }

        @keyframes home-fade-up {
          from { opacity: 0; transform: translate3d(0, 1rem, 0); }
          to { opacity: 1; transform: translate3d(0, 0, 0); }
        }

        @media (min-width: 42rem) {
          .home-route-list {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }

          .home-highlight-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
        }

        @media (min-width: 64rem) {
          .home-hero__inner {
            grid-template-columns: minmax(0, 1.4fr) minmax(20rem, 0.6fr);
          }

          .home-hero__mode {
            justify-self: end;
          }

          .home-hero__scroll {
            display: flex;
          }

          .home-section__header {
            grid-template-columns: minmax(0, 1fr) minmax(22rem, 0.55fr);
          }

          .home-route-list {
            grid-template-columns: repeat(6, minmax(0, 1fr));
          }

          .home-highlight-grid {
            grid-template-columns: repeat(4, minmax(0, 1fr));
          }

          .home-story {
            grid-template-columns: minmax(0, 1.25fr) minmax(18rem, 0.75fr);
          }

          .home-story--reverse {
            grid-template-columns: minmax(18rem, 0.75fr) minmax(0, 1.25fr);
          }

          .home-story--reverse .home-story__figure {
            grid-column: 2;
          }

          .home-story--reverse .home-story__copy {
            grid-row: 1;
            grid-column: 1;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .home-hero__image,
          .home-hero__copy > * {
            animation: none;
          }

          .home-story__image,
          .home-story__figure:hover .home-story__image,
          .home-button-light:hover,
          .home-button-outline:hover,
          .home-route-stop:hover {
            transform: none;
          }
        }
      `}</style>
    </main>
  );
}
