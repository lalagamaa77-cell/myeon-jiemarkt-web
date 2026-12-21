import {
  Award,
  BookOpen,
  CalendarHeart,
  CheckCircle2,
  Clock,
  Heart,
  MessageCircle,
  QrCode,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
} from "lucide-react";
import { CATEGORIES, LOYALTY_CONFIG, SHOP_INFO } from "../data/data.js";
import { SHOP_ASSETS } from "../data/assets.js";
import type { StoreOpenStatus } from "../utils/helpers";
import { buildWhatsAppUrl } from "../utils/helpers";
import type { TabId } from "../types";

interface HomeViewProps {
  storeStatus: StoreOpenStatus;
  onNavigate: (tab: TabId, category?: string) => void;
  totalApps: number;
}

const ICON_MAP = {
  shield: ShieldCheck,
  award: Award,
  calendar: CalendarHeart,
  heart: Heart,
} as const;

export function HomeView({ storeStatus, onNavigate, totalApps }: HomeViewProps) {
  const waQuickLink = buildWhatsAppUrl(
    SHOP_INFO.whatsapp,
    `Halo kak ${SHOP_INFO.name} 🥐✨\nAku mau tanya-tanya aplikasi premium nih 🧸💕`
  );

  return (
    <div className="space-y-7 animate-fade-slide">
      {/* HERO CARD */}
      <section className="relative overflow-hidden rounded-[2rem] bakery-glass bakery-dashed glow-card p-5 sm:p-8 lg:p-10">
        {/* Moving cute bakery stickers inside hero corners */}
        <span
          aria-hidden="true"
          className="pointer-events-none select-none absolute -top-2 right-5 text-3xl sm:text-4xl animate-float-slow opacity-90"
        >
          🥐
        </span>
        <span
          aria-hidden="true"
          className="pointer-events-none select-none absolute bottom-4 right-8 text-2xl sm:text-3xl animate-float-reverse opacity-85"
        >
          🧁
        </span>
        <span
          aria-hidden="true"
          className="pointer-events-none select-none absolute top-14 left-4 text-xl sm:text-2xl animate-bakery-bounce opacity-80 hidden sm:inline"
        >
          🍩
        </span>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-center relative z-10">
          {/* Left: Identity & CTAs */}
          <div className="lg:col-span-6 space-y-4 text-center lg:text-left">
            {/* Open / Closed badge pill */}
            <div className="flex justify-center lg:justify-start">
              <div
                className={`inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs sm:text-sm font-bold shadow-sm border transition-colors ${
                  storeStatus.isOpen
                    ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                    : "bg-rose-50 text-rose-700 border-rose-200"
                }`}
              >
                {storeStatus.isOpen ? (
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                ) : (
                  <Clock className="w-4 h-4 text-rose-500 shrink-0" />
                )}
                <span>{storeStatus.badgeText}</span>
              </div>
            </div>

            {/* Avatar + Glowing moving store name */}
            <div className="flex flex-col sm:flex-row items-center lg:items-center justify-center lg:justify-start gap-4">
              <div className="relative shrink-0">
                <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full p-1 bg-gradient-to-tr from-berry-400 via-lavender-300 to-cream-200 shadow-lg animate-wiggle">
                  <img
                    src={SHOP_ASSETS.logo}
                    alt={`Logo ${SHOP_INFO.name}`}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover rounded-full bg-lavender-100"
                    onError={(e) => {
                      e.currentTarget.style.display = "none";
                    }}
                  />
                </div>
                <span
                  aria-hidden="true"
                  className="absolute -bottom-1 -right-1 text-2xl animate-bakery-bounce"
                >
                  🎀
                </span>
              </div>

              <div className="space-y-1">
                <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight leading-tight inline-flex items-center justify-center lg:justify-start gap-2 flex-wrap">
                  <span
                    aria-hidden="true"
                    className="inline-block animate-bakery-bounce text-3xl sm:text-4xl"
                  >
                    🧁
                  </span>
                  <span className="title-glow-animated">{SHOP_INFO.name}</span>
                  <span
                    aria-hidden="true"
                    className="inline-block animate-wiggle text-3xl sm:text-4xl"
                  >
                    🥐
                  </span>
                </h1>
                <p className="text-xs sm:text-sm font-bold text-lavender-700 glow-text-soft">
                  {SHOP_INFO.subWording}
                </p>
              </div>
            </div>

            {/* Exact tagline from user */}
            <p className="text-xs sm:text-sm leading-relaxed text-lavender-900/90 bg-lavender-50/85 rounded-2xl px-4 py-3 border border-lavender-200/80 break-words">
              {SHOP_INFO.tagline}
            </p>

            {/* Closed notice */}
            {!storeStatus.isOpen && (
              <p className="text-xs sm:text-sm font-semibold text-rose-700 bg-rose-50/90 border border-rose-200 rounded-2xl px-4 py-2.5">
                {storeStatus.subText} — order tetap bisa masuk keranjang kok ✨
              </p>
            )}

            {/* 3 Cute Candy-Pill Quick Actions (2 top + 1 center bottom) */}
            <div className="pt-2 space-y-2.5 max-w-md mx-auto lg:mx-0">
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => onNavigate("pricelist")}
                  className="hover-bounce min-h-[50px] px-4 py-2.5 rounded-full bg-[#e43d8a] hover:bg-[#d62e7b] text-white font-display font-bold text-sm sm:text-base inline-flex items-center justify-center gap-2 border-2 border-[#c82a72]/40 shadow-[0_4px_0_#b52163,0_10px_20px_rgba(228,61,138,0.28)] active:translate-y-0.5 cursor-pointer whitespace-nowrap"
                >
                  <BookOpen className="w-4 h-4 sm:w-5 sm:h-5 shrink-0" />
                  <span>Lihat Pricelist</span>
                </button>

                <button
                  type="button"
                  onClick={() => onNavigate("stock")}
                  className="hover-bounce min-h-[50px] px-4 py-2.5 rounded-full bg-[#d8f7ee] hover:bg-[#c5f0e3] text-[#1f2937] font-display font-bold text-sm sm:text-base inline-flex items-center justify-center gap-2 border-2 border-[#9ee0cb] shadow-[0_4px_0_#88d2ba,0_8px_16px_rgba(16,185,129,0.12)] active:translate-y-0.5 cursor-pointer whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4 sm:w-5 sm:h-5 text-[#111827] shrink-0" />
                  <span>Tanya Stok</span>
                </button>
              </div>

              <div className="flex justify-center">
                <button
                  type="button"
                  onClick={() => onNavigate("loyalty")}
                  className="hover-bounce min-h-[50px] px-7 py-2.5 rounded-full bg-[#fff5c4] hover:bg-[#ffef9e] text-[#2f1452] font-display font-bold text-sm sm:text-base inline-flex items-center justify-center gap-2 border-2 border-[#eed37b] shadow-[0_4px_0_#dfbf5f,0_8px_16px_rgba(245,158,11,0.14)] active:translate-y-0.5 cursor-pointer whitespace-nowrap"
                >
                  <QrCode className="w-4 h-4 sm:w-5 sm:h-5 text-[#be123c] shrink-0" />
                  <span>Loyalty Card</span>
                </button>
              </div>

              <div className="flex justify-center lg:justify-start pt-1">
                <a
                  href={waQuickLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-lavender-800 hover:text-berry-600 transition-colors"
                >
                  <MessageCircle className="w-4 h-4 text-emerald-500" />
                  <span>Chat WhatsApp Langsung ({SHOP_INFO.whatsappDisplay}) · {totalApps} App</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right: User's gorgeous Bakery Header Artwork */}
          <div className="lg:col-span-6">
            <div className="relative rounded-3xl overflow-hidden border-2 border-white shadow-xl bg-lavender-100 aspect-[16/9]">
              <img
                src={SHOP_ASSETS.heroBanner}
                alt={`Banner toko bakery ${SHOP_INFO.name}`}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover transition-transform duration-700 hover:scale-[1.03]"
                onError={(e) => {
                  e.currentTarget.style.display = "none";
                }}
              />
              {/* Subtle bottom overlay badge */}
              <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between gap-2 bg-white/85 backdrop-blur-md rounded-2xl px-3.5 py-2 border border-lavender-200/80 shadow-sm">
                <div className="flex items-center gap-2 text-xs font-bold text-lavender-800 truncate">
                  <Sparkles className="w-4 h-4 text-berry-500 shrink-0" />
                  <span className="truncate">Kedai Aplikasi Premium Bakery</span>
                </div>
                <span className="text-[11px] font-bold text-berry-600 whitespace-nowrap shrink-0">
                  {storeStatus.wibTimeText}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* MOVING BAKERY MARQUEE RIBBON */}
      <div
        aria-hidden="true"
        className="overflow-hidden rounded-2xl bg-gradient-to-r from-lavender-500 via-berry-400 to-lavender-500 py-2.5 shadow-md text-white select-none"
      >
        <div className="flex w-max animate-marquee whitespace-nowrap font-display text-sm font-semibold tracking-wide">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex items-center gap-6 px-3">
              <span>🥐 Fresh Apps Every Day</span>
              <span>✨ Amanah & Bergaransi</span>
              <span>🧸 Since 2023</span>
              <span>🧁 +1k Proof Customer</span>
              <span>🎀 E-Wallet · QRIS · BSI</span>
              <span>🍰 Min. 20k = 1 Stamp Loyalty Card</span>
              <span>🍩 5 Stamp = Diskon 10k!</span>
            </div>
          ))}
        </div>
      </div>

      {/* HIGHLIGHTS GRID (4 columns) */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        {SHOP_INFO.highlights.map((item, idx) => {
          const Icon = ICON_MAP[item.icon as keyof typeof ICON_MAP] || Sparkles;
          return (
            <div
              key={item.label}
              className="hover-bounce bakery-glass rounded-3xl p-4 sm:p-5 bakery-dashed glow-card flex flex-col items-center text-center gap-2"
              style={{ animationDelay: `${idx * 60}ms` }}
            >
              <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-lavender-100 to-pink-100 flex items-center justify-center text-berry-500 shadow-inner">
                <Icon className="w-5 h-5" />
              </div>
              <h2 className="font-display font-bold text-base sm:text-lg text-lavender-900">
                {item.label}
              </h2>
              <p className="text-xs font-semibold text-lavender-700/85 leading-snug">
                {item.desc}
              </p>
              {item.label === "+1k Proof" && (
                <a
                  href={SHOP_INFO.links.testimonialTelegram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[11px] font-bold text-berry-600 hover:text-berry-500 underline underline-offset-2 mt-0.5"
                >
                  🔗 t.me/testimonimyeonjiemarktt
                </a>
              )}
            </div>
          );
        })}
      </section>

      {/* QUICK CATEGORY SHORTCUTS */}
      <section className="bakery-glass rounded-[2rem] p-5 sm:p-6 bakery-dashed glow-card space-y-4">
        <div className="flex items-center justify-between gap-3">
          <div>
            <h2 className="font-display text-xl sm:text-2xl font-bold text-lavender-900 glow-text-soft">
              Pilih Etalase Menu 🍰
            </h2>
            <p className="text-xs sm:text-sm font-semibold text-lavender-700">
              Langsung lompat ke kategori aplikasi favoritmu ya bestie!
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate("pricelist")}
            className="text-xs sm:text-sm font-bold text-berry-600 hover:text-berry-500 whitespace-nowrap shrink-0 cursor-pointer"
          >
            Semua →
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2.5 sm:gap-3">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => onNavigate("pricelist", cat.id)}
              className="hover-bounce min-h-[76px] rounded-2xl bg-white/90 hover:bg-pink-50 border border-lavender-200 hover:border-berry-400 p-3 flex flex-col items-center justify-center gap-1.5 shadow-sm cursor-pointer"
            >
              <span className="text-2xl">{cat.emoji}</span>
              <span className="font-display font-semibold text-xs sm:text-sm text-lavender-900 whitespace-nowrap">
                {cat.label}
              </span>
            </button>
          ))}
        </div>
      </section>

      {/* LOYALTY CARD & PAYMENT PREVIEW */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        {/* Loyalty Teaser */}
        <div className="lg:col-span-7 bakery-glass rounded-[2rem] p-5 sm:p-6 bakery-dashed-pink glow-card flex flex-col sm:flex-row items-center gap-5">
          <div className="w-32 sm:w-36 shrink-0 rounded-2xl overflow-hidden border-2 border-white shadow-lg rotate-[-2deg] hover:rotate-0 transition-transform bg-lavender-100">
            <img
              src={SHOP_ASSETS.loyaltyCards[4]}
              alt="Preview Loyalty Card myeonjiemarktt 5 stamp diskon 10k"
              referrerPolicy="no-referrer"
              className="w-full h-auto object-cover"
            />
          </div>
          <div className="space-y-2.5 text-center sm:text-left">
            <h3 className="font-display text-xl sm:text-2xl font-bold text-berry-600 glow-text-soft">
              Loyalty Card Bakery 🧁
            </h3>
            <p className="text-sm font-semibold text-lavender-900">
              {LOYALTY_CONFIG.rewardSubtitle}!
            </p>
            <p className="text-xs font-semibold text-lavender-700 leading-relaxed">
              {LOYALTY_CONFIG.minOrderText} · {LOYALTY_CONFIG.validityText}.
              Yuk kumpulkan 5 pastry stamp gemas bareng {SHOP_INFO.name}!
            </p>
            <div className="pt-1">
              <button
                type="button"
                onClick={() => onNavigate("loyalty")}
                className="hover-bounce min-h-[44px] px-5 py-2.5 rounded-2xl bg-gradient-to-r from-lavender-500 to-berry-500 text-white font-display font-semibold text-sm inline-flex items-center gap-2 shadow-md cursor-pointer"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>Cek Kartu Stempelku</span>
              </button>
            </div>
          </div>
        </div>

        {/* Payments & Store Notes */}
        <div className="lg:col-span-5 bakery-glass rounded-[2rem] p-5 sm:p-6 bakery-dashed glow-card flex flex-col justify-between gap-4">
          <div className="space-y-2">
            <h3 className="font-display text-xl font-bold text-lavender-900">
              Metode Pembayaran 💳
            </h3>
            <p className="text-xs sm:text-sm font-semibold text-lavender-700">
              Bisa bayar super praktis lewat:
            </p>
            <div className="space-y-2 pt-1">
              {SHOP_INFO.payments.map((pay) => (
                <div
                  key={pay}
                  className="flex items-center gap-2.5 bg-white/90 rounded-2xl px-3.5 py-2.5 border border-lavender-200 font-bold text-sm text-lavender-900"
                >
                  <CheckCircle2 className="w-4 h-4 text-berry-500 shrink-0" />
                  <span>{pay}</span>
                </div>
              ))}
            </div>
          </div>

          <button
            type="button"
            onClick={() => onNavigate("panduan")}
            className="hover-bounce min-h-[44px] w-full rounded-2xl bg-lavender-100 hover:bg-lavender-200 text-lavender-800 font-display font-semibold text-sm px-4 py-2.5 transition-colors cursor-pointer"
          >
            Baca Cara Order & SNK →
          </button>
        </div>
      </section>
    </div>
  );
}
