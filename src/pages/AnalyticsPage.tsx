import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
} from 'recharts';
import {
  BarChart3,
  Sparkles,
  Users,
  AlertTriangle,
  Scale,
  BrainCircuit,
  MessageSquareQuote,
  ArrowRight,
  Info,
} from 'lucide-react';
import { computeSurveyInsights } from '../data/surveyData';
import { fetchSurveyResponses } from '../services/dataService';
import { AWARENESS_CATEGORIES, AwarenessCategory, SurveyResponse } from '../types';

const PIE_COLORS = ['#6D28D9', '#3B82F6', '#A78BFA', '#94A3B8', '#10B981'];

export function AnalyticsPage() {
  const [responses, setResponses] = useState<SurveyResponse[]>([]);
  const [hasLiveSubmissions, setHasLiveSubmissions] = useState(false);
  const [loading, setLoading] = useState(true);

  const [categoryFilter, setCategoryFilter] = useState<AwarenessCategory | 'All'>('All');
  const [periodFilter, setPeriodFilter] = useState<'all' | '7d' | '30d' | '90d'>('all');

  useEffect(() => {
    fetchSurveyResponses(false).then(({ responses: list, hasLiveSubmissions: live }) => {
      setResponses(list);
      setHasLiveSubmissions(live);
      setLoading(false);
    });
  }, []);

  const filteredResponses = useMemo(() => {
    const now = Date.now();
    const periodMs =
      periodFilter === '7d'
        ? 7 * 86400000
        : periodFilter === '30d'
          ? 30 * 86400000
          : periodFilter === '90d'
            ? 90 * 86400000
            : Infinity;

    return responses.filter((item) => {
      const catMatch = categoryFilter === 'All' || item.categoryFocus === categoryFilter;
      const age = now - new Date(item.submittedAt).getTime();
      const timeMatch = periodFilter === 'all' || age <= periodMs;
      return catMatch && timeMatch;
    });
  }, [responses, categoryFilter, periodFilter]);

  const summary = useMemo(
    () => computeSurveyInsights(filteredResponses),
    [filteredResponses],
  );

  const challengeChartData = useMemo(() => {
    const map: Record<string, number> = {};
    for (const r of filteredResponses) {
      map[r.primaryChallenge] = (map[r.primaryChallenge] || 0) + 1;
    }
    return Object.entries(map).map(([name, count]) => ({ name, count }));
  }, [filteredResponses]);

  const discouragedPieData = useMemo(() => {
    const map: Record<string, number> = { Yes: 0, No: 0, Unsure: 0 };
    for (const r of filteredResponses) {
      map[r.discouragedByGender] = (map[r.discouragedByGender] || 0) + 1;
    }
    return Object.entries(map)
      .filter(([, value]) => value > 0)
      .map(([name, value]) => ({ name, value }));
  }, [filteredResponses]);

  const equalityDoughnutData = useMemo(() => {
    const buckets: Record<string, number> = {
      'Low (1-2)': 0,
      'Moderate (3)': 0,
      'High (4-5)': 0,
    };
    for (const r of filteredResponses) {
      if (r.institutionEqualityRating <= 2) buckets['Low (1-2)'] += 1;
      else if (r.institutionEqualityRating === 3) buckets['Moderate (3)'] += 1;
      else buckets['High (4-5)'] += 1;
    }
    return Object.entries(buckets)
      .filter(([, value]) => value > 0)
      .map(([name, value]) => ({ name, value }));
  }, [filteredResponses]);

  const suggestions = useMemo(
    () =>
      filteredResponses
        .filter((r) => r.suggestedChanges.trim().length > 0)
        .slice(0, 8),
    [filteredResponses],
  );

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      {/* Header & Demonstration Label */}
      <div className="rounded-3xl border border-purple-100 bg-equalpath-soft p-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-1 text-xs font-semibold text-purple-800 shadow-sm">
              <BarChart3 className="h-3.5 w-3.5 text-purple-600" />
              Feedback Analytics Dashboard
            </span>
            <h1 className="mt-3 font-display text-3xl font-extrabold text-slate-950">
              Anonymous Student Feedback & Equality Insights
            </h1>
          </div>

          <Link
            to="/survey"
            className="inline-flex items-center gap-2 rounded-xl bg-equalpath-gradient px-5 py-2.5 text-sm font-semibold text-white shadow-sm"
          >
            Submit Anonymous Survey
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-5 flex items-start gap-2.5 rounded-2xl border border-amber-200 bg-amber-50/90 px-4 py-3 text-xs text-amber-900">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" />
          <p>
            <strong>Data Transparency Notice:</strong>{' '}
            {hasLiveSubmissions
              ? 'Analytics combine your actual submitted responses with clearly labelled illustrative demonstration baseline data where applicable.'
              : 'Currently displaying illustrative demonstration survey data. Submit a response on the Anonymous Survey page to see live calculations update immediately.'}
          </p>
        </div>

        {/* Filters */}
        <div className="mt-6 flex flex-wrap items-center gap-4">
          <div>
            <label htmlFor="analytics-cat" className="block text-xs font-semibold text-slate-600">
              Survey Category
            </label>
            <select
              id="analytics-cat"
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value as AwarenessCategory | 'All')}
              className="mt-1 rounded-xl border border-purple-200 bg-white px-3.5 py-2 text-sm text-slate-800"
            >
              <option value="All">All Categories</option>
              {AWARENESS_CATEGORIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="analytics-period" className="block text-xs font-semibold text-slate-600">
              Response Period
            </label>
            <select
              id="analytics-period"
              value={periodFilter}
              onChange={(e) => setPeriodFilter(e.target.value as 'all' | '7d' | '30d' | '90d')}
              className="mt-1 rounded-xl border border-purple-200 bg-white px-3.5 py-2 text-sm text-slate-800"
            >
              <option value="all">All Time</option>
              <option value="7d">Last 7 Days</option>
              <option value="30d">Last 30 Days</option>
              <option value="90d">Last 90 Days</option>
            </select>
          </div>
        </div>
      </div>

      {loading ? (
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="h-32 animate-pulse rounded-2xl bg-purple-100/60" />
          ))}
        </div>
      ) : (
        <>
          {/* Summary Cards */}
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-2xl border border-purple-100 bg-white p-6 shadow-card">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  Total Submissions
                </span>
                <Users className="h-5 w-5 text-purple-600" />
              </div>
              <p className="mt-3 font-display text-3xl font-extrabold text-slate-900">
                {summary.totalSubmissions}
              </p>
              <p className="mt-1 text-xs text-slate-500">Anonymous records in filter</p>
            </div>

            <div className="rounded-2xl border border-purple-100 bg-white p-6 shadow-card">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  Gender-Based Restrictions
                </span>
                <AlertTriangle className="h-5 w-5 text-amber-600" />
              </div>
              <p className="mt-3 font-display text-3xl font-extrabold text-purple-800">
                {summary.discouragedPct}%
              </p>
              <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-slate-100">
                <div
                  className="h-full rounded-full bg-purple-700"
                  style={{ width: `${summary.discouragedPct}%` }}
                />
              </div>
            </div>

            <div className="rounded-2xl border border-purple-100 bg-white p-6 shadow-card">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  Stereotype Awareness
                </span>
                <Sparkles className="h-5 w-5 text-blue-600" />
              </div>
              <p className="mt-3 font-display text-3xl font-extrabold text-blue-700">
                {summary.stereotypeAwarenessPct}%
              </p>
              <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-slate-100">
                <div
                  className="h-full rounded-full bg-blue-600"
                  style={{ width: `${summary.stereotypeAwarenessPct}%` }}
                />
              </div>
            </div>

            <div className="rounded-2xl border border-purple-100 bg-white p-6 shadow-card">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  Institutional Equality Score
                </span>
                <Scale className="h-5 w-5 text-emerald-600" />
              </div>
              <p className="mt-3 font-display text-3xl font-extrabold text-emerald-700">
                {summary.avgEqualityScore} <span className="text-base font-semibold">/ 5.0</span>
              </p>
              <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-slate-100">
                <div
                  className="h-full rounded-full bg-emerald-600"
                  style={{ width: `${(summary.avgEqualityScore / 5) * 100}%` }}
                />
              </div>
            </div>
          </div>

          {/* Charts */}
          <div className="mt-8 grid gap-6 lg:grid-cols-3">
            {/* Bar Chart: Reported Challenges */}
            <div className="rounded-2xl border border-purple-100 bg-white p-6 shadow-card lg:col-span-2">
              <h2 className="font-display text-lg font-bold text-slate-900">
                Commonly Reported Challenges
              </h2>
              <p className="text-xs text-slate-500">
                Frequency of primary equality barriers reported by students
              </p>
              <div className="mt-4 h-72 w-full">
                {challengeChartData.length === 0 ? (
                  <div className="flex h-full items-center justify-center text-sm text-slate-500">
                    No challenge data for selected filter.
                  </div>
                ) : (
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={challengeChartData} margin={{ top: 16, right: 16, left: -10, bottom: 20 }}>
                      <XAxis dataKey="name" tick={{ fontSize: 11 }} interval={0} angle={-10} textAnchor="end" height={55} />
                      <YAxis allowDecimals={false} domain={[0, (dataMax: number) => dataMax + 1]} tick={{ fontSize: 12 }} />
                      <Tooltip />
                      <Bar dataKey="count" fill="#6D28D9" radius={[8, 8, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                )}
              </div>
            </div>

            {/* Pie Chart: Subject Discouragement */}
            <div className="rounded-2xl border border-purple-100 bg-white p-6 shadow-card">
              <h2 className="font-display text-lg font-bold text-slate-900">
                Subject Discouragement by Gender
              </h2>
              <p className="text-xs text-slate-500">“Have you ever been discouraged?”</p>
              <div className="mt-4 h-72 w-full">
                {discouragedPieData.length === 0 ? (
                  <div className="flex h-full items-center justify-center text-sm text-slate-500">
                    No data for filter.
                  </div>
                ) : (
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={discouragedPieData}
                        dataKey="value"
                        nameKey="name"
                        cx="50%"
                        cy="45%"
                        outerRadius={78}
                        label
                      >
                        {discouragedPieData.map((_, idx) => (
                          <Cell key={idx} fill={PIE_COLORS[idx % PIE_COLORS.length]} />
                        ))}
                      </Pie>
                      <Tooltip />
                      <Legend />
                    </PieChart>
                  </ResponsiveContainer>
                )}
              </div>
            </div>
          </div>

          {/* Doughnut Chart + AI Insights */}
          <div className="mt-8 grid gap-6 lg:grid-cols-3">
            <div className="rounded-2xl border border-purple-100 bg-white p-6 shadow-card">
              <h2 className="font-display text-lg font-bold text-slate-900">
                Perceived Equality Distribution
              </h2>
              <p className="text-xs text-slate-500">Institutional rating (1–5 scale)</p>
              <div className="mt-4 h-64 w-full">
                {equalityDoughnutData.length === 0 ? (
                  <div className="flex h-full items-center justify-center text-sm text-slate-500">
                    No rating data for filter.
                  </div>
                ) : (
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={equalityDoughnutData}
                        dataKey="value"
                        nameKey="name"
                        cx="50%"
                        cy="45%"
                        innerRadius={48}
                        outerRadius={78}
                        paddingAngle={4}
                      >
                        {equalityDoughnutData.map((_, idx) => (
                          <Cell key={idx} fill={['#F43F5E', '#A855F7', '#10B981'][idx % 3]} />
                        ))}
                      </Pie>
                      <Tooltip />
                      <Legend />
                    </PieChart>
                  </ResponsiveContainer>
                )}
              </div>
            </div>

            <div className="rounded-2xl border border-purple-200 bg-equalpath-gradient p-6 text-white shadow-soft lg:col-span-2">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-purple-200">
                <BrainCircuit className="h-4 w-4" />
                AI Insights & Pattern Summary
              </div>
              <h2 className="mt-2 font-display text-2xl font-bold">
                Key Takeaways from Student Feedback
              </h2>
              <div className="mt-4 space-y-3">
                {summary.insights.map((insight, index) => (
                  <div
                    key={index}
                    className="rounded-xl border border-white/20 bg-white/10 px-4 py-3 text-sm leading-relaxed backdrop-blur"
                  >
                    {insight}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Student Opinions & Suggestions */}
          <section className="mt-8 rounded-2xl border border-purple-100 bg-white p-6 shadow-card">
            <div className="flex items-center gap-2">
              <MessageSquareQuote className="h-5 w-5 text-purple-700" />
              <h2 className="font-display text-xl font-bold text-slate-900">
                Anonymous Student Opinions & Suggested Changes
              </h2>
            </div>

            {suggestions.length === 0 ? (
              <p className="mt-4 text-sm text-slate-500">
                No open-ended suggestions in this filter yet.
              </p>
            ) : (
              <div className="mt-4 grid gap-4 md:grid-cols-2">
                {suggestions.map((item) => (
                  <div
                    key={item.id}
                    className="rounded-2xl border border-slate-100 bg-slate-50/80 p-4"
                  >
                    <div className="flex items-center justify-between text-xs">
                      <span className="rounded-full bg-purple-100 px-2.5 py-0.5 font-semibold text-purple-800">
                        {item.categoryFocus}
                      </span>
                      <span className="text-slate-500">
                        {item.isDemoData ? 'Demo Sample' : 'Submitted Live'} · Rating{' '}
                        {item.institutionEqualityRating}/5
                      </span>
                    </div>
                    <p className="mt-2.5 text-sm leading-relaxed text-slate-700">
                      “{item.suggestedChanges}”
                    </p>
                  </div>
                ))}
              </div>
            )}
          </section>
        </>
      )}
    </div>
  );
}
