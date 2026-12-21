import { useState } from "react";
import {
  ChevronDown,
  CreditCard,
  ExternalLink,
  FileText,
  FolderHeart,
  HeartHandshake,
  MessageCircle,
  Palette,
  QrCode,
  ShieldAlert,
  ShoppingBag,
} from "lucide-react";
import { GUIDE_DATA, SHOP_INFO } from "../data/data.js";
import { SHOP_ASSETS } from "../data/assets.js";
import { buildWhatsAppUrl } from "../utils/helpers";

type AccordionId = "order" | "payment" | "warranty" | "snk" | "canva" | "links";

export function GuideView() {
  const [openSection, setOpenSection] = useState<AccordionId | null>("order");

  const toggle = (id: AccordionId) => {
    setOpenSection((prev) => (prev === id ? null : id));
  };

  const warrantyUrl = buildWhatsAppUrl(
    SHOP_INFO.whatsapp,
    `Halo kak ${SHOP_INFO.name} 🥐\nAku mau claim garansi nih 🥹\n\n📱 Aplikasi & Paket: \n📧 Email/Username akun: \n📝 Kendala: \n\n(Bukti pembelian & screenshot kendala aku kirim di bawah ya kak 💕)`
  );

  const items: Array<{
    id: AccordionId;
    title: string;
    subtitle: string;
    emoji: string;
    icon: typeof ShoppingBag;
  }> = [
    {
      id: "order",
      title: "A) Cara Order ♡",
      subtitle: "3 langkah mudah pesan aplikasi premium",
      emoji: "🛒",
      icon: ShoppingBag,
    },
    {
      id: "payment",
      title: "B) Jenis Pembayaran",
      subtitle: "E-Wallet, QRIS, dan Bank Syariah Indonesia",
      emoji: "💳",
      icon: CreditCard,
    },
    {
      id: "warranty",
      title: "C) Claim Garansi",
      subtitle: "Syarat & tombol klaim cepat ke admin",
      emoji: "🛡️",
      icon: HeartHandshake,
    },
    {
      id: "snk",
      title: "D) SNK per Aplikasi",
      subtitle: "Ketentuan penting CapCut & Amazon Prime",
      emoji: "📌",
      icon: ShieldAlert,
    },
    {
      id: "canva",
      title: "E) Penjelasan Canva",
      subtitle: "Member, Designer, Education & Backfree",
      emoji: "🎨",
      icon: Palette,
    },
    {
      id: "links",
      title: "F) Link Tambahan",
      subtitle: "Saluran WhatsApp, profil toko & dokumen pricelist",
      emoji: "🔗",
      icon: FolderHeart,
    },
  ];

  return (
    <div className="space-y-5 animate-fade-slide">
      <div className="bakery-glass rounded-[2rem] p-5 sm:p-6 bakery-dashed glow-card">
        <h2 className="font-display text-2xl sm:text-3xl font-bold text-lavender-900 glow-text-soft">
          Panduan & SNK Toko 📖
        </h2>
        <p className="text-xs sm:text-sm font-semibold text-lavender-700 mt-1">
          Yuk baca dulu biar order makin lancar, amanah, dan nyaman 🧸✨
        </p>
      </div>

      <div className="space-y-3">
        {items.map((item) => {
          const isOpen = openSection === item.id;
          const Icon = item.icon;
          return (
            <section
              key={item.id}
              className="bakery-glass rounded-3xl bakery-dashed glow-card overflow-hidden"
            >
              <button
                type="button"
                onClick={() => toggle(item.id)}
                aria-expanded={isOpen}
                className="w-full min-h-[72px] p-4 sm:p-5 flex items-center justify-between gap-3 text-left hover:bg-white/60 transition-colors cursor-pointer"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <span className="w-12 h-12 rounded-2xl bg-gradient-to-br from-lavender-100 to-pink-100 flex items-center justify-center text-2xl shrink-0 shadow-inner">
                    {item.emoji}
                  </span>
                  <div className="min-w-0">
                    <h3 className="font-display font-bold text-base sm:text-lg text-lavender-900 leading-tight">
                      {item.title}
                    </h3>
                    <p className="text-xs font-semibold text-lavender-700 mt-0.5 flex items-center gap-1.5">
                      <Icon className="w-3.5 h-3.5 text-berry-500 shrink-0 hidden sm:inline" />
                      <span className="truncate">{item.subtitle}</span>
                    </p>
                  </div>
                </div>
                <span
                  className={`w-9 h-9 rounded-xl bg-lavender-100 flex items-center justify-center text-lavender-700 shrink-0 transition-transform duration-200 ${
                    isOpen ? "rotate-180 bg-pink-100 text-berry-600" : ""
                  }`}
                >
                  <ChevronDown className="w-4 h-4" />
                </span>
              </button>

              {isOpen && (
                <div className="px-4 sm:px-6 pb-5 pt-2 border-t border-dashed border-lavender-200 bg-white/60 space-y-4 text-sm font-semibold text-lavender-900">
                  {/* A: Cara Order */}
                  {item.id === "order" && (
                    <ol className="space-y-3">
                      {GUIDE_DATA.orderSteps.map((step, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-3 bg-white rounded-2xl p-3.5 border border-lavender-200"
                        >
                          <span className="w-7 h-7 rounded-xl bg-gradient-to-r from-berry-500 to-lavender-500 text-white font-display font-bold text-xs flex items-center justify-center shrink-0">
                            {idx + 1}
                          </span>
                          <span className="leading-relaxed">{step}</span>
                        </li>
                      ))}
                    </ol>
                  )}

                  {/* B: Pembayaran + QRIS Slot */}
                  {item.id === "payment" && (
                    <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-start">
                      <div className="md:col-span-7 space-y-2.5">
                        {GUIDE_DATA.payments.map((pay) => (
                          <div
                            key={pay.name}
                            className="bg-white rounded-2xl p-3.5 border border-lavender-200 space-y-0.5"
                          >
                            <p className="font-display font-bold text-lavender-900">
                              {pay.name}
                            </p>
                            <p className="text-xs text-lavender-700">{pay.desc}</p>
                          </div>
                        ))}
                      </div>
                      <div className="md:col-span-5">
                        {SHOP_ASSETS.qrisImage ? (
                          <img
                            src={SHOP_ASSETS.qrisImage}
                            alt="QRIS Pembayaran myeonjiemarktt"
                            referrerPolicy="no-referrer"
                            className="w-full rounded-2xl border-2 border-lavender-200 shadow-sm"
                          />
                        ) : (
                          <div className="rounded-2xl border-2 border-dashed border-lavender-300 bg-gradient-to-br from-lavender-50 to-pink-50 p-5 text-center space-y-2">
                            <QrCode className="w-10 h-10 text-lavender-500 mx-auto" />
                            <p className="font-display font-bold text-sm text-lavender-900">
                              Slot Gambar QRIS
                            </p>
                            <p className="text-[11px] text-lavender-700 leading-snug">
                              Ganti <code className="font-mono bg-white px-1 rounded">qrisImage</code> di <code className="font-mono bg-white px-1 rounded">src/data/assets.js</code> atau minta QRIS via WhatsApp saat checkout 💕
                            </p>
                          </div>
                        )}
                      </div>
                    </div>
                  )}

                  {/* C: Claim Garansi */}
                  {item.id === "warranty" && (
                    <div className="space-y-3">
                      <p className="leading-relaxed bg-white rounded-2xl p-4 border border-lavender-200">
                        {GUIDE_DATA.warrantyText}
                      </p>
                      <div className="rounded-2xl bg-amber-50 border-2 border-dashed border-amber-300 px-4 py-3 text-xs sm:text-sm font-bold text-cocoa-800 leading-relaxed">
                        📝 Noted: {GUIDE_DATA.warrantyNote}
                      </div>
                      <a
                        href={warrantyUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover-bounce glow-btn-primary min-h-[48px] px-5 py-3 rounded-2xl bg-gradient-to-r from-berry-500 to-lavender-500 text-white font-display font-bold text-sm inline-flex items-center justify-center gap-2"
                      >
                        <MessageCircle className="w-5 h-5" />
                        <span>Claim Garansi via WhatsApp</span>
                      </a>
                    </div>
                  )}

                  {/* D: SNK per aplikasi */}
                  {item.id === "snk" && (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {/* CapCut */}
                      <div className="bg-white rounded-2xl p-4 border border-lavender-200 space-y-2.5">
                        <h4 className="font-display font-bold text-base text-lavender-900">
                          ✂️ SNK CapCut
                        </h4>
                        <ol className="list-decimal list-inside space-y-1.5 text-xs sm:text-sm leading-relaxed text-lavender-800">
                          {GUIDE_DATA.snkCapcut.map((line, i) => (
                            <li key={i}>{line}</li>
                          ))}
                        </ol>
                        <p className="text-xs font-bold text-rose-600 pt-1">
                          ‼️ Membeli = setuju ‼️
                        </p>
                      </div>

                      {/* Amazon */}
                      <div className="bg-white rounded-2xl p-4 border border-lavender-200 space-y-2.5">
                        <h4 className="font-display font-bold text-base text-lavender-900">
                          📦 SNK Amazon
                        </h4>
                        <ul className="list-disc list-inside space-y-1.5 text-xs sm:text-sm leading-relaxed text-lavender-800">
                          {GUIDE_DATA.snkAmazon.map((line, i) => (
                            <li key={i}>{line}</li>
                          ))}
                        </ul>
                        <p className="text-xs font-bold text-rose-600 pt-1">
                          ‼️ Membeli = setuju ‼️
                        </p>
                      </div>
                    </div>
                  )}

                  {/* E: Penjelasan Canva */}
                  {item.id === "canva" && (
                    <div className="space-y-3">
                      <ul className="space-y-2">
                        {GUIDE_DATA.canvaTopics.map((topic, i) => (
                          <li
                            key={i}
                            className="bg-white rounded-2xl px-4 py-2.5 border border-lavender-200 flex items-center gap-2"
                          >
                            <span>🎨</span>
                            <span>{topic}</span>
                          </li>
                        ))}
                      </ul>
                      <a
                        href={SHOP_INFO.links.canvaExplanation}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover-bounce min-h-[48px] px-5 py-3 rounded-2xl bg-gradient-to-r from-sky-500 to-lavender-500 text-white font-display font-bold text-sm inline-flex items-center justify-center gap-2 shadow-md"
                      >
                        <ExternalLink className="w-4 h-4" />
                        <span>Baca penjelasan lengkap</span>
                      </a>
                    </div>
                  )}

                  {/* F: Link Tambahan */}
                  {item.id === "links" && (
                    <div className="flex flex-col gap-3">
                      <a
                        href={SHOP_INFO.links.whatsappChannel}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover-bounce min-h-[50px] px-5 py-3 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-500 text-white font-display font-bold text-sm inline-flex items-center justify-center gap-2 shadow-md"
                      >
                        <MessageCircle className="w-5 h-5" />
                        <span>Channel WhatsApp myeonjiemarktt</span>
                        <ExternalLink className="w-4 h-4 text-white/90" />
                      </a>
                      <div className="flex flex-col sm:flex-row gap-3">
                        <a
                          href={SHOP_INFO.links.profileDrive}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="hover-bounce flex-1 min-h-[50px] px-5 py-3 rounded-2xl bg-white border-2 border-lavender-300 hover:border-berry-400 text-lavender-900 font-display font-bold text-sm inline-flex items-center justify-center gap-2 shadow-sm"
                        >
                          <FolderHeart className="w-5 h-5 text-berry-500" />
                          <span>Profil Toko (Drive)</span>
                          <ExternalLink className="w-4 h-4 text-lavender-500" />
                        </a>
                        <a
                          href={SHOP_INFO.links.fullPricelistDoc}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="hover-bounce flex-1 min-h-[50px] px-5 py-3 rounded-2xl bg-white border-2 border-lavender-300 hover:border-berry-400 text-lavender-900 font-display font-bold text-sm inline-flex items-center justify-center gap-2 shadow-sm"
                        >
                          <FileText className="w-5 h-5 text-lavender-600" />
                          <span>Pricelist Lengkap (Docs)</span>
                          <ExternalLink className="w-4 h-4 text-lavender-500" />
                        </a>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </section>
          );
        })}
      </div>
    </div>
  );
}
