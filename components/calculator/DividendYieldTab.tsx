"use client";

import { useState } from "react";
import NumberField from "./NumberField";
import { parseThousands, formatRupiah } from "@/lib/format";

const GOLD = "#D4A857";

export default function DividendYieldTab() {
  const [modal, setModal] = useState("");
  const [hargaSaham, setHargaSaham] = useState("");
  const [dividenPerLembar, setDividenPerLembar] = useState("");

  const modalNum = parseThousands(modal);
  const hargaNum = parseThousands(hargaSaham);
  const dividenNum = parseThousands(dividenPerLembar);

  const jumlahLembar = hargaNum > 0 ? modalNum / hargaNum : 0;
  const dividenTahunan = jumlahLembar * dividenNum;
  const dividenPerBulan = dividenTahunan / 12;
  const dividendYield = hargaNum > 0 ? (dividenNum / hargaNum) * 100 : 0;

  return (
    <div>
      <h2
        className="text-white font-bold text-xl sm:text-2xl mb-2"
        style={{ fontFamily: "Cambria, Georgia, serif" }}
      >
        Kalkulator Dividend Yield
      </h2>
      <p className="text-white/60 text-sm mb-6">
        Hitung passive income dari dividen berdasarkan modalmu.
      </p>

      <div className="space-y-4 mb-6">
        <NumberField label="Modal investasi (Rp)" value={modal} onChange={setModal} placeholder="10.000.000" />
        <NumberField label="Harga saham (Rp)" value={hargaSaham} onChange={setHargaSaham} placeholder="1.500" />
        <NumberField
          label="Dividen per lembar (Rp)"
          value={dividenPerLembar}
          onChange={setDividenPerLembar}
          placeholder="75"
        />
      </div>

      <div
        className="space-y-4"
        style={{
          background: "rgba(255,255,255,0.05)",
          border: "1px solid rgba(255,255,255,0.12)",
          borderRadius: "14px",
          padding: "22px",
        }}
      >
        <div className="text-center pb-4" style={{ borderBottom: "1px solid rgba(255,255,255,0.1)" }}>
          <p className="text-white/55 text-xs uppercase tracking-widest mb-1">Dividend Yield</p>
          <p style={{ color: GOLD, fontSize: "36px", fontWeight: 700, lineHeight: 1 }}>
            {dividendYield.toFixed(2)}%
          </p>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-white/60">Dividen per tahun</span>
          <span className="text-white font-semibold">Rp {formatRupiah(dividenTahunan)}</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-white/60">Dividen per bulan</span>
          <span className="text-white font-semibold">Rp {formatRupiah(dividenPerBulan)}</span>
        </div>
      </div>

      <p className="text-white/35 text-xs mt-4 text-center">Perhitungan di luar pajak dividen.</p>
    </div>
  );
}
