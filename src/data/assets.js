/**
 * FILE ASET & GAMBAR myeonjiemarktt
 * ---------------------------------
 * Ganti path gambar di bawah ini kapan saja kalau mau update logo, banner,
 * background, QRIS, foto galeri testimoni, atau gambar loyalty card.
 */

export const SHOP_ASSETS = {
  // Logo / Avatar profil toko
  logo: "/assets/aistudio/wabis_-_ava_fdca7854.png",

  // Banner / Header utama di beranda
  heroBanner: "/assets/aistudio/wabis_-_header_77457d54.png",

  // Background halaman (lavender lembut)
  background: "/assets/aistudio/Background__01273b09.jpeg",

  // Gambar QRIS (ganti string kosong "" dengan path gambar QRIS kamu nanti)
  qrisImage: "",

  // Gambar Loyalty Card 5 stempel (dari file yang kamu kirim!)
  loyaltyCards: [
    "/assets/aistudio/1_20261104_134437_0000_19eddc7c.png", // Stamp 1: Heart Pizza
    "/assets/aistudio/2_20261104_134437_0001_d19196c3.png", // Stamp 2: + Pink Croissant
    "/assets/aistudio/3_20261104_134437_0002_4b149a2d.png", // Stamp 3: + Blueberry Cake
    "/assets/aistudio/4_20261104_134437_0003_7a915f0a.png", // Stamp 4: + Strawberry Tart
    "/assets/aistudio/5_20261104_134437_0004_a1069cf6.png", // Stamp 5: + Rose Cupcake (FULL = Diskon 10k)
  ],

  // Slot galeri bukti testimoni (mudah diganti dengan URL/path screenshot bukti kamu)
  testimonialGallery: [
    {
      id: "proof-1",
      title: "Order Netflix 1P1U Cepat",
      caption: "Slot gambar bukti #1 — ganti path di src/data/assets.js",
      image: "",
      emoji: "🎬",
    },
    {
      id: "proof-2",
      title: "Canva Pro & CapCut Done",
      caption: "Slot gambar bukti #2 — ganti path di src/data/assets.js",
      image: "",
      emoji: "🎨",
    },
    {
      id: "proof-3",
      title: "Claim Loyalty Card Diskon 10k",
      caption: "Slot gambar bukti #3 — ganti path di src/data/assets.js",
      image: "",
      emoji: "🧁",
    },
    {
      id: "proof-4",
      title: "Zoom Seminar Amanah",
      caption: "Slot gambar bukti #4 — ganti path di src/data/assets.js",
      image: "",
      emoji: "💻",
    },
  ],
};
