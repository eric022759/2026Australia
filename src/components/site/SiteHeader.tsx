"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Sailboat } from "lucide-react";
import { MobileNav, SITE_NAV_ITEMS } from "./MobileNav";
import { isNavigationItemActive } from "./navigation";

export function SiteHeader() {
  const pathname = usePathname();

  return (
    <>
      <header className="site-header">
        <div className="site-container site-header__inner">
          <Link className="site-brand" href="/" aria-label="雪梨旅行首頁">
            <span className="site-brand__mark" aria-hidden="true">
              <Sailboat className="site-brand__logo site-brand__logo--icon" aria-hidden="true" strokeWidth={1.6} />
            </span>
            <span className="site-brand__copy">
              <span className="site-brand__name">雪梨</span>
              <span className="site-brand__subtitle">和媽媽的 5 日旅程</span>
            </span>
          </Link>

          <nav className="desktop-nav" aria-label="主要導覽">
            {SITE_NAV_ITEMS.map(({ href, label }) => {
              const isActive = isNavigationItemActive(pathname, href);

              return (
                <Link
                  aria-current={isActive ? "page" : undefined}
                  className="desktop-nav__link"
                  data-active={isActive ? "true" : "false"}
                  href={href}
                  key={href}
                >
                  {label}
                </Link>
              );
            })}
          </nav>

          <p className="site-header__date" aria-label="旅行日期 2026 年 12 月 16 日至 12 月 22 日">
            <span>2026</span>
            12.16 — 12.22
          </p>
        </div>
      </header>
      <MobileNav />
    </>
  );
}

export default SiteHeader;
