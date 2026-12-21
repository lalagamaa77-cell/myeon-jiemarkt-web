/**
 * FILE DATA UTAMA myeonjiemarktt
 * ------------------------------
 * Semua identitas toko, harga, catatan, link, loyalty card, dan panduan ada di file ini
 * agar gampang banget diedit kapan saja!
 * Harga ditulis dalam Rupiah penuh (contoh: 6k = 6000).
 */

export const SHOP_INFO = {
  name: "myeonjiemarktt",
  twitterHandle: "myeonjiemarktt",
  twitterUrl: "https://x.com/myeonjiemarktt",
  instagramHandle: "@ofc_myeonjiemarktt",
  instagramUrl: "https://instagram.com/ofc_myeonjiemarktt",
  whatsapp: "6282161059075",
  whatsappDisplay: "0821-6105-9075",
  tagline:
    "👚♯ᥕᥱᥣᥴ᥆mᥱ 𐔌՞𝒎𝒚𝒆𝒐𝒏𝒋𝒊𝒆𝒎𝒂𝒓𝒌𝒕՞𐦯 𓈄 𝗄𝖾ᑯα𝗂 ꭑυ𐓣𝗒𝗂ᥣ ♥︎︎ ᥣ᥆᥎ᥱᥣᥡ sᥱr᥎іᥴᥱs 🍥ᯐ 𝗌𝗂𐓣𝖼𝖾 2023 ˎˊ⑅🧺+1𝗄 ρ𝗋ⱺⱺ𝖿 𓇼 gᥲzzz 𝗃α𝗃α𐓣𝗄💨",
  subWording: "amanah | bergaransi | since 2023",
  highlights: [
    { label: "Amanah", desc: "Transaksi jujur & transparan", icon: "shield" },
    {
      label: "Bergaransi",
      desc: "Sesuai SNK tiap aplikasi dan mengirimkan bukti login max 2 jam (durasi harian) & max 12 jam (durasi bulanan)",
      icon: "award",
    },
    { label: "Since 2023", desc: "Aktif melayani ribuan customer", icon: "calendar" },
    { label: "+1k Proof", desc: "Testimoni real & terpercaya di Telegram", icon: "heart" },
  ],
  payments: ["E-Wallet", "QRIS", "Bank Syariah Indonesia"],
  openHours: {
    openHour: 7,
    openMinute: 30,
    closeHour: 20,
    closeMinute: 40,
    label: "07:30–20:40",
  },
  links: {
    testimonialTelegram: "https://t.me/testimonimyeonjiemarktt",
    whatsappChannel: "https://whatsapp.com/channel/0029Vb9O9RRCnA7xwuxKYV3c",
    canvaExplanation: "https://t.me/c/3889468524/10",
    profileDrive:
      "https://drive.google.com/drive/folders/1kPA26RmLWAPxsMjrfW7pOsuSDAZhE6a8",
    fullPricelistDoc:
      "https://docs.google.com/document/d/1YiVUzXqJZwzsmhvpi2M4BevrvC8Cu5ToPuacQgJAHwQ/edit?usp=drivesdk",
  },
};

export const LOYALTY_CONFIG = {
  totalStamps: 5,
  minOrderText: "Min. order 20k dapat 1 stamp",
  rewardTitle: "Diskon 10k",
  rewardSubtitle: "5 stamp penuh = Diskon 10k (dipakai pada orderan ke-6)",
  validityText: "Berlaku 6 bulan sejak awal pembelian pertama",
  notes: [
    "Min. order 20k get 1 stamp",
    "5 stamp penuh = Diskon 10k",
    "Diskon dipakai pada orderan ke-6",
    "Berlaku 6 bulan sejak awal pembelian pertama",
  ],
  pastryStamps: [
    { id: 1, name: "Heart Pizza", emoji: "🍕", subtitle: "Order ke-1" },
    { id: 2, name: "Pink Croissant", emoji: "🥐", subtitle: "Order ke-2" },
    { id: 3, name: "Blueberry Cake", emoji: "🍰", subtitle: "Order ke-3" },
    { id: 4, name: "Strawberry Tart", emoji: "🍓", subtitle: "Order ke-4" },
    { id: 5, name: "Rose Cupcake", emoji: "🧁", subtitle: "Reward 10k!" },
  ],
};

export const CATEGORIES = [
  { id: "Streaming", label: "Streaming", emoji: "🍿" },
  { id: "Desain/Edit", label: "Desain/Edit", emoji: "🎨" },
  { id: "AI", label: "AI", emoji: "✨" },
  { id: "Student", label: "Student", emoji: "📚" },
  { id: "Music", label: "Music", emoji: "🎵" },
  { id: "Seminar", label: "Seminar", emoji: "💻" },
  { id: "Lainnya", label: "Lainnya", emoji: "🎀" },
];

export const PRICELIST = [
  // ===================== STREAMING =====================
  {
    id: "netflix",
    category: "Streaming",
    name: "NETFLIX",
    emoji: "🎬",
    accent: "#ef4444",
    note: "all device, bisa LN, limit 4 user, login hanya 1 dev sesuai durasi",
    plans: [
      {
        name: "1P1U",
        options: [
          { duration: "1 hari", price: 6000 },
          { duration: "2 hari", price: 9000 },
          { duration: "3 hari", price: 12000 },
          { duration: "5 hari", price: 14000 },
          { duration: "6 hari", price: 16000 },
          { duration: "7 hari", price: 18000 },
          { duration: "14 hari", price: 30000 },
          { duration: "1 bulan", price: 45000 },
          { duration: "2 bulan", price: 85000 },
          { duration: "3 bulan", price: 125000 },
        ],
      },
      { name: "1P2U", options: [{ duration: "1 bulan", price: 30000 }] },
      { name: "SEMPRIV", options: [{ duration: "1 bulan", price: 55000 }] },
      { name: "ANTI LIMIT", options: [{ duration: "1 bulan", price: 60000 }] },
      { name: "SINGLESCREEN", options: [{ duration: "1 bulan", price: 65000 }] },
      { name: "PRIVATE", options: [{ duration: "1 bulan", price: 180000 }] },
    ],
  },
  {
    id: "disney",
    category: "Streaming",
    name: "DISNEY",
    emoji: "🏰",
    accent: "#2563eb",
    note: "Premium plan, otp, alldev, limit 4U",
    plans: [
      {
        name: "SHARING",
        options: [
          { duration: "1 hari", price: 5000 },
          { duration: "3 hari", price: 12000 },
          { duration: "5 hari", price: 15000 },
          { duration: "7 hari", price: 20000 },
          { duration: "1 bulan", price: 35000 },
        ],
      },
      {
        name: "ANLIMIT",
        options: [
          { duration: "1 hari", price: 10000 },
          { duration: "3 hari", price: 15000 },
          { duration: "5 hari", price: 20000 },
          { duration: "7 hari", price: 25000 },
          { duration: "1 bulan", price: 60000 },
        ],
      },
      { name: "PRIVATE", options: [{ duration: "1 bulan", price: 160000 }] },
    ],
  },
  {
    id: "hbo",
    category: "Streaming",
    name: "HBO",
    emoji: "🍿",
    accent: "#6d28d9",
    note: "bisa alldev || basic: 1080p, limit 2 user || ultimate: 4k UHD, limit 4 user",
    plans: [
      {
        name: "BASIC SHARING",
        options: [
          { duration: "1 hari", price: 5000 },
          { duration: "3 hari", price: 8000 },
          { duration: "7 hari", price: 15000 },
          { duration: "1 bulan", price: 25000 },
        ],
      },
      { name: "BASIC PRIVATE", options: [{ duration: "1 bulan", price: 75000 }] },
      {
        name: "ULTIMATE SHARING",
        options: [
          { duration: "1 hari", price: 7000 },
          { duration: "3 hari", price: 12000 },
          { duration: "7 hari", price: 20000 },
          { duration: "1 bulan", price: 35000 },
        ],
      },
      {
        name: "ULTIMATE ANLIMIT",
        options: [
          { duration: "1 hari", price: 8000 },
          { duration: "3 hari", price: 18000 },
          { duration: "7 hari", price: 25000 },
          { duration: "1 bulan", price: 45000 },
        ],
      },
      { name: "ULTIMATE PRIVATE", options: [{ duration: "1 bulan", price: 125000 }] },
    ],
  },
  {
    id: "prime-video",
    category: "Streaming",
    name: "PRIME VIDEO",
    emoji: "📦",
    accent: "#0ea5e9",
    note: "limit screen 6 device, beberapa series tidak tersedia di Indonesia",
    plans: [
      {
        name: "SHARING",
        options: [
          { duration: "1 hari", price: 4000 },
          { duration: "3 hari", price: 8000 },
          { duration: "7 hari", price: 12000 },
        ],
      },
      { name: "ANLIMIT", options: [{ duration: "1 bulan", price: 25000 }] },
      { name: "PRIVATE", options: [{ duration: "1 bulan", price: 35000 }] },
    ],
  },
  {
    id: "viu",
    category: "Streaming",
    name: "VIU",
    emoji: "💛",
    accent: "#eab308",
    note: "max login 2 dev, anlimit bebas download tanpa batasan",
    plans: [
      {
        name: "PRIVATE ANLIMIT",
        options: [
          { duration: "1 hari", price: 3000 },
          { duration: "3 hari", price: 6000 },
          { duration: "7 hari", price: 10000 },
          { duration: "1 bulan", price: 15000 },
          { duration: "2 bulan", price: 20000 },
          { duration: "3 bulan", price: 25000 },
          { duration: "6 bulan", price: 40000 },
          { duration: "1 tahun", price: 50000 },
        ],
      },
      {
        name: "PRIVATE BIASA",
        options: [
          { duration: "1 bulan", price: 10000 },
          { duration: "2 bulan", price: 15000 },
          { duration: "3 bulan", price: 20000 },
          { duration: "6 bulan", price: 30000 },
          { duration: "1 tahun", price: 40000 },
        ],
      },
    ],
  },
  {
    id: "vidio",
    category: "Streaming",
    name: "VIDIO",
    emoji: "📺",
    accent: "#e11d48",
    note: "login 1 dev, disabled/banned = no garansi & replace",
    plans: [
      {
        name: "ALL DEVICE SHARING",
        options: [
          { duration: "1 hari", price: 10000 },
          { duration: "3 hari", price: 15000 },
          { duration: "7 hari", price: 20000 },
          { duration: "1 bulan", price: 35000 },
        ],
      },
      {
        name: "ALL DEVICE PRIVATE",
        options: [
          { duration: "1 hari", price: 12000 },
          { duration: "3 hari", price: 18000 },
          { duration: "7 hari", price: 25000 },
          { duration: "1 bulan", price: 55000 },
        ],
      },
      {
        name: "MOBILE SHARING",
        options: [
          { duration: "1 hari", price: 7000 },
          { duration: "3 hari", price: 12000 },
          { duration: "7 hari", price: 18000 },
          { duration: "1 bulan", price: 30000 },
        ],
      },
      {
        name: "MOBILE PRIVATE",
        options: [
          { duration: "1 hari", price: 10000 },
          { duration: "3 hari", price: 15000 },
          { duration: "7 hari", price: 20000 },
          { duration: "1 bulan", price: 40000 },
        ],
      },
    ],
  },
  {
    id: "bstation",
    category: "Streaming",
    name: "BSTATION",
    emoji: "🌸",
    accent: "#06b6d4",
    note: "akun seller, full garansi kecuali disabled",
    plans: [
      {
        name: "SHARING",
        options: [
          { duration: "1 hari", price: 5000 },
          { duration: "3 hari", price: 8000 },
          { duration: "7 hari", price: 11000 },
          { duration: "1 bulan", price: 15000 },
          { duration: "3 bulan", price: 25000 },
          { duration: "1 tahun", price: 45000 },
        ],
      },
      { name: "PRIVATE", options: [{ duration: "1 bulan", price: 40000 }] },
    ],
  },
  {
    id: "iqiyi",
    category: "Streaming",
    name: "IQIYI",
    emoji: "💚",
    accent: "#16a34a",
    note: "Standard limit 2U, HD 1080p, ada iklan || Premium limit 4U, 4K ultra HD, tidak ada iklan || full garansi kecuali disabled",
    plans: [
      {
        name: "STANDARD SHARING",
        options: [
          { duration: "1 hari", price: 4000 },
          { duration: "3 hari", price: 8000 },
          { duration: "5 hari", price: 10000 },
          { duration: "1 bulan", price: 15000 },
          { duration: "3 bulan", price: 30000 },
          { duration: "1 tahun", price: 40000 },
        ],
      },
      { name: "STANDARD ANLIMIT", options: [{ duration: "1 bulan", price: 25000 }] },
      { name: "STANDARD PRIVATE", options: [{ duration: "1 bulan", price: 40000 }] },
      {
        name: "PREMIUM SHARING",
        options: [
          { duration: "1 hari", price: 5000 },
          { duration: "3 hari", price: 10000 },
          { duration: "5 hari", price: 12000 },
          { duration: "7 hari", price: 15000 },
          { duration: "1 bulan", price: 25000 },
          { duration: "3 bulan", price: 40000 },
          { duration: "1 tahun", price: 55000 },
        ],
      },
      { name: "PREMIUM ANLIMIT", options: [{ duration: "1 bulan", price: 30000 }] },
      { name: "PREMIUM PRIVATE", options: [{ duration: "1 bulan", price: 45000 }] },
    ],
  },
  {
    id: "we-tv",
    category: "Streaming",
    name: "WE TV",
    emoji: "🧡",
    accent: "#f97316",
    note: "limit max 3U, TV take privat, full garansi kecuali disabled",
    plans: [
      {
        name: "SHARING",
        options: [
          { duration: "1 hari", price: 5000 },
          { duration: "3 hari", price: 7000 },
          { duration: "7 hari", price: 10000 },
          { duration: "1 bulan", price: 15000 },
          { duration: "3 bulan", price: 30000 },
        ],
      },
      { name: "ANLIMIT", options: [{ duration: "1 bulan", price: 25000 }] },
      { name: "PRIVATE", options: [{ duration: "1 bulan", price: 40000 }] },
    ],
  },
  {
    id: "loklok",
    category: "Streaming",
    name: "LOKLOK",
    emoji: "🎞️",
    accent: "#14b8a6",
    note: "full garansi kecuali disabled, akun seller, pastikan apk tersedia di device",
    plans: [
      {
        name: "BASIC SHARING",
        options: [
          { duration: "1 hari", price: 5000 },
          { duration: "3 hari", price: 8000 },
          { duration: "7 hari", price: 15000 },
          { duration: "1 bulan", price: 25000 },
        ],
      },
      {
        name: "BASIC PRIVATE",
        options: [
          { duration: "1 hari", price: 7000 },
          { duration: "3 hari", price: 15000 },
          { duration: "7 hari", price: 20000 },
          { duration: "1 bulan", price: 60000 },
        ],
      },
      {
        name: "STANDARD SHARING",
        options: [
          { duration: "1 hari", price: 8000 },
          { duration: "3 hari", price: 12000 },
          { duration: "7 hari", price: 17000 },
          { duration: "14 hari", price: 26000 },
          { duration: "1 bulan", price: 30000 },
        ],
      },
      { name: "STANDARD PRIVATE", options: [{ duration: "1 bulan", price: 85000 }] },
    ],
  },
  {
    id: "youku",
    category: "Streaming",
    name: "YOUKU",
    emoji: "🎀",
    accent: "#ec4899",
    note: "1 tahun garansi 6 bulan, full garansi kecuali disabled",
    plans: [
      {
        name: "SHARING",
        options: [
          { duration: "1 hari", price: 4000 },
          { duration: "3 hari", price: 7000 },
          { duration: "7 hari", price: 10000 },
          { duration: "1 bulan", price: 15000 },
          { duration: "3 bulan", price: 25000 },
          { duration: "1 tahun", price: 45000 },
        ],
      },
      {
        name: "PRIVATE",
        options: [
          { duration: "1 bulan", price: 45000 },
          { duration: "3 bulan", price: 85000 },
          { duration: "1 tahun", price: 245000 },
        ],
      },
    ],
  },
  {
    id: "rcti",
    category: "Streaming",
    name: "RCTI",
    emoji: "📡",
    accent: "#3b82f6",
    note: "",
    plans: [
      {
        name: "SHARING",
        options: [
          { duration: "1 hari", price: 6000 },
          { duration: "3 hari", price: 12000 },
          { duration: "7 hari", price: 15000 },
        ],
      },
      {
        name: "PRIVATE",
        options: [
          { duration: "1 hari", price: 8000 },
          { duration: "3 hari", price: 15000 },
          { duration: "7 hari", price: 24000 },
          { duration: "1 bulan", price: 35000 },
        ],
      },
    ],
  },
  {
    id: "gagaoolala",
    category: "Streaming",
    name: "GAGAOOLALA",
    emoji: "🌈",
    accent: "#a855f7",
    note: "",
    plans: [
      {
        name: "SHARING",
        options: [
          { duration: "1 hari", price: 5000 },
          { duration: "3 hari", price: 7000 },
          { duration: "7 hari", price: 12000 },
          { duration: "1 bulan", price: 20000 },
          { duration: "3 bulan", price: 30000 },
        ],
      },
    ],
  },
  {
    id: "mango-tv",
    category: "Streaming",
    name: "MANGO TV",
    emoji: "🥭",
    accent: "#f59e0b",
    note: "",
    plans: [{ name: "SHARING", options: [{ duration: "1 bulan", price: 15000 }] }],
  },
  {
    id: "viki",
    category: "Streaming",
    name: "VIKI",
    emoji: "💜",
    accent: "#6366f1",
    note: "",
    plans: [
      {
        name: "SHARING",
        options: [
          { duration: "1 bulan (plus)", price: 20000 },
          { duration: "1 bulan (standard)", price: 18000 },
        ],
      },
      {
        name: "PRIVATE",
        options: [
          { duration: "7 hari", price: 18000 },
          { duration: "1 bulan (plus)", price: 40000 },
          { duration: "1 bulan (standard)", price: 30000 },
        ],
      },
    ],
  },
  {
    id: "drakor-id",
    category: "Streaming",
    name: "DRAKOR ID",
    emoji: "🇰🇷",
    accent: "#ec4899",
    note: "full garansi kecuali disabled",
    plans: [
      {
        name: "SHARING",
        options: [
          { duration: "1 bulan", price: 15000 },
          { duration: "3 bulan", price: 35000 },
        ],
      },
      {
        name: "PRIVATE",
        options: [
          { duration: "1 bulan", price: 30000 },
          { duration: "3 bulan", price: 40000 },
        ],
      },
    ],
  },
  {
    id: "crunchyroll",
    category: "Streaming",
    name: "CRUNCHYROLL",
    emoji: "🍙",
    accent: "#f97316",
    note: "full garansi, akun seller, 1 tahun garansi 6 bulan",
    plans: [
      {
        name: "SHARING",
        options: [
          { duration: "7 hari", price: 12000 },
          { duration: "14 hari", price: 16000 },
          { duration: "1 bulan", price: 20000 },
          { duration: "1 tahun", price: 35000 },
        ],
      },
      {
        name: "PRIVATE",
        options: [
          { duration: "7 hari", price: 18000 },
          { duration: "14 hari", price: 24000 },
        ],
      },
    ],
  },
  {
    id: "dramaboz",
    category: "Streaming",
    name: "DRAMABOZ",
    emoji: "🎭",
    accent: "#9333ea",
    note: "via kode, web 35 aplikasi nonton, terdapat ribuan judul berbagai jenis series atau drama",
    plans: [
      {
        name: "AKSES WEB",
        options: [
          { duration: "3 hari", price: 15000 },
          { duration: "7 hari", price: 20000 },
          { duration: "1 bulan", price: 35000 },
        ],
      },
    ],
  },
  {
    id: "catchplay",
    category: "Streaming",
    name: "CATCHPLAY",
    emoji: "🎟️",
    accent: "#f43f5e",
    note: "",
    plans: [{ name: "SHARING", options: [{ duration: "1 bulan", price: 15000 }] }],
  },
  {
    id: "dramabox",
    category: "Streaming",
    name: "DRAMABOX",
    emoji: "🎁",
    accent: "#fb7185",
    note: "",
    plans: [
      {
        name: "SHARING",
        options: [
          { duration: "7 hari", price: 15000 },
          { duration: "1 bulan", price: 25000 },
          { duration: "3 bulan", price: 60000 },
        ],
      },
    ],
  },
  {
    id: "melolo",
    category: "Streaming",
    name: "MELOLO",
    emoji: "🍭",
    accent: "#c084fc",
    note: "",
    plans: [
      {
        name: "SHARING",
        options: [
          { duration: "1 hari", price: 8000 },
          { duration: "7 hari", price: 15000 },
          { duration: "1 bulan", price: 20000 },
          { duration: "3 bulan", price: 30000 },
        ],
      },
      {
        name: "PRIVATE",
        options: [
          { duration: "7 hari", price: 30000 },
          { duration: "1 bulan", price: 55000 },
        ],
      },
    ],
  },
  {
    id: "dramawave",
    category: "Streaming",
    name: "DRAMAWAVE",
    emoji: "🌊",
    accent: "#0ea5e9",
    note: "",
    plans: [
      {
        name: "SHARING LOGIN APP",
        options: [
          { duration: "1 hari", price: 15000 },
          { duration: "7 hari", price: 55000 },
        ],
      },
      {
        name: "PRIVATE LOGIN WEB",
        options: [
          { duration: "7 hari", price: 35000 },
          { duration: "1 bulan", price: 70000 },
        ],
      },
    ],
  },
  {
    id: "reelshort",
    category: "Streaming",
    name: "REELSHORT",
    emoji: "🎥",
    accent: "#e11d48",
    note: "",
    plans: [
      {
        name: "SHARING LOGIN APP",
        options: [
          { duration: "1 bulan", price: 20000 },
          { duration: "3 bulan", price: 38000 },
        ],
      },
    ],
  },
  {
    id: "shortmax",
    category: "Streaming",
    name: "SHORTMAX",
    emoji: "⚡",
    accent: "#f59e0b",
    note: "",
    plans: [
      {
        name: "SHARING LOGIN APP",
        options: [
          { duration: "7 hari", price: 20000 },
          { duration: "1 bulan", price: 25000 },
          { duration: "3 bulan", price: 45000 },
        ],
      },
      {
        name: "SHARING LOGIN WEB",
        options: [
          { duration: "7 hari", price: 20000 },
          { duration: "1 bulan", price: 35000 },
        ],
      },
      {
        name: "PRIVATE LOGIN WEB",
        options: [{ duration: "1 bulan", price: 75000 }],
      },
    ],
  },
  {
    id: "netshort",
    category: "Streaming",
    name: "NETSHORT",
    emoji: "🎬",
    accent: "#8b5cf6",
    note: "",
    plans: [
      {
        name: "SHARING LOGIN WEB",
        options: [
          { duration: "7 hari", price: 25000 },
          { duration: "1 bulan", price: 40000 },
        ],
      },
    ],
  },
  {
    id: "pine-drama",
    category: "Streaming",
    name: "PINE DRAMA",
    emoji: "🍍",
    accent: "#22c55e",
    note: "",
    plans: [
      {
        name: "SHARING LOGIN WEB",
        options: [
          { duration: "7 hari", price: 27000 },
          { duration: "1 bulan", price: 45000 },
        ],
      },
    ],
  },

  // ===================== DESAIN / EDIT =====================
  {
    id: "canva",
    category: "Desain/Edit",
    name: "CANVA",
    emoji: "🎨",
    accent: "#06b6d4",
    note: "sistem invite email, renewall tim",
    plans: [
      {
        name: "MEMBER",
        options: [
          { duration: "1 hari", price: 3000 },
          { duration: "3 hari", price: 5000 },
          { duration: "7 hari", price: 7000 },
          { duration: "1 bulan", price: 12000 },
          { duration: "2 bulan", price: 14000 },
          { duration: "3 bulan", price: 17000 },
          { duration: "4 bulan", price: 20000 },
          { duration: "5 bulan", price: 25000 },
          { duration: "6 bulan", price: 28000 },
          { duration: "1 tahun", price: 40000 },
        ],
      },
      {
        name: "ADD DESIGNER",
        options: [{ duration: "+ upgrade", price: 2000, displayPrice: "+2k" }],
      },
      {
        name: "EDUCATION LIFETIME",
        options: [
          { duration: "garansi 6 bulan", price: 35000 },
          { duration: "garansi 12 bulan", price: 45000 },
        ],
      },
    ],
  },
  {
    id: "capcut",
    category: "Desain/Edit",
    name: "CAPCUT",
    emoji: "✂️",
    accent: "#111827",
    note: "sharing android only, private alldev",
    plans: [
      {
        name: "SHARING 2U",
        options: [
          { duration: "1 hari", price: 9000 },
          { duration: "3 hari", price: 15000 },
          { duration: "7 hari", price: 20000 },
          { duration: "1 bulan", price: 45000 },
        ],
      },
      {
        name: "PRIVATE",
        options: [
          { duration: "1 hari", price: 10000 },
          { duration: "3 hari", price: 18000 },
          { duration: "7 hari", price: 25000 },
          { duration: "1 bulan", price: 60000 },
        ],
      },
    ],
  },
  {
    id: "meitu",
    category: "Desain/Edit",
    name: "MEITU",
    emoji: "🌷",
    accent: "#f472b6",
    note: "android only || ios kedetect no garansi or replace and refund",
    plans: [
      {
        name: "VIP SHARING",
        options: [
          { duration: "7 hari", price: 15000 },
          { duration: "14 hari", price: 20000 },
        ],
      },
      {
        name: "VIP PRIVATE",
        options: [
          { duration: "7 hari", price: 23000 },
          { duration: "14 hari", price: 28000 },
        ],
      },
      {
        name: "VIP+ SHARING",
        options: [
          { duration: "7 hari", price: 25000 },
          { duration: "14 hari", price: 30000 },
        ],
      },
      {
        name: "VIP+ PRIVATE",
        options: [
          { duration: "7 hari", price: 35000 },
          { duration: "14 hari", price: 45000 },
        ],
      },
    ],
  },
  {
    id: "dazzcam-ios",
    category: "Desain/Edit",
    name: "DAZZCAM IOS",
    emoji: "📷",
    accent: "#d97706",
    note: "garansi 6 bulan, butuh verifikasi otp",
    plans: [{ name: "LIFETIME", options: [{ duration: "Lifetime", price: 30000 }] }],
  },
  {
    id: "camscanner",
    category: "Desain/Edit",
    name: "CAMSCANNER",
    emoji: "📄",
    accent: "#0d9488",
    note: "akun seller",
    plans: [
      {
        name: "SHARING",
        options: [
          { duration: "1 bulan", price: 20000 },
          { duration: "6 bulan", price: 35000 },
        ],
      },
      { name: "PRIVATE", options: [{ duration: "1 bulan", price: 30000 }] },
    ],
  },
  {
    id: "alight-motion",
    category: "Desain/Edit",
    name: "ALIGHT MOTION",
    emoji: "🌀",
    accent: "#22c55e",
    note: "garansi 6 bulan",
    plans: [
      {
        name: "SHARING",
        options: [
          { duration: "1 bulan", price: 15000 },
          { duration: "1 tahun", price: 30000 },
        ],
      },
      {
        name: "PRIVATE",
        options: [
          { duration: "1 bulan", price: 35000 },
          { duration: "1 tahun", price: 50000 },
        ],
      },
    ],
  },
  {
    id: "beauty-plus",
    category: "Desain/Edit",
    name: "BEAUTY PLUS",
    emoji: "💄",
    accent: "#fb7185",
    note: "garansi 6 bulan, bisa ios & android",
    plans: [
      { name: "IOS LIFETIME", options: [{ duration: "Lifetime", price: 35000 }] },
      { name: "ANDROID LIFETIME", options: [{ duration: "Lifetime", price: 35000 }] },
    ],
  },
  {
    id: "picsart",
    category: "Desain/Edit",
    name: "PICSART",
    emoji: "🖌️",
    accent: "#a855f7",
    note: "",
    plans: [
      { name: "SHARING", options: [{ duration: "1 bulan", price: 15000 }] },
      { name: "PRIVATE", options: [{ duration: "1 bulan", price: 25000 }] },
    ],
  },
  {
    id: "lightroom",
    category: "Desain/Edit",
    name: "LIGHTROOM",
    emoji: "🌅",
    accent: "#3b82f6",
    note: "garansi 6 bulan",
    plans: [{ name: "SHARING", options: [{ duration: "1 tahun", price: 40000 }] }],
  },
  {
    id: "ibis-paint",
    category: "Desain/Edit",
    name: "IBIS PAINT",
    emoji: "🎀",
    accent: "#0ea5e9",
    note: "garansi 6 bulan",
    plans: [
      {
        name: "SHARING",
        options: [
          { duration: "6 bulan", price: 30000 },
          { duration: "1 tahun", price: 40000 },
        ],
      },
    ],
  },
  {
    id: "remini",
    category: "Desain/Edit",
    name: "REMINI",
    emoji: "🪄",
    accent: "#f43f5e",
    note: "garansi 6 bulan",
    plans: [
      {
        name: "SHARING",
        options: [
          { duration: "1 bulan", price: 20000 },
          { duration: "1 tahun", price: 40000 },
        ],
      },
      {
        name: "PRIVATE",
        options: [
          { duration: "7 hari", price: 14000 },
          { duration: "1 bulan", price: 35000 },
        ],
      },
    ],
  },
  {
    id: "vsco",
    category: "Desain/Edit",
    name: "VSCO",
    emoji: "🎞️",
    accent: "#475569",
    note: "garansi 6 bulan",
    plans: [
      {
        name: "SHARING PLUS",
        options: [
          { duration: "6 bulan", price: 25000 },
          { duration: "1 tahun", price: 35000 },
        ],
      },
      { name: "SHARING PRO", options: [{ duration: "1 tahun", price: 45000 }] },
    ],
  },
  {
    id: "wink",
    category: "Desain/Edit",
    name: "WINK",
    emoji: "😉",
    accent: "#ec4899",
    note: "full garansi, ios user detect dev no garansi & no refund",
    plans: [
      {
        name: "SHARING",
        options: [
          { duration: "7 hari", price: 20000 },
          { duration: "1 bulan", price: 38000 },
        ],
      },
      {
        name: "PRIVATE",
        options: [
          { duration: "7 hari", price: 25000 },
          { duration: "1 bulan", price: 60000 },
        ],
      },
    ],
  },

  // ===================== MUSIC =====================
  {
    id: "youtube",
    category: "Music",
    name: "YOUTUBE",
    emoji: "▶️",
    accent: "#ef4444",
    note: "incl yt biasa & yt musik, famp email cust, indplan email s/c fresh, full garansi",
    plans: [
      { name: "FAMPLAN", options: [{ duration: "1 bulan", price: 13000 }] },
      {
        name: "INDPLAN",
        options: [
          { duration: "1 bulan", price: 25000 },
          { duration: "3 bulan (no renew)", price: 65000 },
        ],
      },
    ],
  },
  {
    id: "spotify-replace",
    category: "Music",
    name: "SPOTIFY REPLACE",
    emoji: "🎧",
    accent: "#22c55e",
    note: "famplan bisa akun seller, replace followers following hilang",
    plans: [
      {
        name: "FAMPLAN",
        options: [
          { duration: "1 hari", price: 6000 },
          { duration: "3 hari", price: 10000 },
          { duration: "7 hari", price: 18000 },
          { duration: "1 bulan", price: 25000 },
          { duration: "2 bulan", price: 50000 },
        ],
      },
      {
        name: "INDPLAN",
        options: [
          { duration: "1 bulan", price: 35000 },
          { duration: "2 bulan", price: 55000 },
        ],
      },
    ],
  },
  {
    id: "spotify-legal",
    category: "Music",
    name: "SPOTIFY LEGAL",
    emoji: "🎶",
    accent: "#16a34a",
    note: "no replace, bisa akun sendiri region Pakistan, proses max 1x24 jam",
    plans: [
      {
        name: "INDPLAN",
        options: [
          { duration: "1 bulan", price: 45000 },
          { duration: "2 bulan", price: 87000 },
        ],
      },
      { name: "STUDENT", options: [{ duration: "1 bulan", price: 35000 }] },
    ],
  },

  // ===================== AI =====================
  {
    id: "chatgpt-go",
    category: "AI",
    name: "CHATGPT GO",
    emoji: "🤖",
    accent: "#10b981",
    note: "butuh otp, no codex, isi form monitoring",
    plans: [
      {
        name: "SHARING",
        options: [
          { duration: "1 hari", price: 8000 },
          { duration: "3 hari", price: 13000 },
          { duration: "7 hari", price: 17000 },
          { duration: "1 bulan", price: 37000 },
        ],
      },
      { name: "PRIVATE", options: [{ duration: "1 bulan", price: 95000 }] },
    ],
  },
  {
    id: "chatgpt-plus",
    category: "AI",
    name: "CHATGPT PLUS",
    emoji: "💡",
    accent: "#059669",
    note: "butuh otp, no codex, isi form monitoring, full garansi, disabled replace 1x",
    plans: [
      {
        name: "SHARING 8U",
        options: [
          { duration: "1 hari", price: 10000 },
          { duration: "3 hari", price: 15000 },
          { duration: "7 hari", price: 25000 },
          { duration: "1 bulan", price: 60000 },
        ],
      },
      {
        name: "SHARING 5U",
        options: [
          { duration: "1 hari", price: 15000 },
          { duration: "3 hari", price: 20000 },
          { duration: "7 hari", price: 30000 },
          { duration: "1 bulan", price: 70000 },
        ],
      },
      {
        name: "SHARING 3U",
        options: [
          { duration: "1 hari", price: 18000 },
          { duration: "3 hari", price: 25000 },
          { duration: "7 hari", price: 35000 },
          { duration: "1 bulan", price: 80000 },
        ],
      },
      { name: "PRIVATE", options: [{ duration: "1 bulan", price: 260000 }] },
    ],
  },
  {
    id: "claude",
    category: "AI",
    name: "CLAUDE",
    emoji: "🧡",
    accent: "#ea580c",
    note: "otp, no codex, cowork dsb, full garansi, akun disabled replace 1x, isi form monitoring",
    plans: [
      {
        name: "5 USER",
        options: [
          { duration: "1 hari", price: 40000 },
          { duration: "3 hari", price: 50000 },
          { duration: "7 hari", price: 60000 },
          { duration: "1 bulan", price: 150000 },
        ],
      },
      {
        name: "3 USER",
        options: [
          { duration: "1 hari", price: 45000 },
          { duration: "3 hari", price: 55000 },
          { duration: "7 hari", price: 75000 },
          { duration: "1 bulan", price: 170000 },
        ],
      },
      {
        name: "2 USER",
        options: [
          { duration: "1 hari", price: 50000 },
          { duration: "3 hari", price: 65000 },
          { duration: "7 hari", price: 100000 },
          { duration: "1 bulan", price: 250000 },
        ],
      },
      {
        name: "PRIVATE PRO",
        options: [
          { duration: "1 hari", price: 55000 },
          { duration: "3 hari", price: 120000 },
          { duration: "7 hari", price: 180000 },
          { duration: "1 bulan", price: 385000 },
        ],
      },
    ],
  },
  {
    id: "gamma-ai",
    category: "AI",
    name: "GAMMA AI",
    emoji: "📊",
    accent: "#7c3aed",
    note: "",
    plans: [{ name: "PRO SHARING", options: [{ duration: "1 bulan", price: 40000 }] }],
  },
  {
    id: "elicite-ai",
    category: "AI",
    name: "ELICITE AI",
    emoji: "🔬",
    accent: "#0ea5e9",
    note: "",
    plans: [
      { name: "PRO SHARING", options: [{ duration: "1 bulan", price: 40000 }] },
      { name: "PLUS SHARING", options: [{ duration: "1 bulan", price: 30000 }] },
    ],
  },
  {
    id: "humata-ai",
    category: "AI",
    name: "HUMATA AI",
    emoji: "📑",
    accent: "#6366f1",
    note: "",
    plans: [{ name: "SHARING", options: [{ duration: "1 bulan", price: 35000 }] }],
  },
  {
    id: "perplexity",
    category: "AI",
    name: "PERPLEXITY",
    emoji: "🔎",
    accent: "#14b8a6",
    note: "Harga belum tercantum — chat admin untuk info terbaru ya ✨",
    askAdmin: true,
    plans: [],
  },

  // ===================== SEMINAR =====================
  {
    id: "zoom",
    category: "Seminar",
    name: "ZOOM",
    emoji: "💻",
    accent: "#2563eb",
    note: "jam & harian sewa link, isi form monitoring, no rush proses 15-30 menit maximal",
    plans: [
      {
        name: "100 PESERTA",
        options: [
          { duration: "1 jam", price: 7000 },
          { duration: "2 jam", price: 10000 },
          { duration: "3 jam", price: 12000 },
          { duration: "1 hari", price: 15000 },
          { duration: "7 hari", price: 45000 },
          { duration: "1 bulan", price: 75000 },
        ],
      },
      {
        name: "300 PESERTA",
        options: [
          { duration: "1 jam", price: 15000 },
          { duration: "2 jam", price: 20000 },
          { duration: "1 hari", price: 35000 },
          { duration: "7 hari", price: 100000 },
          { duration: "1 bulan", price: 185000 },
        ],
      },
      {
        name: "500 PESERTA",
        options: [
          { duration: "1 jam", price: 25000 },
          { duration: "1 hari", price: 65000 },
          { duration: "7 hari", price: 250000 },
          { duration: "1 bulan", price: 350000 },
        ],
      },
      {
        name: "1000 PESERTA",
        options: [
          { duration: "1 jam", price: 45000 },
          { duration: "1 hari", price: 115000 },
          { duration: "7 hari", price: 335000 },
          { duration: "1 bulan", price: 500000 },
        ],
      },
    ],
  },

  // ===================== STUDENT =====================
  {
    id: "microsoft-365",
    category: "Student",
    name: "MICROSOFT 365",
    emoji: "📘",
    accent: "#2563eb",
    note: "sistem invite email",
    plans: [
      {
        name: "FAMPLAN",
        options: [
          { duration: "1 bulan", price: 15000 },
          { duration: "2 bulan", price: 25000 },
          { duration: "3 bulan", price: 30000 },
        ],
      },
    ],
  },
  {
    id: "gemini",
    category: "Student",
    name: "GEMINI",
    emoji: "🌟",
    accent: "#8b5cf6",
    note: "email c fresh, invt email",
    plans: [
      {
        name: "FAMPLAN",
        options: [
          { duration: "1 bulan", price: 25000 },
          { duration: "2 bulan", price: 40000 },
          { duration: "3 bulan", price: 55000 },
        ],
      },
    ],
  },
  {
    id: "grammarly",
    category: "Student",
    name: "GRAMMARLY",
    emoji: "✍️",
    accent: "#16a34a",
    note: "full garansi, akun seller",
    plans: [
      {
        name: "SHARING",
        options: [
          { duration: "1 bulan", price: 25000 },
          { duration: "2 bulan", price: 35000 },
          { duration: "3 bulan", price: 65000 },
          { duration: "1 tahun", price: 75000 },
        ],
      },
      {
        name: "PRIVATE",
        options: [
          { duration: "1 bulan", price: 55000 },
          { duration: "2 bulan", price: 65000 },
        ],
      },
    ],
  },
  {
    id: "scribd",
    category: "Student",
    name: "SCRIBD",
    emoji: "📖",
    accent: "#0d9488",
    note: "full garansi, akun seller",
    plans: [
      {
        name: "SHARING",
        options: [
          { duration: "1 bulan", price: 15000 },
          { duration: "2 bulan", price: 20000 },
          { duration: "3 bulan", price: 28000 },
        ],
      },
      { name: "PRIVATE", options: [{ duration: "1 bulan", price: 35000 }] },
    ],
  },
  {
    id: "deepl-pro",
    category: "Student",
    name: "DEEPL PRO",
    emoji: "🌐",
    accent: "#1d4ed8",
    note: "full garansi, akun seller",
    plans: [
      {
        name: "SHARING",
        options: [
          { duration: "1 hari", price: 7000 },
          { duration: "3 hari", price: 10000 },
          { duration: "7 hari", price: 15000 },
          { duration: "1 bulan", price: 30000 },
          { duration: "2 bulan", price: 50000 },
        ],
      },
      {
        name: "PRIVATE",
        options: [
          { duration: "1 hari", price: 11000 },
          { duration: "3 hari", price: 15000 },
          { duration: "7 hari", price: 25000 },
          { duration: "1 bulan", price: 40000 },
          { duration: "2 bulan", price: 70000 },
          { duration: "3 bulan", price: 90000 },
        ],
      },
    ],
  },
  {
    id: "quillbot",
    category: "Student",
    name: "QUILLBOT",
    emoji: "🪶",
    accent: "#22c55e",
    note: "",
    plans: [
      {
        name: "SHARING",
        options: [
          { duration: "1 hari", price: 5000 },
          { duration: "3 hari", price: 7000 },
          { duration: "7 hari", price: 15000 },
          { duration: "1 bulan", price: 30000 },
        ],
      },
      { name: "PRIVATE", options: [{ duration: "1 bulan", price: 60000 }] },
    ],
  },
  {
    id: "goodnotes-ios",
    category: "Student",
    name: "GOODNOTES IOS",
    emoji: "🗒️",
    accent: "#f59e0b",
    note: "garansi 6 bulan",
    plans: [
      {
        name: "LISENSI",
        options: [
          { duration: "1 tahun", price: 30000 },
          { duration: "Lifetime", price: 40000 },
        ],
      },
    ],
  },
  {
    id: "duolingo-super",
    category: "Student",
    name: "DUOLINGO SUPER",
    emoji: "🦉",
    accent: "#65a30d",
    note: "",
    plans: [
      {
        name: "FAMPLAN",
        options: [
          { duration: "1 hari", price: 7000 },
          { duration: "3 hari", price: 10000 },
          { duration: "7 hari", price: 15000 },
          { duration: "1 bulan", price: 20000 },
          { duration: "3 bulan", price: 40000 },
        ],
      },
      {
        name: "INDIVIDUAL",
        options: [
          { duration: "1 bulan", price: 30000 },
          { duration: "3 bulan", price: 45000 },
        ],
      },
    ],
  },
  {
    id: "wps-office",
    category: "Student",
    name: "WPS OFFICE",
    emoji: "📝",
    accent: "#ef4444",
    note: "garansi 6 bulan",
    plans: [
      {
        name: "SHARING",
        options: [
          { duration: "1 bulan", price: 20000 },
          { duration: "1 tahun", price: 30000 },
        ],
      },
      { name: "PRIVATE", options: [{ duration: "1 bulan", price: 40000 }] },
    ],
  },
  {
    id: "ilovepdf",
    category: "Student",
    name: "ILOVEPDF",
    emoji: "❤️",
    accent: "#dc2626",
    note: "garansi 6 bulan",
    plans: [
      {
        name: "SHARING",
        options: [
          { duration: "1 bulan", price: 15000 },
          { duration: "1 tahun", price: 35000 },
        ],
      },
      { name: "PRIVATE", options: [{ duration: "1 bulan", price: 35000 }] },
    ],
  },
  {
    id: "kilonotes",
    category: "Student",
    name: "KILONOTES",
    emoji: "📒",
    accent: "#a855f7",
    note: "",
    plans: [
      {
        name: "LIFETIME",
        options: [{ duration: "garansi 6 bulan", price: 35000 }],
      },
    ],
  },
  {
    id: "wattpad",
    category: "Student",
    name: "WATTPAD",
    emoji: "📙",
    accent: "#f97316",
    note: "garansi 6 bulan",
    plans: [
      {
        name: "SHARING",
        options: [
          { duration: "1 bulan", price: 15000 },
          { duration: "1 tahun", price: 35000 },
        ],
      },
      { name: "PRIVATE", options: [{ duration: "1 bulan", price: 40000 }] },
    ],
  },

  // ===================== LAINNYA =====================
  {
    id: "get-contact",
    category: "Lainnya",
    name: "GET CONTACT",
    emoji: "📞",
    accent: "#0ea5e9",
    note: "nomor aktif, terhubung ke WhatsApp, satu device",
    plans: [{ name: "PREMIUM", options: [{ duration: "1 bulan", price: 15000 }] }],
  },
  {
    id: "hma-vpn",
    category: "Lainnya",
    name: "HMA VPN",
    emoji: "🛡️",
    accent: "#eab308",
    note: "",
    plans: [
      { name: "SHARING", options: [{ duration: "1 bulan", price: 20000 }] },
      { name: "PRIVATE", options: [{ duration: "1 bulan", price: 35000 }] },
    ],
  },
  {
    id: "express-vpn",
    category: "Lainnya",
    name: "EXPRESS VPN",
    emoji: "🚀",
    accent: "#ef4444",
    note: "",
    plans: [
      { name: "SHARING", options: [{ duration: "1 bulan", price: 25000 }] },
      { name: "PRIVATE", options: [{ duration: "1 bulan", price: 40000 }] },
    ],
  },
  {
    id: "surfshark-vpn",
    category: "Lainnya",
    name: "SURFSHARK VPN",
    emoji: "🦈",
    accent: "#06b6d4",
    note: "",
    plans: [{ name: "SHARING", options: [{ duration: "1 bulan", price: 20000 }] }],
  },
  {
    id: "windscribe-vpn",
    category: "Lainnya",
    name: "WINDSCRIBE VPN",
    emoji: "🌬️",
    accent: "#3b82f6",
    note: "",
    plans: [{ name: "SHARING", options: [{ duration: "1 bulan", price: 20000 }] }],
  },
];

export const GUIDE_DATA = {
  orderSteps: [
    "Geser & pilih menu: cek aplikasi sesuai kategori, klik paket durasi yang diinginkan.",
    "Masukkan keranjang: klik tanda tambah \"+\", beberapa aplikasi bisa dipilih sekaligus.",
    "Checkout via WA: setelah selesai, lanjutkan transaksi via WhatsApp.",
  ],
  payments: [
    { name: "E-Wallet", desc: "DANA, OVO, GoPay, ShopeePay & lainnya" },
    { name: "QRIS", desc: "All payment QRIS scan langsung" },
    { name: "Bank Syariah Indonesia", desc: "Transfer rekening BSI" },
  ],
  warrantyText:
    "Garansi berlaku sesuai catatan/SNK tiap aplikasi. Hubungi admin via WhatsApp dengan bukti pembelian/screenshot kendala.",
  warrantyNote:
    "mengirimkan bukti login max 2 jam (durasi harian) & max 12 jam (durasi bulanan)",
  snkCapcut: [
    "3U / 2U terdapat limit.",
    "Jika limit tidak ada garansi, cukup menunggu maksimal 7 hari.",
    "Sharing hanya bisa stay 1 device Android saja sesuai durasi.",
    "PC / laptop / iOS wajib membeli private.",
    "Login maksimal 3 jam, jika terlewat akan kena lock & tidak ada garansi.",
    "Wajib kirim bukti login = claim garansi aktif.",
  ],
  snkAmazon: [
    "Tidak semua film dapat ditonton walau sudah berlangganan premium, karena film tertentu dibatasi wilayah dan ada yang harus disewa/dibeli secara terpisah.",
    "Akun menggunakan bill region random, sehingga katalog film dapat bervariasi dan acak sesuai region akun.",
    "Harap konfirmasi/bertanya kepada seller terhadap ketersediaan film/series yang ingin ditonton sebelum membeli/melakukan pembayaran.",
  ],
  canvaTopics: [
    "Perbedaan Member, Designer, Education",
    "Backup Project",
    "Perbedaan Canva Premium & Backfree",
  ],
};

// Testimoni real pelanggan myeonjiemarktt
export const INITIAL_TESTIMONIALS = [
  {
    id: "seed-jess",
    name: "Jess",
    rating: 5,
    app: "Pelanggan Setia",
    message:
      "Udah langganan. Selalu fast resp dan ga ada masalah. Seller jg ramah. Sangat rekomen!",
    createdAt: "20 Desember 2026, 15:20 WIB",
    colorIndex: 1,
  },
  {
    id: "seed-fel",
    name: "Fel",
    rating: 5,
    app: "Verified Buyer",
    message:
      "Thankyou kakk sudah amanah & gercep bantuu 🫶🏻 lancar2 semua urusan & sehat selalu yaa!",
    createdAt: "19 Desember 2026, 19:45 WIB",
    colorIndex: 1,
  },
  {
    id: "seed-tetoty",
    name: "tetoty",
    rating: 5,
    app: "Verified Buyer",
    message:
      "best paket pokoknya, kaka nya informatif bgttt & helpfull ++++++, aku sbg buyer jadi merasa terbantu bgt, karna + - nya juga di jelasinn, luvvvv🫶🏻💗",
    createdAt: "18 Desember 2026, 14:10 WIB",
    colorIndex: 2,
  },
  {
    id: "seed-urel",
    name: "urel",
    rating: 5,
    app: "Verified Buyer",
    message:
      "pertama kali beli disinii bnr bnr di bantuin bgt sama admin nyaa.. admin nyaa ramah bangett fastrespon jugaa, kalo ada kendala langsung cepet bngtt diusahain biar kendala nya cepet kelarr LUVV BGTT POKOKNYAAA SAMA PELAYANAN NYAA🫶🏻🤍",
    createdAt: "17 Desember 2026, 09:12 WIB",
    colorIndex: 0,
  },
];
