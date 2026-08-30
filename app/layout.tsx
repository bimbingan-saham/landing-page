import type { Metadata } from "next";
import Script from "next/script";
import { Inter, Playfair_Display } from "next/font/google";
import { Analytics } from "@vercel/analytics/react";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Bimbingan Saham — Catalyst Analysis: Baca Laporan Keuangan, Temukan Multi-Bagger",
  description:
    "Pelajari Catalyst Analysis — metode untuk menemukan katalis pertumbuhan perusahaan dari laporan keuangan. Video course oleh Dosen Ekonomi & Akuntansi. Akses seumur hidup.",
  keywords: ["bimbingan saham", "catalyst analysis", "laporan keuangan", "belajar saham", "investasi saham", "video course saham"],
  icons: {
    icon: "/favicon.ico",
    apple: "/apple-icon.png",
  },
  openGraph: {
    title: "Bimbingan Saham — Laporan Keuangan Itu Insider News",
    description:
      "Pelajari Catalyst Analysis — metode untuk menemukan katalis pertumbuhan perusahaan dari laporan keuangan. Akses seumur hidup.",
    url: "https://bimbingansaham.id",
    siteName: "Bimbingan Saham",
    images: [
      {
        url: "https://bimbingansaham.id/images/og-image.png",
        width: 1200,
        height: 630,
      },
    ],
    locale: "id_ID",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Bimbingan Saham — Laporan Keuangan Itu Insider News",
    description:
      "Pelajari Catalyst Analysis — metode untuk menemukan katalis pertumbuhan perusahaan dari laporan keuangan. Akses seumur hidup.",
    images: ["https://bimbingansaham.id/images/og-image.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className={`${inter.variable} ${playfair.variable}`}>
      <body className="antialiased">
        <Script id="meta-pixel" strategy="afterInteractive">
          {`
!function(f,b,e,v,n,t,s)
{if(f.fbq)return;n=f.fbq=function(){n.callMethod?
n.callMethod.apply(n,arguments):n.queue.push(arguments)};
if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
n.queue=[];t=b.createElement(e);t.async=!0;
t.src=v;s=b.getElementsByTagName(e)[0];
s.parentNode.insertBefore(t,s)}(window, document,'script',
'https://connect.facebook.net/en_US/fbevents.js');
fbq('init', '2230860031029204');
fbq('track', 'PageView');
`}
        </Script>
        <noscript>
          <img
            height="1"
            width="1"
            style={{ display: "none" }}
            src="https://www.facebook.com/tr?id=2230860031029204&ev=PageView&noscript=1"
            alt=""
          />
        </noscript>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
