export function formatThousands(value: string): string {
  const digitsOnly = value.replace(/\./g, "").replace(/[^\d]/g, "");
  if (!digitsOnly) return "";
  return Number(digitsOnly).toLocaleString("id-ID");
}

export function parseThousands(value: string): number {
  const digitsOnly = value.replace(/\./g, "").replace(/[^\d]/g, "");
  if (!digitsOnly) return 0;
  return parseFloat(digitsOnly);
}

export function formatRupiah(value: number): string {
  if (!Number.isFinite(value)) return "-";
  return Math.round(value).toLocaleString("id-ID");
}

export function safeNumber(value: number): number {
  return Number.isFinite(value) ? value : 0;
}
