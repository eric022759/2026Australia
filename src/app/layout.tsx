import type { Metadata, Viewport } from "next";
import { Noto_Sans_SC } from "next/font/google";
import type { ReactNode } from "react";
import { ServiceWorkerCleanup } from "@/components/pwa/PwaManager";
import { SiteFooter } from "@/components/site/SiteFooter";
import { SiteHeader } from "@/components/site/SiteHeader";
import { basePath, withBasePath } from "@/lib/paths";
import "./globals.css";

const notoSansSc = Noto_Sans_SC({
  display: "swap",
  preload: false,
  variable: "--font-noto-sans-sc",
  weight: "variable",
});

const siteTitle = "雪梨・和媽媽的 5 日旅程";
const siteDescription =
  "2026 年 12 月，我和媽媽的雪梨 5 日私人旅行手冊：逐日行程、分區導覽、行前準備與實用資訊。";
const siteOrigin = new URL("https://eric022759.github.io");

export const metadata: Metadata = {
  metadataBase: siteOrigin,
  title: {
    default: siteTitle,
    template: `%s｜${siteTitle}`,
  },
  description: siteDescription,
  applicationName: "雪梨旅行",
  authors: [{ name: "Sydney Family Trip" }],
  creator: "Sydney Family Trip",
  icons: {
    icon: [
      {
        url: withBasePath("/icons/icon-192.png"),
        sizes: "192x192",
        type: "image/png",
      },
      {
        url: withBasePath("/icons/icon-512.png"),
        sizes: "512x512",
        type: "image/png",
      },
    ],
    apple: [
      {
        url: withBasePath("/icons/icon-192.png"),
        sizes: "192x192",
        type: "image/png",
      },
    ],
  },
  openGraph: {
    type: "website",
    locale: "zh_TW",
    siteName: "雪梨旅行",
    title: siteTitle,
    description: siteDescription,
  },
  twitter: {
    card: "summary",
    title: siteTitle,
    description: siteDescription,
  },
  formatDetection: {
    address: false,
    email: false,
    telephone: false,
  },
  robots: {
    index: false,
    follow: false,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#12332c",
  colorScheme: "light",
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html className={notoSansSc.variable} lang="zh-TW">
      <body>
        <a className="skip-link" href="#main-content">
          跳到主要內容
        </a>
        <ServiceWorkerCleanup basePath={basePath} />
        <SiteHeader />
        <div className="site-main" id="main-content" tabIndex={-1}>
          {children}
        </div>
        <SiteFooter />
      </body>
    </html>
  );
}
