import { useMemo, useState } from "react";
import {
  Check,
  ChevronDown,
  MessageCircle,
  Plus,
  Search,
  Sparkles,
  X,
} from "lucide-react";
import { CATEGORIES, SHOP_INFO } from "../data/data.js";
import { STOCK_LABELS, getStockStatus } from "../data/stock.js";
import { buildWhatsAppUrl, formatRupiah } from "../utils/helpers";
import type { AppProduct, CartItem, PriceOption, StockLevel } from "../types";
import { AppLogo } from "./AppLogo";

interface PricelistViewProps {
  apps: AppProduct[];
  stockMap: Record<string, StockLevel>;
  selectedCategory: string;
  onSelectCategory: (cat: string) => void;
  cart: CartItem[];
  onAddToCart: (app: AppProduct, planName: string, option: PriceOption) => void;
}

export function PricelistView({
  apps,
  stockMap,
  selectedCategory,
  onSelectCategory,
  cart,
  onAddToCart,
}: PricelistViewProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({
    netflix: true,
    canva: true,
  });

  const resolveStock = (appId: string, planName?: string): StockLevel => {
    if (planName && stockMap[`${appId}::${planName}`]) {
      return stockMap[`${appId}::${planName}`];
    }
    if (stockMap[appId]) return stockMap[appId];
    return getStockStatus(appId, planName);
  };

  const filteredApps = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return apps.filter((app) => {
      const matchCategory =
        q.length > 0 || selectedCategory === "Semua" || app.category === selectedCategory;
      if (!matchCategory) return false;
      if (!q) return true;
      return (
        app.name.toLowerCase().includes(q) ||
        (app.note || "").toLowerCase().includes(q) ||
        app.category.toLowerCase().includes(q) ||
        app.plans.some((p) => p.name.toLowerCase().includes(q))
      );
    });
  }, [apps, searchQuery, selectedCategory]);

  const toggleExpand = (id: string) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const getCartQty = (appId: string, planName: string, duration: string) => {
    const key = `${appId}::${planName}::${duration}`;
    return cart.find((c) => c.key === key)?.quantity ?? 0;
  };

  const getStartingPrice = (app: AppProduct) => {
    const prices = app.plans.flatMap((p) => p.options.map((o) => o.price));
    if (prices.length === 0) return null;
    return Math.min(...prices);
  };

  return (
    <div className="space-y-5 animate-fade-slide">
      {/* Section Header + Search */}
      <div className="bakery-glass rounded-[2rem] p-5 sm:p-6 bakery-dashed glow-card space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-lavender-900 glow-text-soft">
              Pricelist Bakery Menu 🏷️
            </h2>
            <p className="text-xs sm:text-sm font-semibold text-lavender-700">
              Ketuk kartu aplikasi buat lihat paket, lalu klik <strong>+</strong> untuk masuk keranjang ya!
            </p>
          </div>
          <span className="text-xs font-bold text-berry-600 tabular-nums shrink-0">
            {filteredApps.length} menu tampil
          </span>
        </div>

        {/* Search Input */}
        <div className="relative">
          <Search className="w-4 h-4 text-lavender-500 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Cari aplikasi... (contoh: Netflix, Canva, Zoom, CapCut)"
            aria-label="Cari aplikasi di pricelist"
            className="w-full min-h-[48px] pl-11 pr-11 rounded-2xl bg-white border-2 border-lavender-200 focus:border-berry-400 focus:outline-none text-sm font-semibold text-lavender-900 placeholder:text-lavender-400 transition-colors"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery("")}
              aria-label="Hapus pencarian"
              className="absolute right-2 top-1/2 -translate-y-1/2 min-w-[36px] min-h-[36px] flex items-center justify-center rounded-xl text-lavender-500 hover:bg-lavender-100 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Scrollable Category Chips */}
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1 -mx-1 px-1">
          <button
            type="button"
            onClick={() => onSelectCategory("Semua")}
            className={`min-h-[44px] px-4 py-2 rounded-2xl font-display font-semibold text-xs sm:text-sm whitespace-nowrap shrink-0 transition-all cursor-pointer border ${
              selectedCategory === "Semua"
                ? "bg-gradient-to-r from-berry-500 to-lavender-500 text-white border-transparent shadow-md"
                : "bg-white text-lavender-800 border-lavender-200 hover:border-berry-300"
            }`}
          >
            🧸 Semua
          </button>
          {CATEGORIES.map((cat) => {
            const active = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => onSelectCategory(cat.id)}
                className={`min-h-[44px] px-4 py-2 rounded-2xl font-display font-semibold text-xs sm:text-sm whitespace-nowrap shrink-0 transition-all cursor-pointer border ${
                  active
                    ? "bg-gradient-to-r from-berry-500 to-lavender-500 text-white border-transparent shadow-md"
                    : "bg-white text-lavender-800 border-lavender-200 hover:border-berry-300"
                }`}
              >
                {cat.emoji} {cat.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* App Cards List */}
      {filteredApps.length === 0 ? (
        <div className="bakery-glass rounded-3xl p-10 text-center bakery-dashed space-y-2">
          <p className="text-4xl animate-wiggle inline-block">🥐</p>
          <p className="font-display font-bold text-lg text-lavender-900">
            Menu &ldquo;{searchQuery}&rdquo; belum ketemu nih
          </p>
          <p className="text-sm font-semibold text-lavender-700">
            Coba kata kunci lain atau chat admin langsung ya!
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 items-start">
          {filteredApps.map((app) => {
            const isOpen = !!expandedIds[app.id] || searchQuery.trim().length > 0;
            const appStock = resolveStock(app.id);
            const stockMeta = STOCK_LABELS[appStock];
            const minPrice = getStartingPrice(app);
            const askAdminUrl = buildWhatsAppUrl(
              SHOP_INFO.whatsapp,
              `Halo kak ${SHOP_INFO.name} 🥐✨\nAku mau tanya harga ${app.name} dong kak 🥹💕`
            );

            const stockBadgeClass =
              appStock === "habis"
                ? "bg-rose-50 text-rose-700 border-rose-200"
                : appStock === "terbatas"
                ? "bg-amber-50 text-amber-700 border-amber-200"
                : "bg-emerald-50 text-emerald-700 border-emerald-200";

            return (
              <article
                key={app.id}
                className="bakery-glass rounded-3xl bakery-dashed glow-card overflow-hidden transition-all"
              >
                {/* Accordion Header */}
                <button
                  type="button"
                  onClick={() => toggleExpand(app.id)}
                  aria-expanded={isOpen}
                  className="w-full min-h-[76px] p-4 sm:p-5 flex items-start justify-between gap-3 text-left hover:bg-white/60 transition-colors cursor-pointer"
                >
                  <div className="flex items-start gap-3.5 min-w-0 flex-1">
                    <AppLogo appId={app.id} appName={app.name} size="md" />

                    <div className="min-w-0 flex-1 space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="font-display font-bold text-base sm:text-lg text-lavender-900 leading-tight">
                          {app.name}
                        </h3>
                        <span
                          className={`inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-bold border ${stockBadgeClass}`}
                        >
                          {stockMeta.label}
                        </span>
                      </div>

                      {/* Exact app note right below the name */}
                      {app.note ? (
                        <p className="text-xs font-semibold text-lavender-700/90 leading-relaxed break-words">
                          {app.note}
                        </p>
                      ) : (
                        <p className="text-xs font-semibold text-lavender-500">
                          {app.category}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="flex flex-col items-end gap-1.5 shrink-0">
                    {minPrice !== null ? (
                      <span className="font-display font-bold text-xs sm:text-sm text-berry-600 tabular-nums whitespace-nowrap">
                        mulai {formatRupiah(minPrice)}
                      </span>
                    ) : (
                      <span className="font-display font-bold text-xs text-berry-600 whitespace-nowrap">
                        Tanya admin ✨
                      </span>
                    )}
                    <span
                      className={`w-8 h-8 rounded-xl bg-lavender-100 flex items-center justify-center text-lavender-700 transition-transform duration-200 ${
                        isOpen ? "rotate-180 bg-berry-100 text-berry-600" : ""
                      }`}
                    >
                      <ChevronDown className="w-4 h-4" />
                    </span>
                  </div>
                </button>

                {/* Accordion Body: Plans & Prices */}
                {isOpen && (
                  <div className="px-4 sm:px-5 pb-5 pt-1 border-t border-dashed border-lavender-200 space-y-4 bg-white/55">
                    {app.askAdmin ? (
                      <div className="rounded-2xl bg-lavender-50 border border-lavender-200 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                        <div className="space-y-0.5">
                          <p className="font-display font-bold text-sm text-lavender-900 flex items-center gap-1.5">
                            <Sparkles className="w-4 h-4 text-berry-500" />
                            <span>Tanya admin ✨</span>
                          </p>
                          <p className="text-xs font-semibold text-lavender-700">
                            Harga Perplexity bisa berubah — yuk tanya langsung lewat WhatsApp.
                          </p>
                        </div>
                        <a
                          href={askAdminUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="hover-bounce min-h-[44px] px-4 py-2 rounded-2xl bg-gradient-to-r from-berry-500 to-lavender-500 text-white font-display font-semibold text-xs sm:text-sm inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0"
                        >
                          <MessageCircle className="w-4 h-4" />
                          <span>Tanya Admin</span>
                        </a>
                      </div>
                    ) : (
                      app.plans.map((plan) => {
                        const planStock = resolveStock(app.id, plan.name);
                        const isPlanOut = planStock === "habis";
                        const planStockMeta = STOCK_LABELS[planStock];

                        return (
                          <div key={plan.name} className="space-y-2">
                            <div className="flex items-center justify-between gap-2">
                              <h4 className="font-display font-bold text-xs sm:text-sm text-lavender-800 tracking-wide">
                                🎀 {plan.name}
                              </h4>
                              {planStock !== "ready" && (
                                <span
                                  className={`text-[11px] font-bold ${
                                    isPlanOut ? "text-rose-600" : "text-amber-600"
                                  }`}
                                >
                                  {planStockMeta.label}
                                </span>
                              )}
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                              {plan.options.map((opt) => {
                                const qty = getCartQty(app.id, plan.name, opt.duration);
                                const priceLabel =
                                  opt.displayPrice || formatRupiah(opt.price);

                                return (
                                  <button
                                    key={`${plan.name}-${opt.duration}`}
                                    type="button"
                                    disabled={isPlanOut}
                                    onClick={() => onAddToCart(app, plan.name, opt)}
                                    className={`min-h-[48px] px-3 py-2 rounded-2xl border flex items-center justify-between gap-2 text-left transition-all ${
                                      isPlanOut
                                        ? "bg-slate-100/90 border-slate-200 text-slate-400 cursor-not-allowed"
                                        : qty > 0
                                        ? "bg-pink-50 border-berry-400 text-lavender-900 shadow-sm hover-bounce cursor-pointer"
                                        : "bg-white border-lavender-200 hover:border-berry-400 text-lavender-900 hover-bounce cursor-pointer"
                                    }`}
                                  >
                                    <div className="min-w-0">
                                      <p className="text-xs font-bold text-lavender-900 leading-tight truncate">
                                        {opt.duration}
                                      </p>
                                      <p
                                        className={`font-display font-bold text-xs sm:text-sm tabular-nums ${
                                          isPlanOut ? "text-slate-400" : "text-berry-600"
                                        }`}
                                      >
                                        {priceLabel}
                                      </p>
                                    </div>

                                    {isPlanOut ? (
                                      <span className="px-2.5 py-1 rounded-xl bg-rose-100 text-rose-600 text-[11px] font-bold shrink-0">
                                        Habis
                                      </span>
                                    ) : (
                                      <span
                                        className={`min-w-[36px] h-9 px-2 rounded-xl inline-flex items-center justify-center gap-1 text-xs font-bold shrink-0 ${
                                          qty > 0
                                            ? "bg-berry-500 text-white"
                                            : "bg-lavender-100 text-lavender-700"
                                        }`}
                                      >
                                        {qty > 0 ? (
                                          <>
                                            <Check className="w-3.5 h-3.5" />
                                            <span className="tabular-nums">{qty}</span>
                                          </>
                                        ) : (
                                          <Plus className="w-4 h-4" />
                                        )}
                                      </span>
                                    )}
                                  </button>
                                );
                              })}
                            </div>
                          </div>
                        );
                      })
                    )}
                  </div>
                )}
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
