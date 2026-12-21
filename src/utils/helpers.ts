/**
 * Format angka menjadi Rupiah: 45000 -> "Rp 45.000"
 */
export function formatRupiah(amount: number): string {
  const formatted = Math.round(amount).toLocaleString("id-ID");
  return `Rp ${formatted}`;
}

/**
 * Hitung status buka/tutup toko berdasarkan zona waktu Asia/Jakarta (WIB).
 * Jam operasional default: 07:30 - 20:40 WIB.
 */
export interface StoreOpenStatus {
  isOpen: boolean;
  wibTimeText: string;
  badgeText: string;
  subText: string;
}

export function getJakartaStoreStatus(
  openHour = 7,
  openMinute = 30,
  closeHour = 20,
  closeMinute = 40
): StoreOpenStatus {
  const now = new Date();
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Jakarta",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).formatToParts(now);

  const hour = Number(parts.find((p) => p.type === "hour")?.value ?? "0");
  const minute = Number(parts.find((p) => p.type === "minute")?.value ?? "0");
  const currentTotal = hour * 60 + minute;
  const openTotal = openHour * 60 + openMinute;
  const closeTotal = closeHour * 60 + closeMinute;
  const isOpen = currentTotal >= openTotal && currentTotal <= closeTotal;

  const hh = String(hour).padStart(2, "0");
  const mm = String(minute).padStart(2, "0");
  const openLabel = `${String(openHour).padStart(2, "0")}:${String(openMinute).padStart(2, "0")}`;
  const closeLabel = `${String(closeHour).padStart(2, "0")}:${String(closeMinute).padStart(2, "0")}`;

  return {
    isOpen,
    wibTimeText: `${hh}:${mm} WIB`,
    badgeText: isOpen
      ? `Toko Buka (${openLabel}–${closeLabel})`
      : `Toko Tutup · Buka lagi ${openLabel}`,
    subText: isOpen
      ? `Sekarang ${hh}:${mm} WIB · Admin siap layani kamu ✨`
      : `Sekarang ${hh}:${mm} WIB · Admin akan balas saat toko buka ya 🥹`,
  };
}

/**
 * Format timestamp testimoni dalam Bahasa Indonesia dengan zona WIB.
 * Contoh: "21 Desember 2026, 14:30 WIB"
 */
export function formatIndonesianDateTime(date: Date = new Date()): string {
  const datePart = new Intl.DateTimeFormat("id-ID", {
    timeZone: "Asia/Jakarta",
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(date);

  const timeParts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Jakarta",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).formatToParts(date);

  const hh = timeParts.find((p) => p.type === "hour")?.value ?? "00";
  const mm = timeParts.find((p) => p.type === "minute")?.value ?? "00";
  return `${datePart}, ${hh}:${mm} WIB`;
}

export function buildWhatsAppUrl(phone: string, message: string): string {
  const cleanPhone = phone.replace(/\D/g, "");
  return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`;
}
