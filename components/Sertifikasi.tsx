"use client";

import { useState } from "react";

const MAROON = "#651818";
const NAVY = "#172A5B";
const GOLD = "#D4A857";
const BG = "#F7F5F2";
const TEXT_BODY = "#3A3A3A";

const CTA_URL =
  "https://wa.me/6282210094018?text=Halo%2C%20saya%20tertarik%20dengan%20program%20Sertifikasi%20Pasar%20Modal%20WPPE%20dan%20WMI.%20Boleh%20info%20lebih%20lanjut%3F";

const certifications = [
  { code: "WMI", name: "Wakil Manajer Investasi" },
  { code: "WPPE", name: "Wakil Perantara Pedagang Efek" },
  { code: "WPPE Pemasaran", name: "Wakil Perantara Pedagang Efek Pemasaran" },
];

const benefits = [
  "Sertifikat pelatihan",
  "Sesi mentoring asesmen",
  "Grup diskusi WhatsApp untuk tanya jawab",
  "Pendampingan sampai terbit sertifikasi BNSP",
  "Pendampingan gratis jika belum kompeten",
  "Pendaftaran ujian ke LSP diurus tim kami",
  "Pendampingan sampai terbit lisensi OJK",
  "Gratis biaya kirim sertifikat BNSP",
];

function IconMedal() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={NAVY} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0 }}>
      <circle cx="12" cy="15" r="6" />
      <path d="M9.5 10.5L7 2h2.5l2 5.5M14.5 10.5L17 2h-2.5l-2 5.5" />
      <path d="M10 15l1.5 1.5L14.5 13" />
    </svg>
  );
}

function IconCheck() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={MAROON} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0, marginTop: "3px" }}>
      <polyline points="20 6 9 17 4 12" />
    </svg>
  );
}

export default function Sertifikasi() {
  const [hoveredBtn, setHoveredBtn] = useState(false);

  return (
    <section id="sertifikasi" className="relative py-16 md:py-20" style={{ background: BG }}>
      <div className="mx-auto px-6" style={{ maxWidth: "900px" }}>
        {/* Header */}
        <div className="text-center mb-10">
          <span
            style={{
              background: "rgba(101,24,24,0.1)",
              color: MAROON,
              padding: "6px 18px",
              borderRadius: "20px",
              fontSize: "12px",
              fontWeight: 700,
              letterSpacing: "0.1em",
              display: "inline-block",
              marginBottom: "18px",
            }}
          >
            SEGERA HADIR
          </span>
          <h2
            className="font-display"
            style={{
              color: NAVY,
              fontSize: "clamp(26px,4vw,40px)",
              fontWeight: 700,
              marginBottom: "14px",
            }}
          >
            Sertifikasi Pasar Modal
          </h2>
          <p
            style={{
              color: TEXT_BODY,
              fontSize: "16px",
              lineHeight: 1.6,
              maxWidth: "560px",
              margin: "0 auto 10px",
            }}
          >
            Sertifikasi resmi WPPE dan WMI berstandar BNSP untuk akselerasi karir kamu di industri pasar modal.
          </p>
          <p
            style={{
              color: "rgba(58,58,58,0.7)",
              fontSize: "13px",
              maxWidth: "520px",
              margin: "0 auto",
            }}
          >
            Sesuai skema SKKNI No. 20 Tahun 2024 dan KKNI No. 11 Tahun 2024, mencakup 17 unit kompetensi.
          </p>
        </div>

        {/* Badge jaminan */}
        <div
          className="flex items-center gap-4 mx-auto mb-10"
          style={{
            background: GOLD,
            borderRadius: "14px",
            padding: "18px 24px",
            maxWidth: "480px",
            boxShadow: "0 6px 20px rgba(212,168,87,0.35)",
          }}
        >
          <div
            style={{
              width: "40px",
              height: "40px",
              borderRadius: "50%",
              background: "rgba(23,42,91,0.12)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0,
            }}
          >
            <IconMedal />
          </div>
          <div>
            <p style={{ color: NAVY, fontWeight: 700, fontSize: "15px", margin: 0 }}>
              Dibimbing Sampai Lulus
            </p>
            <p style={{ color: "rgba(23,42,91,0.75)", fontSize: "13px", margin: 0 }}>
              Pelatihan ulang gratis sampai kamu lulus.
            </p>
          </div>
        </div>

        {/* Tiga jenis sertifikasi */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-10">
          {certifications.map((cert) => (
            <div
              key={cert.code}
              className="text-center"
              style={{
                background: "#fff",
                border: `1px solid ${MAROON}`,
                borderRadius: "12px",
                padding: "18px 14px",
                boxShadow: "0 2px 8px rgba(0,0,0,0.04)",
              }}
            >
              <p style={{ color: MAROON, fontWeight: 700, fontSize: "16px", margin: 0 }}>
                {cert.code}
              </p>
              <p style={{ color: TEXT_BODY, fontSize: "12.5px", margin: "4px 0 0" }}>
                {cert.name}
              </p>
            </div>
          ))}
        </div>

        {/* Yang kamu dapatkan */}
        <div
          className="mb-10"
          style={{
            background: "rgba(212,168,87,0.08)",
            border: `1px solid ${GOLD}`,
            borderRadius: "16px",
            padding: "clamp(24px,4vw,32px)",
            boxShadow: "0 2px 12px rgba(0,0,0,0.04)",
          }}
        >
          <h3
            style={{
              color: NAVY,
              fontSize: "18px",
              fontWeight: 700,
              marginBottom: "16px",
              textAlign: "center",
            }}
          >
            Yang Kamu Dapatkan
          </h3>
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-3" style={{ listStyle: "none", padding: 0, margin: 0 }}>
            {benefits.map((b, i) => (
              <li key={i} style={{ display: "flex", gap: "10px", alignItems: "flex-start" }}>
                <IconCheck />
                <span style={{ color: TEXT_BODY, fontSize: "14px", lineHeight: 1.55 }}>{b}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* CTA */}
        <div className="text-center">
          <a
            href={CTA_URL}
            target="_blank"
            rel="noopener noreferrer"
            onMouseEnter={() => setHoveredBtn(true)}
            onMouseLeave={() => setHoveredBtn(false)}
            style={{
              display: "inline-block",
              background: hoveredBtn ? "#7d2020" : MAROON,
              color: "#fff",
              borderRadius: "10px",
              padding: "14px 36px",
              fontWeight: 700,
              fontSize: "15px",
              cursor: "pointer",
              transition: "all 0.3s ease",
              textDecoration: "none",
              boxShadow: hoveredBtn ? "0 8px 24px rgba(101,24,24,0.35)" : "0 2px 10px rgba(101,24,24,0.2)",
            }}
          >
            Tanya Info Sertifikasi
          </a>
          <p style={{ color: "rgba(58,58,58,0.65)", fontSize: "12px", marginTop: "12px", marginBottom: 0 }}>
            Program segera dibuka. Hubungi kami untuk info jadwal dan biaya.
          </p>
        </div>
      </div>
    </section>
  );
}
