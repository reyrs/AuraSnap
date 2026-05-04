# Security Specification for AuraSnap

## 1. Data Invariants
- Users can only access (read/write) their own profile document in `/users/{userId}`.
- Photos must have a valid `userId` matching the authenticated user.
- Users can only read, write, and delete their own photos.
- `filters` and `backgrounds` are public collections for reading, but restricted for writing (admin only).
- `exports` must reference a `photoId` owned by the user and must be created by the user who owns that photo.
- Immutable fields like `createdAt` and `userId` cannot be changed after creation.

## 2. The Dirty Dozen Payloads

| # | Target | Action | Payload | Expected |
|---|---|---|---|---|
| 1 | `users/victim_uid` | update | `{ name: "Hacker" }` | DENIED (Not Owner) |
| 2 | `photos/new_photo` | create | `{ userId: "victim_uid", originalUrl: "...", ... }` | DENIED (ID Spoofing) |
| 3 | `photos/victim_photo` | get | - | DENIED (Unauthorized Read) |
| 4 | `photos/victim_photo` | delete | - | DENIED (Unauthorized Delete) |
| 5 | `photos/my_photo` | update | `{ createdAt: "2000-01-01" }` | DENIED (Immutable Field) |
| 6 | `photos/my_photo` | update | `{ originalUrl: "A".repeat(1000000) }` | DENIED (Resource Poisoning) |
| 7 | `photos/bad-id-###` | create | `{ userId: "me", ... }` | DENIED (Invalid ID) |
| 8 | `filters/new_filter` | create | `{ name: "Pro", ... }` | DENIED (Admin Only) |
| 9 | `photos/my_photo` | update | `{ status: "invalid_status" }` | DENIED (Schema Validation) |
| 10 | `exports/new_export` | create | `{ photoId: "non_existent_photo", ... }` | DENIED (Atomic Guard) |
| 11 | `photos/my_photo` | update | `{ processedUrl: "...", userId: "victim_uid" }` | DENIED (Immutable Owner) |
| 12 | `users/my_uid` | create | `{ role: "admin", ... }` | DENIED (Privilege Escalation) |

## 3. Test Runner Mockup

```typescript
// firestore.rules.test.ts
import { assertSucceeds, assertFails } from "@firebase/rules-unit-testing";

// ... (implementation of tests for the dirty dozen)
```
