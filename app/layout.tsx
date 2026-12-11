import type { Metadata } from "next";
import Link from "next/link";
import SiteNavigation from "./site-navigation";
import { Manrope } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import "./globals.css";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://alex-portfolio-topaz.vercel.app"),
  title: "Alex Pacheco Santiago | Mechanical Engineer",
  openGraph: {title:"Alex Pacheco Santiago | Mechanical Engineer",description:"Engineering portfolio: hardware design, manufacturing and test.",images:["/ex-vivo/assembly-native.webp"]},
  description:
    "Hardware design, manufacturing, robotics and experimental testing. Engineering portfolio of Alex Pacheco Santiago.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${manrope.variable} font-sans antialiased`}>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:rounded-full focus:z-[60] focus:bg-white focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-black"
        >
          Skip to main content
        </a>
        <header className="site-header"><div className="wrap site-nav"><Link href="/" className="brand">Alex Pacheco Santiago<small>Mechanical Engineer</small></Link><SiteNavigation /></div></header>
        {children}
        <footer className="site-footer"><div className="wrap flex flex-wrap items-center justify-between gap-4 py-7 text-sm text-slate-600"><div><p className="font-bold text-slate-900">Alex Pacheco Santiago</p><p className="mt-1">San Diego, California</p></div><div className="flex flex-wrap gap-5"><a className="inline-link" href="mailto:apsfin1@gmail.com">Email</a><a className="inline-link" href="https://www.linkedin.com/in/alex-pacheco-santiago-4b5021295/" target="_blank" rel="noopener noreferrer">LinkedIn ↗</a><a className="inline-link" href="/Resume.pdf" target="_blank" rel="noopener noreferrer">Résumé ↗</a></div></div></footer>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
