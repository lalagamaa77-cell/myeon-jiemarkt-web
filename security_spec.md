# Security Specification — myeonjiemarktt Admin & Pricelist

## 1. Data Invariants
1. **Super Admin Source of Truth**: Only an authenticated Firebase user signing in with `google.com` provider whose signed JWT has `email_verified == true` AND `email.lower() == 'suhojisungpark@gmail.com'` is granted `SUPER ADMIN` privileges.
2. **Delegated Admin Isolation**: Additional admins stored in `/admins/{uid}` can ONLY be created, updated, or deleted by the `SUPER ADMIN`. Normal users can never self-assign admin roles.
3. **PII Isolation**: `/admins/{uid}` contains admin emails; reading it is strictly limited to `isSuperAdmin()` or the document owner (`request.auth.uid == uid`) — never exposed to public or unverified users.
4. **Catalog Public Read, Admin-Only Write**: `/apps/{appId}` is publicly readable (pricelist storefront), while `create`, `update`, and `delete` strictly require `isAdmin()`, valid document ID (`^[a-zA-Z0-9_\-]+$`, `<= 64`), strict schema validation, and server timestamp integrity (`request.time`).
5. **Immutable Audit Fields**: `id`, `createdAt` on `/apps/{appId}` and `uid`, `createdAt`, `addedBy` on `/admins/{uid}` cannot be forged or altered after creation.

## 2. The "Dirty Dozen" Attack Payloads (Must All Return `PERMISSION_DENIED`)
1. Unauthenticated `create` on `/apps/netflix`.
2. Unauthenticated `delete` on `/apps/netflix`.
3. Signed-in non-admin (`lalagamaa77@gmail.com`, `email_verified: true`) `create` on `/apps/hacked-app`.
4. Signed-in non-admin `update` on `/apps/netflix` modifying `plans`.
5. Spoofed Super Admin (`email: 'suhojisungpark@gmail.com'`, `email_verified: false`) `create` on `/apps/spoof`.
6. Password-provider user claiming `email: 'suhojisungpark@gmail.com'` (`sign_in_provider: 'password'`) `create` on `/apps/spoof-provider`.
7. Signed-in non-admin trying to self-register in `/admins/{ownUid}` with `role: 'super_admin'`.
8. Signed-in non-admin trying to `list` `/admins` to scrape admin emails.
9. Shadow field injection: Admin writing `/apps/test` with extra ghost field `isVerified: true`.
10. ID poisoning: Admin writing `/apps/invalid id with spaces & $symbols` or 1.5KB ID string.
11. Timestamp forgery: Admin writing `/apps/test` with client-provided `updatedAt` in the future.
12. Value poisoning: Admin updating `/apps/test` with `name` exceeding 80 chars or invalid `stockStatus: "unlimited"`.
