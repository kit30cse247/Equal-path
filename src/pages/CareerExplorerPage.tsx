import React, { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Sparkles,
  Search,
  SlidersHorizontal,
  ShieldCheck,
  RotateCcw,
} from 'lucide-react';
import { CareerCard } from '../components/CareerCard';
import { CareerDetailModal } from '../components/CareerDetailModal';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import {
  ACTIVITY_OPTIONS,
  CAREER_GOAL_OPTIONS,
  INTEREST_OPTIONS,
  SKILL_OPTIONS,
  STRENGTH_OPTIONS,
  SUBJECT_OPTIONS,
} from '../data/careersData';
import {
  fetchCareers,
  fetchSavedCareers,
  toggleSaveCareer,
} from '../services/dataService';
import {
  CAREER_CATEGORIES,
  Career,
  CareerCategory,
  CareerExplorerInput,
} from '../types';
import { matchCareersBySkills } from '../utils/careerMatcher';

export function CareerExplorerPage() {
  const { user, updateProfile } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const [careers, setCareers] = useState<Career[]>([]);
  const [savedIds, setSavedIds] = useState<string[]>([]);
  const [selectedCareer, setSelectedCareer] = useState<Career | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<CareerCategory | 'All'>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [hasAnalyzed, setHasAnalyzed] = useState(false);

  const [formInput, setFormInput] = useState<CareerExplorerInput>({
    interests: user?.interests ?? [],
    favoriteSubjects: user?.favoriteSubjects ?? [],
    skills: user?.skills ?? [],
    strengths: user?.strengths ?? [],
    preferredActivities: user?.preferredActivities ?? [],
    careerGoal: user?.careerGoal ?? '',
  });

  useEffect(() => {
    fetchCareers().then(setCareers);
  }, []);

  useEffect(() => {
    if (user) {
      setFormInput({
        interests: user.interests ?? [],
        favoriteSubjects: user.favoriteSubjects ?? [],
        skills: user.skills ?? [],
        strengths: user.strengths ?? [],
        preferredActivities: user.preferredActivities ?? [],
        careerGoal: user.careerGoal ?? '',
      });
      if (
        user.skills.length > 0 ||
        user.interests.length > 0 ||
        user.favoriteSubjects.length > 0
      ) {
        setHasAnalyzed(true);
      }
      fetchSavedCareers(user.id).then((records) => {
        setSavedIds(records.map((r) => r.careerId));
      });
    } else {
      setSavedIds([]);
    }
  }, [user]);

  const toggleTag = (
    field:
      | 'interests'
      | 'favoriteSubjects'
      | 'skills'
      | 'strengths'
      | 'preferredActivities',
    value: string,
  ) => {
    setFormInput((prev) => {
      const exists = prev[field].includes(value);
      return {
        ...prev,
        [field]: exists
          ? prev[field].filter((item) => item !== value)
          : [...prev[field], value],
      };
    });
  };

  const handleAnalyze = async (e: React.FormEvent) => {
    e.preventDefault();
    const totalSelected =
      formInput.interests.length +
      formInput.favoriteSubjects.length +
      formInput.skills.length +
      formInput.strengths.length +
      formInput.preferredActivities.length;

    if (totalSelected === 0) {
      showToast('Please select at least one skill, subject, or interest first.', 'error');
      return;
    }

    setHasAnalyzed(true);
    if (user) {
      await updateProfile({
        interests: formInput.interests,
        favoriteSubjects: formInput.favoriteSubjects,
        skills: formInput.skills,
        strengths: formInput.strengths,
        preferredActivities: formInput.preferredActivities,
        careerGoal: formInput.careerGoal,
      });
      showToast('Skill profile saved and career matches updated!', 'success');
    } else {
      showToast('Career matches calculated strictly from your skills and interests!', 'success');
    }

    document.getElementById('career-results')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleReset = () => {
    setFormInput({
      interests: [],
      favoriteSubjects: [],
      skills: [],
      strengths: [],
      preferredActivities: [],
      careerGoal: '',
    });
    setHasAnalyzed(false);
    setSelectedCategory('All');
    setSearchQuery('');
  };

  const handleToggleSave = async (careerId: string) => {
    if (!user) {
      showToast('Sign in or register as a student to save favorite careers.', 'info');
      navigate('/auth');
      return;
    }
    try {
      const { saved } = await toggleSaveCareer(user.id, careerId);
      setSavedIds((prev) =>
        saved ? [...prev, careerId] : prev.filter((id) => id !== careerId),
      );
      showToast(
        saved ? 'Career saved to your Student Dashboard!' : 'Removed from saved careers.',
        saved ? 'success' : 'info',
      );
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Unable to save career.', 'error');
    }
  };

  const matchedCareers = useMemo(() => {
    const scored = matchCareersBySkills(careers, formInput);
    const q = searchQuery.trim().toLowerCase();

    return scored.filter(({ career }) => {
      const catOk = selectedCategory === 'All' || career.category === selectedCategory;
      const searchOk =
        !q ||
        career.title.toLowerCase().includes(q) ||
        career.shortDescription.toLowerCase().includes(q) ||
        career.requiredSkills.some((s) => s.toLowerCase().includes(q)) ||
        career.relevantSubjects.some((s) => s.toLowerCase().includes(q));
      return catOk && searchOk;
    });
  }, [careers, formInput, selectedCategory, searchQuery]);

  const renderChipGroup = (
    title: string,
    subtitle: string,
    options: string[],
    field:
      | 'interests'
      | 'favoriteSubjects'
      | 'skills'
      | 'strengths'
      | 'preferredActivities',
  ) => (
    <div className="rounded-2xl border border-purple-100 bg-white p-5 shadow-sm">
      <h3 className="font-display text-base font-bold text-slate-900">{title}</h3>
      <p className="mt-0.5 text-xs text-slate-500">{subtitle}</p>
      <div className="mt-3 flex flex-wrap gap-2">
        {options.map((opt) => {
          const active = formInput[field].includes(opt);
          return (
            <button
              key={opt}
              type="button"
              onClick={() => toggleTag(field, opt)}
              aria-pressed={active}
              className={`rounded-xl px-3 py-1.5 text-xs font-semibold transition ${
                active
                  ? 'bg-purple-700 text-white shadow-sm'
                  : 'border border-slate-200 bg-slate-50 text-slate-700 hover:border-purple-300 hover:bg-purple-50'
              }`}
            >
              {opt}
            </button>
          );
        })}
      </div>
    </div>
  );

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      {/* Header Banner */}
      <div className="rounded-3xl bg-equalpath-gradient p-8 text-white shadow-soft sm:p-10">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3.5 py-1 text-xs font-semibold text-purple-100 backdrop-blur">
              <ShieldCheck className="h-3.5 w-3.5" />
              Zero-Gender-Bias Skill Matching
            </span>
            <h1 className="mt-4 font-display text-3xl font-extrabold sm:text-4xl">
              Skill-Based Career Explorer
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-purple-100 sm:text-base">
              Tell us about your interests, favorite subjects, skills, strengths, preferred
              activities, and career goals. We recommend careers strictly from your abilities.
            </p>
          </div>
        </div>
        <div className="mt-6 rounded-2xl border border-white/25 bg-white/10 px-5 py-3.5 backdrop-blur">
          <p className="font-display text-sm font-bold tracking-wide text-white sm:text-base">
            “Your abilities define your opportunities, not your gender.”
          </p>
        </div>
      </div>

      {/* Assessment Form */}
      <form onSubmit={handleAnalyze} className="mt-10 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="font-display text-2xl font-bold text-slate-900">
            1. Build Your Ability & Interest Profile
          </h2>
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Clear Selections
          </button>
        </div>

        <div className="grid gap-5 lg:grid-cols-2">
          {renderChipGroup(
            'Your Interests',
            'Select areas that naturally spark your curiosity.',
            INTEREST_OPTIONS,
            'interests',
          )}
          {renderChipGroup(
            'Favorite Subjects',
            'Which school or college subjects do you enjoy most?',
            SUBJECT_OPTIONS,
            'favoriteSubjects',
          )}
          {renderChipGroup(
            'Skills You Have or Want to Grow',
            'Pick technical, analytical, creative, or interpersonal skills.',
            SKILL_OPTIONS,
            'skills',
          )}
          {renderChipGroup(
            'Personal Strengths',
            'What qualities do peers or teachers notice in you?',
            STRENGTH_OPTIONS,
            'strengths',
          )}
          {renderChipGroup(
            'Preferred Activities',
            'What kind of work makes time fly for you?',
            ACTIVITY_OPTIONS,
            'preferredActivities',
          )}

          <div className="rounded-2xl border border-purple-100 bg-white p-5 shadow-sm">
            <label
              htmlFor="career-goal-select"
              className="font-display text-base font-bold text-slate-900"
            >
              Your Career Goal
            </label>
            <p className="mt-0.5 text-xs text-slate-500">
              Choose a broad goal or describe your own impact ambition.
            </p>
            <select
              id="career-goal-select"
              value={CAREER_GOAL_OPTIONS.includes(formInput.careerGoal) ? formInput.careerGoal : ''}
              onChange={(e) =>
                setFormInput((prev) => ({ ...prev, careerGoal: e.target.value }))
              }
              className="mt-3 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-800 focus:border-purple-500 focus:bg-white focus:outline-none"
            >
              <option value="">Select a sample career goal (optional)...</option>
              {CAREER_GOAL_OPTIONS.map((goal) => (
                <option key={goal} value={goal}>
                  {goal}
                </option>
              ))}
            </select>
            <input
              type="text"
              value={formInput.careerGoal}
              onChange={(e) =>
                setFormInput((prev) => ({ ...prev, careerGoal: e.target.value }))
              }
              placeholder="Or type your own career goal (e.g., build clean energy tech)..."
              className="mt-3 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-800 focus:border-purple-500 focus:outline-none"
            />
          </div>
        </div>

        <div className="flex justify-end">
          <button
            type="submit"
            className="inline-flex items-center gap-2 rounded-2xl bg-equalpath-gradient px-7 py-3.5 text-base font-semibold text-white shadow-soft transition hover:opacity-95"
          >
            <Sparkles className="h-5 w-5" />
            Generate Skill-Based Recommendations
          </button>
        </div>
      </form>

      {/* Results Section */}
      <section id="career-results" className="mt-14 border-t border-purple-100 pt-10">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-purple-700">
              <SlidersHorizontal className="h-3.5 w-3.5" />
              2. Recommended Career Pathways
            </span>
            <h2 className="mt-1 font-display text-2xl font-bold text-slate-900">
              {hasAnalyzed
                ? `Top Matches for Your Skill Profile (${matchedCareers.length})`
                : `Browse All Career Pathways (${matchedCareers.length})`}
            </h2>
          </div>

          <div className="relative w-full max-w-xs">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Filter by title, skill, subject..."
              className="w-full rounded-xl border border-purple-200 bg-white py-2.5 pl-10 pr-4 text-sm focus:border-purple-500 focus:outline-none"
            />
          </div>
        </div>

        {/* 8 Career Categories */}
        <div className="mt-5 flex flex-wrap gap-2">
          {(['All', ...CAREER_CATEGORIES] as const).map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => setSelectedCategory(category)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                selectedCategory === category
                  ? 'bg-purple-800 text-white shadow-sm'
                  : 'border border-purple-100 bg-white text-slate-700 hover:bg-purple-50'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {matchedCareers.length === 0 ? (
          <div className="mt-8 rounded-2xl border border-dashed border-purple-200 bg-white p-10 text-center">
            <p className="text-sm font-semibold text-slate-700">
              No careers matched that search filter.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('All');
                setSearchQuery('');
              }}
              className="mt-3 rounded-xl bg-purple-100 px-4 py-2 text-xs font-semibold text-purple-800"
            >
              Show All 8 Categories
            </button>
          </div>
        ) : (
          <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {matchedCareers.map((item) => (
              <CareerCard
                key={item.career.id}
                career={item.career}
                matchScore={hasAnalyzed ? item.matchScore : undefined}
                matchReason={hasAnalyzed ? item.matchReason : undefined}
                isSaved={savedIds.includes(item.career.id)}
                onToggleSave={handleToggleSave}
                onViewDetails={setSelectedCareer}
              />
            ))}
          </div>
        )}
      </section>

      <CareerDetailModal
        career={selectedCareer}
        isSaved={selectedCareer ? savedIds.includes(selectedCareer.id) : false}
        onClose={() => setSelectedCareer(null)}
        onToggleSave={handleToggleSave}
      />
    </div>
  );
}
