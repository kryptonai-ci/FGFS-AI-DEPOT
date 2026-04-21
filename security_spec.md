# Security Specification - FGFS Control Tower™

## 1. Data Invariants
- A user document must exist for every authenticated user.
- The `uid` in the document must match the authentication `uid`.
- The `email` in the document must match the authentication `email`.
- Only a predefined bootstrap email (`krypton.ai2026@gmail.com`) can be a `super_admin` upon initial creation and can bypass the `email_verified` requirement.
- Regular users cannot change their own roles.
- Admins have full read/write access to all user profiles.

## 2. The "Dirty Dozen" Payloads (X-Ploit attempts)

| Target | Payload | Intent | Expected Result |
| :--- | :--- | :--- | :--- |
| `users/attacker` | `{ "role": "super_admin", "email": "evil@glob.com" }` | Identity Spoofing (Create Admin) | `PERMISSION_DENIED` |
| `users/victim` | `{ "role": "viewer" }` | Unauthorized access (Modifying others) | `PERMISSION_DENIED` |
| `users/myid` | `{ "role": "super_admin" }` | Privilege Escalation (Self-promote) | `PERMISSION_DENIED` |
| `users/myid` | `{ "email": "notmine@gmail.com" }` | PII Poisoning (Email Spoof) | `PERMISSION_DENIED` |
| `users/verylongid...` | `{ ... }` | Resource Exhaustion (ID Poisoning) | `PERMISSION_DENIED` |
| `users/myid` | `{ "uid": "differentuith" }` | Identity Integrity Breach | `PERMISSION_DENIED` |
| `users/myid` | `{ "role": "unknown_role" }` | Schema Violation | `PERMISSION_DENIED` |
| `users/myid` | `{ "role": "super_admin", "uid": "myid", "email": "me@me.com" }` (on update) | Update-Gap (Change role) | `PERMISSION_DENIED` |
| any | `get()` | Unauthenticated access | `PERMISSION_DENIED` |
| `users/admin_uid` | `get()` | PII Leak (Read other's profile) | `PERMISSION_DENIED` |
| `users/myid` | `update: { lastLogin: "very_large_payload..." }` | Denial of Wallet (Size Attack) | `PERMISSION_DENIED` |
| `users/myid` | `delete()` | Persistence Attack (Self-delete) | `PERMISSION_DENIED` |

## 3. Deployment Checklist
1. Ensure the Firebase Project ID in `src/lib/firebase.ts` matches the target project.
2. Deploy the generated `firestore.rules`.
3. Verify that the Super Admin user signs in with `krypton.ai2026@gmail.com`.
