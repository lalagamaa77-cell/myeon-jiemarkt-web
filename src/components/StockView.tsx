import { useMemo, useState } from "react";
import { Search, ShoppingBag, X } from "lucide-react";
import { STOCK_LABELS, getStockStatus } from "../data/stock.js";
import type { AppProduct, StockLevel, TabId } from "../types";
import { AppLogo } from "./AppLogo";

interface StockViewProps {
  apps: AppProduct[];
  stockMap: Record<string, StockLevel>;
  onNavigate: (tab: TabId, category?: string) => void;
}

export function StockView({ apps, stockMap, onNavigate }: StockViewProps) {
  const [filter, setFilter] = useState<"all" | StockLevel>("all");
  const [query, setQuery] = useState("");

  const rows = useMemo(() => {
    const list: Array<{
      key: string;
      appId: string;
      appName: string;
      emoji: string;
      category: string;
      planName?: string;
      status: StockLevel;
    }> = [];

    for (const app of apps) {
      list.push({
        key: app.id,
        appId: app.id,
        appName: app.name,
        emoji: app.emoji,
        category: app.category,
        status: stockMap[app.id] || getStockStatus(app.id),
      });

      // Sertakan override khusus per paket jika ada di stockMap live
      for (const plan of app.plans) {
        const planKey = `${app.id}::${plan.name}`;
        if (stockMap[planKey]) {
          list.push({
            key: planKey,
            appId: app.id,
            appName: app.name,
            emoji: app.emoji,
            category: app.category,
            planName: plan.name,
            status: stockMap[planKey],
          });
        }
      }
    }
    return list;
  }, [apps, stockMap]);

  const counts = useMemo(() => {
    return {
      ready: rows.filter((r) => r.status === "ready").length,
      terbatas: rows.filter((r) => r.status === "terbatas").length,
      habis: rows.filter((r) => r.status === "habis").length,
    };
  }, [rows]);

  const filteredRows = useMemo(() => {
    const q = query.trim().toLowerCase();
    return rows.filter((r) => {
      if (filter !== "all" && r.status !== filter) return false;
      if (!q) return true;
      return (
        r.appName.toLowerCase().includes(q) ||
        r.category.toLowerCase().includes(q) ||
        (r.planName || "").toLowerCase().includes(q)
      );
    });
  }, [rows, filter, query]);

  return (
    <div className="space-y-5 animate-fade-slide">
      <div className="bakery-glass rounded-[2rem] p-5 sm:p-6 bakery-dashed glow-card space-y-4">
        <div className="space-y-1">
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-lavender-900 glow-text-soft">
            Cek Stock Etalase 📦
          </h2>
          <p className="text-xs sm:text-sm font-semibold text-lavender-700">
            Status stok otomatis tersambung dengan tombol order di halaman Pricelist ✨
          </p>
        </div>

        {/* Summary Counters */}
        <div className="grid grid-cols-3 gap-2.5 sm:gap-3">
          <button
            type="button"
            onClick={() => setFilter(filter === "ready" ? "all" : "ready")}
            className={`hover-bounce rounded-2xl p-3 sm:p-4 border text-center cursor-pointer transition-all ${
              filter === "ready"
                ? "bg-emerald-100 border-emerald-400 shadow-sm"
                : "bg-emerald-50/90 border-emerald-200"
            }`}
          >
            <p className="font-display text-2xl font-bold text-emerald-700 tabular-nums">
              {counts.ready}
            </p>
            <p className="text-[11px] sm:text-xs font-bold text-emerald-800">Ready ✅</p>
          </button>

          <button
            type="button"
            onClick={() => setFilter(filter === "terbatas" ? "all" : "terbatas")}
            className={`hover-bounce rounded-2xl p-3 sm:p-4 border text-center cursor-pointer transition-all ${
              filter === "terbatas"
                ? "bg-amber-100 border-amber-400 shadow-sm"
                : "bg-amber-50/90 border-amber-200"
            }`}
          >
            <p className="font-display text-2xl font-bold text-amber-700 tabular-nums">
              {counts.terbatas}
            </p>
            <p className="text-[11px] sm:text-xs font-bold text-amber-800">Terbatas ⚠️</p>
          </button>

          <button
            type="button"
            onClick={() => setFilter(filter === "habis" ? "all" : "habis")}
            className={`hover-bounce rounded-2xl p-3 sm:p-4 border text-center cursor-pointer transition-all ${
              filter === "habis"
                ? "bg-rose-100 border-rose-400 shadow-sm"
                : "bg-rose-50/90 border-rose-200"
            }`}
          >
            <p className="font-display text-2xl font-bold text-rose-700 tabular-nums">
              {counts.habis}
            </p>
            <p className="text-[11px] sm:text-xs font-bold text-rose-800">Habis ❌</p>
          </button>
        </div>

        {/* Search & Filter reset */}
        <div className="flex flex-col sm:flex-row gap-2.5">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-lavender-500 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Cari status stok aplikasi..."
              aria-label="Cari status stok aplikasi"
              className="w-full min-h-[46px] pl-11 pr-10 rounded-2xl bg-white border-2 border-lavender-200 focus:border-berry-400 focus:outline-none text-sm font-semibold text-lavender-900 placeholder:text-lavender-400"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="Bersihkan pencarian"
                className="absolute right-2 top-1/2 -translate-y-1/2 min-w-[34px] min-h-[34px] flex items-center justify-center rounded-xl text-lavender-500 hover:bg-lavender-100 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {filter !== "all" && (
            <button
              type="button"
              onClick={() => setFilter("all")}
              className="min-h-[46px] px-4 rounded-2xl bg-lavender-100 hover:bg-lavender-200 text-lavender-800 font-display font-semibold text-sm whitespace-nowrap shrink-0 cursor-pointer"
            >
              Tampilkan Semua
            </button>
          )}
        </div>
      </div>

      {/* Stock Rows Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {filteredRows.map((row) => {
          const meta = STOCK_LABELS[row.status];
          const badgeClass =
            row.status === "habis"
              ? "bg-rose-50 text-rose-700 border-rose-200"
              : row.status === "terbatas"
              ? "bg-amber-50 text-amber-700 border-amber-200"
              : "bg-emerald-50 text-emerald-700 border-emerald-200";

          return (
            <div
              key={row.key}
              className="bakery-glass rounded-2xl p-3.5 border border-lavender-200 flex items-center justify-between gap-3 shadow-sm hover:border-berry-300 transition-colors"
            >
              <div className="flex items-center gap-3 min-w-0">
                <AppLogo appId={row.appId} appName={row.appName} size="sm" />
                <div className="min-w-0">
                  <p className="font-display font-bold text-sm text-lavender-900 truncate">
                    {row.appName}
                    {row.planName ? (
                      <span className="text-berry-600 font-semibold">
                        {" "}· {row.planName}
                      </span>
                    ) : null}
                  </p>
                  <p className="text-[11px] font-semibold text-lavender-600">
                    {row.category}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-1.5 shrink-0">
                <span
                  className={`px-2.5 py-1 rounded-full text-[11px] font-bold border whitespace-nowrap ${badgeClass}`}
                >
                  {meta.label}
                </span>
                {row.status !== "habis" && (
                  <button
                    type="button"
                    onClick={() => onNavigate("pricelist", row.category)}
                    title={`Buka ${row.appName} di Pricelist`}
                    aria-label={`Lihat ${row.appName} di Pricelist`}
                    className="min-w-[36px] min-h-[36px] rounded-xl bg-lavender-100 hover:bg-berry-100 text-lavender-700 hover:text-berry-600 flex items-center justify-center cursor-pointer transition-colors"
                  >
                    <ShoppingBag className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Admin edit tip */}
      <div className="rounded-2xl bg-cream-50/90 border border-dashed border-amber-300 px-4 py-3 text-xs font-semibold text-cocoa-800 text-center">
        💡 Untuk admin: ubah status <strong>ready</strong> / <strong>terbatas</strong> / <strong>habis</strong> di file <code className="font-mono bg-white px-1.5 py-0.5 rounded">src/data/stock.js</code>. Kalau diset habis, tombol + di Pricelist otomatis nonaktif!
      </div>
    </div>
  );
}
