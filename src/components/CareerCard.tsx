import { Bookmark, BookmarkCheck, ArrowRight, Sparkles, BookOpen } from 'lucide-react';
import { Career } from '../types';

interface CareerCardProps {
  career: Career;
  matchScore?: number;
  matchReason?: string;
  isSaved: boolean;
  onToggleSave: (careerId: string) => void;
  onViewDetails: (career: Career) => void;
}

export function CareerCard({
  career,
  matchScore,
  matchReason,
  isSaved,
  onToggleSave,
  onViewDetails,
}: CareerCardProps) {
  return (
    <article className="group flex flex-col justify-between rounded-2xl border border-purple-100 bg-white p-6 shadow-card transition duration-200 hover:-translate-y-0.5 hover:border-purple-300 hover:shadow-soft">
      <div>
        <div className="flex items-start justify-between gap-3">
          <span className="inline-flex items-center rounded-full bg-purple-50 px-3 py-1 text-xs font-semibold text-purple-800 border border-purple-100">
            {career.category}
          </span>

          <div className="flex items-center gap-2">
            {typeof matchScore === 'number' && (
              <span className="inline-flex items-center gap-1 rounded-full bg-blue-50 px-2.5 py-1 text-xs font-bold text-blue-700 border border-blue-200">
                <Sparkles className="h-3 w-3" />
                {matchScore}% Match
              </span>
            )}
            <button
              type="button"
              onClick={() => onToggleSave(career.id)}
              aria-label={isSaved ? `Remove ${career.title} from saved careers` : `Save ${career.title}`}
              className={`rounded-xl p-2 transition ${
                isSaved
                  ? 'bg-purple-100 text-purple-800'
                  : 'bg-slate-50 text-slate-500 hover:bg-purple-50 hover:text-purple-700'
              }`}
            >
              {isSaved ? <BookmarkCheck className="h-4 w-4" /> : <Bookmark className="h-4 w-4" />}
            </button>
          </div>
        </div>

        <h3 className="mt-4 font-display text-lg font-bold text-slate-900 group-hover:text-purple-800">
          {career.title}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-slate-600">{career.shortDescription}</p>

        {matchReason && (
          <p className="mt-3 rounded-xl bg-purple-50/70 px-3 py-2 text-xs font-medium text-purple-900">
            {matchReason}
          </p>
        )}

        <div className="mt-4">
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
            Required Skills
          </p>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {career.requiredSkills.map((skill) => (
              <span
                key={skill}
                className="rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-700"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-4">
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
            Relevant Subjects
          </p>
          <div className="mt-1.5 flex flex-wrap gap-1.5">
            {career.relevantSubjects.map((subj) => (
              <span
                key={subj}
                className="inline-flex items-center gap-1 rounded-lg bg-blue-50/70 px-2.5 py-1 text-xs font-medium text-blue-800"
              >
                <BookOpen className="h-3 w-3" />
                {subj}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4">
        <span className="text-xs font-medium text-slate-500">
          {career.learningRoadmap.length}-step roadmap · {career.suggestedCourses.length} courses
        </span>
        <button
          type="button"
          onClick={() => onViewDetails(career)}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-purple-700 transition hover:text-purple-900"
        >
          View Details
          <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
        </button>
      </div>
    </article>
  );
}
