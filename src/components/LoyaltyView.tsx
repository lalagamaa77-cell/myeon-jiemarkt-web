import { useEffect, useState } from "react";
import {
  Gift,
  MessageCircle,
  Minus,
  Plus,
  RotateCcw,
  Sparkles,
  User,
} from "lucide-react";
import { LOYALTY_CONFIG, SHOP_INFO } from "../data/data.js";
import { SHOP_ASSETS } from "../data/assets.js";
import { buildWhatsAppUrl } from "../utils/helpers";

const STORAGE_KEY = "myeonjiemarktt_loyalty_v1";

interface LoyaltyStore {
  lastUsername: string;
  stampsByUser: Record<string, number>;
}

function loadLoyaltyStore(): LoyaltyStore {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { lastUsername: "", stampsByUser: {} };
    const parsed = JSON.parse(raw) as Partial<LoyaltyStore>;
    return {
      lastUsername: typeof parsed.lastUsername === "string" ? parsed.lastUsername : "",
      stampsByUser:
        parsed.stampsByUser && typeof parsed.stampsByUser === "object"
          ? parsed.stampsByUser
          : {},
    };
  } catch {
    return { lastUsername: "", stampsByUser: {} };
  }
}

export function LoyaltyView() {
  const [store, setStore] = useState<LoyaltyStore>(loadLoyaltyStore);
  const [usernameInput, setUsernameInput] = useState<string>(store.lastUsername);
  const [activeUser, setActiveUser] = useState<string>(
    store.lastUsername || "tamu_manis"
  );

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
    } catch {
      // ignore storage errors
    }
  }, [store]);

  const totalStamps = LOYALTY_CONFIG.totalStamps;
  const userKey = activeUser.trim().toLowerCase() || "tamu_manis";
  const currentStamps = Math.max(
    0,
    Math.min(totalStamps, store.stampsByUser[userKey] ?? 1)
  );
  const isFull = currentStamps >= totalStamps;

  // Match attached loyalty card artwork (index 0 = 1 stamp ... index 4 = 5 stamps)
  const cardIndex = Math.max(0, Math.min(SHOP_ASSETS.loyaltyCards.length - 1, currentStamps - 1));
  const activeCardImage =
    currentStamps > 0
      ? SHOP_ASSETS.loyaltyCards[cardIndex]
      : SHOP_ASSETS.loyaltyCards[0];

  const handleApplyUsername = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = usernameInput.trim();
    if (!cleaned) return;
    setActiveUser(cleaned);
    setStore((prev) => ({ ...prev, lastUsername: cleaned }));
  };

  const setStamps = (value: number) => {
    const clamped = Math.max(0, Math.min(totalStamps, value));
    setStore((prev) => ({
      ...prev,
      lastUsername: activeUser,
      stampsByUser: {
        ...prev.stampsByUser,
        [userKey]: clamped,
      },
    }));
  };

  const claimMessage = isFull
    ? `Halo kak ${SHOP_INFO.name} 🥐✨\nAku mau klaim reward Loyalty Card nih 🧁💕\n\n👤 Username X: ${activeUser}\n🎫 Jumlah Stamp: ${currentStamps}/${totalStamps} (PENUH!)\n🎁 Reward: ${LOYALTY_CONFIG.rewardTitle} (untuk orderan ke-6)\n\nMohon dicek & dikonfirmasi ya kak 🥹🎀`
    : `Halo kak ${SHOP_INFO.name} 🥐✨\nAku mau konfirmasi progres Loyalty Card aku nih 🧸\n\n👤 Username X: ${activeUser}\n🎫 Catatan Stamp Sementara: ${currentStamps}/${totalStamps}\n\nBoleh bantu cek stamp resmi aku ya kak? Terima kasih 💕`;

  return (
    <div className="space-y-6 animate-fade-slide">
      {/* Header & Username Lookup */}
      <div className="bakery-glass rounded-[2rem] p-5 sm:p-6 bakery-dashed-pink glow-card space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-berry-600 glow-text-soft">
              Loyalty Card Bakery 💳🧁
            </h2>
            <p className="text-xs sm:text-sm font-semibold text-lavender-700">
              {LOYALTY_CONFIG.rewardSubtitle}
            </p>
          </div>
          <div className="inline-flex items-center gap-1.5 rounded-full bg-pink-100 text-berry-700 px-3.5 py-1.5 text-xs font-bold shrink-0 self-start sm:self-center">
            <Gift className="w-4 h-4" />
            <span>
              {currentStamps} / {totalStamps} Stamp
            </span>
          </div>
        </div>

        <form onSubmit={handleApplyUsername} className="flex flex-col sm:flex-row gap-2.5">
          <div className="relative flex-1">
            <User className="w-4 h-4 text-lavender-500 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={usernameInput}
              onChange={(e) => setUsernameInput(e.target.value)}
              placeholder="Masukkan nama / username X kamu (contoh: @myeonjie)"
              aria-label="Nama atau username X"
              className="w-full min-h-[48px] pl-11 pr-4 rounded-2xl bg-white border-2 border-lavender-200 focus:border-berry-400 focus:outline-none text-sm font-semibold text-lavender-900 placeholder:text-lavender-400"
            />
          </div>
          <button
            type="submit"
            className="hover-bounce min-h-[48px] px-5 rounded-2xl bg-gradient-to-r from-lavender-500 to-berry-500 text-white font-display font-semibold text-sm whitespace-nowrap shrink-0 cursor-pointer shadow-md"
          >
            Lihat Kartuku ✨
          </button>
        </form>
      </div>

      {/* Main Split: Interactive Bakery Card Artwork + Stamp Controls */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Left: Official Uploaded Loyalty Card Artwork */}
        <div className="lg:col-span-5 bakery-glass rounded-[2rem] p-4 sm:p-5 bakery-dashed glow-card space-y-3">
          <div className="relative rounded-3xl overflow-hidden border-2 border-white shadow-lg bg-lavender-100">
            <img
              key={`${activeCardImage}-${currentStamps}`}
              src={activeCardImage}
              alt={`Kartu loyalty myeonjiemarktt dengan ${currentStamps} dari ${totalStamps} stamp`}
              referrerPolicy="no-referrer"
              className={`w-full h-auto object-cover animate-pop-stamp ${
                currentStamps === 0 ? "grayscale opacity-65" : ""
              }`}
            />
            {isFull && (
              <div className="absolute top-3 left-3 right-3 rounded-2xl bg-berry-500/95 text-white px-3 py-2 text-center font-display font-bold text-xs sm:text-sm shadow-lg animate-bakery-bounce">
                🎉 PENUH! {LOYALTY_CONFIG.rewardTitle} SIAP DIKLAIM 🧁
              </div>
            )}
          </div>

          {/* Mini Stage Preview Strip */}
          <div className="space-y-1.5">
            <p className="text-[11px] font-bold text-lavender-700 text-center">
              Preview tahapan kartu (klik untuk lihat):
            </p>
            <div className="grid grid-cols-5 gap-2">
              {SHOP_ASSETS.loyaltyCards.map((src, idx) => {
                const stampNum = idx + 1;
                const active = currentStamps === stampNum;
                return (
                  <button
                    key={src}
                    type="button"
                    onClick={() => setStamps(stampNum)}
                    className={`rounded-xl overflow-hidden border-2 transition-all cursor-pointer aspect-[9/16] ${
                      active
                        ? "border-berry-500 scale-105 shadow-md"
                        : "border-lavender-200 opacity-75 hover:opacity-100"
                    }`}
                    title={`Lihat tahap ${stampNum} stamp`}
                  >
                    <img
                      src={src}
                      alt={`Tahap ${stampNum} stamp`}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right: Stamp Tracker + Rules + Claim Button */}
        <div className="lg:col-span-7 space-y-4">
          {/* Interactive Pastry Stamp Slots */}
          <div className="bakery-glass rounded-[2rem] p-5 sm:p-6 bakery-dashed glow-card space-y-4">
            <div className="flex items-center justify-between gap-2">
              <div>
                <h3 className="font-display text-lg sm:text-xl font-bold text-lavender-900">
                  Kartu Stempel: <span className="text-berry-600">{activeUser}</span>
                </h3>
                <p className="text-xs font-semibold text-lavender-600">
                  Tersimpan otomatis di perangkatmu (localStorage)
                </p>
              </div>
              <Sparkles className="w-5 h-5 text-berry-500 animate-wiggle shrink-0" />
            </div>

            {/* 5 Pastry Stamps */}
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
              {LOYALTY_CONFIG.pastryStamps.map((stamp) => {
                const unlocked = currentStamps >= stamp.id;
                return (
                  <button
                    key={stamp.id}
                    type="button"
                    onClick={() => setStamps(stamp.id)}
                    className={`min-h-[96px] rounded-2xl p-2.5 border-2 flex flex-col items-center justify-center gap-1 transition-all cursor-pointer ${
                      unlocked
                        ? "bg-gradient-to-br from-pink-50 to-lavender-100 border-berry-400 shadow-sm hover-bounce"
                        : "bg-white/70 border-dashed border-lavender-300 opacity-70 hover:opacity-100"
                    }`}
                  >
                    <span
                      className={`text-3xl transition-transform ${
                        unlocked ? "animate-pop-stamp scale-105" : "grayscale opacity-50"
                      }`}
                    >
                      {stamp.emoji}
                    </span>
                    <span className="font-display font-bold text-[11px] text-lavender-900 leading-tight text-center">
                      {stamp.name}
                    </span>
                    <span className="text-[10px] font-bold text-berry-600">
                      {unlocked ? "Terisi ✓" : stamp.subtitle}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Progress bar */}
            <div className="space-y-1.5">
              <div className="h-3.5 rounded-full bg-lavender-100 overflow-hidden border border-lavender-200">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-lavender-500 via-berry-400 to-berry-500 transition-all duration-500"
                  style={{ width: `${(currentStamps / totalStamps) * 100}%` }}
                />
              </div>
              <p className="text-xs font-bold text-center text-lavender-800">
                {isFull
                  ? `Yeay! Kartu kamu penuh (${currentStamps}/${totalStamps}) — siap klaim ${LOYALTY_CONFIG.rewardTitle}!`
                  : `Tinggal ${totalStamps - currentStamps} stamp lagi buat dapetin ${LOYALTY_CONFIG.rewardTitle} 🥐✨`}
              </p>
            </div>

            {/* Manual Tracker Controls */}
            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2 pt-1">
              <button
                type="button"
                onClick={() => setStamps(currentStamps - 1)}
                disabled={currentStamps <= 0}
                className="min-h-[44px] px-4 rounded-2xl bg-white border border-lavender-200 text-lavender-800 font-bold text-xs inline-flex items-center gap-1.5 disabled:opacity-40 cursor-pointer hover:border-berry-300"
              >
                <Minus className="w-4 h-4" />
                <span>Kurangi</span>
              </button>
              <button
                type="button"
                onClick={() => setStamps(currentStamps + 1)}
                disabled={currentStamps >= totalStamps}
                className="min-h-[44px] px-4 rounded-2xl bg-lavender-100 border border-lavender-300 text-lavender-900 font-bold text-xs inline-flex items-center gap-1.5 disabled:opacity-40 cursor-pointer hover:bg-lavender-200"
              >
                <Plus className="w-4 h-4" />
                <span>Catat +1 Stamp</span>
              </button>
              <button
                type="button"
                onClick={() => setStamps(0)}
                className="min-h-[44px] px-4 rounded-2xl bg-rose-50 border border-rose-200 text-rose-600 font-bold text-xs inline-flex items-center gap-1.5 cursor-pointer hover:bg-rose-100"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset</span>
              </button>
            </div>

            {/* Claim WhatsApp CTA */}
            <a
              href={buildWhatsAppUrl(SHOP_INFO.whatsapp, claimMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="hover-bounce glow-btn-primary min-h-[50px] w-full rounded-2xl bg-gradient-to-r from-berry-500 via-berry-400 to-lavender-500 text-white font-display font-bold text-sm sm:text-base flex items-center justify-center gap-2"
            >
              <MessageCircle className="w-5 h-5" />
              <span>
                {isFull
                  ? "Klaim Reward via WhatsApp 🎁"
                  : "Konfirmasi Stamp via WhatsApp"}
              </span>
            </a>

            <p className="text-[11px] font-semibold text-lavender-700 text-center bg-lavender-50 rounded-xl px-3 py-2 border border-lavender-200/70">
              Catatan: stempel resmi tetap dikonfirmasi admin lewat WhatsApp ya 💕
            </p>
          </div>

          {/* Rules Card matching uploaded card notes */}
          <div className="bakery-glass rounded-[2rem] p-5 sm:p-6 bakery-dashed glow-card space-y-3">
            <h3 className="font-display text-lg font-bold text-berry-600">
              Notes & Syarat Loyalty Card 📝
            </h3>
            <ul className="space-y-2">
              {LOYALTY_CONFIG.notes.map((note, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-2.5 text-sm font-semibold text-lavender-900"
                >
                  <span className="text-base shrink-0">🤎</span>
                  <span>{note}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
