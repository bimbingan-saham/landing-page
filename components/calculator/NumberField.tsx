"use client";

import { formatThousands } from "@/lib/format";

interface NumberFieldProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  plain?: boolean;
}

export default function NumberField({ label, value, onChange, placeholder, plain }: NumberFieldProps) {
  return (
    <label className="block">
      <span className="block text-white/70 text-sm font-medium mb-2">{label}</span>
      <input
        type="text"
        inputMode="numeric"
        value={value}
        onChange={(e) =>
          onChange(plain ? e.target.value.replace(/[^\d]/g, "") : formatThousands(e.target.value))
        }
        placeholder={placeholder}
        className="w-full rounded-xl px-4 py-3 bg-white/[0.06] border border-white/15 text-white text-base outline-none transition-colors focus:border-[#D4A857] placeholder:text-white/25"
      />
    </label>
  );
}
