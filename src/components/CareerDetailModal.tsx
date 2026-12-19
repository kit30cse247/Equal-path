import {
  X,
  Bookmark,
  BookmarkCheck,
  GraduationCap,
  CheckCircle2,
  TrendingUp,
  BookOpen,
} from 'lucide-react';
import { Career } from '../types';

interface CareerDetailModalProps {
  career: Career | null;
  isSaved: boolean;
  onClose: () => void;
  onToggleSave: (careerId: string) => void;
}

export function CareerDetailModal({
  career,
  isSaved,
  onClose,
  onToggleSave,
}: CareerDetailModalProps) {
  if (!career) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="career-modal-title"
    >
      <div className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-3xl bg-white shadow-2xl">
        <div className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-purple-100 bg-white/95 px-6 py-5 backdrop-blur">
          <div>
            <span className="inline-flex rounded-full bg-purple-100 px-3 py-1 text-xs font-semibold text-purple-800">
              {career.category}
            </span>
            <h2
              id="career-modal-title"
              className="mt-2 font-display text-2xl font-bold text-slate-900"
            >
              {career.title}
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => onToggleSave(career.id)}
              className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-sm font-semibold transition ${
                isSaved
                  ? 'bg-purple-700 text-white'
                  : 'border border-purple-200 bg-purple-50 text-purple-800 hover:bg-purple-100'
              }`}
            >
              {isSaved ? (
                <>
                  <BookmarkCheck className="h-4 w-4" />
                  Saved
                </>
              ) : (
                <>
                  <Bookmark className="h-4 w-4" />
                  Save Career
                </>
              )}
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close career details"
              className="rounded-xl p-2 text-slate-500 transition hover:bg-slate-100 hover:text-slate-800"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        <div className="space-y-6 p-6">
          <div className="rounded-2xl bg-equalpath-soft p-5 border border-purple-100">
            <p className="text-sm leading-relaxed text-slate-700">{career.overview}</p>
            <div className="mt-3 inline-flex items-center gap-2 rounded-full bg-white px-3 py-1 text-xs font-semibold text-emerald-700 shadow-sm">
              <TrendingUp className="h-3.5 w-3.5" />
              {career.growthOutlook}
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-slate-200 p-4">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                Required Skills
              </h3>
              <div className="mt-3 flex flex-wrap gap-2">
                {career.requiredSkills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-xl bg-purple-50 px-3 py-1 text-xs font-semibold text-purple-800"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200 p-4">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                Relevant Subjects
              </h3>
              <div className="mt-3 flex flex-wrap gap-2">
                {career.relevantSubjects.map((subject) => (
                  <span
                    key={subject}
                    className="inline-flex items-center gap-1 rounded-xl bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-800"
                  >
                    <BookOpen className="h-3 w-3" />
                    {subject}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div>
            <h3 className="font-display text-lg font-bold text-slate-900">
              Learning Roadmap
            </h3>
            <div className="mt-3 space-y-3">
              {career.learningRoadmap.map((step) => (
                <div
                  key={step.phase}
                  className="flex gap-3 rounded-2xl border border-purple-100 bg-slate-50/70 p-4"
                >
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-purple-700" />
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wide text-purple-700">
                      {step.phase} — {step.title}
                    </p>
                    <p className="mt-1 text-sm text-slate-600">{step.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-display text-lg font-bold text-slate-900">
              Suggested Courses & Certifications
            </h3>
            <div className="mt-3 grid gap-3 sm:grid-cols-2">
              {career.suggestedCourses.map((course) => (
                <div
                  key={course.title}
                  className="flex items-start gap-3 rounded-2xl border border-blue-100 bg-blue-50/40 p-4"
                >
                  <GraduationCap className="mt-0.5 h-5 w-5 shrink-0 text-blue-700" />
                  <div>
                    <p className="text-sm font-semibold text-slate-900">{course.title}</p>
                    <p className="mt-0.5 text-xs text-slate-600">
                      {course.provider} · {course.type}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <p className="rounded-xl bg-slate-100 px-4 py-3 text-center text-xs font-semibold text-slate-600">
            "Your abilities define your opportunities, not your gender."
          </p>
        </div>
      </div>
    </div>
  );
}
