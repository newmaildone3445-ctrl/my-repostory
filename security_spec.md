# Security Specification — Rising Star Computer Academy

## 1. Data Invariants
- **Admissions (`admissions/{admissionId}`)**:
  - Public students may submit (`create`) an admission form, but must NEVER be able to `get`, `list`, `update`, or `delete` any admission document from the client SDK to prevent PII exposure (`phone`, `studentName`, `guardianName`, `city`).
  - Document IDs must match `^[a-zA-Z0-9_\-]+$` and be at most 128 characters.
  - Every required field (`studentName`, `guardianName`, `phone`, `city`, `courseId`, `courseName`, `classType`, `isPro`, `admissionFee`, `monthlyFee`, `proPlanFee`, `totalPayable`, `status`, `createdAt`) must be present, and no extra/ghost fields outside the blueprint (`message` optional) are permitted.
  - `phone` must strictly match the Pakistani mobile format `^03[0-9]{9}$`.
  - `classType` must be `'Online'` or `'On campus'`.
  - `admissionFee` must equal `2000`, `proPlanFee` must be `0` (when `isPro == false`) or `2500` (when `isPro == true`), `monthlyFee` must be between `4000` and `10000`, and `totalPayable` must equal `admissionFee + monthlyFee + proPlanFee`.
  - `status` must be `'pending'` at creation.
  - `createdAt` must equal `request.time` (server timestamp).

## 2. The "Dirty Dozen" Payloads (Expected: PERMISSION_DENIED)
1. **Shadow Field Injection**: Valid admission payload plus `isAdmin: true` -> denied by `keys().hasOnly(...)`.
2. **Invalid Phone Format**: `phone: "12345"` -> denied by regex `^03[0-9]{9}$`.
3. **Oversized String Poisoning**: `studentName` of 500 characters -> denied by `.size() <= 100`.
4. **Oversized Document ID**: `admissionId` of 200 characters -> denied by `isValidId()`.
5. **Fee Tampering**: `admissionFee: 0` or `totalPayable: 100` -> denied by arithmetic invariant.
6. **Client-Spoofed Timestamp**: `createdAt` set to a client Date instead of `request.time` -> denied by `createdAt == request.time`.
7. **Status Forgery**: `status: "approved"` -> denied by `status == 'pending'`.
8. **Invalid Class Type**: `classType: "Hybrid"` -> denied by enum check.
9. **Wrong Field Type**: `isPro: "yes"` (string instead of bool) -> denied by `is bool`.
10. **PII Read Attempt (`get`)**: Attempting to read `admissions/{id}` -> denied (`allow get: if false`).
11. **PII List Attempt (`list`)**: Attempting to query `admissions` collection -> denied (`allow list: if false`).
12. **Mutation / Deletion Attempt**: Attempting `update` or `delete` on `admissions/{id}` -> denied (`allow update, delete: if false`).
