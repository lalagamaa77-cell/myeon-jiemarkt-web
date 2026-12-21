import { useEffect, useMemo, useRef, useState } from "react";
import {
  BookOpen,
  CheckCircle2,
  Clock,
  CreditCard,
  Home,
  KeyRound,
  MessageCircle,
  Package,
  ShoppingCart,
  Star,
  Tag,
} from "lucide-react";
import { onAuthStateChanged } from "firebase/auth";
import { SHOP_INFO } from "./data/data.js";
import { SHOP_ASSETS } from "./data/assets.js";
import { buildWhatsAppUrl, getJakartaStoreStatus } from "./utils/helpers";
import type { AppProduct, CartItem, PriceOption, TabId } from "./types";
import { auth, testConnection } from "./lib/firebase";
import {
  verifyAdminAccess,
  type AdminAccessResult,
} from "./lib/adminAuth";
import {
  fetchCatalogOverridesFromServer,
  mergeCatalogWithOverrides,
  subscribeCatalogOverrides,
  type CatalogOverrideDoc,
} from "./lib/catalogService";
import { FloatingBakeryBackground } from "./components/FloatingBakery";
import { HomeView } from "./components/HomeView";
import { PricelistView } from "./components/PricelistView";
import { StockView } from "./components/StockView";
import { LoyaltyView } from "./components/LoyaltyView";
import { TestimonialsView } from "./components/TestimonialsView";
import { GuideView } from "./components/GuideView";
import { CartDrawer } from "./components/CartDrawer";
import { AdminPanel } from "./components/AdminPanel";
import { ErrorBoundary } from "./components/ErrorBoundary";

const CART_STORAGE_KEY = "myeonjiemarktt_cart_v1";

const NAV_TABS: Array<{
  id: TabId;
  label: string;
  shortLabel: string;
  emoji: string;
  icon: typeof Home;
}> = [
  { id: "beranda", label: "Beranda", shortLabel: "Beranda", emoji: "🏠", icon: Home },
  { id: "pricelist", label: "Pricelist", shortLabel: "Pricelist", emoji: "🏷️", icon: Tag },
  { id: "stock", label: "Stock", shortLabel: "Stock", emoji: "📦", icon: Package },
  { id: "loyalty", label: "Loyalty Card", shortLabel: "Loyalty", emoji: "💳", icon: CreditCard },
  { id: "testimoni", label: "Testimoni", shortLabel: "Testi", emoji: "⭐", icon: Star },
  { id: "panduan", label: "Panduan", shortLabel: "Panduan", emoji: "📖", icon: BookOpen },
];

function loadInitialCart(): CartItem[] {
  try {
    const raw = localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export default function App() {
  const [activeTab, setActiveTab] = useState<TabId>("beranda");
  const [selectedCategory, setSelectedCategory] = useState<string>("Streaming");
  const [cart, setCart] = useState<CartItem[]>(loadInitialCart);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isAdminOpen, setIsAdminOpen] = useState(false);
  const [cartPulse, setCartPulse] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const [catalogOverrides, setCatalogOverrides] = useState<Record<string, CatalogOverrideDoc>>({});
  const [authReady, setAuthReady] = useState(false);
  const [adminAccess, setAdminAccess] = useState<AdminAccessResult>({
    isAuthenticated: false,
    isAdmin: false,
    isSuperAdmin: false,
    role: "none",
    email: "",
    emailVerified: false,
    providerId: null,
    isTrustedGoogleProvider: false,
    reason: "Belum login.",
  });
  const [storeStatus, setStoreStatus] = useState(() =>
    getJakartaStoreStatus(
      SHOP_INFO.openHours.openHour,
      SHOP_INFO.openHours.openMinute,
      SHOP_INFO.openHours.closeHour,
      SHOP_INFO.openHours.closeMinute
    )
  );
  const toastTimerRef = useRef<number | null>(null);

  // Merge built-in catalog with live Firestore overrides
  const { apps: liveApps, stockMap: liveStockMap } = useMemo(
    () => mergeCatalogWithOverrides(catalogOverrides),
    [catalogOverrides]
  );

  const refreshCatalogOverrides = async () => {
    try {
      const fresh = await fetchCatalogOverridesFromServer();
      setCatalogOverrides(fresh);
    } catch (err) {
      console.error("[App] Gagal refresh katalog dari server:", err);
    }
  };

  // Startup Firestore connection check + live catalog subscription
  useEffect(() => {
    void testConnection();
    const unsubCatalog = subscribeCatalogOverrides(
      (next) => {
        setCatalogOverrides(next);
      },
      (err) => {
        const msg = err instanceof Error ? err.message : String(err);
        console.error("[App] Sinkronisasi katalog /apps bermasalah:", msg);
      }
    );
    return () => unsubCatalog();
  }, []);

  // Firebase Auth state listener with strict JWT email_verified verification
  useEffect(() => {
    const unsubAuth = onAuthStateChanged(auth, async (user) => {
      const next = await verifyAdminAccess(user, false);
      setAdminAccess(next);
      setAuthReady(true);
    });
    return () => unsubAuth();
  }, []);

  // Sync cart to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // ignore storage errors
    }
  }, [cart]);

  // Refresh Jakarta (WIB) open/closed status automatically every 30s
  useEffect(() => {
    const timer = window.setInterval(() => {
      setStoreStatus(
        getJakartaStoreStatus(
          SHOP_INFO.openHours.openHour,
          SHOP_INFO.openHours.openMinute,
          SHOP_INFO.openHours.closeHour,
          SHOP_INFO.openHours.closeMinute
        )
      );
    }, 30000);
    return () => window.clearInterval(timer);
  }, []);

  const showToast = (msg: string) => {
    setToast(msg);
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToast(null);
    }, 2600);
  };

  const handleNavigate = (tab: TabId, category?: string) => {
    setActiveTab(tab);
    if (category) {
      setSelectedCategory(category);
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleAddToCart = (
    app: AppProduct,
    planName: string,
    option: PriceOption
  ) => {
    const key = `${app.id}::${planName}::${option.duration}`;
    setCart((prev) => {
      const existing = prev.find((item) => item.key === key);
      if (existing) {
        return prev.map((item) =>
          item.key === key ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [
        ...prev,
        {
          key,
          appId: app.id,
          appName: app.name,
          emoji: app.emoji,
          planName,
          duration: option.duration,
          price: option.price,
          quantity: 1,
        },
      ];
    });

    // Trigger floating cart bounce/pulse
    setCartPulse(false);
    requestAnimationFrame(() => setCartPulse(true));
    showToast(`+${app.name} (${option.duration}) masuk keranjang 🥐`);
  };

  const handleUpdateQty = (key: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.key === key
            ? { ...item, quantity: Math.max(0, item.quantity + delta) }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (key: string) => {
    setCart((prev) => prev.filter((item) => item.key !== key));
  };

  const handleClearCart = () => {
    setCart([]);
  };

  const totalCartItems = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart]
  );

  const footerWaUrl = buildWhatsAppUrl(
    SHOP_INFO.whatsapp,
    `Halo kak ${SHOP_INFO.name} 🥐✨\nAku mau tanya-tanya soal aplikasi premium nih 💕`
  );

  return (
    <ErrorBoundary>
      <div className="min-h-screen relative flex flex-col">
      {/* Gentle drifting bakery background ornaments */}
      <FloatingBakeryBackground />

      {/* Top Navigation Bar */}
      <header className="sticky top-0 z-30 bakery-glass border-b border-lavender-200/80 shadow-sm">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          {/* Brand zone */}
          <button
            type="button"
            onClick={() => handleNavigate("beranda")}
            className="flex items-center gap-2.5 shrink-0 cursor-pointer group"
          >
            <img
              src={SHOP_ASSETS.logo}
              alt={`Logo ${SHOP_INFO.name}`}
              referrerPolicy="no-referrer"
              className="w-9 h-9 rounded-full object-cover border-2 border-berry-300 shadow-sm group-hover:scale-105 transition-transform bg-lavender-100"
            />
            <span className="font-display font-bold text-lg sm:text-xl title-glow-animated whitespace-nowrap">
              {SHOP_INFO.name}
            </span>
            <span
              aria-hidden="true"
              className="text-lg sm:text-xl inline-block animate-wiggle shrink-0"
            >
              🥐
            </span>
          </button>

          {/* Desktop Navigation Tabs */}
          <nav
            aria-label="Navigasi utama"
            className="hidden lg:flex items-center gap-1"
          >
            {NAV_TABS.map((tab) => {
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => handleNavigate(tab.id)}
                  className={`min-h-[40px] px-3.5 py-2 rounded-xl font-display font-semibold text-sm whitespace-nowrap shrink-0 transition-all cursor-pointer ${
                    active
                      ? "bg-gradient-to-r from-berry-500 to-lavender-500 text-white shadow-sm"
                      : "text-lavender-800 hover:bg-lavender-100"
                  }`}
                >
                  {tab.emoji} {tab.label}
                </button>
              );
            })}
          </nav>

          {/* Live WIB Open/Closed Pill (compact on mobile) */}
          <div
            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[11px] sm:text-xs font-bold border whitespace-nowrap shrink-0 ${
              storeStatus.isOpen
                ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                : "bg-rose-50 text-rose-700 border-rose-200"
            }`}
          >
            {storeStatus.isOpen ? (
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
            ) : (
              <Clock className="w-3.5 h-3.5 text-rose-500 shrink-0" />
            )}
            <span className="hidden sm:inline">{storeStatus.badgeText}</span>
            <span className="sm:hidden">
              {storeStatus.isOpen ? "Buka" : "Tutup"}
            </span>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="relative z-10 flex-1 w-full max-w-6xl mx-auto px-4 sm:px-6 pt-5 sm:pt-7 pb-32 lg:pb-14">
        {activeTab === "beranda" && (
          <HomeView
            storeStatus={storeStatus}
            onNavigate={handleNavigate}
            totalApps={liveApps.length}
          />
        )}
        {activeTab === "pricelist" && (
          <PricelistView
            apps={liveApps}
            stockMap={liveStockMap}
            selectedCategory={selectedCategory}
            onSelectCategory={setSelectedCategory}
            cart={cart}
            onAddToCart={handleAddToCart}
          />
        )}
        {activeTab === "stock" && (
          <StockView
            apps={liveApps}
            stockMap={liveStockMap}
            onNavigate={handleNavigate}
          />
        )}
        {activeTab === "loyalty" && <LoyaltyView />}
        {activeTab === "testimoni" && <TestimonialsView />}
        {activeTab === "panduan" && <GuideView />}
      </main>

      {/* Footer */}
      <footer className="relative z-10 border-t border-dashed border-lavender-300 bakery-glass mb-[72px] lg:mb-0">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-7 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <div className="flex items-center gap-3">
            <img
              src={SHOP_ASSETS.logo}
              alt={`Logo footer ${SHOP_INFO.name}`}
              referrerPolicy="no-referrer"
              className="w-11 h-11 rounded-full object-cover border-2 border-lavender-300 bg-lavender-100"
            />
            <div>
              <p className="font-display font-bold text-base inline-flex items-center gap-1.5">
                <span className="title-glow-animated">{SHOP_INFO.name}</span>
                <span aria-hidden="true" className="inline-block animate-wiggle text-sm">
                  🥐
                </span>
              </p>
              <p className="text-xs font-semibold text-lavender-700">
                © {SHOP_INFO.name} · {SHOP_INFO.subWording}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2.5">
            <a
              href={SHOP_INFO.twitterUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover-bounce min-h-[42px] px-4 py-2 rounded-2xl bg-white border border-lavender-200 hover:border-berry-400 text-xs font-bold text-lavender-800 inline-flex items-center gap-1.5"
            >
              <span>𝕏</span>
              <span>@{SHOP_INFO.twitterHandle}</span>
            </a>
            <a
              href={SHOP_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover-bounce min-h-[42px] px-4 py-2 rounded-2xl bg-white border border-lavender-200 hover:border-berry-400 text-xs font-bold text-lavender-800 inline-flex items-center gap-1.5"
            >
              <span>📸</span>
              <span>{SHOP_INFO.instagramHandle}</span>
            </a>
            <a
              href={footerWaUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover-bounce min-h-[42px] px-4 py-2 rounded-2xl bg-gradient-to-r from-berry-500 to-lavender-500 text-white text-xs font-bold inline-flex items-center gap-1.5 shadow-sm"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Chat WhatsApp</span>
            </a>
            <button
              type="button"
              onClick={() => setIsAdminOpen(true)}
              className="hover-bounce min-h-[42px] px-4 py-2 rounded-2xl bg-lavender-100 hover:bg-lavender-200 border border-lavender-300 text-xs font-bold text-lavender-900 inline-flex items-center gap-1.5 cursor-pointer"
            >
              <KeyRound className="w-3.5 h-3.5 text-berry-600" />
              <span>{adminAccess.isAdmin ? "Panel Admin" : "Admin"}</span>
            </button>
          </div>
        </div>
      </footer>

      {/* Floating Cart Button (bottom-right) */}
      <button
        type="button"
        onClick={() => setIsCartOpen(true)}
        onAnimationEnd={() => setCartPulse(false)}
        aria-label={`Buka keranjang belanja (${totalCartItems} item)`}
        className={`fixed right-4 bottom-24 lg:right-7 lg:bottom-7 z-40 min-w-[60px] h-[60px] px-4 rounded-full bg-gradient-to-tr from-berry-500 via-berry-400 to-lavender-500 text-white shadow-xl glow-btn-primary border-2 border-white flex items-center justify-center gap-2 cursor-pointer hover:scale-105 active:scale-95 transition-transform ${
          cartPulse ? "animate-cart-pulse" : ""
        }`}
      >
        <ShoppingCart className="w-6 h-6" />
        {totalCartItems > 0 && (
          <span className="min-w-[24px] h-6 px-1.5 rounded-full bg-white text-berry-600 font-display font-bold text-xs flex items-center justify-center tabular-nums shadow-sm">
            {totalCartItems}
          </span>
        )}
      </button>

      {/* Mobile Bottom Navigation Bar (6 tabs) */}
      <nav
        aria-label="Navigasi bawah"
        className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bakery-glass border-t border-lavender-200 shadow-[0_-6px_24px_rgba(122,52,212,0.12)]"
      >
        <div className="grid grid-cols-6 h-[68px] items-center px-1">
          {NAV_TABS.map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => handleNavigate(tab.id)}
                className={`min-h-[52px] rounded-2xl flex flex-col items-center justify-center gap-0.5 transition-all cursor-pointer ${
                  active
                    ? "text-berry-600 bg-pink-50/90"
                    : "text-lavender-700 hover:bg-lavender-50"
                }`}
              >
                <span
                  className={`text-lg leading-none transition-transform ${
                    active ? "scale-110" : ""
                  }`}
                >
                  {tab.emoji}
                </span>
                <span className="text-[10px] font-bold leading-tight truncate max-w-full px-0.5">
                  {tab.shortLabel}
                </span>
              </button>
            );
          })}
        </div>
      </nav>

      {/* Cart Drawer / Bottom Sheet */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cart={cart}
        storeStatus={storeStatus}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
        onShowToast={showToast}
      />

      {/* Admin Panel Modal */}
      <AdminPanel
        isOpen={isAdminOpen}
        onClose={() => setIsAdminOpen(false)}
        apps={liveApps}
        stockMap={liveStockMap}
        overrides={catalogOverrides}
        access={adminAccess}
        authReady={authReady}
        onAccessChange={setAdminAccess}
        onRefreshCatalog={refreshCatalogOverrides}
        onShowToast={showToast}
      />

      {/* Toast Notification */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-40 lg:bottom-24 left-1/2 z-[60] animate-toast px-5 py-3 rounded-2xl bg-lavender-900 text-white font-display font-semibold text-xs sm:text-sm shadow-2xl border border-lavender-400/50 whitespace-nowrap max-w-[92vw] truncate"
        >
          {toast}
        </div>
      )}
      </div>
    </ErrorBoundary>
  );
}
