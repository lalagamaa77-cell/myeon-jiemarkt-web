import { useEffect, useMemo, useState } from "react";
import {
  CheckCircle2,
  KeyRound,
  LogOut,
  Pencil,
  Plus,
  RefreshCw,
  RotateCcw,
  Save,
  Search,
  ShieldAlert,
  ShieldCheck,
  Trash2,
  UserPlus,
  X,
} from "lucide-react";
import { CATEGORIES, PRICELIST, SHOP_INFO } from "../data/data.js";
import {
  SUPER_ADMIN_EMAIL,
  formatAuthErrorMessage,
  signInAdminWithGoogle,
  signOutAdmin,
  verifyAdminAccess,
  type AdminAccessResult,
} from "../lib/adminAuth";
import {
  addAdminMember,
  listAdmins,
  removeAdminMember,
  restoreDefaultApp,
  saveCatalogApp,
  slugifyAppId,
  softDeleteCatalogApp,
  type AdminMemberDoc,
  type CatalogOverrideDoc,
} from "../lib/catalogService";
import { auth, FIREBASE_AUTH_DOMAIN, FIREBASE_PROJECT_ID } from "../lib/firebase";
import { formatRupiah } from "../utils/helpers";
import type { AppProduct, PlanItem, StockLevel } from "../types";
import { AppLogo } from "./AppLogo";

interface AdminPanelProps {
  isOpen: boolean;
  onClose: () => void;
  apps: AppProduct[];
  stockMap: Record<string, StockLevel>;
  overrides: Record<string, CatalogOverrideDoc>;
  access: AdminAccessResult;
  authReady: boolean;
  onAccessChange: (next: AdminAccessResult) => void;
  onShowToast: (msg: string) => void;
}

interface PlanDraft extends PlanItem {
  stockStatus: StockLevel;
}

export function AdminPanel({
  isOpen,
  onClose,
  apps,
  stockMap,
  overrides,
  access,
  authReady,
  onAccessChange,
  onShowToast,
}: AdminPanelProps) {
  const [adminTab, setAdminTab] = useState<"catalog" | "admins">("catalog");
  const [authLoading, setAuthLoading] = useState(false);
  const [authError, setAuthError] = useState("");

  // Catalog tab states
  const [searchQuery, setSearchQuery] = useState("");
  const [saving, setSaving] = useState(false);
  const [formError, setFormError] = useState("");
  const [editingAppId, setEditingAppId] = useState<string | null>(null);
  const [isCreatingNew, setIsCreatingNew] = useState(false);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  // App editor form state
  const [appId, setAppId] = useState("");
  const [appName, setAppName] = useState("");
  const [category, setCategory] = useState("Streaming");
  const [emoji, setEmoji] = useState("✨");
  const [accent, setAccent] = useState("#9353eb");
  const [note, setNote] = useState("");
  const [askAdmin, setAskAdmin] = useState(false);
  const [appStockStatus, setAppStockStatus] = useState<StockLevel>("ready");
  const [plansDraft, setPlansDraft] = useState<PlanDraft[]>([]);

  // Admins tab state
  const [adminList, setAdminList] = useState<AdminMemberDoc[]>([]);
  const [adminsLoading, setAdminsLoading] = useState(false);
  const [newAdminUid, setNewAdminUid] = useState("");
  const [newAdminEmail, setNewAdminEmail] = useState("");
  const [adminFormMsg, setAdminFormMsg] = useState("");

  const defaultAppsById = useMemo(() => {
    const map = new Map<string, AppProduct>();
    for (const a of PRICELIST as AppProduct[]) map.set(a.id, a);
    return map;
  }, []);

  const deletedDefaultIds = useMemo(() => {
    return Object.entries(overrides)
      .filter(([, ov]) => ov.deleted && defaultAppsById.has(ov.id))
      .map(([id]) => id);
  }, [overrides, defaultAppsById]);

  const filteredApps = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return apps.filter((a) => {
      if (!q) return true;
      return (
        a.name.toLowerCase().includes(q) ||
        a.category.toLowerCase().includes(q) ||
        a.id.toLowerCase().includes(q)
      );
    });
  }, [apps, searchQuery]);

  useEffect(() => {
    if (isOpen && access.isSuperAdmin && adminTab === "admins") {
      void fetchAdminList();
    }
  }, [isOpen, access.isSuperAdmin, adminTab]);

  if (!isOpen) return null;

  const fetchAdminList = async () => {
    setAdminsLoading(true);
    try {
      const list = await listAdmins();
      setAdminList(list);
    } catch (err) {
      setAdminFormMsg(err instanceof Error ? err.message : "Gagal memuat daftar admin.");
    } finally {
      setAdminsLoading(false);
    }
  };

  const handleGoogleSignIn = async () => {
    setAuthLoading(true);
    setAuthError("");
    try {
      const nextAccess = await signInAdminWithGoogle();
      onAccessChange(nextAccess);
      if (nextAccess.isAdmin) {
        onShowToast(
          nextAccess.isSuperAdmin
            ? "Berhasil login sebagai Super Admin 👑"
            : "Berhasil login sebagai Admin ✨"
        );
      }
    } catch (error) {
      setAuthError(formatAuthErrorMessage(error));
    } finally {
      setAuthLoading(false);
    }
  };

  const handleRecheckToken = async () => {
    setAuthLoading(true);
    setAuthError("");
    try {
      const nextAccess = await verifyAdminAccess(auth.currentUser, true);
      onAccessChange(nextAccess);
      onShowToast("Token Google berhasil diperiksa ulang 🔄");
    } catch (error) {
      setAuthError(formatAuthErrorMessage(error));
    } finally {
      setAuthLoading(false);
    }
  };

  const handleLogout = async () => {
    setAuthLoading(true);
    try {
      await signOutAdmin();
      onAccessChange({
        isAuthenticated: false,
        isAdmin: false,
        isSuperAdmin: false,
        role: "none",
        email: "",
        emailVerified: false,
        providerId: null,
        isTrustedGoogleProvider: false,
        reason: "Berhasil keluar.",
      });
      closeEditor();
      onShowToast("Berhasil logout dari akun admin.");
    } finally {
      setAuthLoading(false);
    }
  };

  const startCreateApp = () => {
    setIsCreatingNew(true);
    setEditingAppId(null);
    setAppId("");
    setAppName("");
    setCategory("Streaming");
    setEmoji("✨");
    setAccent("#9353eb");
    setNote("");
    setAskAdmin(false);
    setAppStockStatus("ready");
    setPlansDraft([
      {
        name: "SHARING",
        stockStatus: "ready",
        options: [{ duration: "1 bulan", price: 25000 }],
      },
    ]);
    setFormError("");
  };

  const startEditApp = (app: AppProduct) => {
    setIsCreatingNew(false);
    setEditingAppId(app.id);
    setAppId(app.id);
    setAppName(app.name);
    setCategory(app.category);
    setEmoji(app.emoji || "✨");
    setAccent(/^#[0-9a-fA-F]{6}$/.test(app.accent || "") ? app.accent : "#9353eb");
    setNote(app.note || "");
    setAskAdmin(Boolean(app.askAdmin));
    setAppStockStatus(stockMap[app.id] || "ready");
    setPlansDraft(
      (app.plans || []).map((p) => ({
        name: p.name,
        stockStatus: stockMap[`${app.id}::${p.name}`] || "ready",
        options: (p.options || []).map((o) => ({
          duration: o.duration,
          price: o.price,
          displayPrice: o.displayPrice,
        })),
      }))
    );
    setFormError("");
  };

  const closeEditor = () => {
    setIsCreatingNew(false);
    setEditingAppId(null);
    setFormError("");
  };

  const handleSaveApp = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError("");

    const finalId = isCreatingNew ? slugifyAppId(appId || appName) : editingAppId || "";
    if (!finalId) {
      setFormError("ID/Slug aplikasi wajib diisi (huruf, angka, atau strip).");
      return;
    }
    if (!appName.trim()) {
      setFormError("Nama aplikasi wajib diisi.");
      return;
    }

    const planStocks: Record<string, StockLevel> = {};
    const cleanedPlans: PlanItem[] = [];
    if (!askAdmin) {
      for (const p of plansDraft) {
        const cleanPlanName = p.name.trim();
        if (!cleanPlanName) continue;
        const cleanOpts = p.options
          .filter((o) => o.duration.trim().length > 0)
          .map((o) => ({
            duration: o.duration.trim(),
            price: Math.max(0, Math.round(Number(o.price) || 0)),
            ...(o.displayPrice?.trim() ? { displayPrice: o.displayPrice.trim() } : {}),
          }));
        if (cleanOpts.length === 0) continue;
        cleanedPlans.push({ name: cleanPlanName, options: cleanOpts });
        if (p.stockStatus && p.stockStatus !== "ready") {
          planStocks[cleanPlanName] = p.stockStatus;
        }
      }
    }

    setSaving(true);
    try {
      await saveCatalogApp(
        {
          id: finalId,
          category,
          name: appName.trim(),
          emoji: emoji.trim() || "✨",
          accent,
          note: note.trim(),
          askAdmin,
          stockStatus: appStockStatus,
          plans: cleanedPlans,
          planStocks,
          deleted: false,
        },
        overrides[finalId]
      );
      onShowToast(
        isCreatingNew
          ? `${appName.trim()} berhasil ditambahkan ✨`
          : `${appName.trim()} berhasil diperbarui 💕`
      );
      closeEditor();
    } catch (err) {
      setFormError(
        err instanceof Error ? err.message : "Gagal menyimpan perubahan ke Firestore."
      );
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteApp = async (app: AppProduct) => {
    setSaving(true);
    try {
      await softDeleteCatalogApp(app, overrides[app.id]);
      setConfirmDeleteId(null);
      onShowToast(`${app.name} berhasil dihapus dari etalase.`);
    } catch (err) {
      onShowToast(
        err instanceof Error ? `Gagal hapus: ${err.message}` : "Gagal menghapus APK."
      );
    } finally {
      setSaving(false);
    }
  };

  const handleRestoreApp = async (id: string) => {
    setSaving(true);
    try {
      await restoreDefaultApp(id);
      onShowToast("Aplikasi bawaan berhasil dipulihkan ✨");
    } catch (err) {
      onShowToast(err instanceof Error ? err.message : "Gagal memulihkan.");
    } finally {
      setSaving(false);
    }
  };

  const handleAddAdmin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAdminFormMsg("");
    if (!newAdminUid.trim() || !newAdminEmail.trim()) {
      setAdminFormMsg("Isi Firebase UID dan email Google terlebih dahulu.");
      return;
    }
    try {
      await addAdminMember(newAdminUid, newAdminEmail, "admin");
      setNewAdminUid("");
      setNewAdminEmail("");
      setAdminFormMsg("Admin baru berhasil ditambahkan ✅");
      await fetchAdminList();
    } catch (err) {
      setAdminFormMsg(err instanceof Error ? err.message : "Gagal menambah admin.");
    }
  };

  const handleRemoveAdmin = async (uid: string) => {
    setAdminFormMsg("");
    try {
      await removeAdminMember(uid);
      setAdminFormMsg("Akses admin dicabut.");
      await fetchAdminList();
    } catch (err) {
      setAdminFormMsg(err instanceof Error ? err.message : "Gagal menghapus admin.");
    }
  };

  const isEditing = isCreatingNew || editingAppId !== null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end md:items-center justify-center p-0 md:p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Panel Admin myeonjiemarktt"
    >
      {/* Backdrop */}
      <button
        type="button"
        aria-label="Tutup panel admin"
        onClick={onClose}
        className="absolute inset-0 bg-lavender-900/50 backdrop-blur-sm cursor-pointer"
      />

      {/* Modal Container */}
      <div className="relative z-10 w-full md:max-w-4xl max-h-[92vh] bg-[#fdfaff] rounded-t-[2rem] md:rounded-[2rem] shadow-2xl border-2 border-lavender-200 flex flex-col overflow-hidden animate-drawer-up md:animate-fade-slide">
        {/* Header */}
        <div className="px-5 py-4 border-b border-dashed border-lavender-200 bg-white flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <span className="w-10 h-10 rounded-2xl bg-gradient-to-br from-lavender-500 to-berry-500 text-white flex items-center justify-center shrink-0 shadow-sm">
              <KeyRound className="w-5 h-5" />
            </span>
            <div className="min-w-0">
              <h2 className="font-display font-bold text-lg text-lavender-900 leading-tight truncate">
                Panel Admin {SHOP_INFO.name}
              </h2>
              <p className="text-xs font-bold text-lavender-600 truncate">
                {access.isSuperAdmin
                  ? "👑 SUPER ADMIN · Akses Penuh"
                  : access.isAdmin
                  ? "✨ ADMIN · Kelola Pricelist"
                  : "Autentikasi Google Sign-In"}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup panel admin"
            className="min-w-[44px] min-h-[44px] rounded-2xl bg-lavender-100 hover:bg-lavender-200 text-lavender-800 flex items-center justify-center cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-5 space-y-4">
          {!authReady ? (
            <div className="py-12 text-center text-sm font-bold text-lavender-700">
              Memeriksa sesi login Google...
            </div>
          ) : !access.isAuthenticated ? (
            /* ================= STATE: BELUM LOGIN ================= */
            <div className="max-w-md mx-auto py-6 text-center space-y-4">
              <div className="w-16 h-16 mx-auto rounded-3xl bg-gradient-to-br from-pink-100 to-lavender-100 flex items-center justify-center text-3xl shadow-inner">
                🔐
              </div>
              <div className="space-y-1">
                <h3 className="font-display font-bold text-xl text-lavender-900">
                  Masuk Khusus Admin
                </h3>
                <p className="text-xs sm:text-sm font-semibold text-lavender-700 leading-relaxed">
                  Gunakan akun Google <strong>SUPER ADMIN</strong> (
                  <code className="font-mono text-berry-600">{SUPER_ADMIN_EMAIL}</code>
                  ) atau admin terdaftar untuk menambah, mengedit, dan menghapus pricelist.
                </p>
              </div>

              {authError && (
                <div className="rounded-2xl bg-rose-50 border border-rose-200 px-4 py-3 text-xs font-bold text-rose-700 text-left">
                  {authError}
                </div>
              )}

              <button
                type="button"
                onClick={handleGoogleSignIn}
                disabled={authLoading}
                className="hover-bounce glow-btn-primary min-h-[50px] w-full rounded-2xl bg-gradient-to-r from-berry-500 to-lavender-500 text-white font-display font-bold text-sm sm:text-base flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60"
              >
                <ShieldCheck className="w-5 h-5" />
                <span>{authLoading ? "Menghubungkan..." : "Login dengan Google"}</span>
              </button>

              <p className="text-[11px] font-semibold text-lavender-600 leading-relaxed bg-lavender-50 rounded-2xl p-3 border border-lavender-200">
                Deploy di Vercel? Pastikan domain Vercel kamu sudah ditambahkan ke{" "}
                <strong>Firebase Console → Authentication → Settings → Authorized domains</strong>{" "}
                untuk project <code className="font-mono">{FIREBASE_PROJECT_ID}</code>.
              </p>
            </div>
          ) : !access.isAdmin ? (
            /* ================= STATE: LOGIN TAPI BUKAN ADMIN ================= */
            <div className="max-w-lg mx-auto py-5 space-y-4">
              <div className="rounded-3xl bg-rose-50 border-2 border-rose-200 p-5 space-y-3 text-center">
                <ShieldAlert className="w-11 h-11 text-rose-500 mx-auto" />
                <h3 className="font-display font-bold text-xl text-rose-800">
                  Akun Ini Bukan Admin
                </h3>
                <p className="text-sm font-semibold text-rose-700 leading-relaxed">
                  {access.reason}
                </p>
                {access.hint && (
                  <p className="text-xs font-semibold text-rose-600 bg-white/80 rounded-xl px-3 py-2 border border-rose-200">
                    {access.hint}
                  </p>
                )}

                <div className="text-left bg-white rounded-2xl p-3.5 border border-rose-200 space-y-1.5 text-xs font-semibold text-lavender-800">
                  <p>
                    Email login: <strong>{access.email || "-"}</strong>
                  </p>
                  <p>
                    Status emailVerified:{" "}
                    <strong className={access.emailVerified ? "text-emerald-600" : "text-rose-600"}>
                      {access.emailVerified ? "Terverifikasi Google ✓" : "Belum Terverifikasi"}
                    </strong>
                  </p>
                  <p>
                    Provider token: <code className="font-mono">{access.providerId || "-"}</code>
                  </p>
                  <p>
                    Super Admin resmi: <code className="font-mono text-berry-600">{SUPER_ADMIN_EMAIL}</code>
                  </p>
                </div>

                {authError && (
                  <p className="text-xs font-bold text-rose-700">{authError}</p>
                )}

                <div className="flex flex-col sm:flex-row gap-2 pt-1">
                  <button
                    type="button"
                    onClick={handleRecheckToken}
                    disabled={authLoading}
                    className="min-h-[44px] flex-1 rounded-2xl bg-white border border-lavender-300 text-lavender-800 font-bold text-xs inline-flex items-center justify-center gap-1.5 cursor-pointer hover:bg-lavender-50"
                  >
                    <RefreshCw className="w-4 h-4" />
                    <span>Periksa Ulang Token</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleLogout}
                    disabled={authLoading}
                    className="min-h-[44px] flex-1 rounded-2xl bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs inline-flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <LogOut className="w-4 h-4" />
                    <span>Ganti Akun Google</span>
                  </button>
                </div>
              </div>
            </div>
          ) : (
            /* ================= STATE: ADMIN / SUPER ADMIN ================= */
            <div className="space-y-4">
              {/* Session Bar */}
              <div className="rounded-2xl bg-emerald-50 border border-emerald-200 px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div className="flex items-center gap-2 min-w-0">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-emerald-800 truncate">
                      Login: {access.email}{" "}
                      <span className="text-emerald-600">(Verified Google ✓)</span>
                    </p>
                    <p className="text-[11px] font-semibold text-emerald-700">
                      Role:{" "}
                      <strong>
                        {access.isSuperAdmin ? "SUPER ADMIN" : "ADMIN"}
                      </strong>{" "}
                      · Domain: {window.location.hostname}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleLogout}
                  className="min-h-[38px] px-3.5 rounded-xl bg-white border border-emerald-300 text-emerald-800 font-bold text-xs inline-flex items-center justify-center gap-1.5 cursor-pointer hover:bg-emerald-100 shrink-0"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  <span>Logout</span>
                </button>
              </div>

              {/* Sub-tabs */}
              <div className="flex items-center gap-2 border-b border-dashed border-lavender-200 pb-3">
                <button
                  type="button"
                  onClick={() => setAdminTab("catalog")}
                  className={`min-h-[42px] px-4 rounded-2xl font-display font-bold text-xs sm:text-sm cursor-pointer transition-all ${
                    adminTab === "catalog"
                      ? "bg-gradient-to-r from-berry-500 to-lavender-500 text-white shadow-sm"
                      : "bg-lavender-100 text-lavender-800 hover:bg-lavender-200"
                  }`}
                >
                  🏷️ Kelola Pricelist ({apps.length})
                </button>
                {access.isSuperAdmin && (
                  <button
                    type="button"
                    onClick={() => setAdminTab("admins")}
                    className={`min-h-[42px] px-4 rounded-2xl font-display font-bold text-xs sm:text-sm cursor-pointer transition-all ${
                      adminTab === "admins"
                        ? "bg-gradient-to-r from-berry-500 to-lavender-500 text-white shadow-sm"
                        : "bg-lavender-100 text-lavender-800 hover:bg-lavender-200"
                    }`}
                  >
                    👑 Kelola Admin
                  </button>
                )}
              </div>

              {/* TAB 1: CATALOG CRUD */}
              {adminTab === "catalog" ? (
                isEditing ? (
                  <form onSubmit={handleSaveApp} className="space-y-4">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-display font-bold text-lg text-lavender-900">
                        {isCreatingNew ? "➕ Tambah APK Baru" : `✏️ Edit ${appName}`}
                      </h3>
                      <button
                        type="button"
                        onClick={closeEditor}
                        className="min-h-[38px] px-3 rounded-xl bg-lavender-100 text-lavender-800 text-xs font-bold cursor-pointer"
                      >
                        Batal
                      </button>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div className="space-y-1">
                        <label className="text-xs font-bold text-lavender-800 block">
                          Nama APK *
                        </label>
                        <input
                          type="text"
                          required
                          maxLength={80}
                          value={appName}
                          onChange={(e) => {
                            setAppName(e.target.value);
                            if (isCreatingNew) setAppId(slugifyAppId(e.target.value));
                          }}
                          placeholder="Contoh: NETFLIX"
                          className="w-full min-h-[44px] px-3.5 rounded-xl bg-white border border-lavender-200 focus:border-berry-400 focus:outline-none text-sm font-semibold"
                        />
                      </div>

                      <div className="space-y-1">
                        <label className="text-xs font-bold text-lavender-800 block">
                          ID / Slug (unik)
                        </label>
                        <input
                          type="text"
                          disabled={!isCreatingNew}
                          value={appId}
                          onChange={(e) => setAppId(slugifyAppId(e.target.value))}
                          placeholder="netflix"
                          className="w-full min-h-[44px] px-3.5 rounded-xl bg-white border border-lavender-200 focus:border-berry-400 focus:outline-none text-sm font-mono disabled:bg-lavender-50 disabled:text-lavender-500"
                        />
                      </div>

                      <div className="space-y-1">
                        <label className="text-xs font-bold text-lavender-800 block">
                          Kategori
                        </label>
                        <select
                          value={category}
                          onChange={(e) => setCategory(e.target.value)}
                          className="w-full min-h-[44px] px-3.5 rounded-xl bg-white border border-lavender-200 focus:border-berry-400 focus:outline-none text-sm font-semibold"
                        >
                          {CATEGORIES.map((c) => (
                            <option key={c.id} value={c.id}>
                              {c.emoji} {c.label}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div className="space-y-1">
                        <label className="text-xs font-bold text-lavender-800 block">
                          Status Stok Aplikasi
                        </label>
                        <select
                          value={appStockStatus}
                          onChange={(e) => setAppStockStatus(e.target.value as StockLevel)}
                          className="w-full min-h-[44px] px-3.5 rounded-xl bg-white border border-lavender-200 focus:border-berry-400 focus:outline-none text-sm font-semibold"
                        >
                          <option value="ready">Ready ✅</option>
                          <option value="terbatas">Terbatas ⚠️</option>
                          <option value="habis">Habis ❌</option>
                        </select>
                      </div>

                      <div className="space-y-1">
                        <label className="text-xs font-bold text-lavender-800 block">
                          Emoji
                        </label>
                        <input
                          type="text"
                          maxLength={16}
                          value={emoji}
                          onChange={(e) => setEmoji(e.target.value)}
                          className="w-full min-h-[44px] px-3.5 rounded-xl bg-white border border-lavender-200 text-sm font-semibold"
                        />
                      </div>

                      <div className="space-y-1">
                        <label className="text-xs font-bold text-lavender-800 block">
                          Warna Aksen (Hex)
                        </label>
                        <div className="flex items-center gap-2">
                          <input
                            type="color"
                            value={accent}
                            onChange={(e) => setAccent(e.target.value)}
                            className="w-11 h-11 rounded-xl border border-lavender-200 cursor-pointer"
                          />
                          <input
                            type="text"
                            value={accent}
                            onChange={(e) => setAccent(e.target.value)}
                            className="flex-1 min-h-[44px] px-3.5 rounded-xl bg-white border border-lavender-200 text-sm font-mono"
                          />
                        </div>
                      </div>
                    </div>

                    <div className="space-y-1">
                      <label className="text-xs font-bold text-lavender-800 block">
                        Catatan / Penjelasan APK
                      </label>
                      <textarea
                        rows={2}
                        maxLength={500}
                        value={note}
                        onChange={(e) => setNote(e.target.value)}
                        placeholder="Contoh: all device, limit 4 user, full garansi..."
                        className="w-full p-3.5 rounded-xl bg-white border border-lavender-200 focus:border-berry-400 focus:outline-none text-sm font-semibold resize-none"
                      />
                    </div>

                    <label className="inline-flex items-center gap-2 text-xs font-bold text-lavender-900 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={askAdmin}
                        onChange={(e) => setAskAdmin(e.target.checked)}
                        className="w-4 h-4 rounded accent-berry-500"
                      />
                      <span>Harga belum tetap (tampilkan tombol &ldquo;Tanya admin ✨&rdquo;)</span>
                    </label>

                    {/* Plans Editor */}
                    {!askAdmin && (
                      <div className="space-y-3 rounded-2xl bg-lavender-50/80 border border-dashed border-lavender-300 p-4">
                        <div className="flex items-center justify-between gap-2">
                          <h4 className="font-display font-bold text-sm text-lavender-900">
                            Daftar Paket & Harga
                          </h4>
                          <button
                            type="button"
                            onClick={() =>
                              setPlansDraft((prev) => [
                                ...prev,
                                {
                                  name: "PAKET BARU",
                                  stockStatus: "ready",
                                  options: [{ duration: "1 bulan", price: 20000 }],
                                },
                              ])
                            }
                            className="min-h-[36px] px-3 rounded-xl bg-berry-500 text-white text-xs font-bold inline-flex items-center gap-1 cursor-pointer"
                          >
                            <Plus className="w-3.5 h-3.5" />
                            <span>Tambah Paket</span>
                          </button>
                        </div>

                        {plansDraft.map((plan, pIdx) => (
                          <div
                            key={pIdx}
                            className="bg-white rounded-2xl p-3 border border-lavender-200 space-y-2.5"
                          >
                            <div className="flex flex-wrap items-center gap-2">
                              <input
                                type="text"
                                value={plan.name}
                                onChange={(e) =>
                                  setPlansDraft((prev) =>
                                    prev.map((item, i) =>
                                      i === pIdx ? { ...item, name: e.target.value } : item
                                    )
                                  )
                                }
                                placeholder="Nama paket (misal: 1P1U)"
                                className="flex-1 min-w-[140px] min-h-[40px] px-3 rounded-xl bg-lavender-50 border border-lavender-200 text-xs font-bold"
                              />
                              <select
                                value={plan.stockStatus}
                                onChange={(e) =>
                                  setPlansDraft((prev) =>
                                    prev.map((item, i) =>
                                      i === pIdx
                                        ? { ...item, stockStatus: e.target.value as StockLevel }
                                        : item
                                    )
                                  )
                                }
                                className="min-h-[40px] px-2.5 rounded-xl bg-white border border-lavender-200 text-xs font-bold"
                              >
                                <option value="ready">Ready</option>
                                <option value="terbatas">Terbatas</option>
                                <option value="habis">Habis</option>
                              </select>
                              <button
                                type="button"
                                onClick={() =>
                                  setPlansDraft((prev) => prev.filter((_, i) => i !== pIdx))
                                }
                                className="min-w-[38px] min-h-[38px] rounded-xl text-rose-500 hover:bg-rose-50 flex items-center justify-center cursor-pointer"
                                title="Hapus paket"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>

                            <div className="space-y-2 pl-2 border-l-2 border-lavender-200">
                              {plan.options.map((opt, oIdx) => (
                                <div key={oIdx} className="flex flex-wrap items-center gap-2">
                                  <input
                                    type="text"
                                    value={opt.duration}
                                    onChange={(e) =>
                                      setPlansDraft((prev) =>
                                        prev.map((item, i) =>
                                          i === pIdx
                                            ? {
                                                ...item,
                                                options: item.options.map((o, j) =>
                                                  j === oIdx
                                                    ? { ...o, duration: e.target.value }
                                                    : o
                                                ),
                                              }
                                            : item
                                        )
                                      )
                                    }
                                    placeholder="Durasi (1 bulan)"
                                    className="flex-1 min-w-[110px] min-h-[38px] px-2.5 rounded-lg border border-lavender-200 text-xs font-semibold"
                                  />
                                  <input
                                    type="number"
                                    min={0}
                                    step={500}
                                    value={opt.price}
                                    onChange={(e) =>
                                      setPlansDraft((prev) =>
                                        prev.map((item, i) =>
                                          i === pIdx
                                            ? {
                                                ...item,
                                                options: item.options.map((o, j) =>
                                                  j === oIdx
                                                    ? { ...o, price: Number(e.target.value) }
                                                    : o
                                                ),
                                              }
                                            : item
                                        )
                                      )
                                    }
                                    placeholder="45000"
                                    className="w-28 min-h-[38px] px-2.5 rounded-lg border border-lavender-200 text-xs font-mono"
                                  />
                                  <button
                                    type="button"
                                    onClick={() =>
                                      setPlansDraft((prev) =>
                                        prev.map((item, i) =>
                                          i === pIdx
                                            ? {
                                                ...item,
                                                options: item.options.filter((_, j) => j !== oIdx),
                                              }
                                            : item
                                        )
                                      )
                                    }
                                    className="min-w-[34px] min-h-[34px] rounded-lg text-lavender-400 hover:text-rose-500 flex items-center justify-center cursor-pointer"
                                    title="Hapus opsi"
                                  >
                                    <X className="w-4 h-4" />
                                  </button>
                                </div>
                              ))}
                              <button
                                type="button"
                                onClick={() =>
                                  setPlansDraft((prev) =>
                                    prev.map((item, i) =>
                                      i === pIdx
                                        ? {
                                            ...item,
                                            options: [
                                              ...item.options,
                                              { duration: "1 bulan", price: 15000 },
                                            ],
                                          }
                                        : item
                                    )
                                  )
                                }
                                className="text-[11px] font-bold text-berry-600 hover:text-berry-500 cursor-pointer"
                              >
                                + Tambah opsi durasi
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}

                    {formError && (
                      <div className="rounded-xl bg-rose-50 border border-rose-200 px-3.5 py-2.5 text-xs font-bold text-rose-700 break-words">
                        {formError}
                      </div>
                    )}

                    <button
                      type="submit"
                      disabled={saving}
                      className="hover-bounce glow-btn-primary min-h-[48px] w-full rounded-2xl bg-gradient-to-r from-berry-500 to-lavender-500 text-white font-display font-bold text-sm flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60"
                    >
                      <Save className="w-4 h-4" />
                      <span>{saving ? "Menyimpan ke Firestore..." : "Simpan Perubahan"}</span>
                    </button>
                  </form>
                ) : (
                  <div className="space-y-3">
                    {/* Search + Add Button */}
                    <div className="flex flex-col sm:flex-row gap-2.5">
                      <div className="relative flex-1">
                        <Search className="w-4 h-4 text-lavender-500 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                        <input
                          type="text"
                          value={searchQuery}
                          onChange={(e) => setSearchQuery(e.target.value)}
                          placeholder="Cari APK yang mau diedit..."
                          className="w-full min-h-[44px] pl-10 pr-4 rounded-2xl bg-white border border-lavender-200 focus:border-berry-400 focus:outline-none text-sm font-semibold"
                        />
                      </div>
                      <button
                        type="button"
                        onClick={startCreateApp}
                        className="hover-bounce min-h-[44px] px-4 rounded-2xl bg-gradient-to-r from-berry-500 to-lavender-500 text-white font-display font-bold text-xs sm:text-sm inline-flex items-center justify-center gap-1.5 cursor-pointer whitespace-nowrap shrink-0"
                      >
                        <Plus className="w-4 h-4" />
                        <span>Tambah APK Baru</span>
                      </button>
                    </div>

                    {/* Soft-deleted default apps restore banner */}
                    {deletedDefaultIds.length > 0 && (
                      <div className="rounded-2xl bg-amber-50 border border-amber-200 p-3 flex flex-wrap items-center gap-2 text-xs font-bold text-amber-800">
                        <span>APK bawaan yang disembunyikan:</span>
                        {deletedDefaultIds.map((id) => (
                          <button
                            key={id}
                            type="button"
                            onClick={() => handleRestoreApp(id)}
                            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-xl bg-white border border-amber-300 text-amber-800 hover:bg-amber-100 cursor-pointer"
                          >
                            <RotateCcw className="w-3 h-3" />
                            <span>Pulihkan {id}</span>
                          </button>
                        ))}
                      </div>
                    )}

                    {/* App Rows */}
                    <div className="space-y-2 max-h-[48vh] overflow-y-auto pr-1">
                      {filteredApps.map((app) => {
                        const isLive = Boolean(overrides[app.id]);
                        const status = stockMap[app.id] || "ready";
                        const minPrice =
                          app.plans.flatMap((p) => p.options.map((o) => o.price)).length > 0
                            ? Math.min(...app.plans.flatMap((p) => p.options.map((o) => o.price)))
                            : null;

                        return (
                          <div
                            key={app.id}
                            className="rounded-2xl bg-white border border-lavender-200 p-3 flex items-center justify-between gap-3"
                          >
                            <div className="flex items-center gap-3 min-w-0">
                              <AppLogo appId={app.id} appName={app.name} size="sm" />
                              <div className="min-w-0">
                                <p className="font-display font-bold text-sm text-lavender-900 truncate flex items-center gap-1.5">
                                  <span>{app.name}</span>
                                  {isLive && (
                                    <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-emerald-100 text-emerald-700">
                                      Live
                                    </span>
                                  )}
                                </p>
                                <p className="text-[11px] font-semibold text-lavender-600 truncate">
                                  {app.category} · {status.toUpperCase()} ·{" "}
                                  {minPrice !== null ? formatRupiah(minPrice) : "Tanya admin"}
                                </p>
                              </div>
                            </div>

                            <div className="flex items-center gap-1.5 shrink-0">
                              {confirmDeleteId === app.id ? (
                                <>
                                  <button
                                    type="button"
                                    disabled={saving}
                                    onClick={() => handleDeleteApp(app)}
                                    className="min-h-[36px] px-2.5 rounded-xl bg-rose-600 text-white text-[11px] font-bold cursor-pointer"
                                  >
                                    Yakin Hapus
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => setConfirmDeleteId(null)}
                                    className="min-h-[36px] px-2.5 rounded-xl bg-lavender-100 text-lavender-800 text-[11px] font-bold cursor-pointer"
                                  >
                                    Batal
                                  </button>
                                </>
                              ) : (
                                <>
                                  <button
                                    type="button"
                                    onClick={() => startEditApp(app)}
                                    aria-label={`Edit ${app.name}`}
                                    className="min-w-[38px] min-h-[38px] rounded-xl bg-lavender-100 hover:bg-lavender-200 text-lavender-800 flex items-center justify-center cursor-pointer"
                                  >
                                    <Pencil className="w-4 h-4" />
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => setConfirmDeleteId(app.id)}
                                    aria-label={`Hapus ${app.name}`}
                                    className="min-w-[38px] min-h-[38px] rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-600 flex items-center justify-center cursor-pointer"
                                  >
                                    <Trash2 className="w-4 h-4" />
                                  </button>
                                </>
                              )}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )
              ) : (
                /* TAB 2: MANAGE ADMINS (SUPER ADMIN ONLY) */
                <div className="space-y-4">
                  <div className="rounded-2xl bg-lavender-50 border border-lavender-200 p-4 space-y-1 text-xs font-semibold text-lavender-800">
                    <p className="font-display font-bold text-sm text-lavender-900">
                      👑 Super Admin Utama
                    </p>
                    <p>
                      Email: <code className="font-mono text-berry-600">{SUPER_ADMIN_EMAIL}</code>{" "}
                      (wajib login via Google Sign-In dengan <code>email_verified == true</code>).
                    </p>
                    <p>
                      Auth Domain: <code className="font-mono">{FIREBASE_AUTH_DOMAIN}</code>
                    </p>
                  </div>

                  <form
                    onSubmit={handleAddAdmin}
                    className="rounded-2xl bg-white border border-lavender-200 p-4 space-y-3"
                  >
                    <h4 className="font-display font-bold text-sm text-lavender-900">
                      Tambah Admin Tambahan (Opsional)
                    </h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      <input
                        type="text"
                        value={newAdminUid}
                        onChange={(e) => setNewAdminUid(e.target.value)}
                        placeholder="Firebase UID pengguna"
                        className="min-h-[42px] px-3.5 rounded-xl border border-lavender-200 text-xs font-mono"
                      />
                      <input
                        type="email"
                        value={newAdminEmail}
                        onChange={(e) => setNewAdminEmail(e.target.value)}
                        placeholder="email-google@gmail.com"
                        className="min-h-[42px] px-3.5 rounded-xl border border-lavender-200 text-xs font-semibold"
                      />
                    </div>
                    <button
                      type="submit"
                      className="min-h-[42px] px-4 rounded-xl bg-lavender-600 hover:bg-lavender-700 text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
                    >
                      <UserPlus className="w-4 h-4" />
                      <span>Tambahkan Admin</span>
                    </button>
                    {adminFormMsg && (
                      <p className="text-xs font-bold text-berry-600">{adminFormMsg}</p>
                    )}
                  </form>

                  <div className="space-y-2">
                    <h4 className="font-display font-bold text-sm text-lavender-900">
                      Admin Tambahan Aktif ({adminList.length})
                    </h4>
                    {adminsLoading ? (
                      <p className="text-xs font-semibold text-lavender-600">Memuat...</p>
                    ) : adminList.length === 0 ? (
                      <p className="text-xs font-semibold text-lavender-600 bg-white rounded-xl p-3 border border-dashed border-lavender-200">
                        Belum ada admin tambahan. Hanya Super Admin ({SUPER_ADMIN_EMAIL}) yang aktif.
                      </p>
                    ) : (
                      adminList.map((adm) => (
                        <div
                          key={adm.uid}
                          className="rounded-xl bg-white border border-lavender-200 p-3 flex items-center justify-between gap-2"
                        >
                          <div className="min-w-0">
                            <p className="text-xs font-bold text-lavender-900 truncate">
                              {adm.email}
                            </p>
                            <p className="text-[11px] font-mono text-lavender-500 truncate">
                              UID: {adm.uid} · {adm.role}
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => handleRemoveAdmin(adm.uid)}
                            className="min-w-[36px] min-h-[36px] rounded-xl bg-rose-50 text-rose-600 flex items-center justify-center cursor-pointer"
                            title="Hapus admin"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
