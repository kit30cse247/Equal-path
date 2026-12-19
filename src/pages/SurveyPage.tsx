import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Lock,
  ShieldCheck,
  CheckCircle2,
  Send,
  BarChart3,
  Loader2,
  AlertCircle,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { SURVEY_CHALLENGES } from '../data/surveyData';
import { submitAnonymousSurvey } from '../services/dataService';
import { AWARENESS_CATEGORIES, AwarenessCategory } from '../types';

export function SurveyPage() {
  const { user, updateProfile } = useAuth();
  const { showToast } = useToast();

  const [categoryFocus, setCategoryFocus] = useState<AwarenessCategory>('Education');
  const [discouragedByGender, setDiscouragedByGender] = useState<'Yes' | 'No' | 'Unsure' | ''>('');
  const [stereotypesInfluence, setStereotypesInfluence] = useState<
    'Strongly Agree' | 'Agree' | 'Neutral' | 'Disagree' | ''
  >('');
  const [unequalTreatment, setUnequalTreatment] = useState<
    'Yes' | 'No' | 'Prefer not to say' | ''
  >('');
  const [institutionEqualityRating, setInstitutionEqualityRating] = useState<number>(0);
  const [primaryChallenge, setPrimaryChallenge] = useState<string>('');
  const [suggestedChanges, setSuggestedChanges] = useState<string>('');

  const [submitting, setSubmitting] = useState(false);
  const [submittedSuccess, setSubmittedSuccess] = useState(false);
  const [validationError, setValidationError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setValidationError('');

    if (
      !discouragedByGender ||
      !stereotypesInfluence ||
      !unequalTreatment ||
      institutionEqualityRating < 1 ||
      !primaryChallenge
    ) {
      setValidationError('Please answer all required questions (Questions 1 to 5) before submitting.');
      return;
    }

    setSubmitting(true);
    try {
      await submitAnonymousSurvey({
        categoryFocus,
        discouragedByGender,
        stereotypesInfluence,
        unequalTreatment,
        institutionEqualityRating,
        primaryChallenge,
        suggestedChanges,
      });

      if (user) {
        await updateProfile({ hasCompletedSurvey: true });
      }

      setSubmittedSuccess(true);
      showToast('Anonymous survey submitted! Thank you for sharing your voice.', 'success');
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Unable to submit survey right now.';
      setValidationError(msg);
      showToast(msg, 'error');
    } finally {
      setSubmitting(false);
    }
  };

  const resetForm = () => {
    setDiscouragedByGender('');
    setStereotypesInfluence('');
    setUnequalTreatment('');
    setInstitutionEqualityRating(0);
    setPrimaryChallenge('');
    setSuggestedChanges('');
    setSubmittedSuccess(false);
    setValidationError('');
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      {/* Privacy & Header Banner */}
      <div
        id="privacy"
        className="rounded-3xl border border-purple-200 bg-equalpath-soft p-8 shadow-card"
      >
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 px-3 py-1 text-xs font-bold text-emerald-800">
            <Lock className="h-3.5 w-3.5" />
            100% Anonymous Submission
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-xs font-semibold text-purple-800">
            <ShieldCheck className="h-3.5 w-3.5" />
            No Names, Emails, or Phone Numbers Collected
          </span>
        </div>

        <h1 className="mt-4 font-display text-3xl font-extrabold text-slate-950">
          Anonymous Student Voice Survey
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-slate-700">
          Share your experiences with subject choice, classroom equality, and career stereotypes.
          Your honest feedback directly powers the EqualPath Feedback Analytics Dashboard to help
          educators remove hidden barriers.
        </p>

        <div className="mt-5 rounded-2xl border border-purple-200/80 bg-white/90 p-4 text-xs leading-relaxed text-slate-600">
          <strong className="text-slate-900">Privacy Safeguards & Storage Policy:</strong>{' '}
          Survey responses are stored in a decoupled <code>survey_responses</code> table with{' '}
          <strong>no user ID, name, phone number, IP address, or email attached</strong>. Even if
          you are logged into EqualPath, your survey answers cannot be traced back to your student
          account. Responses are aggregated solely for equality analytics and institutional
          improvement.
        </div>
      </div>

      {submittedSuccess ? (
        <div className="mt-8 rounded-3xl border border-emerald-200 bg-emerald-50 p-8 text-center shadow-card">
          <CheckCircle2 className="mx-auto h-14 w-14 text-emerald-600" />
          <h2 className="mt-4 font-display text-2xl font-bold text-slate-900">
            Thank You — Your Anonymous Voice Has Been Recorded
          </h2>
          <p className="mt-2 max-w-lg mx-auto text-sm text-slate-700">
            No identifying information was stored with your submission. Aggregated insights are now
            reflected live on our Feedback Analytics Dashboard.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link
              to="/analytics"
              className="inline-flex items-center gap-2 rounded-xl bg-equalpath-gradient px-5 py-2.5 text-sm font-semibold text-white"
            >
              <BarChart3 className="h-4 w-4" />
              View Feedback Analytics
            </Link>
            <button
              type="button"
              onClick={resetForm}
              className="rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50"
            >
              Submit Another Response
            </button>
          </div>
        </div>
      ) : (
        <form
          onSubmit={handleSubmit}
          className="mt-8 space-y-6 rounded-3xl border border-purple-100 bg-white p-6 shadow-card sm:p-8"
        >
          {validationError && (
            <div
              role="alert"
              className="flex items-center gap-2.5 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm font-medium text-rose-800"
            >
              <AlertCircle className="h-5 w-5 shrink-0" />
              {validationError}
            </div>
          )}

          {/* Topic Focus */}
          <div>
            <label
              htmlFor="survey-category"
              className="block font-display text-base font-bold text-slate-900"
            >
              Which environment does your feedback focus on?
            </label>
            <select
              id="survey-category"
              value={categoryFocus}
              onChange={(e) => setCategoryFocus(e.target.value as AwarenessCategory)}
              className="mt-2.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm text-slate-900 focus:border-purple-500 focus:bg-white focus:outline-none"
            >
              {AWARENESS_CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          {/* Q1 */}
          <fieldset>
            <legend className="font-display text-base font-bold text-slate-900">
              1. Have you ever been discouraged from choosing a subject because of your gender? *
            </legend>
            <div className="mt-3 grid gap-3 sm:grid-cols-3">
              {(['Yes', 'No', 'Unsure'] as const).map((option) => (
                <button
                  key={option}
                  type="button"
                  onClick={() => setDiscouragedByGender(option)}
                  className={`rounded-xl border px-4 py-3 text-sm font-semibold transition ${
                    discouragedByGender === option
                      ? 'border-purple-700 bg-purple-50 text-purple-900'
                      : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-purple-50/50'
                  }`}
                >
                  {option}
                </button>
              ))}
            </div>
          </fieldset>

          {/* Q2 */}
          <fieldset>
            <legend className="font-display text-base font-bold text-slate-900">
              2. Do you think gender stereotypes influence career decisions? *
            </legend>
            <div className="mt-3 grid gap-3 sm:grid-cols-2">
              {(['Strongly Agree', 'Agree', 'Neutral', 'Disagree'] as const).map((option) => (
                <button
                  key={option}
                  type="button"
                  onClick={() => setStereotypesInfluence(option)}
                  className={`rounded-xl border px-4 py-3 text-sm font-semibold transition ${
                    stereotypesInfluence === option
                      ? 'border-purple-700 bg-purple-50 text-purple-900'
                      : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-purple-50/50'
                  }`}
                >
                  {option}
                </button>
              ))}
            </div>
          </fieldset>

          {/* Q3 */}
          <fieldset>
            <legend className="font-display text-base font-bold text-slate-900">
              3. Have you experienced unequal treatment in educational environments? *
            </legend>
            <div className="mt-3 grid gap-3 sm:grid-cols-3">
              {(['Yes', 'No', 'Prefer not to say'] as const).map((option) => (
                <button
                  key={option}
                  type="button"
                  onClick={() => setUnequalTreatment(option)}
                  className={`rounded-xl border px-4 py-3 text-sm font-semibold transition ${
                    unequalTreatment === option
                      ? 'border-purple-700 bg-purple-50 text-purple-900'
                      : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-purple-50/50'
                  }`}
                >
                  {option}
                </button>
              ))}
            </div>
          </fieldset>

          {/* Q4 Rating */}
          <fieldset>
            <legend className="font-display text-base font-bold text-slate-900">
              4. Do you believe your institution provides equal opportunities? (1 = Not at all, 5 = Completely) *
            </legend>
            <div className="mt-3 grid grid-cols-5 gap-2 sm:gap-3">
              {[1, 2, 3, 4, 5].map((rating) => (
                <button
                  key={rating}
                  type="button"
                  onClick={() => setInstitutionEqualityRating(rating)}
                  className={`rounded-xl border py-3 text-center text-sm font-bold transition ${
                    institutionEqualityRating === rating
                      ? 'border-blue-600 bg-blue-600 text-white shadow-sm'
                      : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-blue-300'
                  }`}
                >
                  {rating}
                </button>
              ))}
            </div>
          </fieldset>

          {/* Q5 Multiple Choice Challenge */}
          <fieldset>
            <legend className="font-display text-base font-bold text-slate-900">
              5. Which challenge most affects equal educational or career choices? *
            </legend>
            <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
              {SURVEY_CHALLENGES.map((challenge) => (
                <button
                  key={challenge}
                  type="button"
                  onClick={() => setPrimaryChallenge(challenge)}
                  className={`rounded-xl border px-4 py-3 text-left text-sm font-medium transition ${
                    primaryChallenge === challenge
                      ? 'border-purple-700 bg-purple-50 text-purple-900 font-semibold'
                      : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-purple-50/50'
                  }`}
                >
                  {challenge}
                </button>
              ))}
            </div>
          </fieldset>

          {/* Q6 Open-ended */}
          <div>
            <label
              htmlFor="survey-open-feedback"
              className="block font-display text-base font-bold text-slate-900"
            >
              6. What changes would you like to see to improve gender equality? (Optional)
            </label>
            <p className="mt-1 text-xs text-slate-500">
              Please do not include your name, phone number, or email address to preserve anonymity.
            </p>
            <textarea
              id="survey-open-feedback"
              rows={4}
              maxLength={1000}
              value={suggestedChanges}
              onChange={(e) => setSuggestedChanges(e.target.value)}
              placeholder="Share suggestions for mentorship, fairer classrooms, clubs, or counseling..."
              className="mt-2.5 w-full rounded-2xl border border-slate-200 bg-slate-50 p-4 text-sm text-slate-900 focus:border-purple-500 focus:bg-white focus:outline-none"
            />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-slate-100 pt-5">
            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500">
              <Lock className="h-3.5 w-3.5 text-emerald-600" />
              Submitted without personal identifiers
            </span>

            <button
              type="submit"
              disabled={submitting}
              className="inline-flex items-center gap-2 rounded-2xl bg-equalpath-gradient px-7 py-3.5 text-sm font-semibold text-white shadow-soft transition hover:opacity-95 disabled:opacity-60"
            >
              {submitting ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Submitting Anonymously...
                </>
              ) : (
                <>
                  <Send className="h-4 w-4" />
                  Submit Anonymous Survey
                </>
              )}
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
