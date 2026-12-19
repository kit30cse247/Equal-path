import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Compass,
  Bookmark,
  BookOpen,
  ClipboardCheck,
  Sparkles,
  ArrowRight,
  Bot,
} from 'lucide-react';
import { CareerCard } from '../components/CareerCard';
import { CareerDetailModal } from '../components/CareerDetailModal';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import {
  fetchArticles,
  fetchCareers,
  fetchSavedCareers,
  toggleSaveCareer,
} from '../services/dataService';
import { AwarenessArticle, Career } from '../types';
import { matchCareersBySkills } from '../utils/careerMatcher';

export function StudentDashboardPage() {
  const { user } = useAuth();
  const { showToast } = useToast();

  const [careers, setCareers] = useState<Career[]>([]);
  const [articles, setArticles] = useState<AwarenessArticle[]>([]);
  const [savedIds, setSavedIds] = useState<string[]>([]);
  const [selectedCareer, setSelectedCareer] = useState<Career | null>(null);

  useEffect(() => {
    fetchCareers().then(setCareers);
    fetchArticles().then(setArticles);
  }, []);

  useEffect(() => {
    if (user) {
      fetchSavedCareers(user.id).then((list) => setSavedIds(list.map((r) => r.careerId)));
    }
  }, [user]);

  const recommended = useMemo(() => {
    if (!user) return [];
    return matchCareersBySkills(careers, {
      interests: user.interests,
      favoriteSubjects: user.favoriteSubjects,
      skills: user.skills,
      strengths: user.strengths,
      preferredActivities: user.preferredActivities,
      careerGoal: user.careerGoal,
    }).slice(0, 3);
  }, [careers, user]);

  const savedCareersList = useMemo(
    () => careers.filter((c) => savedIds.includes(c.id)),
    [careers, savedIds],
  );

  const recentArticles = useMemo(() => {
    if (!user) return [];
    return user.recentlyViewedArticleIds
      .map((id) => articles.find((a) => a.id === id))
      .filter((a): a is AwarenessArticle => Boolean(a));
  }, [articles, user]);

  const explorationProgress = useMemo(() => {
    if (!user) return 0;
    let score = 20; // Account created
    if (user.skills.length > 0 || user.interests.length > 0) score += 35;
    if (savedIds.length > 0) score += 20;
    if (user.recentlyViewedArticleIds.length > 0) score += 15;
    if (user.hasCompletedSurvey) score += 10;
    return Math.min(100, score);
  }, [user, savedIds]);

  const handleToggleSave = async (careerId: string) => {
    if (!user) return;
    const { saved } = await toggleSaveCareer(user.id, careerId);
    setSavedIds((prev) =>
      saved ? [...prev, careerId] : prev.filter((id) => id !== careerId),
    );
    showToast(
      saved ? 'Career saved to your favorites.' : 'Removed from saved careers.',
      saved ? 'success' : 'info',
    );
  };

  if (!user) return null;

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      {/* Welcome Banner */}
      <div className="rounded-3xl bg-equalpath-gradient p-8 text-white shadow-soft">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold">
              <Sparkles className="h-3.5 w-3.5" />
              Student Dashboard
            </span>
            <h1 className="mt-3 font-display text-3xl font-extrabold">
              Welcome back, {user.fullName}
            </h1>
            <p className="mt-1.5 text-sm text-purple-100">
              {user.institution || 'EqualPath Learner'} · {user.educationLevel}
            </p>
          </div>

          <div className="rounded-2xl border border-white/20 bg-white/10 p-5 backdrop-blur lg:min-w-[290px]">
            <div className="flex items-center justify-between text-xs font-semibold">
              <span>Career Exploration Progress</span>
              <span>{explorationProgress}%</span>
            </div>
            <div className="mt-2 h-2.5 w-full overflow-hidden rounded-full bg-white/20">
              <div
                className="h-full rounded-full bg-white transition-all duration-300"
                style={{ width: `${explorationProgress}%` }}
              />
            </div>
            <p className="mt-2 text-xs text-purple-100">
              Explore careers, save favorites, read articles & share your survey voice.
            </p>
          </div>
        </div>
      </div>

      {/* Status Cards */}
      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-2xl border border-purple-100 bg-white p-5 shadow-card">
          <Compass className="h-6 w-6 text-purple-700" />
          <p className="mt-3 text-xs font-semibold uppercase text-slate-500">Selected Skills</p>
          <p className="mt-1 font-display text-2xl font-bold text-slate-900">
            {user.skills.length}
          </p>
          <Link
            to="/careers"
            className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-purple-700"
          >
            Update skill profile <ArrowRight className="h-3 w-3" />
          </Link>
        </div>

        <div className="rounded-2xl border border-purple-100 bg-white p-5 shadow-card">
          <Bookmark className="h-6 w-6 text-blue-600" />
          <p className="mt-3 text-xs font-semibold uppercase text-slate-500">Saved Careers</p>
          <p className="mt-1 font-display text-2xl font-bold text-slate-900">
            {savedCareersList.length}
          </p>
          <a
            href="#saved-careers"
            className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-blue-700"
          >
            View saved list <ArrowRight className="h-3 w-3" />
          </a>
        </div>

        <div className="rounded-2xl border border-purple-100 bg-white p-5 shadow-card">
          <BookOpen className="h-6 w-6 text-purple-700" />
          <p className="mt-3 text-xs font-semibold uppercase text-slate-500">
            Recently Viewed Articles
          </p>
          <p className="mt-1 font-display text-2xl font-bold text-slate-900">
            {recentArticles.length}
          </p>
          <Link
            to="/awareness"
            className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-purple-700"
          >
            Browse Awareness Hub <ArrowRight className="h-3 w-3" />
          </Link>
        </div>

        <div className="rounded-2xl border border-purple-100 bg-white p-5 shadow-card">
          <ClipboardCheck
            className={`h-6 w-6 ${
              user.hasCompletedSurvey ? 'text-emerald-600' : 'text-amber-600'
            }`}
          />
          <p className="mt-3 text-xs font-semibold uppercase text-slate-500">
            Anonymous Survey Status
          </p>
          <p className="mt-1 font-display text-lg font-bold text-slate-900">
            {user.hasCompletedSurvey ? 'Participated' : 'Not Yet Completed'}
          </p>
          <Link
            to="/survey"
            className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-purple-700"
          >
            {user.hasCompletedSurvey ? 'Submit another response' : 'Share your voice'}{' '}
            <ArrowRight className="h-3 w-3" />
          </Link>
        </div>
      </div>

      {/* Recommended Careers */}
      <section className="mt-12">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-display text-2xl font-bold text-slate-900">
              Recommended Careers for Your Abilities
            </h2>
            <p className="text-xs text-slate-500">
              Computed strictly from your interests, favorite subjects, and skills — never gender.
            </p>
          </div>
          <Link
            to="/careers"
            className="rounded-xl bg-purple-100 px-4 py-2 text-xs font-semibold text-purple-900 hover:bg-purple-200"
          >
            Refine Skills & Explore All
          </Link>
        </div>

        {user.skills.length === 0 && user.interests.length === 0 ? (
          <div className="mt-6 rounded-2xl border border-dashed border-purple-200 bg-white p-8 text-center">
            <p className="text-sm font-semibold text-slate-700">
              You haven’t completed your skill profile yet.
            </p>
            <Link
              to="/careers"
              className="mt-4 inline-flex items-center gap-2 rounded-xl bg-equalpath-gradient px-5 py-2.5 text-sm font-semibold text-white"
            >
              Start Career Explorer
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        ) : (
          <div className="mt-6 grid gap-6 md:grid-cols-3">
            {recommended.map((match) => (
              <CareerCard
                key={match.career.id}
                career={match.career}
                matchScore={match.matchScore}
                matchReason={match.matchReason}
                isSaved={savedIds.includes(match.career.id)}
                onToggleSave={handleToggleSave}
                onViewDetails={setSelectedCareer}
              />
            ))}
          </div>
        )}
      </section>

      {/* Saved Careers */}
      <section id="saved-careers" className="mt-12">
        <h2 className="font-display text-2xl font-bold text-slate-900">
          Your Saved Career Options ({savedCareersList.length})
        </h2>
        {savedCareersList.length === 0 ? (
          <div className="mt-4 rounded-2xl border border-dashed border-slate-200 bg-white p-8 text-center text-sm text-slate-600">
            Bookmark any career card in the Career Explorer to keep its roadmap and courses handy here.
          </div>
        ) : (
          <div className="mt-6 grid gap-6 md:grid-cols-3">
            {savedCareersList.map((career) => (
              <CareerCard
                key={career.id}
                career={career}
                isSaved
                onToggleSave={handleToggleSave}
                onViewDetails={setSelectedCareer}
              />
            ))}
          </div>
        )}
      </section>

      {/* Recently Viewed Articles + AI Prompt */}
      <div className="mt-12 grid gap-6 lg:grid-cols-3">
        <section className="rounded-2xl border border-purple-100 bg-white p-6 shadow-card lg:col-span-2">
          <h2 className="font-display text-xl font-bold text-slate-900">
            Recently Viewed Awareness Articles
          </h2>
          {recentArticles.length === 0 ? (
            <p className="mt-3 text-sm text-slate-500">
              Articles you read in the Awareness Hub will appear here for quick reference.
            </p>
          ) : (
            <div className="mt-4 space-y-3">
              {recentArticles.map((art) => (
                <Link
                  key={art.id}
                  to={`/awareness?article=${art.slug}`}
                  className="flex items-center justify-between rounded-xl border border-slate-100 bg-slate-50 p-4 transition hover:border-purple-200 hover:bg-purple-50/50"
                >
                  <div>
                    <span className="text-xs font-semibold text-purple-700">{art.category}</span>
                    <p className="font-semibold text-slate-900">{art.title}</p>
                  </div>
                  <ArrowRight className="h-4 w-4 shrink-0 text-purple-700" />
                </Link>
              ))}
            </div>
          )}
        </section>

        <section className="flex flex-col justify-between rounded-2xl border border-blue-100 bg-equalpath-soft p-6 shadow-card">
          <div>
            <Bot className="h-8 w-8 text-purple-700" />
            <h2 className="mt-3 font-display text-xl font-bold text-slate-900">
              Need Guidance?
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              Ask EqualPath AI Assistant about study paths, skills to learn next, or navigating
              gender stereotypes.
            </p>
          </div>
          <Link
            to="/assistant"
            className="mt-6 inline-flex items-center justify-center gap-2 rounded-xl bg-equalpath-gradient px-5 py-2.5 text-sm font-semibold text-white"
          >
            Open AI Assistant
            <ArrowRight className="h-4 w-4" />
          </Link>
        </section>
      </div>

      <CareerDetailModal
        career={selectedCareer}
        isSaved={selectedCareer ? savedIds.includes(selectedCareer.id) : false}
        onClose={() => setSelectedCareer(null)}
        onToggleSave={handleToggleSave}
      />
    </div>
  );
}
