import React, { useEffect, useState } from 'react';
import { collection, doc, serverTimestamp, setDoc } from 'firebase/firestore';
import { CheckCircle2, MessageCircle, RotateCcw } from 'lucide-react';
import {
  ACADEMY_INFO,
  COURSES,
  FEE_CONFIG,
  formatPKR,
  getDiscountedFee,
} from '../data/academyData';
import { UI_COPY, type Language } from '../data/i18n';
import { db, handleFirestoreError, OperationType } from '../firebase';

export const APPLY_DRAFT_STORAGE_KEY = 'risingstar_apply_draft_v1';

interface ApplyFormState {
  studentName: string;
  guardianName: string;
  phone: string;
  city: string;
  courseId: string;
  classType: 'Online' | 'On campus';
  message: string;
}

interface SubmittedSummary extends ApplyFormState {
  id: string;
  courseName: string;
  admissionFee: number;
  monthlyFee: number;
  proPlanFee: number;
  totalPayable: number;
  isPro: boolean;
}

interface ApplyScreenProps {
  language: Language;
  isPro: boolean;
  preselectedCourseId: string;
  resetSignal: number;
}

function getInitialDraft(preselectedCourseId: string): ApplyFormState {
  try {
    const raw = localStorage.getItem(APPLY_DRAFT_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<ApplyFormState>;
      return {
        studentName: parsed.studentName ?? '',
        guardianName: parsed.guardianName ?? '',
        phone: parsed.phone ?? '',
        city: parsed.city ?? 'Rahim Yar Khan',
        courseId: preselectedCourseId || parsed.courseId || COURSES[0].id,
        classType: parsed.classType === 'Online' ? 'Online' : 'On campus',
        message: parsed.message ?? '',
      };
    }
  } catch {
    // Ignore storage parse failure
  }

  return {
    studentName: '',
    guardianName: '',
    phone: '',
    city: 'Rahim Yar Khan',
    courseId: preselectedCourseId || COURSES[0].id,
    classType: 'On campus',
    message: '',
  };
}

export function ApplyScreen({
  language,
  isPro,
  preselectedCourseId,
  resetSignal,
}: ApplyScreenProps) {
  const isUrdu = language === 'ur';
  const t = UI_COPY[language].apply;

  const [form, setForm] = useState<ApplyFormState>(() =>
    getInitialDraft(preselectedCourseId),
  );
  const [errors, setErrors] = useState<Partial<Record<keyof ApplyFormState | 'submit', string>>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState<SubmittedSummary | null>(null);

  useEffect(() => {
    if (preselectedCourseId) {
      setForm((prev) => ({ ...prev, courseId: preselectedCourseId }));
    }
  }, [preselectedCourseId]);

  useEffect(() => {
    if (resetSignal > 0) {
      setForm(getInitialDraft(''));
      setErrors({});
      setSubmitted(null);
    }
  }, [resetSignal]);

  useEffect(() => {
    try {
      localStorage.setItem(APPLY_DRAFT_STORAGE_KEY, JSON.stringify(form));
    } catch {
      // Ignore quota errors
    }
  }, [form]);

  const normalizePhone = (value: string) => value.replace(/[\s-]/g, '').trim();

  const validate = (state: ApplyFormState) => {
    const nextErrors: Partial<Record<keyof ApplyFormState, string>> = {};
    if (state.studentName.trim().length < 2) {
      nextErrors.studentName = t.errors.studentName;
    }
    if (state.guardianName.trim().length < 2) {
      nextErrors.guardianName = t.errors.guardianName;
    }
    const cleanPhone = normalizePhone(state.phone);
    if (!/^03[0-9]{9}$/.test(cleanPhone)) {
      nextErrors.phone = t.errors.phone;
    }
    if (state.city.trim().length < 2) {
      nextErrors.city = t.errors.city;
    }
    if (!COURSES.some((c) => c.id === state.courseId)) {
      nextErrors.courseId = t.errors.course;
    }
    return nextErrors;
  };

  const selectedCourse = COURSES.find((c) => c.id === form.courseId) ?? COURSES[0];
  const monthlyFee = getDiscountedFee(selectedCourse.monthlyFee, isPro);
  const proPlanFee = isPro ? FEE_CONFIG.proMonthlyFee : 0;
  const totalPayable = FEE_CONFIG.admissionFee + monthlyFee + proPlanFee;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setSubmitting(true);

    const cleanPhone = normalizePhone(form.phone);
    const trimmedMessage = form.message.trim().slice(0, 500);
    const admissionRef = doc(collection(db, 'admissions'));

    const payload: Record<string, unknown> = {
      studentName: form.studentName.trim().slice(0, 100),
      guardianName: form.guardianName.trim().slice(0, 100),
      phone: cleanPhone,
      city: form.city.trim().slice(0, 80),
      courseId: selectedCourse.id,
      courseName: selectedCourse.name,
      classType: form.classType,
      isPro,
      admissionFee: FEE_CONFIG.admissionFee,
      monthlyFee,
      proPlanFee,
      totalPayable,
      status: 'pending',
      createdAt: serverTimestamp(),
    };

    if (trimmedMessage.length > 0) {
      payload.message = trimmedMessage;
    }

    try {
      await setDoc(admissionRef, payload);

      setSubmitted({
        ...form,
        phone: cleanPhone,
        message: trimmedMessage,
        id: admissionRef.id,
        courseName: isUrdu ? selectedCourse.nameUr : selectedCourse.name,
        admissionFee: FEE_CONFIG.admissionFee,
        monthlyFee,
        proPlanFee,
        totalPayable,
        isPro,
      });

      try {
        localStorage.removeItem(APPLY_DRAFT_STORAGE_KEY);
      } catch {
        // Ignore storage error
      }
    } catch (error) {
      const messageText = error instanceof Error ? error.message : String(error);
      if (messageText.toLowerCase().includes('permission')) {
        handleFirestoreError(error, OperationType.CREATE, `admissions/${admissionRef.id}`);
      }
      setErrors({ submit: t.errors.submitFailed });
    } finally {
      setSubmitting(false);
    }
  };

  const buildWhatsAppUrl = (summary: SubmittedSummary) => {
    const lines = [
      `Assalam-o-Alaikum, I applied for admission at ${ACADEMY_INFO.name}.`,
      `Student: ${summary.studentName}`,
      `Father/Guardian: ${summary.guardianName}`,
      `Phone: ${summary.phone}`,
      `City: ${summary.city}`,
      `Course: ${summary.courseName}`,
      `Class Type: ${summary.classType}`,
      `Rising Star Pro: ${summary.isPro ? 'Yes (20% discount)' : 'No'}`,
      `Admission Fee: ${formatPKR(summary.admissionFee)}`,
      `Monthly Fee: ${formatPKR(summary.monthlyFee)}`,
      summary.isPro ? `Pro Membership: ${formatPKR(summary.proPlanFee)}` : '',
      `Total at Admission: ${formatPKR(summary.totalPayable)}`,
      summary.message ? `Note: ${summary.message}` : '',
    ].filter(Boolean);

    return `https://wa.me/${ACADEMY_INFO.whatsappNumberInternational}?text=${encodeURIComponent(
      lines.join('\n'),
    )}`;
  };

  if (submitted) {
    return (
      <div className="max-w-2xl mx-auto space-y-6 pb-6">
        <div className="rounded-[18px] bg-white dark:bg-[#16183A] p-6 min-[900px]:p-8 shadow-sm border border-[#0FA89A]/35 space-y-6 animate-panel-in">
          <div className="flex items-start gap-3">
            <CheckCircle2 className="w-7 h-7 text-[#0FA89A] shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <h1 className="text-2xl font-extrabold text-[#14163A] dark:text-white">
                {t.summaryTitle}
              </h1>
              <p className="text-sm text-[#0FA89A] font-medium mt-1">{t.summarySaved}</p>
            </div>
          </div>

          <dl className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm rounded-2xl bg-[#F6F5FB] dark:bg-[#0C0D24] p-4">
            <div>
              <dt className="text-xs text-[#14163A]/60 dark:text-slate-400">{t.studentName}</dt>
              <dd className="font-semibold text-[#14163A] dark:text-white">{submitted.studentName}</dd>
            </div>
            <div>
              <dt className="text-xs text-[#14163A]/60 dark:text-slate-400">{t.guardianName}</dt>
              <dd className="font-semibold text-[#14163A] dark:text-white">{submitted.guardianName}</dd>
            </div>
            <div>
              <dt className="text-xs text-[#14163A]/60 dark:text-slate-400">{t.course}</dt>
              <dd className="font-semibold text-[#14163A] dark:text-white">{submitted.courseName}</dd>
            </div>
            <div>
              <dt className="text-xs text-[#14163A]/60 dark:text-slate-400">{t.classType}</dt>
              <dd className="font-semibold text-[#14163A] dark:text-white">{submitted.classType}</dd>
            </div>
          </dl>

          <div className="space-y-2.5 text-sm border-t border-[#14163A]/10 dark:border-white/10 pt-4">
            <div className="flex justify-between">
              <span className="text-[#14163A]/75 dark:text-slate-300">{t.summaryAdmissionFee}</span>
              <span className="font-semibold tabular-nums">{formatPKR(submitted.admissionFee)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#14163A]/75 dark:text-slate-300">{t.summaryMonthlyFee}</span>
              <span className="font-semibold tabular-nums">{formatPKR(submitted.monthlyFee)}</span>
            </div>
            {submitted.isPro && (
              <div className="flex justify-between">
                <span className="text-[#14163A]/75 dark:text-slate-300">{t.summaryProFee}</span>
                <span className="font-semibold tabular-nums">{formatPKR(submitted.proPlanFee)}</span>
              </div>
            )}
            <div className="flex justify-between pt-2.5 border-t border-[#14163A]/10 dark:border-white/10 text-base font-extrabold">
              <span className="text-[#14163A] dark:text-white">{t.summaryTotal}</span>
              <span className="text-[#2B2F8F] dark:text-[#F5B700] tabular-nums">
                {formatPKR(submitted.totalPayable)}
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={buildWhatsAppUrl(submitted)}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 min-w-[200px] min-h-[48px] px-5 py-3 rounded-xl bg-[#0FA89A] text-white font-bold text-sm hover:brightness-95 transition inline-flex items-center justify-center gap-2"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>{t.sendWhatsapp}</span>
            </a>

            <button
              type="button"
              onClick={() => {
                setSubmitted(null);
                setForm({
                  studentName: '',
                  guardianName: '',
                  phone: '',
                  city: 'Rahim Yar Khan',
                  courseId: selectedCourse.id,
                  classType: 'On campus',
                  message: '',
                });
              }}
              className="min-h-[48px] px-5 py-3 rounded-xl border border-[#14163A]/15 dark:border-white/20 text-[#14163A] dark:text-white font-semibold text-sm hover:bg-[#F6F5FB] dark:hover:bg-white/10 transition inline-flex items-center gap-2"
            >
              <RotateCcw className="w-4 h-4" aria-hidden="true" />
              <span>{t.submitAnother}</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-3xl space-y-6 pb-6">
      <header className="space-y-1">
        <h1 className="text-2xl min-[900px]:text-3xl font-extrabold text-[#14163A] dark:text-white">
          {t.title}
        </h1>
        <p className="text-sm text-[#14163A]/75 dark:text-slate-300">{t.subtitle}</p>
      </header>

      <form
        noValidate
        onSubmit={handleSubmit}
        className="rounded-[18px] bg-white dark:bg-[#16183A] p-6 min-[900px]:p-8 shadow-sm border border-[#14163A]/8 dark:border-white/10 space-y-5"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label
              htmlFor="apply-student-name"
              className="block text-sm font-semibold text-[#14163A] dark:text-slate-100"
            >
              {t.studentName} *
            </label>
            <input
              id="apply-student-name"
              type="text"
              required
              value={form.studentName}
              onChange={(e) => {
                setForm({ ...form, studentName: e.target.value });
                if (errors.studentName) setErrors({ ...errors, studentName: undefined });
              }}
              placeholder={t.studentNamePlaceholder}
              aria-invalid={Boolean(errors.studentName)}
              className="w-full min-h-[44px] px-3.5 py-2.5 rounded-xl bg-[#F6F5FB] dark:bg-[#0C0D24] border border-[#14163A]/15 dark:border-white/15 text-sm text-[#14163A] dark:text-white"
            />
            {errors.studentName && (
              <p className="text-xs text-rose-600 dark:text-rose-400">{errors.studentName}</p>
            )}
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="apply-guardian-name"
              className="block text-sm font-semibold text-[#14163A] dark:text-slate-100"
            >
              {t.guardianName} *
            </label>
            <input
              id="apply-guardian-name"
              type="text"
              required
              value={form.guardianName}
              onChange={(e) => {
                setForm({ ...form, guardianName: e.target.value });
                if (errors.guardianName) setErrors({ ...errors, guardianName: undefined });
              }}
              placeholder={t.guardianNamePlaceholder}
              aria-invalid={Boolean(errors.guardianName)}
              className="w-full min-h-[44px] px-3.5 py-2.5 rounded-xl bg-[#F6F5FB] dark:bg-[#0C0D24] border border-[#14163A]/15 dark:border-white/15 text-sm text-[#14163A] dark:text-white"
            />
            {errors.guardianName && (
              <p className="text-xs text-rose-600 dark:text-rose-400">{errors.guardianName}</p>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label
              htmlFor="apply-phone"
              className="block text-sm font-semibold text-[#14163A] dark:text-slate-100"
            >
              {t.phone} *
            </label>
            <input
              id="apply-phone"
              type="tel"
              inputMode="numeric"
              dir="ltr"
              required
              value={form.phone}
              onChange={(e) => {
                setForm({ ...form, phone: e.target.value });
                if (errors.phone) setErrors({ ...errors, phone: undefined });
              }}
              placeholder={t.phonePlaceholder}
              aria-invalid={Boolean(errors.phone)}
              className="w-full min-h-[44px] px-3.5 py-2.5 rounded-xl bg-[#F6F5FB] dark:bg-[#0C0D24] border border-[#14163A]/15 dark:border-white/15 text-sm text-[#14163A] dark:text-white tabular-nums"
            />
            {errors.phone && (
              <p className="text-xs text-rose-600 dark:text-rose-400">{errors.phone}</p>
            )}
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="apply-city"
              className="block text-sm font-semibold text-[#14163A] dark:text-slate-100"
            >
              {t.city} *
            </label>
            <input
              id="apply-city"
              type="text"
              required
              value={form.city}
              onChange={(e) => {
                setForm({ ...form, city: e.target.value });
                if (errors.city) setErrors({ ...errors, city: undefined });
              }}
              placeholder={t.cityPlaceholder}
              aria-invalid={Boolean(errors.city)}
              className="w-full min-h-[44px] px-3.5 py-2.5 rounded-xl bg-[#F6F5FB] dark:bg-[#0C0D24] border border-[#14163A]/15 dark:border-white/15 text-sm text-[#14163A] dark:text-white"
            />
            {errors.city && (
              <p className="text-xs text-rose-600 dark:text-rose-400">{errors.city}</p>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label
              htmlFor="apply-course"
              className="block text-sm font-semibold text-[#14163A] dark:text-slate-100"
            >
              {t.course} *
            </label>
            <select
              id="apply-course"
              value={form.courseId}
              onChange={(e) => setForm({ ...form, courseId: e.target.value })}
              className="w-full min-h-[44px] px-3.5 py-2.5 rounded-xl bg-[#F6F5FB] dark:bg-[#0C0D24] border border-[#14163A]/15 dark:border-white/15 text-sm text-[#14163A] dark:text-white"
            >
              {COURSES.map((c) => {
                const cFee = getDiscountedFee(c.monthlyFee, isPro);
                return (
                  <option key={c.id} value={c.id}>
                    {isUrdu ? c.nameUr : c.name} — {formatPKR(cFee)}/mo
                  </option>
                );
              })}
            </select>
            {errors.courseId && (
              <p className="text-xs text-rose-600 dark:text-rose-400">{errors.courseId}</p>
            )}
          </div>

          <fieldset className="space-y-1.5">
            <legend className="block text-sm font-semibold text-[#14163A] dark:text-slate-100">
              {t.classType} *
            </legend>
            <div className="grid grid-cols-2 gap-2">
              {(['On campus', 'Online'] as const).map((mode) => {
                const active = form.classType === mode;
                const label = mode === 'Online' ? t.online : t.onCampus;
                return (
                  <button
                    key={mode}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setForm({ ...form, classType: mode })}
                    className={`min-h-[44px] px-3 py-2 rounded-xl text-sm font-semibold border transition ${
                      active
                        ? 'bg-[#2B2F8F] text-white border-[#2B2F8F] dark:bg-[#F5B700] dark:text-[#14163A] dark:border-[#F5B700]'
                        : 'bg-[#F6F5FB] dark:bg-[#0C0D24] text-[#14163A] dark:text-slate-200 border-[#14163A]/15 dark:border-white/15'
                    }`}
                  >
                    {label}
                  </button>
                );
              })}
            </div>
          </fieldset>
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor="apply-message"
            className="block text-sm font-semibold text-[#14163A] dark:text-slate-100"
          >
            {t.message}
          </label>
          <textarea
            id="apply-message"
            rows={3}
            maxLength={500}
            value={form.message}
            onChange={(e) => setForm({ ...form, message: e.target.value })}
            placeholder={t.messagePlaceholder}
            className="w-full px-3.5 py-2.5 rounded-xl bg-[#F6F5FB] dark:bg-[#0C0D24] border border-[#14163A]/15 dark:border-white/15 text-sm text-[#14163A] dark:text-white"
          />
        </div>

        {/* Live Fee Estimate */}
        <div className="rounded-2xl bg-[#F6F5FB] dark:bg-[#0C0D24] p-4 flex flex-wrap items-center justify-between gap-3 text-sm">
          <div>
            <p className="text-xs text-[#14163A]/65 dark:text-slate-400">{t.summaryTotal}</p>
            <p className="text-xs text-[#14163A]/75 dark:text-slate-300 tabular-nums mt-0.5">
              {formatPKR(FEE_CONFIG.admissionFee)} + {formatPKR(monthlyFee)}
              {isPro ? ` + ${formatPKR(proPlanFee)}` : ''}
            </p>
          </div>
          <p className="text-xl font-extrabold text-[#2B2F8F] dark:text-[#F5B700] tabular-nums">
            {formatPKR(totalPayable)}
          </p>
        </div>

        {errors.submit && (
          <div className="rounded-xl bg-rose-50 dark:bg-rose-950/50 border border-rose-300 dark:border-rose-500/40 p-3.5 text-xs text-rose-700 dark:text-rose-200 space-y-2">
            <p>{errors.submit}</p>
            <a
              href={`https://wa.me/${ACADEMY_INFO.whatsappNumberInternational}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-bold underline"
            >
              <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
              WhatsApp {ACADEMY_INFO.primaryPhone}
            </a>
          </div>
        )}

        <button
          type="submit"
          disabled={submitting}
          className="w-full min-h-[48px] px-6 py-3 rounded-xl bg-[#F5B700] text-[#14163A] font-bold text-sm hover:brightness-95 disabled:opacity-60 transition"
        >
          {submitting ? t.submitting : t.submit}
        </button>
      </form>
    </div>
  );
}
