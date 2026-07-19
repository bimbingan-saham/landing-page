"use client";

import { useState } from "react";

const NAVY = "#172A5B";
const GOLD = "#D4A857";
const CTA_URL =
  "https://bimbingan-saham.myr.id/m/bimbingan-saham-grup-bimbingan-eksklusif";

type Benefit = string | { text: string; emphasis: true };

type Tier = {
  id: string;
  name: string;
  price: string;
  duration: string;
  oldPrice?: string;
  badge?: string;
  highlight?: boolean;
  benefits: Benefit[];
};

const tiers: Tier[] = [
  {
    id: "bulanan",
    name: "Bulanan",
    price: "Rp 99.000",
    duration: "per bulan",
    benefits: [
      "Akses Discord eksklusif member",
      "Diskusi dan tanya jawab langsung dibimbing dosen praktisi",
      "Live bimbingan setiap hari Minggu",
      "Rekaman sesi bisa ditonton ulang",
      "Bedah saham sesuai request member",
    ],
  },
  {
    id: "3-bulan",
    name: "3 Bulan",
    price: "Rp 249.000",
    duration: "untuk 3 bulan",
    oldPrice: "Rp 297.000",
    badge: "Paling Populer",
    highlight: true,
    benefits: [
      {
        text: "Semua video materi course (13 video, dari nol sampai bisa analisis sendiri)",
        emphasis: true,
      },
      "Akses Discord eksklusif member",
      "Diskusi dan tanya jawab langsung dibimbing dosen praktisi",
      "Live bimbingan setiap hari Minggu",
      "Rekaman sesi bisa ditonton ulang",
      "Bedah saham sesuai request member",
      "Setara Rp 83.000 per bulan, lebih hemat",
    ],
  },
  {
    id: "tahunan",
    name: "Tahunan",
    price: "Rp 799.000",
    duration: "untuk 1 tahun",
    oldPrice: "Rp 1.188.000",
    badge: "Best Value",
    benefits: [
      {
        text: "Semua video materi course (13 video, dari nol sampai bisa analisis sendiri)",
        emphasis: true,
      },
      "Akses Discord eksklusif member",
      "Diskusi dan tanya jawab langsung dibimbing dosen praktisi",
      "Live bimbingan setiap hari Minggu",
      "Rekaman sesi bisa ditonton ulang",
      "Bedah saham sesuai request member",
      "Setara Rp 66.000 per bulan, paling hemat",
      "Bonus akses arsip seluruh rekaman sesi lama",
    ],
  },
];

function CheckIcon({ color }: { color: string }) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke={color}
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      style={{ flexShrink: 0, marginTop: "3px" }}
    >
      <polyline points="20 6 9 17 4 12" />
    </svg>
  );
}

export default function GroupPricing() {
  const [hoveredBtn, setHoveredBtn] = useState<string | null>(null);

  return (
    <div
      id="grup-bimbingan"
      style={{
        marginBottom: "80px",
        border: `2px solid ${GOLD}`,
        borderRadius: "16px",
        padding: "clamp(28px,5vw,48px)",
        boxShadow: "0 0 20px rgba(212,168,87,0.2)",
      }}
    >
        <div className="text-center mb-14">
          <span
            style={{
              color: GOLD,
              fontSize: "12px",
              fontWeight: 700,
              letterSpacing: "0.12em",
              display: "block",
              marginBottom: "12px",
            }}
          >
            PRODUK UNGGULAN
          </span>
          <h2
            style={{
              color: "#fff",
              fontSize: "clamp(26px,4vw,40px)",
              fontWeight: 700,
              margin: "0 0 20px",
            }}
          >
            Grup Bimbingan Eksklusif
          </h2>
          <p
            style={{
              color: "rgba(255,255,255,0.65)",
              fontSize: "15px",
              maxWidth: "560px",
              margin: "0 auto",
            }}
          >
            Gabung komunitas member dan dibimbing langsung tiap minggu. Pilih
            durasi yang paling cocok buat kamu.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:items-start">
          {tiers.map((tier) => {
            const isHovered = hoveredBtn === tier.id;
            return (
              <div
                key={tier.id}
                className={tier.highlight ? "md:-translate-y-4" : ""}
                style={{
                  background: tier.highlight
                    ? "rgba(212,168,87,0.08)"
                    : "rgba(23,42,91,0.45)",
                  border: tier.highlight
                    ? `2px solid ${GOLD}`
                    : "1px solid rgba(255,255,255,0.12)",
                  borderRadius: "18px",
                  padding: "32px 28px",
                  display: "flex",
                  flexDirection: "column",
                  gap: "18px",
                  position: "relative",
                  boxShadow: tier.highlight
                    ? "0 20px 56px rgba(212,168,87,0.25)"
                    : "none",
                }}
              >
                {tier.badge && (
                  <span
                    style={{
                      position: "absolute",
                      top: "-14px",
                      left: "50%",
                      transform: "translateX(-50%)",
                      background: tier.highlight ? GOLD : NAVY,
                      color: tier.highlight ? "#1a0800" : GOLD,
                      border: tier.highlight ? "none" : `1px solid ${GOLD}`,
                      borderRadius: "20px",
                      fontSize: "11px",
                      fontWeight: 700,
                      letterSpacing: "0.06em",
                      padding: "5px 16px",
                      whiteSpace: "nowrap",
                    }}
                  >
                    {tier.badge}
                  </span>
                )}

                <h3
                  style={{
                    color: "#fff",
                    fontSize: "18px",
                    fontWeight: 700,
                    textAlign: "center",
                    margin: 0,
                  }}
                >
                  {tier.name}
                </h3>

                <div style={{ textAlign: "center" }}>
                  {tier.oldPrice && (
                    <div
                      style={{
                        color: "rgba(255,255,255,0.4)",
                        fontSize: "15px",
                        textDecoration: "line-through",
                        marginBottom: "2px",
                      }}
                    >
                      {tier.oldPrice}
                    </div>
                  )}
                  <div
                    style={{
                      color: "#fff",
                      fontWeight: 700,
                      fontSize: "clamp(28px,4vw,38px)",
                      lineHeight: 1.15,
                      whiteSpace: "nowrap",
                    }}
                  >
                    {tier.price}
                  </div>
                  <div
                    style={{
                      color: "rgba(255,255,255,0.55)",
                      fontWeight: 600,
                      fontSize: "13px",
                      marginTop: "4px",
                      whiteSpace: "nowrap",
                    }}
                  >
                    {tier.duration}
                  </div>
                </div>

                <ul
                  style={{
                    listStyle: "none",
                    padding: 0,
                    margin: 0,
                    display: "flex",
                    flexDirection: "column",
                    gap: "10px",
                    flex: 1,
                  }}
                >
                  {tier.benefits.map((b, i) => {
                    const isEmphasis = typeof b !== "string" && b.emphasis;
                    const text = typeof b === "string" ? b : b.text;
                    return (
                      <li
                        key={i}
                        style={{ display: "flex", gap: "10px", alignItems: "flex-start" }}
                      >
                        <CheckIcon color={GOLD} />
                        <span
                          style={{
                            color: isEmphasis ? GOLD : "rgba(255,255,255,0.85)",
                            fontWeight: isEmphasis ? 700 : 400,
                            fontSize: "14px",
                            lineHeight: "1.55",
                          }}
                        >
                          {text}
                        </span>
                      </li>
                    );
                  })}
                </ul>

                <a
                  href={CTA_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  onMouseEnter={() => setHoveredBtn(tier.id)}
                  onMouseLeave={() => setHoveredBtn(null)}
                  className="text-center"
                  style={{
                    display: "block",
                    background: tier.highlight
                      ? GOLD
                      : isHovered
                      ? GOLD
                      : "transparent",
                    border: `2px solid ${GOLD}`,
                    color: tier.highlight
                      ? "#1a0800"
                      : isHovered
                      ? "#1a0800"
                      : GOLD,
                    borderRadius: "10px",
                    padding: "14px 20px",
                    fontWeight: 700,
                    fontSize: "15px",
                    cursor: "pointer",
                    transition: "all 0.3s ease",
                    textDecoration: "none",
                    marginTop: "4px",
                  }}
                >
                  Daftar Sekarang
                </a>
              </div>
            );
          })}
        </div>

        <p
          style={{
            color: "rgba(255,255,255,0.45)",
            fontSize: "12px",
            textAlign: "center",
            maxWidth: "640px",
            margin: "40px auto 0",
            lineHeight: "1.6",
          }}
        >
          Semua paket termasuk akses Discord dan live bimbingan mingguan.
          Pembayaran tidak otomatis diperpanjang. Kamu bisa memperpanjang
          manual jika ingin lanjut di periode berikutnya. Konten bersifat
          edukasi, bukan rekomendasi jual beli saham.
        </p>
    </div>
  );
}
