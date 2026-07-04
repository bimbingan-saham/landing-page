"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { ACCESS_CODES } from "@/lib/access-codes";
import DividendYieldTab from "@/components/calculator/DividendYieldTab";
import CapitalGainTab from "@/components/calculator/CapitalGainTab";
import AverageDownTab from "@/components/calculator/AverageDownTab";

const STORAGE_KEY = "bs_calculator_access";
const WA_LINK =
  "https://wa.me/6282210094018?text=Halo%2C%20saya%20sudah%20jadi%20murid%20Bimbingan%20Saham%20dan%20mau%20minta%20kode%20akses%20kalkulator";

type TabId = "dividend" | "capital-gain" | "average-down";

const tabs: { id: TabId; label: string }[] = [
  { id: "dividend", label: "Dividend Yield" },
  { id: "capital-gain", label: "Capital Gain" },
  { id: "average-down", label: "Average Down" },
];

export default function KalkulatorPage() {
  const [unlocked, setUnlocked] = useState(false);
  const [code, setCode] = useState("");
  const [error, setError] = useState("");
  const [activeTab, setActiveTab] = useState<TabId>("dividend");

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored === "true") setUnlocked(true);
  }, []);

  const handleUnlock = () => {
    const trimmed = code.trim().toUpperCase();
    const isValid = ACCESS_CODES.some((c) => c.toUpperCase() === trimmed);
    if (isValid) {
      localStorage.setItem(STORAGE_KEY, "true");
      setUnlocked(true);
      setError("");
    } else {
      setError("Kode tidak valid. Cek kembali atau minta kode via WhatsApp.");
    }
  };

  const handleLogout = () => {
    localStorage.removeItem(STORAGE_KEY);
    setUnlocked(false);
    setCode("");
  };

  return (
    <div
      className="min-h-screen"
      style={{ background: "linear-gradient(135deg, #172A5B 0%, #3D0F0F 100%)" }}
    >
      <div className="max-w-3xl mx-auto px-5 py-8 sm:py-10">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <Image
            src="/images/Bimbingan Saham White Logo.png"
            alt="Bimbingan Saham"
            width={160}
            height={40}
            style={{ height: "36px", width: "auto" }}
            priority
          />
          <span
            style={{
              background: "rgba(212,168,87,0.15)",
              border: "1px solid #D4A857",
              color: "#D4A857",
              borderRadius: "20px",
              fontSize: "12px",
              fontWeight: 700,
              padding: "5px 14px",
            }}
          >
            Kalkulator
          </span>
        </div>

        <div className="relative">
          {/* Calculator content — blurred until unlocked */}
          <div
            style={{
              filter: unlocked ? "none" : "blur(6px)",
              pointerEvents: unlocked ? "auto" : "none",
              userSelect: unlocked ? "auto" : "none",
              transition: "filter 0.3s ease",
            }}
            aria-hidden={!unlocked}
          >
            {unlocked && (
              <div className="flex justify-end mb-3">
                <button
                  onClick={handleLogout}
                  className="text-white/40 hover:text-white/70 text-xs underline transition-colors"
                >
                  Keluar
                </button>
              </div>
            )}

            {/* Tab switcher */}
            <div className="flex gap-2 mb-6 flex-wrap">
              {tabs.map((tab) => {
                const active = tab.id === activeTab;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    style={{
                      border: active ? "1px solid #D4A857" : "1px solid rgba(255,255,255,0.2)",
                      background: active ? "rgba(212,168,87,0.15)" : "transparent",
                      color: active ? "#D4A857" : "rgba(255,255,255,0.6)",
                    }}
                    className="rounded-xl px-4 py-2.5 text-sm font-semibold transition-all duration-200"
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            {/* Active tab panel */}
            <div
              style={{
                background: "rgba(255,255,255,0.05)",
                border: "1px solid rgba(255,255,255,0.1)",
                borderRadius: "16px",
                padding: "clamp(20px, 4vw, 36px)",
              }}
            >
              {activeTab === "dividend" && <DividendYieldTab />}
              {activeTab === "capital-gain" && <CapitalGainTab />}
              {activeTab === "average-down" && <AverageDownTab />}
            </div>

            <p className="text-center text-white/35 text-xs mt-8 leading-relaxed">
              Kalkulator ini alat bantu edukasi — bukan rekomendasi investasi. Keputusan investasi
              ada di tangan Anda.
            </p>
          </div>

          {/* Access gate overlay */}
          {!unlocked && (
            <div className="absolute inset-0 flex items-start justify-center pt-6 sm:pt-16">
              <div
                className="w-full"
                style={{
                  background: "#1B2648",
                  border: "1px solid #D4A857",
                  borderRadius: "16px",
                  padding: "32px 28px",
                  maxWidth: "380px",
                  boxShadow: "0 20px 60px rgba(0,0,0,0.45)",
                }}
              >
                <div className="flex items-center gap-2.5 mb-3">
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#D4A857"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <rect x="5" y="11" width="14" height="10" rx="2" />
                    <path d="M8 11V7a4 4 0 018 0v4" />
                  </svg>
                  <h2
                    className="text-white font-bold text-lg"
                    style={{ fontFamily: "Cambria, Georgia, serif" }}
                  >
                    Khusus murid Bimbingan Saham
                  </h2>
                </div>

                <p className="text-white/60 text-sm mb-5">
                  Masukkan kode aksesmu untuk membuka kalkulator.
                </p>

                <input
                  type="text"
                  value={code}
                  onChange={(e) => {
                    setCode(e.target.value);
                    setError("");
                  }}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") handleUnlock();
                  }}
                  placeholder="Masukkan kode akses"
                  className="w-full rounded-xl px-4 py-3 bg-white/[0.06] border border-white/15 text-white text-base outline-none transition-colors focus:border-[#D4A857] placeholder:text-white/25 mb-2"
                />

                {error && <p className="text-red-400 text-xs mb-3">{error}</p>}

                <button
                  onClick={handleUnlock}
                  className="w-full rounded-xl py-3 text-white font-semibold text-sm mb-4 transition-opacity hover:opacity-90"
                  style={{ background: "#651818" }}
                >
                  Buka akses
                </button>

                <p className="text-white/40 text-xs text-center leading-relaxed">
                  Belum jadi murid?{" "}
                  <a href="/#produk" className="text-[#D4A857] underline hover:text-[#e0bc78]">
                    Lihat paket belajar
                  </a>
                  {" · "}
                  <a
                    href={WA_LINK}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#D4A857] underline hover:text-[#e0bc78]"
                  >
                    Minta kode via WhatsApp
                  </a>
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
