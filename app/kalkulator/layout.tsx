import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Kalkulator Saham — Bimbingan Saham",
  description:
    "Kalkulator Dividend Yield, Capital Gain, dan Average Down khusus murid Bimbingan Saham.",
};

export default function KalkulatorLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
