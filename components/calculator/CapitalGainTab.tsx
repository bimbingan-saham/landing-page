"use client";

import { useState } from "react";
import NumberField from "./NumberField";
import { parseThousands, formatRupiah } from "@/lib/format";

const GREEN = "#5DCAA5";
const RED = "#E24B4A";

export default function CapitalGainTab() {
  const [modal, setModal] = useState("");
  const [hargaBeli, setHargaBeli] = useState("");
  const [hargaTarget, setHargaTarget] = useState("");

  const modalNum = parseThousands(modal);
  const beliNum = parseThousands(hargaBeli);
  const targetNum = parseThousands(hargaTarget);

  const jumlahLembar = beliNum > 0 ? Math.floor(modalNum / beliNum) : 0;
  const kenaikanPersen = beliNum > 0 ? ((targetNum - beliNum) / beliNum) * 100 : 0;
  const nilaiDiTarget = jumlahLembar * targetNum;
  const keuntungan = nilaiDiTarget - modalNum;

  const keuntunganColor = keuntungan > 0 ? GREEN : keuntungan < 0 ? RED : "#ffffff";
  const keuntunganSign = keuntungan > 0 ? "+" : keuntungan < 0 ? "-" : "";

  return (
    <div>
      <h2
        className="text-white font-bold text-xl sm:text-2xl mb-2"
        style={{ fontFamily: "Cambria, Georgia, serif" }}
      >
        Kalkulator Capital Gain
      </h2>
      <p className="text-white/60 text-sm mb-6">
        Simulasikan keuntungan kalau harga saham naik ke target.
      </p>

      <div className="space-y-4 mb-6">
        <NumberField label="Modal investasi (Rp)" value={modal} onChange={setModal} placeholder="10.000.000" />
        <NumberField label="Harga beli per lembar (Rp)" value={hargaBeli} onChange={setHargaBeli} placeholder="1.000" />
        <NumberField
          label="Target harga per lembar (Rp)"
          value={hargaTarget}
          onChange={setHargaTarget}
          placeholder="1.500"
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
        <div className="flex justify-between text-sm">
          <span className="text-white/60">Kenaikan harga</span>
          <span className="text-white font-semibold">
            {kenaikanPersen > 0 ? "+" : ""}
            {kenaikanPersen.toFixed(2)}%
          </span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-white/60">Nilai di target</span>
          <span className="text-white font-semibold">Rp {formatRupiah(nilaiDiTarget)}</span>
        </div>
        <div
          className="flex justify-between items-center pt-4"
          style={{ borderTop: "1px solid rgba(255,255,255,0.1)" }}
        >
          <span className="text-white/70 text-sm">Keuntungan</span>
          <span style={{ color: keuntunganColor, fontSize: "22px", fontWeight: 700 }}>
            {keuntunganSign}Rp {formatRupiah(Math.abs(keuntungan))}
          </span>
        </div>
      </div>

      <p className="text-white/35 text-xs mt-4 text-center">Belum termasuk fee broker dan pajak.</p>
    </div>
  );
}
