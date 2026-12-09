import type { Metadata } from "next";
import Script from "next/script";
import { Space_Grotesk, JetBrains_Mono } from "next/font/google";
import { site } from "@/config/site.config";
import { Nav, Footer } from "@/components/Chrome";
import "./globals.css";

const display = Space_Grotesk({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-display",
});
const mono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["500", "700"],
  variable: "--font-mono",
});

const GA_ID = process.env.NEXT_PUBLIC_GA_ID;

export const metadata: Metadata = {
  metadataBase: new URL(site.baseUrl),
  title: { default: site.meta.title, template: `%s | ${site.siteName}` },
  description: site.meta.description,
  keywords: site.meta.keywords,
  alternates: { canonical: "/" },
  openGraph: {
    title: site.meta.title,
    description: site.meta.description,
    url: site.baseUrl,
    siteName: site.siteName,
    type: "website",
    images: [site.hero.image.src],
  },
  icons: { apple: site.logo },
};

function themeVars() {
  const { dark } = site.theme;
  const toVars = (t: Record<string, string>) =>
    Object.entries(t)
      .map(([k, v]) => `--${k.replace(/[A-Z]/g, (c) => "-" + c.toLowerCase())}:${v};`)
      .join("");
  return `:root{${toVars(dark)}}`;
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang={site.i18n.defaultLocale} className={`${display.variable} ${mono.variable} dark`}>
      <head>
        <style dangerouslySetInnerHTML={{ __html: themeVars() }} />
      </head>
      <body className="min-h-screen bg-[#080c14] text-slate-100 antialiased selection:bg-rose-600 selection:text-white">
        <Nav />
        {children}
        <Footer />
        {GA_ID && (
          <>
            <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
            <Script id="ga-init" strategy="afterInteractive">
              {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}window.gtag=gtag;gtag('js',new Date());gtag('config','${GA_ID}');document.addEventListener('click',function(e){var a=e.target&&e.target.closest?e.target.closest('a[href]'):null;if(!a)return;var h=a.href||'';var p=a.getAttribute('data-aff-partner')||(h.indexOf('u7buy.com')!==-1?'u7buy':h.indexOf('lootbar.com')!==-1?'lootbar':h.indexOf('eldorado.gg')!==-1?'eldorado':'');if(!p)return;window.gtag('event','affiliate_click',{partner:p,game:'street-life-remastered',placement:a.getAttribute('data-aff-placement')||'inline_link',link_url:h});});`}
            </Script>
          </>
        )}
      </body>
    </html>
  );
}
