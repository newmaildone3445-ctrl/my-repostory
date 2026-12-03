/**
 * Security Rules Verification Suite (Phase 0 TDD)
 * Validates the "Dirty Dozen" adversarial payloads against the Firestore rules invariants.
 */

export interface AdmissionPayload {
  studentName: string;
  guardianName: string;
  phone: string;
  city: string;
  courseId: string;
  courseName: string;
  classType: 'Online' | 'On campus';
  message?: string;
  isPro: boolean;
  admissionFee: number;
  monthlyFee: number;
  proPlanFee: number;
  totalPayable: number;
  status: 'pending';
  createdAt: unknown;
}

export const DIRTY_DOZEN_CASES = [
  { name: 'Shadow field injection (isAdmin)', field: 'isAdmin', expected: 'PERMISSION_DENIED' },
  { name: 'Invalid Pakistani phone format', field: 'phone', expected: 'PERMISSION_DENIED' },
  { name: 'Oversized studentName (> 100 chars)', field: 'studentName', expected: 'PERMISSION_DENIED' },
  { name: 'Oversized document ID (> 128 chars)', field: 'admissionId', expected: 'PERMISSION_DENIED' },
  { name: 'Fee tampering (admissionFee != 2000)', field: 'admissionFee', expected: 'PERMISSION_DENIED' },
  { name: 'Client-spoofed createdAt timestamp', field: 'createdAt', expected: 'PERMISSION_DENIED' },
  { name: 'Status forgery (status != pending)', field: 'status', expected: 'PERMISSION_DENIED' },
  { name: 'Invalid classType enum', field: 'classType', expected: 'PERMISSION_DENIED' },
  { name: 'Type mismatch on isPro', field: 'isPro', expected: 'PERMISSION_DENIED' },
  { name: 'PII get on admissions/{id}', operation: 'get', expected: 'PERMISSION_DENIED' },
  { name: 'PII list on admissions collection', operation: 'list', expected: 'PERMISSION_DENIED' },
  { name: 'Update/Delete attempt on admissions/{id}', operation: 'update', expected: 'PERMISSION_DENIED' },
] as const;
