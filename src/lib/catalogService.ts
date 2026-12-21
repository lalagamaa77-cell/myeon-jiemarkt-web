import {
  collection,
  deleteDoc,
  doc,
  getDocs,
  getDocsFromServer,
  limit,
  onSnapshot,
  query,
  serverTimestamp,
  setDoc,
} from "firebase/firestore";
import { auth, db, handleFirestoreError, OperationType } from "./firebase";
import { PRICELIST } from "../data/data.js";
import { STOCK_STATUS } from "../data/stock.js";
import type { AppProduct, PlanItem, StockLevel } from "../types";

export interface CatalogOverrideDoc {
  id: string;
  category: string;
  name: string;
  emoji: string;
  accent: string;
  note: string;
  askAdmin?: boolean;
  stockStatus: StockLevel;
  plans: PlanItem[];
  planStocks?: Record<string, StockLevel>;
  deleted?: boolean;
  updatedBy: string;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface AdminMemberDoc {
  uid: string;
  email: string;
  role: "admin" | "super_admin";
  addedBy: string;
  createdAt?: unknown;
}

const APPS_COLLECTION = "apps";
const ADMINS_COLLECTION = "admins";

export function slugifyAppId(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 64);
}

/**
 * Gabungkan PRICELIST bawaan dengan override live dari Firestore.
 * Jika Firestore kosong, semua 67 aplikasi bawaan tetap tampil normal!
 */
export function mergeCatalogWithOverrides(
  overrides: Record<string, CatalogOverrideDoc>
): {
  apps: AppProduct[];
  stockMap: Record<string, StockLevel>;
} {
  const defaultApps = PRICELIST as AppProduct[];
  const mergedMap = new Map<string, AppProduct>();
  const stockMap: Record<string, StockLevel> = {
    ...(STOCK_STATUS as Record<string, StockLevel>),
  };

  // 1) Muat default apps dari data.js
  for (const app of defaultApps) {
    mergedMap.set(app.id, app);
  }

  // 2) Terapkan override / tambah baru / soft delete dari Firestore
  for (const [id, ov] of Object.entries(overrides)) {
    if (ov.deleted) {
      mergedMap.delete(id);
      delete stockMap[id];
      continue;
    }

    const appObj: AppProduct = {
      id: ov.id,
      category: ov.category,
      name: ov.name,
      emoji: ov.emoji || "✨",
      accent: ov.accent || "#9353eb",
      note: ov.note || "",
      askAdmin: Boolean(ov.askAdmin),
      plans: Array.isArray(ov.plans) ? ov.plans : [],
    };
    mergedMap.set(id, appObj);
    stockMap[id] = ov.stockStatus || "ready";

    if (ov.planStocks && typeof ov.planStocks === "object") {
      for (const [planName, level] of Object.entries(ov.planStocks)) {
        stockMap[`${id}::${planName}`] = level;
      }
    }
  }

  return {
    apps: Array.from(mergedMap.values()),
    stockMap,
  };
}

/**
 * Ambil ulang seluruh override katalog `/apps` langsung dari server Firestore (tanpa cache).
 */
export async function fetchCatalogOverridesFromServer(): Promise<
  Record<string, CatalogOverrideDoc>
> {
  const q = query(collection(db, APPS_COLLECTION), limit(200));
  const snapshot = await getDocsFromServer(q);
  const next: Record<string, CatalogOverrideDoc> = {};
  snapshot.forEach((d) => {
    const data = d.data() as Partial<CatalogOverrideDoc>;
    if (data && data.name && data.category) {
      next[d.id] = { ...(data as CatalogOverrideDoc), id: data.id || d.id };
    }
  });
  return next;
}

/**
 * Subscribe realtime ke katalog `/apps` dengan limit terukur (quota-friendly).
 */
export function subscribeCatalogOverrides(
  onUpdate: (overrides: Record<string, CatalogOverrideDoc>) => void,
  onError?: (err: unknown) => void
): () => void {
  const q = query(collection(db, APPS_COLLECTION), limit(200));
  return onSnapshot(
    q,
    (snapshot) => {
      const next: Record<string, CatalogOverrideDoc> = {};
      snapshot.forEach((d) => {
        const data = d.data() as Partial<CatalogOverrideDoc>;
        if (data && data.name && data.category) {
          next[d.id] = { ...(data as CatalogOverrideDoc), id: data.id || d.id };
        }
      });
      onUpdate(next);
    },
    (error) => {
      console.error("[catalogService] Gagal memuat katalog /apps:", error);
      if (onError) onError(error);
      try {
        handleFirestoreError(error, OperationType.LIST, APPS_COLLECTION);
      } catch {
        // biarkan UI tetap memakai katalog default bila Firestore offline/terbatasi
      }
    }
  );
}

/**
 * Sanitasi payload sesuai batas di firebase-blueprint.json & firestore.rules.
 */
function sanitizeAppPayload(input: {
  id: string;
  category: string;
  name: string;
  emoji: string;
  accent: string;
  note: string;
  askAdmin?: boolean;
  stockStatus: StockLevel;
  plans: PlanItem[];
  planStocks?: Record<string, StockLevel>;
  deleted?: boolean;
}) {
  const uid = auth.currentUser?.uid;
  if (!uid) {
    throw new Error("Kamu harus login sebagai admin terlebih dahulu.");
  }

  const safeId = slugifyAppId(input.id);
  if (!safeId) {
    throw new Error("ID aplikasi tidak valid.");
  }

  const safeAccent = /^#[0-9a-fA-F]{6}$/.test(input.accent)
    ? input.accent
    : "#9353eb";

  const safePlans: PlanItem[] = (input.plans || []).slice(0, 20).map((p) => ({
    name: p.name.trim().slice(0, 60) || "PAKET",
    options: (p.options || []).slice(0, 20).map((opt) => {
      const cleaned: { duration: string; price: number; displayPrice?: string } = {
        duration: opt.duration.trim().slice(0, 40) || "1 bulan",
        price: Math.max(0, Math.round(Number(opt.price) || 0)),
      };
      if (opt.displayPrice && opt.displayPrice.trim()) {
        cleaned.displayPrice = opt.displayPrice.trim().slice(0, 20);
      }
      return cleaned;
    }),
  }));

  const payload: Record<string, unknown> = {
    id: safeId,
    category: input.category,
    name: input.name.trim().slice(0, 80),
    emoji: (input.emoji.trim() || "✨").slice(0, 16),
    accent: safeAccent,
    note: (input.note || "").trim().slice(0, 500),
    stockStatus: input.stockStatus,
    plans: safePlans,
    updatedBy: uid,
  };

  if (typeof input.askAdmin === "boolean") {
    payload.askAdmin = input.askAdmin;
  }
  if (typeof input.deleted === "boolean") {
    payload.deleted = input.deleted;
  }
  if (input.planStocks && Object.keys(input.planStocks).length > 0) {
    const entries = Object.entries(input.planStocks).slice(0, 25);
    payload.planStocks = Object.fromEntries(entries);
  }

  return { safeId, payload };
}

export async function saveCatalogApp(
  input: Parameters<typeof sanitizeAppPayload>[0],
  existingOverride?: CatalogOverrideDoc
): Promise<void> {
  const { safeId, payload } = sanitizeAppPayload(input);
  const path = `${APPS_COLLECTION}/${safeId}`;
  const docRef = doc(db, APPS_COLLECTION, safeId);

  try {
    if (existingOverride && existingOverride.createdAt) {
      await setDoc(docRef, {
        ...payload,
        createdAt: existingOverride.createdAt,
        updatedAt: serverTimestamp(),
      });
    } else {
      await setDoc(docRef, {
        ...payload,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    }
  } catch (error) {
    handleFirestoreError(
      error,
      existingOverride ? OperationType.UPDATE : OperationType.CREATE,
      path
    );
  }
}

export async function softDeleteCatalogApp(
  app: AppProduct,
  existingOverride?: CatalogOverrideDoc
): Promise<void> {
  const defaultIds = new Set((PRICELIST as AppProduct[]).map((a) => a.id));
  const path = `${APPS_COLLECTION}/${app.id}`;

  // Jika aplikasi murni buatan admin (bukan bawaan data.js), hapus permanen dokumennya!
  if (!defaultIds.has(app.id)) {
    try {
      await deleteDoc(doc(db, APPS_COLLECTION, app.id));
      return;
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, path);
    }
  }

  // Jika aplikasi bawaan data.js, tandai deleted: true agar tidak muncul kembali di katalog
  await saveCatalogApp(
    {
      id: app.id,
      category: app.category,
      name: app.name,
      emoji: app.emoji || "✨",
      accent: app.accent || "#9353eb",
      note: app.note || "",
      askAdmin: app.askAdmin,
      stockStatus: "habis",
      plans: app.plans,
      deleted: true,
    },
    existingOverride
  );
}

export async function restoreDefaultApp(appId: string): Promise<void> {
  const path = `${APPS_COLLECTION}/${appId}`;
  try {
    await deleteDoc(doc(db, APPS_COLLECTION, appId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

// ==================== KELOLA ADMIN TAMBAHAN (SUPER ADMIN) ====================

export async function listAdmins(): Promise<AdminMemberDoc[]> {
  try {
    const q = query(collection(db, ADMINS_COLLECTION), limit(50));
    const snap = await getDocs(q);
    return snap.docs.map((d) => d.data() as AdminMemberDoc);
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, ADMINS_COLLECTION);
  }
}

export async function addAdminMember(
  targetUid: string,
  targetEmail: string,
  role: "admin" | "super_admin" = "admin"
): Promise<void> {
  const uid = auth.currentUser?.uid;
  if (!uid) throw new Error("Belum login.");
  const cleanTargetUid = targetUid.trim();
  const cleanEmail = targetEmail.trim().toLowerCase();
  const path = `${ADMINS_COLLECTION}/${cleanTargetUid}`;

  try {
    await setDoc(doc(db, ADMINS_COLLECTION, cleanTargetUid), {
      uid: cleanTargetUid,
      email: cleanEmail,
      role,
      addedBy: uid,
      createdAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function removeAdminMember(targetUid: string): Promise<void> {
  const path = `${ADMINS_COLLECTION}/${targetUid}`;
  try {
    await deleteDoc(doc(db, ADMINS_COLLECTION, targetUid));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}
