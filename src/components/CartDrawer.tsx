import { useState } from "react";
import {
  MessageCircle,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  X,
} from "lucide-react";
import { SHOP_INFO } from "../data/data.js";
import { buildWhatsAppUrl, formatRupiah } from "../utils/helpers";
import type { StoreOpenStatus } from "../utils/helpers";
import type { CartItem } from "../types";
import { AppLogo } from "./AppLogo";

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cart: CartItem[];
  storeStatus: StoreOpenStatus;
  onUpdateQty: (key: string, delta: number) => void;
  onRemoveItem: (key: string) => void;
  onClearCart: () => void;
  onShowToast: (msg: string) => void;
}

export function CartDrawer({
  isOpen,
  onClose,
  cart,
  storeStatus,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
  onShowToast,
}: CartDrawerProps) {
  const [username, setUsername] = useState("");
  const [payment, setPayment] = useState<string>(SHOP_INFO.payments[0]);
  const [notes, setNotes] = useState("");
  const [formError, setFormError] = useState("");
  const [pendingClearConfirm, setPendingClearConfirm] = useState(false);

  if (!isOpen) return null;

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  const handleCheckout = (e: React.FormEvent) => {
    e.preventDefault();
    if (cart.length === 0) return;
    if (!username.trim()) {
      setFormError("Isi nama / username X kamu dulu ya kak 🥹");
      return;
    }

    setFormError("");
    const detailLines = cart
      .map((item, idx) => {
        const lineTotal = item.price * item.quantity;
        const formattedLine = formatRupiah(lineTotal).replace("Rp ", "");
        return `${idx + 1}. ${item.appName} - ${item.planName} - ${item.duration} x${item.quantity} = Rp${formattedLine}`;
      })
      .join("\n");

    const formattedGrandTotal = formatRupiah(subtotal).replace("Rp ", "");
    const message = [
      `Halo kak ${SHOP_INFO.name} 🥐✨`,
      `Aku mau order nih 🧸`,
      ``,
      `📋 DETAIL ORDER:`,
      detailLines,
      ``,
      `💰 Total: Rp${formattedGrandTotal}`,
      `👤 Username X: ${username.trim()}`,
      `💳 Metode bayar: ${payment}`,
      `📝 Catatan: ${notes.trim() || "-"}`,
      ``,
      `Kak, boleh dibantu ya 🥹`,
      `Untuk pembayarannya aku transfer ke mana ya kak? Mohon infokan nomor/QRIS-nya 💕`,
      `Terima kasih banyak kak 🎀🫶`,
    ].join("\n");

    const url = buildWhatsAppUrl(SHOP_INFO.whatsapp, message);
    onShowToast("Mengarahkan ke WhatsApp… 💬");

    // Buka WhatsApp melalui anchor terprogram (aman di iframe & tanpa window.open)
    const link = document.createElement("a");
    link.href = url;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    document.body.appendChild(link);
    link.click();
    link.remove();

    setPendingClearConfirm(true);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end md:items-stretch md:justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Keranjang belanja"
    >
      {/* Backdrop */}
      <button
        type="button"
        aria-label="Tutup keranjang"
        onClick={onClose}
        className="absolute inset-0 bg-lavender-900/45 backdrop-blur-sm cursor-pointer"
      />

      {/* Bottom Sheet (mobile) / Side Drawer (desktop) */}
      <div className="relative z-10 w-full md:max-w-md max-h-[90vh] md:max-h-full bg-[#fdfaff] rounded-t-[2rem] md:rounded-t-none md:rounded-l-[2rem] shadow-2xl border-t-2 md:border-t-0 md:border-l-2 border-lavender-200 flex flex-col animate-drawer-up md:animate-none">
        {/* Grab handle on mobile */}
        <div
          aria-hidden="true"
          className="w-12 h-1.5 rounded-full bg-lavender-200 mx-auto mt-3 md:hidden"
        />

        {/* Header */}
        <div className="px-5 py-4 border-b border-dashed border-lavender-200 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <span className="w-10 h-10 rounded-2xl bg-gradient-to-br from-pink-100 to-lavender-100 flex items-center justify-center text-berry-500">
              <ShoppingBag className="w-5 h-5" />
            </span>
            <div>
              <h2 className="font-display font-bold text-lg text-lavender-900 leading-tight">
                Keranjang Bakery
              </h2>
              <p className="text-xs font-bold text-berry-600 tabular-nums">
                {totalItems} item dipilih
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup keranjang"
            className="min-w-[44px] min-h-[44px] rounded-2xl bg-lavender-100 hover:bg-lavender-200 text-lavender-800 flex items-center justify-center cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-5 py-4 space-y-4">
          {!storeStatus.isOpen && (
            <div className="rounded-2xl bg-rose-50 border border-rose-200 px-3.5 py-2.5 text-xs font-bold text-rose-700">
              {storeStatus.badgeText} · Admin akan balas saat toko buka ya 🥹
            </div>
          )}

          {pendingClearConfirm && cart.length > 0 && (
            <div className="rounded-2xl bg-emerald-50 border-2 border-emerald-200 p-4 space-y-2.5">
              <p className="text-xs sm:text-sm font-bold text-emerald-800">
                Orderan udah dibuka di WhatsApp! Mau kosongkan keranjang sekarang? 💕
              </p>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    onClearCart();
                    setPendingClearConfirm(false);
                    onShowToast("Keranjang dikosongkan ✨");
                  }}
                  className="min-h-[40px] flex-1 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs px-3 cursor-pointer"
                >
                  Ya, kosongkan
                </button>
                <button
                  type="button"
                  onClick={() => setPendingClearConfirm(false)}
                  className="min-h-[40px] flex-1 rounded-xl bg-white border border-emerald-300 text-emerald-800 font-bold text-xs px-3 cursor-pointer"
                >
                  Simpan dulu
                </button>
              </div>
            </div>
          )}

          {cart.length === 0 ? (
            <div className="py-12 text-center space-y-3">
              <span className="text-5xl inline-block animate-wiggle">🥐</span>
              <p className="font-display font-bold text-lg text-lavender-900">
                Keranjang masih kosong nih
              </p>
              <p className="text-xs font-semibold text-lavender-700 max-w-xs mx-auto">
                Yuk pilih aplikasi premium favoritmu di tab Pricelist lalu klik tombol + ya!
              </p>
            </div>
          ) : (
            <>
              {/* Item list */}
              <div className="space-y-2.5">
                {cart.map((item) => (
                  <div
                    key={item.key}
                    className="rounded-2xl bg-white border border-lavender-200 p-3 shadow-sm flex items-start justify-between gap-2.5"
                  >
                    <div className="flex items-start gap-2.5 min-w-0 flex-1">
                      <AppLogo appId={item.appId} appName={item.appName} size="sm" />
                      <div className="min-w-0 flex-1">
                        <p className="font-display font-bold text-sm text-lavender-900 leading-tight truncate">
                          {item.appName}
                        </p>
                        <p className="text-[11px] font-bold text-lavender-600 truncate">
                          {item.planName} · {item.duration}
                        </p>
                        <p className="font-display font-bold text-sm text-berry-600 tabular-nums mt-0.5">
                          {formatRupiah(item.price * item.quantity)}
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-col items-end gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => onRemoveItem(item.key)}
                        aria-label={`Hapus ${item.appName}`}
                        className="text-lavender-400 hover:text-rose-500 cursor-pointer p-1"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>

                      <div className="inline-flex items-center gap-1 bg-lavender-50 rounded-xl p-0.5 border border-lavender-200">
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.key, -1)}
                          aria-label="Kurangi jumlah"
                          className="w-8 h-8 rounded-lg hover:bg-white flex items-center justify-center text-lavender-800 cursor-pointer"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="w-6 text-center font-bold text-xs tabular-nums text-lavender-900">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.key, 1)}
                          aria-label="Tambah jumlah"
                          className="w-8 h-8 rounded-lg hover:bg-white flex items-center justify-center text-lavender-800 cursor-pointer"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Checkout Form */}
              <form
                id="checkout-wa-form"
                onSubmit={handleCheckout}
                className="rounded-2xl bg-lavender-50/80 border border-dashed border-lavender-300 p-4 space-y-3"
              >
                <h3 className="font-display font-bold text-sm text-lavender-900">
                  Data Singkat Checkout 🎀
                </h3>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-lavender-800 block">
                    Nama / Username X *
                  </label>
                  <input
                    type="text"
                    required
                    value={username}
                    onChange={(e) => {
                      setUsername(e.target.value);
                      if (formError) setFormError("");
                    }}
                    placeholder="Contoh: @myeonjie_cust"
                    className="w-full min-h-[44px] px-3.5 rounded-xl bg-white border border-lavender-200 focus:border-berry-400 focus:outline-none text-sm font-semibold text-lavender-900 placeholder:text-lavender-400"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-lavender-800 block">
                    Metode Pembayaran
                  </label>
                  <div className="grid grid-cols-3 gap-1.5">
                    {SHOP_INFO.payments.map((pay) => {
                      const shortLabel = pay.includes("Syariah") ? "BSI" : pay;
                      const active = payment === pay;
                      return (
                        <button
                          key={pay}
                          type="button"
                          onClick={() => setPayment(pay)}
                          className={`min-h-[44px] px-2 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                            active
                              ? "bg-berry-500 text-white border-berry-500 shadow-sm"
                              : "bg-white text-lavender-800 border-lavender-200 hover:border-berry-300"
                          }`}
                        >
                          {shortLabel}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-lavender-800 block">
                    Catatan (opsional)
                  </label>
                  <textarea
                    rows={2}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Email untuk invite Canva, tipe HP, dll."
                    className="w-full p-3 rounded-xl bg-white border border-lavender-200 focus:border-berry-400 focus:outline-none text-xs font-semibold text-lavender-900 placeholder:text-lavender-400 resize-none"
                  />
                </div>

                {formError && (
                  <p className="text-xs font-bold text-rose-600 bg-rose-50 rounded-xl px-3 py-2 border border-rose-200">
                    {formError}
                  </p>
                )}
              </form>
            </>
          )}
        </div>

        {/* Footer Totals & Checkout CTA */}
        {cart.length > 0 && (
          <div className="px-5 py-4 border-t border-dashed border-lavender-200 bg-white space-y-3">
            <div className="flex items-center justify-between text-xs font-bold text-lavender-700">
              <span>Subtotal ({totalItems} item)</span>
              <span className="tabular-nums">{formatRupiah(subtotal)}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="font-display font-bold text-base text-lavender-900">
                Total Bayar
              </span>
              <span className="font-display font-bold text-xl text-berry-600 tabular-nums">
                {formatRupiah(subtotal)}
              </span>
            </div>

            <button
              type="submit"
              form="checkout-wa-form"
              className="hover-bounce glow-btn-primary min-h-[52px] w-full rounded-2xl bg-gradient-to-r from-berry-500 via-berry-400 to-lavender-500 text-white font-display font-bold text-sm sm:text-base flex items-center justify-center gap-2 cursor-pointer"
            >
              <MessageCircle className="w-5 h-5" />
              <span>Checkout via WhatsApp 💬</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
