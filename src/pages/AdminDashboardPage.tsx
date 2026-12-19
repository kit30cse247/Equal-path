import React, { useEffect, useMemo, useState } from 'react';
import {
  ShieldCheck,
  Users,
  ClipboardList,
  BookOpen,
  Plus,
  Trash2,
  Edit3,
  CheckCircle,
  Flag,
  Archive,
  Lock,
} from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { useToast } from '../context/ToastContext';
import {
  deleteArticleAdmin,
  deleteSurveyResponseAdmin,
  fetchArticles,
  fetchRegisteredUsersCount,
  fetchSurveyResponses,
  moderateSurveyResponseAdmin,
  saveArticleAdmin,
} from '../services/dataService';
import {
  AWARENESS_CATEGORIES,
  AwarenessArticle,
  AwarenessCategory,
  SurveyResponse,
} from '../types';

export function AdminDashboardPage() {
  const { showToast } = useToast();

  const [usersCount, setUsersCount] = useState(0);
  const [articles, setArticles] = useState<AwarenessArticle[]>([]);
  const [responses, setResponses] = useState<SurveyResponse[]>([]);
  const [activeTab, setActiveTab] = useState<'resources' | 'surveys'>('resources');

  // Article Editor State
  const [editingId, setEditingId] = useState<string | null>(null);
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<AwarenessCategory>('Education');
  const [articleType, setArticleType] = useState<'article' | 'story' | 'resource'>('article');
  const [summary, setSummary] = useState('');
  const [contentText, setContentText] = useState('');
  const [authorName, setAuthorName] = useState('EqualPath Editorial Team');
  const [featured, setFeatured] = useState(false);
  const [isPublished, setIsPublished] = useState(true);
  const [savingArticle, setSavingArticle] = useState(false);

  const loadAll = async () => {
    const [count, arts, surv] = await Promise.all([
      fetchRegisteredUsersCount(),
      fetchArticles(true),
      fetchSurveyResponses(true),
    ]);
    setUsersCount(count);
    setArticles(arts);
    setResponses(surv.responses);
  };

  useEffect(() => {
    loadAll();
  }, []);

  const resetForm = () => {
    setEditingId(null);
    setTitle('');
    setCategory('Education');
    setArticleType('article');
    setSummary('');
    setContentText('');
    setAuthorName('EqualPath Editorial Team');
    setFeatured(false);
    setIsPublished(true);
  };

  const handleEditArticle = (art: AwarenessArticle) => {
    setEditingId(art.id);
    setTitle(art.title);
    setCategory(art.category);
    setArticleType(art.articleType);
    setSummary(art.summary);
    setContentText(art.content.join('\n\n'));
    setAuthorName(art.authorName);
    setFeatured(art.featured);
    setIsPublished(art.isPublished);
    setActiveTab('resources');
  };

  const handleSaveArticle = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !summary.trim() || !contentText.trim()) {
      showToast('Please provide title, summary, and article content.', 'error');
      return;
    }

    setSavingArticle(true);
    try {
      const paragraphs = contentText
        .split(/\n\s*\n/)
        .map((p) => p.trim())
        .filter(Boolean);

      await saveArticleAdmin({
        id: editingId ?? undefined,
        title: title.trim(),
        category,
        articleType,
        summary: summary.trim(),
        content: paragraphs.length > 0 ? paragraphs : [contentText.trim()],
        authorName: authorName.trim() || 'EqualPath Editorial Team',
        readTimeMinutes: Math.max(2, Math.ceil(contentText.split(/\s+/).length / 180)),
        featured,
        isPublished,
      });

      showToast(
        editingId ? 'Awareness resource updated.' : 'New awareness resource published!',
        'success',
      );
      resetForm();
      await loadAll();
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Failed to save resource.', 'error');
    } finally {
      setSavingArticle(false);
    }
  };

  const handleDeleteArticle = async (id: string) => {
    try {
      await deleteArticleAdmin(id);
      showToast('Awareness resource deleted.', 'info');
      await loadAll();
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Failed to delete resource.', 'error');
    }
  };

  const handleModerate = async (
    id: string,
    status: 'approved' | 'flagged' | 'archived',
  ) => {
    try {
      await moderateSurveyResponseAdmin(id, status);
      showToast(`Response marked as ${status}.`, 'success');
      await loadAll();
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Moderation update failed.', 'error');
    }
  };

  const handleDeleteResponse = async (id: string) => {
    try {
      await deleteSurveyResponseAdmin(id);
      showToast('Survey response removed.', 'info');
      await loadAll();
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Delete failed.', 'error');
    }
  };

  const categoryDistribution = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const r of responses) {
      counts[r.categoryFocus] = (counts[r.categoryFocus] || 0) + 1;
    }
    return AWARENESS_CATEGORIES.map((cat) => ({
      category: cat,
      responses: counts[cat] || 0,
    }));
  }, [responses]);

  const flaggedCount = responses.filter((r) => r.moderationStatus !== 'approved').length;

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      {/* Admin Header */}
      <div className="rounded-3xl bg-slate-900 p-8 text-white shadow-soft">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-purple-800/80 px-3 py-1 text-xs font-semibold text-purple-100">
              <ShieldCheck className="h-3.5 w-3.5" />
              Role-Protected Administrator Portal
            </span>
            <h1 className="mt-3 font-display text-3xl font-extrabold">
              EqualPath Content & Survey Moderation
            </h1>
            <p className="mt-1.5 text-sm text-slate-300">
              Manage awareness resources, inspect aggregate metrics, and moderate feedback safely.
            </p>
          </div>
          <div className="inline-flex items-center gap-2 rounded-xl border border-emerald-500/30 bg-emerald-950/60 px-4 py-2 text-xs text-emerald-200">
            <Lock className="h-4 w-4" />
            Respondent identities are never stored or exposed
          </div>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-2xl border border-purple-100 bg-white p-5 shadow-card">
          <Users className="h-6 w-6 text-purple-700" />
          <p className="mt-3 text-xs font-bold uppercase text-slate-500">Registered Users</p>
          <p className="mt-1 font-display text-3xl font-extrabold text-slate-900">{usersCount}</p>
        </div>

        <div className="rounded-2xl border border-purple-100 bg-white p-5 shadow-card">
          <ClipboardList className="h-6 w-6 text-blue-600" />
          <p className="mt-3 text-xs font-bold uppercase text-slate-500">Total Survey Responses</p>
          <p className="mt-1 font-display text-3xl font-extrabold text-slate-900">
            {responses.length}
          </p>
        </div>

        <div className="rounded-2xl border border-purple-100 bg-white p-5 shadow-card">
          <BookOpen className="h-6 w-6 text-purple-700" />
          <p className="mt-3 text-xs font-bold uppercase text-slate-500">Awareness Resources</p>
          <p className="mt-1 font-display text-3xl font-extrabold text-slate-900">
            {articles.length}
          </p>
        </div>

        <div className="rounded-2xl border border-purple-100 bg-white p-5 shadow-card">
          <Flag className="h-6 w-6 text-amber-600" />
          <p className="mt-3 text-xs font-bold uppercase text-slate-500">Flagged / Archived</p>
          <p className="mt-1 font-display text-3xl font-extrabold text-slate-900">
            {flaggedCount}
          </p>
        </div>
      </div>

      {/* Quick Analytics Chart */}
      <div className="mt-8 rounded-2xl border border-purple-100 bg-white p-6 shadow-card">
        <h2 className="font-display text-lg font-bold text-slate-900">
          Survey Volume by Topic Category
        </h2>
        <div className="mt-4 h-56 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={categoryDistribution} margin={{ top: 16, right: 16, left: -10, bottom: 4 }}>
              <XAxis dataKey="category" tick={{ fontSize: 12 }} />
              <YAxis allowDecimals={false} domain={[0, (dataMax: number) => dataMax + 1]} tick={{ fontSize: 12 }} />
              <Tooltip />
              <Bar dataKey="responses" fill="#6D28D9" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Management Tabs */}
      <div className="mt-10 flex gap-3 border-b border-purple-100 pb-3">
        <button
          type="button"
          onClick={() => setActiveTab('resources')}
          className={`rounded-xl px-5 py-2.5 text-sm font-semibold transition ${
            activeTab === 'resources'
              ? 'bg-purple-800 text-white'
              : 'bg-white text-slate-700 border border-slate-200 hover:bg-purple-50'
          }`}
        >
          Awareness Content Management ({articles.length})
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('surveys')}
          className={`rounded-xl px-5 py-2.5 text-sm font-semibold transition ${
            activeTab === 'surveys'
              ? 'bg-purple-800 text-white'
              : 'bg-white text-slate-700 border border-slate-200 hover:bg-purple-50'
          }`}
        >
          Anonymous Feedback Moderation ({responses.length})
        </button>
      </div>

      {activeTab === 'resources' ? (
        <div className="mt-6 grid gap-8 lg:grid-cols-12">
          {/* Create / Edit Form */}
          <form
            onSubmit={handleSaveArticle}
            className="space-y-4 rounded-2xl border border-purple-100 bg-white p-6 shadow-card lg:col-span-5"
          >
            <div className="flex items-center justify-between">
              <h2 className="font-display text-lg font-bold text-slate-900">
                {editingId ? 'Edit Awareness Resource' : 'Publish New Resource'}
              </h2>
              {editingId && (
                <button
                  type="button"
                  onClick={resetForm}
                  className="text-xs font-semibold text-purple-700 hover:underline"
                >
                  Cancel Edit
                </button>
              )}
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700">Title</label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Article or pioneer story title"
                className="mt-1 w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm"
                required
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-slate-700">Category</label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value as AwarenessCategory)}
                  className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
                >
                  {AWARENESS_CATEGORIES.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700">Format</label>
                <select
                  value={articleType}
                  onChange={(e) =>
                    setArticleType(e.target.value as 'article' | 'story' | 'resource')
                  }
                  className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
                >
                  <option value="article">Article</option>
                  <option value="story">Pioneer Story</option>
                  <option value="resource">Toolkit / Resource</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700">Author</label>
              <input
                type="text"
                value={authorName}
                onChange={(e) => setAuthorName(e.target.value)}
                className="mt-1 w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700">Summary</label>
              <textarea
                rows={2}
                value={summary}
                onChange={(e) => setSummary(e.target.value)}
                placeholder="Brief card summary..."
                className="mt-1 w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700">
                Full Content (separate paragraphs with blank lines)
              </label>
              <textarea
                rows={5}
                value={contentText}
                onChange={(e) => setContentText(e.target.value)}
                placeholder="Write educational article body..."
                className="mt-1 w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm"
                required
              />
            </div>

            <div className="flex items-center gap-6 text-xs font-medium text-slate-700">
              <label className="inline-flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={featured}
                  onChange={(e) => setFeatured(e.target.checked)}
                  className="rounded border-slate-300 text-purple-700"
                />
                Featured on Home Page
              </label>
              <label className="inline-flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={isPublished}
                  onChange={(e) => setIsPublished(e.target.checked)}
                  className="rounded border-slate-300 text-purple-700"
                />
                Published
              </label>
            </div>

            <button
              type="submit"
              disabled={savingArticle}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-equalpath-gradient px-5 py-2.5 text-sm font-semibold text-white"
            >
              <Plus className="h-4 w-4" />
              {savingArticle ? 'Saving...' : editingId ? 'Update Resource' : 'Publish Resource'}
            </button>
          </form>

          {/* Resource List */}
          <div className="space-y-3 lg:col-span-7">
            {articles.map((art) => (
              <div
                key={art.id}
                className="flex flex-col justify-between gap-4 rounded-2xl border border-purple-100 bg-white p-5 shadow-sm sm:flex-row sm:items-center"
              >
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs">
                    <span className="rounded-full bg-purple-100 px-2.5 py-0.5 font-semibold text-purple-800">
                      {art.category}
                    </span>
                    <span className="rounded-full bg-slate-100 px-2.5 py-0.5 font-medium text-slate-600 capitalize">
                      {art.articleType}
                    </span>
                    {!art.isPublished && (
                      <span className="rounded-full bg-amber-100 px-2.5 py-0.5 font-semibold text-amber-800">
                        Draft
                      </span>
                    )}
                  </div>
                  <h3 className="mt-2 font-display text-base font-bold text-slate-900">
                    {art.title}
                  </h3>
                  <p className="mt-1 text-xs text-slate-500 line-clamp-2">{art.summary}</p>
                </div>

                <div className="flex shrink-0 items-center gap-2">
                  <button
                    type="button"
                    onClick={() => handleEditArticle(art)}
                    className="inline-flex items-center gap-1 rounded-xl border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-purple-50"
                  >
                    <Edit3 className="h-3.5 w-3.5" />
                    Edit
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDeleteArticle(art.id)}
                    className="inline-flex items-center gap-1 rounded-xl border border-rose-200 px-3 py-1.5 text-xs font-semibold text-rose-700 hover:bg-rose-50"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="mt-6 space-y-4">
          {responses.map((resp) => (
            <div
              key={resp.id}
              className="flex flex-col justify-between gap-4 rounded-2xl border border-purple-100 bg-white p-5 shadow-sm lg:flex-row lg:items-center"
            >
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-2 text-xs">
                  <span className="rounded-full bg-purple-100 px-2.5 py-0.5 font-semibold text-purple-800">
                    {resp.categoryFocus}
                  </span>
                  <span
                    className={`rounded-full px-2.5 py-0.5 font-semibold capitalize ${
                      resp.moderationStatus === 'approved'
                        ? 'bg-emerald-100 text-emerald-800'
                        : resp.moderationStatus === 'flagged'
                          ? 'bg-amber-100 text-amber-800'
                          : 'bg-slate-200 text-slate-700'
                    }`}
                  >
                    {resp.moderationStatus}
                  </span>
                  <span className="text-slate-500">
                    {resp.isDemoData ? 'Demo Sample' : 'Live Anonymous Submission'} · Discouraged:{' '}
                    {resp.discouragedByGender} · Equality Rating: {resp.institutionEqualityRating}/5
                  </span>
                </div>
                <p className="text-xs font-semibold text-slate-700">
                  Primary Challenge: {resp.primaryChallenge}
                </p>
                <p className="text-sm text-slate-800">
                  {resp.suggestedChanges
                    ? `“${resp.suggestedChanges}”`
                    : '(No open-ended comment provided)'}
                </p>
              </div>

              {!resp.isDemoData && (
                <div className="flex flex-wrap shrink-0 items-center gap-2">
                  <button
                    type="button"
                    onClick={() => handleModerate(resp.id, 'approved')}
                    className="inline-flex items-center gap-1 rounded-xl border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-800 hover:bg-emerald-100"
                  >
                    <CheckCircle className="h-3.5 w-3.5" />
                    Approve
                  </button>
                  <button
                    type="button"
                    onClick={() => handleModerate(resp.id, 'flagged')}
                    className="inline-flex items-center gap-1 rounded-xl border border-amber-200 bg-amber-50 px-3 py-1.5 text-xs font-semibold text-amber-800 hover:bg-amber-100"
                  >
                    <Flag className="h-3.5 w-3.5" />
                    Flag
                  </button>
                  <button
                    type="button"
                    onClick={() => handleModerate(resp.id, 'archived')}
                    className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100"
                  >
                    <Archive className="h-3.5 w-3.5" />
                    Archive
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDeleteResponse(resp.id)}
                    className="inline-flex items-center gap-1 rounded-xl border border-rose-200 px-3 py-1.5 text-xs font-semibold text-rose-700 hover:bg-rose-50"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    Delete
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
