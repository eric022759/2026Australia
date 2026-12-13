import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { RouteLine } from "./RouteLine";

const footerLinks = [
  { href: "/itinerary/", label: "每日行程" },
  { href: "/destinations/", label: "雪梨分區導覽" },
  { href: "/prepare/", label: "行前準備" },
  { href: "/info/", label: "旅行資訊" },
] as const;

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="site-container">
        <div className="site-footer__top">
          <div>
            <p className="site-footer__eyebrow">The Rocks · Darling Harbour · Bondi · Newtown</p>
            <p className="site-footer__title">南半球的夏天，慢慢走。</p>
          </div>

          <nav className="site-footer__nav" aria-label="頁尾導覽">
            {footerLinks.map(({ href, label }) => (
              <Link href={href} key={href}>
                {label}
                <ArrowUpRight aria-hidden="true" size={14} />
              </Link>
            ))}
          </nav>
        </div>

        <RouteLine className="site-footer__route" tone="mist" stops={5} />

        <div className="site-footer__bottom">
          <p>澳洲 · 雪梨</p>
          <p>2026/12/16—12/22 · 我和媽媽的私人旅程</p>
        </div>
      </div>
    </footer>
  );
}

export default SiteFooter;
