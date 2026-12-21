import {
  GoogleAuthProvider,
  getIdTokenResult,
  signInWithEmailAndPassword,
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

/**
 * Domain internal untuk mengubah "Nama Admin" (tanpa @) menjadi email Firebase Auth.
 * Contoh: username "admin" -> "admin@myeonjiemarktt.app".
 */
export const ADMIN_USERNAME_DOMAIN = "myeonjiemarktt.app";

export type AdminRole = "super_admin" | "admin" | "none";

export interface AdminAccessResult {
  isAuthenticated: boolean;
  isAdmin: boolean;
  isSuperAdmin: boolean;
  role: AdminRole;
  uid?: string;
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
 * Mengubah Nama Admin (username) atau email menjadi alamat email Firebase Auth yang valid.
 * Jika input tidak mengandung '@', otomatis ditambahkan '@myeonjiemarktt.app'.
 */
export function resolveAdminIdentifier(input: string): string {
  const cleaned = input.trim().toLowerCase();
  if (!cleaned) {
    throw new Error("Nama admin tidak boleh kosong.");
  }
  if (cleaned.includes("@")) {
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleaned)) {
      throw new Error("Format email admin tidak valid.");
    }
    return cleaned;
  }
  if (!/^[a-z0-9._-]+$/.test(cleaned)) {
    throw new Error(
      "Nama admin hanya boleh berisi huruf, angka, titik (.), garis bawah (_), atau strip (-) tanpa spasi."
    );
  }
  return `${cleaned}@${ADMIN_USERNAME_DOMAIN}`;
}

/**
 * Periksa hak akses admin dari signed ID Token JWT terbaru:
 * - SUPER ADMIN: wajib Google Sign-In (`google.com`) + `email_verified: true` + exact email `suhojisungpark@gmail.com`.
 * - ADMIN (Google atau Nama & Password): wajib terdaftar eksplisit di Firestore `/admins/{uid}`.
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
      uid: undefined,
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
  const isPasswordJwt = tokenSignInProvider === "password";
  const isGoogleLinked =
    Boolean(googleProviderRecord) &&
    normalizeEmail(googleProviderRecord?.email) === normalizedEmail;
  const isTrustedGoogleProvider = isGoogleJwt || isGoogleLinked;

  // Token JWT `email_verified === true` selalu menjadi acuan utama.
  const effectiveEmailVerified =
    tokenEmailVerified || (isTrustedGoogleProvider && user.emailVerified);

  if (!normalizedEmail) {
    return {
      isAuthenticated: true,
      isAdmin: false,
      isSuperAdmin: false,
      role: "none",
      uid: user.uid,
      email: "",
      emailVerified: false,
      providerId: tokenSignInProvider,
      isTrustedGoogleProvider,
      reason: "Akun tidak memiliki identitas email/username yang terbaca.",
    };
  }

  // Tolak provider selain Google Sign-In dan Email/Password
  if (!isGoogleJwt && !isPasswordJwt) {
    return {
      isAuthenticated: true,
      isAdmin: false,
      isSuperAdmin: false,
      role: "none",
      uid: user.uid,
      email: normalizedEmail,
      emailVerified: effectiveEmailVerified,
      providerId: tokenSignInProvider,
      isTrustedGoogleProvider,
      reason: `Metode login (${tokenSignInProvider || "tidak dikenal"}) tidak didukung untuk panel admin.`,
      hint: "Gunakan login Nama & Password atau Google Sign-In.",
    };
  }

  // Untuk Google Sign-In, tetap wajib email_verified valid
  if (isGoogleJwt && !effectiveEmailVerified) {
    return {
      isAuthenticated: true,
      isAdmin: false,
      isSuperAdmin: false,
      role: "none",
      uid: user.uid,
      email: normalizedEmail,
      emailVerified: false,
      providerId: tokenSignInProvider,
      isTrustedGoogleProvider,
      reason: `Email ${normalizedEmail} belum terverifikasi oleh provider autentikasi.`,
      hint: "Coba keluar lalu login ulang menggunakan tombol Login Google agar token JWT diperbarui.",
    };
  }

  // 1) Cek SUPER ADMIN (ketat: Google Sign-In + email_verified JWT + exact email match)
  if (isGoogleJwt && effectiveEmailVerified && normalizedEmail === SUPER_ADMIN_EMAIL) {
    return {
      isAuthenticated: true,
      isAdmin: true,
      isSuperAdmin: true,
      role: "super_admin",
      uid: user.uid,
      email: normalizedEmail,
      emailVerified: true,
      providerId: tokenSignInProvider,
      isTrustedGoogleProvider: true,
      reason: "Terverifikasi sebagai Super Admin.",
    };
  }

  // 2) Cek admin terdaftar di Firestore (/admins/{uid}) — berlaku untuk Google & Email/Password
  try {
    const adminDocRef = doc(db, "admins", user.uid);
    const snap = await getDoc(adminDocRef);
    if (snap.exists()) {
      const data = snap.data() as { role?: string; email?: string };
      if (data.role === "admin" || data.role === "super_admin") {
        return {
          isAuthenticated: true,
          isAdmin: true,
          // Super Admin hanya aktif dari Google Sign-In suhojisungpark@gmail.com (sesuai Firestore Rules)
          isSuperAdmin: false,
          role: "admin",
          uid: user.uid,
          email: normalizedEmail,
          emailVerified: effectiveEmailVerified,
          providerId: tokenSignInProvider,
          isTrustedGoogleProvider: isGoogleJwt,
          reason: isPasswordJwt
            ? "Terverifikasi sebagai Admin (Nama & Password)."
            : "Terverifikasi sebagai Admin dari database.",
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

  if (isPasswordJwt) {
    return {
      isAuthenticated: true,
      isAdmin: false,
      isSuperAdmin: false,
      role: "none",
      uid: user.uid,
      email: normalizedEmail,
      emailVerified: effectiveEmailVerified,
      providerId: tokenSignInProvider,
      isTrustedGoogleProvider: false,
      reason: `Akun password ${normalizedEmail} berhasil login, tetapi UID-nya belum terdaftar di koleksi /admins/${user.uid}.`,
      hint: "Salin UID di bawah, lalu tambahkan ke Firestore koleksi admins (dokumen ID = UID) agar akun ini bisa mengedit pricelist.",
    };
  }

  return {
    isAuthenticated: true,
    isAdmin: false,
    isSuperAdmin: false,
    role: "none",
    uid: user.uid,
    email: normalizedEmail,
    emailVerified: true,
    providerId: tokenSignInProvider,
    isTrustedGoogleProvider: true,
    reason: `Akun Ini Bukan Admin. Kamu login sebagai ${normalizedEmail} (email sudah terverifikasi Google).`,
    hint: `Silakan login menggunakan akun SUPER ADMIN (${SUPER_ADMIN_EMAIL}) atau akun Nama & Password admin yang terdaftar.`,
  };
}

export async function signInAdminWithGoogle(): Promise<AdminAccessResult> {
  const result = await signInWithPopup(auth, googleProvider);
  // Selalu force refresh token tepat setelah login Google agar klaim email_verified pasti terbaru
  return verifyAdminAccess(result.user, true);
}

export async function signInAdminWithPassword(
  usernameOrEmail: string,
  password: string
): Promise<AdminAccessResult> {
  const resolvedEmail = resolveAdminIdentifier(usernameOrEmail);
  if (!password) {
    throw new Error("Password akses wajib diisi.");
  }
  const result = await signInWithEmailAndPassword(auth, resolvedEmail, password);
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
    case "auth/invalid-credential":
    case "auth/wrong-password":
    case "auth/user-not-found":
      return "Nama admin atau password akses salah. Cek lagi ejaannya ya.";
    case "auth/invalid-email":
      return "Format nama admin/email tidak valid.";
    case "auth/operation-not-allowed":
      return "Login Nama & Password belum diaktifkan. Aktifkan Email/Password di Firebase Console → Authentication → Sign-in method.";
    case "auth/too-many-requests":
      return "Terlalu banyak percobaan login gagal. Tunggu sebentar lalu coba lagi ya.";
    case "auth/user-disabled":
      return "Akun admin ini sedang dinonaktifkan di Firebase Console.";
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
      return error instanceof Error ? error.message : "Gagal melakukan autentikasi.";
  }
}
