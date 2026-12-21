/**
 * FILE STOK myeonjiemarktt
 * -----------------------
 * Edit status stok tiap aplikasi / paket di sini kapan saja!
 * Nilai status yang didukung:
 * - "ready"    => tampil "Ready ✅"
 * - "terbatas" => tampil "Terbatas ⚠️"
 * - "habis"    => tampil "Habis ❌" (tombol "+" di Pricelist otomatis nonaktif & jadi "Habis")
 *
 * Format key untuk level aplikasi : "netflix"
 * Format key untuk level paket    : "netflix::1P1U"
 * Jika paket punya key sendiri, key paket akan mengalahkan status aplikasi.
 */

export const STOCK_LABELS = {
  ready: { label: "Ready ✅", short: "Ready", tone: "emerald" },
  terbatas: { label: "Terbatas ⚠️", short: "Terbatas", tone: "amber" },
  habis: { label: "Habis ❌", short: "Habis", tone: "rose" },
};

/** @type {Record<string, "ready" | "terbatas" | "habis">} */
export const STOCK_STATUS = {
  // === STREAMING ===
  netflix: "ready",
  "netflix::PRIVATE": "terbatas",
  disney: "ready",
  hbo: "ready",
  "prime-video": "ready",
  viu: "ready",
  vidio: "ready",
  bstation: "ready",
  iqiyi: "ready",
  "we-tv": "ready",
  loklok: "terbatas",
  youku: "ready",
  rcti: "ready",
  gagaoolala: "ready",
  "mango-tv": "ready",
  viki: "ready",
  "drakor-id": "ready",
  crunchyroll: "ready",
  dramaboz: "ready",
  catchplay: "ready",
  dramabox: "ready",
  melolo: "ready",
  dramawave: "terbatas",
  reelshort: "ready",
  shortmax: "ready",
  netshort: "ready",
  "pine-drama": "ready",

  // === DESAIN / EDIT ===
  canva: "ready",
  capcut: "ready",
  "capcut::PRIVATE": "terbatas",
  meitu: "ready",
  "dazzcam-ios": "ready",
  camscanner: "ready",
  "alight-motion": "ready",
  "beauty-plus": "ready",
  picsart: "ready",
  lightroom: "ready",
  "ibis-paint": "ready",
  remini: "ready",
  vsco: "ready",
  wink: "ready",

  // === MUSIC ===
  youtube: "ready",
  "spotify-replace": "ready",
  "spotify-legal": "terbatas",

  // === AI ===
  "chatgpt-go": "ready",
  "chatgpt-plus": "terbatas",
  claude: "terbatas",
  "gamma-ai": "ready",
  "elicite-ai": "ready",
  "humata-ai": "ready",
  perplexity: "terbatas",

  // === SEMINAR ===
  zoom: "ready",

  // === STUDENT ===
  "microsoft-365": "ready",
  gemini: "ready",
  grammarly: "ready",
  scribd: "ready",
  "deepl-pro": "ready",
  quillbot: "ready",
  "goodnotes-ios": "ready",
  "duolingo-super": "ready",
  "wps-office": "ready",
  ilovepdf: "ready",
  kilonotes: "ready",
  wattpad: "ready",

  // === LAINNYA ===
  "get-contact": "ready",
  "hma-vpn": "ready",
  "express-vpn": "ready",
  "surfshark-vpn": "ready",
  "windscribe-vpn": "ready",
};

/**
 * Helper untuk mendapatkan status stok efektif sebuah aplikasi/paket.
 * @param {string} appId
 * @param {string} [planName]
 * @returns {"ready" | "terbatas" | "habis"}
 */
export function getStockStatus(appId, planName) {
  if (planName) {
    const planKey = `${appId}::${planName}`;
    if (STOCK_STATUS[planKey]) {
      return STOCK_STATUS[planKey];
    }
  }
  return STOCK_STATUS[appId] || "ready";
}
