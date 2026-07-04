"use client";

import { useState } from "react";
import NumberField from "./NumberField";
import { parseThousands, formatRupiah } from "@/lib/format";

const GOLD = "#D4A857";

export default function AverageDownTab() {
  const [lotDimiliki, setLotDimiliki] = useState("");
  const [hargaRata, setHargaRata] = useState("");
  const [lotDibeli, setLotDibeli] = useState("");
  const [hargaSekarang, setHargaSekarang] = useState("");

  const lot1 = parseFloat(lotDimiliki) || 0;
  const lot2 = parseFloat(lotDibeli) || 0;
  const hargaRataNum = parseThousands(hargaRata);
  const hargaSekarangNum = parseThousands(hargaSekarang);

  const totalModal = lot1 * 100 * hargaRataNum + lot2 * 100 * hargaSekarangNum;
  const totalLot = lot1 + lot2;
  const hargaRataBaru = totalLot > 0 ? totalModal / (totalLot * 100) : 0;
  const kenaikanDibutuhkan =
    hargaSekarangNum > 0 ? ((hargaRataBaru - hargaSekarangNum) / hargaSekarangNum) * 100 : 0;

  const sudahBalik = hargaSekarangNum > 0 && hargaRataBaru <= hargaSekarangNum;

  return (
    <div>
      <h2
        className="text-white font-bold text-xl sm:text-2xl mb-2"
        style={{ fontFamily: "Cambria, Georgia, serif" }}
      >
        Kalkulator Average Down
      </h2>
      <p className="text-white/60 text-sm mb-1">
        Nyangkut? Hitung harga rata-rata baru dan berapa kenaikan yang dibutuhkan untuk balik modal.
      </p>
      <p className="text-white/40 text-xs mb-6">Catatan: 1 lot = 100 lembar.</p>

      <div className="space-y-4 mb-6">
        <div className="grid grid-cols-2 gap-4">
          <NumberField label="Lot dimiliki" value={lotDimiliki} onChange={setLotDimiliki} placeholder="10" plain />
          <NumberField label="Harga rata-rata (Rp)" value={hargaRata} onChange={setHargaRata} placeholder="1.500" />
        </div>
        <div className="grid grid-cols-2 gap-4">
          <NumberField label="Lot dibeli lagi" value={lotDibeli} onChange={setLotDibeli} placeholder="10" plain />
          <NumberField
            label="Harga sekarang (Rp)"
            value={hargaSekarang}
            onChange={setHargaSekarang}
            placeholder="900"
          />
        </div>
      </div>

      <div
        className="space-y-4 mb-4"
        style={{
          background: "rgba(255,255,255,0.05)",
          border: "1px solid rgba(255,255,255,0.12)",
          borderRadius: "14px",
          padding: "22px",
        }}
      >
        <div className="flex justify-between text-sm">
          <span className="text-white/60">Total lot</span>
          <span className="text-white font-semibold">{Math.round(totalLot)} lot</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-white/60">Harga rata-rata baru</span>
          <span className="text-white font-semibold">Rp {formatRupiah(hargaRataBaru)}</span>
        </div>
      </div>

      <div
        style={{
          background: "rgba(212,168,87,0.1)",
          border: `1px solid ${GOLD}`,
          borderRadius: "14px",
          padding: "18px 20px",
        }}
      >
        <p className="text-sm leading-relaxed" style={{ color: GOLD }}>
          {sudahBalik
            ? "Harga rata-rata barumu sudah di bawah harga sekarang."
            : `Dari harga sekarang, saham perlu naik +${kenaikanDibutuhkan > 0 ? kenaikanDibutuhkan.toFixed(2) : "0.00"}% untuk balik modal.`}
        </p>
      </div>
    </div>
  );
}
