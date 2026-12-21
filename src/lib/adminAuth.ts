import {
  GoogleAuthProvider,
  getIdTokenResult,
  signInWithPopup,
  signOut,
  type User,
} from "firebase/auth";
import { doc, getDoc } from "firebase/firestore";
import { auth, db, handleFirestoreError, OperationType } from "./firebase";

/**
 * SATU-SATUNYA sumber kebenaran email SUPER ADMIN (dinormalisasi lowercase).
 * Hak akses resmi TETAP divalidasi ulang di sisi server oleh Firestore Security Rules!
 */
export const SUPER_ADMIN_EMAIL = "suhojisungpark@gmail.com";

export type AdminRole = "super_admin" | "admin" | "none";

export interface AdminAccessResult {
  isAuthenticated: boolean;
  isAdmin: boolean;
  isSuperAdmin: boolean;
  role: AdminRole;
  email: string;
  emailVerified: boolean;
  providerId: string | null;
  isTrustedGoogleProvider: boolean;
  reason: string;
  hint?: string;
}

const googleProvider = new GoogleAuthProvider();
googleProvider.setCustomParameters({
  prompt: "select_account",
});

/**
 * Normalisasi email agar perbandingan aman dari spasi / huruf kapital.
 */
function normalizeEmail(email: string | null | undefined): string {
  return (email ?? "").trim().toLowerCase();
}

/**
 * Periksa apakah akun benar-benar diautentikasi lewat provider Google (`google.com`)
 * dan status email_verified valid pada signed ID Token JWT terbaru.
 */
export async function verifyAdminAccess(
  user: User | null,
  forceRefreshToken = false
): Promise<AdminAccessResult> {
  if (!user) {
    return {
      isAuthenticated: false,
      isAdmin: false,
      isSuperAdmin: false,
      role: "none",
      email: "",
      emailVerified: false,
      providerId: null,
      isTrustedGoogleProvider: false,
      reason: "Belum login.",
    };
  }

  let tokenEmailVerified = false;
  let tokenSignInProvider: string | null = null;
  let tokenEmail: string | null = null;

  try {
    // Force refresh token agar klaim `email_verified` dan `sign_in_provider` selalu terbaru
    const tokenResult = await getIdTokenResult(user, forceRefreshToken);
    tokenEmailVerified = tokenResult.claims.email_verified === true;
    const firebaseClaim = tokenResult.claims.firebase as
      | { sign_in_provider?: string }
      | undefined;
    tokenSignInProvider = firebaseClaim?.sign_in_provider ?? null;
    tokenEmail =
      typeof tokenResult.claims.email === "string"
        ? tokenResult.claims.email
        : null;
  } catch (err) {
    console.warn("Gagal memuat ulang ID token:", err);
  }

  const normalizedEmail = normalizeEmail(tokenEmail || user.email);
  const googleProviderRecord = user.providerData.find(
    (p) => p.providerId === "google.com"
  );
  const isGoogleJwt = tokenSignInProvider === "google.com";
  const isGoogleLinked =
    Boolean(googleProviderRecord) &&
    normalizeEmail(googleProviderRecord?.email) === normalizedEmail;
  const isTrustedGoogleProvider = isGoogleJwt || isGoogleLinked;

  // Catatan keamanan:
  // Token JWT `email_verified === true` selalu menjadi acuan utama.
  // Kita tidak mengizinkan email belum terverifikasi lolos hanya karena nama domain.
  const effectiveEmailVerified = tokenEmailVerified || (isTrustedGoogleProvider && user.emailVerified);

  if (!normalizedEmail) {
    return {
      isAuthenticated: true,
      isAdmin: false,
      isSuperAdmin: false,
      role: "none",
      email: "",
      emailVerified: false,
      providerId: tokenSignInProvider,
      isTrustedGoogleProvider,
      reason: "Akun tidak memiliki alamat email yang terbaca.",
    };
  }

  if (!effectiveEmailVerified) {
    return {
      isAuthenticated: true,
      isAdmin: false,
      isSuperAdmin: false,
      role: "none",
      email: normalizedEmail,
      emailVerified: false,
      providerId: tokenSignInProvider,
      isTrustedGoogleProvider,
      reason: `Email ${normalizedEmail} belum terverifikasi oleh provider autentikasi.`,
      hint: isTrustedGoogleProvider
        ? "Coba keluar lalu login ulang menggunakan tombol Login Google agar token JWT diperbarui."
        : "Gunakan login resmi melalui tombol Google Sign-In.",
    };
  }

  if (!isGoogleJwt) {
    return {
      isAuthenticated: true,
      isAdmin: false,
      isSuperAdmin: false,
      role: "none",
      email: normalizedEmail,
      emailVerified: true,
      providerId: tokenSignInProvider,
      isTrustedGoogleProvider,
      reason: `Akun ${normalizedEmail} harus masuk langsung menggunakan Google Sign-In.`,
    };
  }

  // 1) Cek SUPER ADMIN (ketat: Google Sign-In + email_verified JWT + exact email match)
  if (normalizedEmail === SUPER_ADMIN_EMAIL) {
    return {
      isAuthenticated: true,
      isAdmin: true,
      isSuperAdmin: true,
      role: "super_admin",
      email: normalizedEmail,
      emailVerified: true,
      providerId: tokenSignInProvider,
      isTrustedGoogleProvider: true,
      reason: "Terverifikasi sebagai Super Admin.",
    };
  }

  // 2) Cek admin tambahan dari Firestore (/admins/{uid})
  try {
    const adminDocRef = doc(db, "admins", user.uid);
    const snap = await getDoc(adminDocRef);
    if (snap.exists()) {
      const data = snap.data() as { role?: string; email?: string };
      if (data.role === "admin" || data.role === "super_admin") {
        return {
          isAuthenticated: true,
          isAdmin: true,
          isSuperAdmin: data.role === "super_admin",
          role: data.role === "super_admin" ? "super_admin" : "admin",
          email: normalizedEmail,
          emailVerified: true,
          providerId: tokenSignInProvider,
          isTrustedGoogleProvider: true,
          reason: "Terverifikasi sebagai Admin dari database.",
        };
      }
    }
  } catch (error) {
    // Jika permission-denied atau offline, catat struktur error tanpa memberi akses admin!
    try {
      handleFirestoreError(error, OperationType.GET, `admins/${user.uid}`);
    } catch {
      // sengaja ditahan agar UI menampilkan status non-admin secara aman
    }
  }

  return {
    isAuthenticated: true,
    isAdmin: false,
    isSuperAdmin: false,
    role: "none",
    email: normalizedEmail,
    emailVerified: true,
    providerId: tokenSignInProvider,
    isTrustedGoogleProvider: true,
    reason: `Akun Ini Bukan Admin. Kamu login sebagai ${normalizedEmail} (email sudah terverifikasi Google).`,
    hint: `Silakan login menggunakan akun SUPER ADMIN (${SUPER_ADMIN_EMAIL}) untuk mengakses panel admin.`,
  };
}

export async function signInAdminWithGoogle(): Promise<AdminAccessResult> {
  const result = await signInWithPopup(auth, googleProvider);
  // Selalu force refresh token tepat setelah login Google agar klaim email_verified pasti terbaru
  return verifyAdminAccess(result.user, true);
}

export async function signOutAdmin(): Promise<void> {
  await signOut(auth);
}

export function formatAuthErrorMessage(error: unknown): string {
  const code =
    typeof error === "object" && error !== null && "code" in error
      ? String((error as { code: unknown }).code)
      : "";

  switch (code) {
    case "auth/popup-closed-by-user":
      return "Popup login Google ditutup sebelum selesai.";
    case "auth/popup-blocked":
      return "Popup login diblokir browser. Izinkan popup untuk domain ini ya.";
    case "auth/unauthorized-domain":
      return `Domain ${window.location.hostname} belum didaftarkan di Firebase Console → Authentication → Settings → Authorized domains.`;
    case "auth/network-request-failed":
      return "Koneksi jaringan bermasalah. Coba ulangi beberapa saat lagi.";
    case "auth/cancelled-popup-request":
      return "Permintaan login dibatalkan karena ada jendela login lain yang aktif.";
    default:
      return error instanceof Error ? error.message : "Gagal melakukan autentikasi Google.";
  }
}
