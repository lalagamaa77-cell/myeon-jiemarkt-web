import { useEffect, useState } from "react";
import { ExternalLink, ImagePlus, Send, Star, Trash2 } from "lucide-react";
import { INITIAL_TESTIMONIALS, PRICELIST, SHOP_INFO } from "../data/data.js";
import { SHOP_ASSETS } from "../data/assets.js";
import { formatIndonesianDateTime } from "../utils/helpers";
import type { TestimonialItem } from "../types";

const STORAGE_KEY = "myeonjiemarktt_testimonials_v2";
const LEGACY_STORAGE_KEY = "myeonjiemarktt_testimonials_v1";

const NOTE_STYLES = [
  { bg: "bg-cream-50", border: "border-amber-200", tilt: "sticky-note-tilt-a" },
  { bg: "bg-pink-50", border: "border-pink-200", tilt: "sticky-note-tilt-b" },
  { bg: "bg-lavender-50", border: "border-lavender-200", tilt: "sticky-note-tilt-c" },
];

function loadTestimonials(): TestimonialItem[] {
  const seeds = INITIAL_TESTIMONIALS as TestimonialItem[];
  try {
    const rawV2 = localStorage.getItem(STORAGE_KEY);
    if (rawV2) {
      const parsed = JSON.parse(rawV2);
      if (Array.isArray(parsed) && parsed.length > 0) return parsed;
    }
    const rawLegacy = localStorage.getItem(LEGACY_STORAGE_KEY);
    if (rawLegacy) {
      const legacyParsed = JSON.parse(rawLegacy);
      if (Array.isArray(legacyParsed)) {
        const customOnly = legacyParsed.filter(
          (item: TestimonialItem) => item && typeof item.id === "string" && !item.id.startsWith("seed-")
        );
        return [...customOnly, ...seeds];
      }
    }
    return seeds;
  } catch {
    return seeds;
  }
}

export function TestimonialsView() {
  const [reviews, setReviews] = useState<TestimonialItem[]>(loadTestimonials);
  const [name, setName] = useState("");
  const [app, setApp] = useState("NETFLIX");
  const [rating, setRating] = useState(5);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(reviews));
    } catch {
      // ignore storage errors
    }
  }, [reviews]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !message.trim()) {
      setError("Isi nama/username dan ulasanmu dulu ya bestie 🥹");
      return;
    }

    const newItem: TestimonialItem = {
      id: `rev-${Date.now()}`,
      name: name.trim(),
      rating,
      app: app.trim() || "Aplikasi Premium",
      message: message.trim(),
      createdAt: formatIndonesianDateTime(new Date()),
      colorIndex: Math.floor(Math.random() * NOTE_STYLES.length),
    };

    setReviews((prev) => [newItem, ...prev]);
    setName("");
    setMessage("");
    setRating(5);
    setError("");
  };

  const handleDelete = (id: string) => {
    setReviews((prev) => prev.filter((item) => item.id !== id));
  };

  const avgRating =
    reviews.length > 0
      ? (reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length).toFixed(1)
      : "5.0";

  return (
    <div className="space-y-6 animate-fade-slide">
      {/* Header */}
      <div className="bakery-glass rounded-[2rem] p-5 sm:p-6 bakery-dashed glow-card flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-lavender-900 glow-text-soft">
            Testimoni & Sticky Notes ⭐
          </h2>
          <p className="text-xs sm:text-sm font-semibold text-lavender-700">
            Ceritain pengalaman jajan aplikasi premium kamu di myeonjiemarktt 💕
          </p>
        </div>
        <div className="inline-flex items-center gap-2 rounded-2xl bg-amber-50 border border-amber-200 px-4 py-2 self-start sm:self-center">
          <Star className="w-5 h-5 fill-amber-400 text-amber-400" />
          <span className="font-display font-bold text-lg text-cocoa-800 tabular-nums">
            {avgRating}
          </span>
          <span className="text-xs font-bold text-cocoa-600 tabular-nums">
            ({reviews.length} ulasan)
          </span>
        </div>
      </div>

      {/* Form + Sticky Notes Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Form */}
        <form
          onSubmit={handleSubmit}
          className="lg:col-span-5 bakery-glass rounded-[2rem] p-5 sm:p-6 bakery-dashed-pink glow-card space-y-4"
        >
          <h3 className="font-display text-xl font-bold text-berry-600">
            Tulis Ulasan Manis 🍰
          </h3>

          <div className="space-y-1.5">
            <label className="text-xs font-bold text-lavender-800 block">
              Nama / Username X *
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Contoh: @pecinta_roti"
              className="w-full min-h-[46px] px-4 rounded-2xl bg-white border-2 border-lavender-200 focus:border-berry-400 focus:outline-none text-sm font-semibold text-lavender-900 placeholder:text-lavender-400"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-bold text-lavender-800 block">
              Aplikasi yang dibeli
            </label>
            <select
              value={app}
              onChange={(e) => setApp(e.target.value)}
              className="w-full min-h-[46px] px-4 rounded-2xl bg-white border-2 border-lavender-200 focus:border-berry-400 focus:outline-none text-sm font-semibold text-lavender-900"
            >
              {PRICELIST.map((item) => (
                <option key={item.id} value={item.name}>
                  {item.emoji} {item.name}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-bold text-lavender-800 block">
              Rating Bintang
            </label>
            <div className="flex items-center gap-1.5">
              {[1, 2, 3, 4, 5].map((starVal) => (
                <button
                  key={starVal}
                  type="button"
                  onClick={() => setRating(starVal)}
                  aria-label={`Beri ${starVal} bintang`}
                  className="min-w-[44px] min-h-[44px] rounded-xl bg-white border border-lavender-200 hover:border-amber-300 flex items-center justify-center transition-transform hover:scale-105 cursor-pointer"
                >
                  <Star
                    className={`w-5 h-5 ${
                      starVal <= rating
                        ? "fill-amber-400 text-amber-400"
                        : "text-lavender-300"
                    }`}
                  />
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-bold text-lavender-800 block">
              Isi Ulasan *
            </label>
            <textarea
              rows={3}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Gimana pengalaman order di myeonjiemarktt? Tulis di sini ya 🧸"
              className="w-full p-4 rounded-2xl bg-white border-2 border-lavender-200 focus:border-berry-400 focus:outline-none text-sm font-semibold text-lavender-900 placeholder:text-lavender-400 resize-none"
            />
          </div>

          {error && (
            <p className="text-xs font-bold text-rose-600 bg-rose-50 rounded-xl px-3 py-2 border border-rose-200">
              {error}
            </p>
          )}

          <button
            type="submit"
            className="hover-bounce glow-btn-primary min-h-[48px] w-full rounded-2xl bg-gradient-to-r from-berry-500 to-lavender-500 text-white font-display font-bold text-sm inline-flex items-center justify-center gap-2 cursor-pointer"
          >
            <Send className="w-4 h-4" />
            <span>Tempel Sticky Note ✨</span>
          </button>

          <p className="text-[11px] font-semibold text-lavender-600 text-center">
            Tanggal & jam WIB terisi otomatis saat ulasan disimpan di perangkat ini.
          </p>
        </form>

        {/* Sticky Notes Board */}
        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
          {reviews.map((rev, idx) => {
            const style = NOTE_STYLES[(rev.colorIndex ?? idx) % NOTE_STYLES.length];
            const isSeed = rev.id.startsWith("seed-");
            return (
              <article
                key={rev.id}
                className={`rounded-3xl p-4 sm:p-5 border-2 shadow-md transition-all duration-200 ${style.bg} ${style.border} ${style.tilt} relative`}
              >
                {/* Cute tape sticker on top */}
                <div
                  aria-hidden="true"
                  className="absolute -top-2.5 left-1/2 -translate-x-1/2 w-14 h-5 rounded-md bg-lavender-200/75 border border-white/80 shadow-sm"
                />

                <div className="flex items-start justify-between gap-2 pt-1">
                  <div className="min-w-0">
                    <p className="font-display font-bold text-sm text-lavender-900 truncate">
                      {rev.name}
                    </p>
                    <p className="text-[11px] font-bold text-berry-600 truncate">
                      {rev.app}
                    </p>
                  </div>
                  {!isSeed && (
                    <button
                      type="button"
                      onClick={() => handleDelete(rev.id)}
                      aria-label="Hapus ulasan"
                      className="min-w-[32px] min-h-[32px] rounded-lg text-lavender-400 hover:text-rose-500 hover:bg-rose-50 flex items-center justify-center cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>

                {/* Stars */}
                <div className="flex items-center gap-0.5 my-2">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <Star
                      key={s}
                      className={`w-3.5 h-3.5 ${
                        s <= rev.rating
                          ? "fill-amber-400 text-amber-400"
                          : "text-lavender-300"
                      }`}
                    />
                  ))}
                </div>

                <p className="text-xs sm:text-sm font-semibold text-lavender-900/90 leading-relaxed break-words">
                  &ldquo;{rev.message}&rdquo;
                </p>

                <p className="mt-3 text-[11px] font-bold text-lavender-600/90">
                  🕒 {rev.createdAt}
                </p>
              </article>
            );
          })}
        </div>
      </div>

      {/* Proof Gallery Slots */}
      <section className="bakery-glass rounded-[2rem] p-5 sm:p-6 bakery-dashed glow-card space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="space-y-1">
            <h3 className="font-display text-xl font-bold text-lavender-900">
              Galeri Bukti Testimoni (+1k Proof) 📸
            </h3>
            <p className="text-xs font-semibold text-lavender-700">
              Cek ribuan bukti transaksi real langsung di channel Telegram kami atau ganti slot gambar di <code className="font-mono bg-white px-1.5 py-0.5 rounded">src/data/assets.js</code>
            </p>
          </div>
          <a
            href={SHOP_INFO.links.testimonialTelegram}
            target="_blank"
            rel="noopener noreferrer"
            className="hover-bounce glow-btn-primary min-h-[46px] px-5 py-2.5 rounded-2xl bg-gradient-to-r from-sky-500 to-lavender-500 text-white font-display font-bold text-xs sm:text-sm inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0"
          >
            <Send className="w-4 h-4" />
            <span>🔗 Lihat Proof di Telegram</span>
            <ExternalLink className="w-3.5 h-3.5 opacity-90" />
          </a>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          {SHOP_ASSETS.testimonialGallery.map((slot) => (
            <div
              key={slot.id}
              className="rounded-3xl bg-white/85 border-2 border-dashed border-lavender-300 overflow-hidden flex flex-col"
            >
              {slot.image ? (
                <img
                  src={slot.image}
                  alt={slot.title}
                  referrerPolicy="no-referrer"
                  className="w-full aspect-[4/5] object-cover"
                />
              ) : (
                <div className="aspect-[4/5] bg-gradient-to-br from-lavender-100 via-pink-50 to-cream-50 flex flex-col items-center justify-center p-4 text-center gap-2">
                  <span className="text-3xl animate-bakery-bounce">{slot.emoji}</span>
                  <ImagePlus className="w-5 h-5 text-lavender-500" />
                  <p className="font-display font-bold text-xs text-lavender-900">
                    {slot.title}
                  </p>
                  <p className="text-[10px] font-semibold text-lavender-600 leading-snug">
                    {slot.caption}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
