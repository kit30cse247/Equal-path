import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  Search,
  BookOpen,
  Sparkles,
  RotateCw,
  CheckCircle2,
  XCircle,
  X,
  Clock,
  Award,
  Lightbulb,
} from 'lucide-react';
import {
  COMMON_STEREOTYPES,
  EQUALITY_QUIZ_QUESTIONS,
  MYTH_VS_FACT_CARDS,
} from '../data/awarenessData';
import { useAuth } from '../context/AuthContext';
import { fetchArticles } from '../services/dataService';
import { AWARENESS_CATEGORIES, AwarenessArticle, AwarenessCategory } from '../types';

export function AwarenessHubPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const { user, recordViewedArticle } = useAuth();

  const [articles, setArticles] = useState<AwarenessArticle[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<AwarenessCategory | 'All'>('All');
  const [selectedType, setSelectedType] = useState<'all' | 'article' | 'story' | 'resource'>('all');
  const [activeArticle, setActiveArticle] = useState<AwarenessArticle | null>(null);

  // Interactive Myth vs Fact state
  const [revealedMyths, setRevealedMyths] = useState<Record<string, boolean>>({});

  // Interactive Quiz state
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);

  useEffect(() => {
    fetchArticles().then((list) => {
      setArticles(list);
      setLoading(false);
      const slug = searchParams.get('article');
      if (slug) {
        const found = list.find((a) => a.slug === slug);
        if (found) setActiveArticle(found);
      }
    });
  }, [searchParams]);

  const handleOpenArticle = async (article: AwarenessArticle) => {
    setActiveArticle(article);
    setSearchParams({ article: article.slug });
    if (user) {
      await recordViewedArticle(article.id);
    }
  };

  const handleCloseArticle = () => {
    setActiveArticle(null);
    setSearchParams({});
  };

  const filteredArticles = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return articles.filter((art) => {
      const catMatch = selectedCategory === 'All' || art.category === selectedCategory;
      const typeMatch = selectedType === 'all' || art.articleType === selectedType;
      const textMatch =
        !q ||
        art.title.toLowerCase().includes(q) ||
        art.summary.toLowerCase().includes(q) ||
        art.category.toLowerCase().includes(q);
      return catMatch && typeMatch && textMatch;
    });
  }, [articles, searchQuery, selectedCategory, selectedType]);

  const toggleMyth = (id: string) => {
    setRevealedMyths((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const quizScore = useMemo(() => {
    return EQUALITY_QUIZ_QUESTIONS.reduce(
      (acc, q) => (quizAnswers[q.id] === q.correctIndex ? acc + 1 : acc),
      0,
    );
  }, [quizAnswers]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="rounded-3xl bg-equalpath-soft border border-purple-100 p-8 sm:p-10">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-1 text-xs font-semibold text-purple-800 shadow-sm">
          <BookOpen className="h-3.5 w-3.5 text-purple-600" />
          Awareness Hub & Resource Centre
        </span>
        <h1 className="mt-4 font-display text-3xl font-extrabold text-slate-950 sm:text-4xl">
          Learn, Question Stereotypes, and Celebrate Trailblazers
        </h1>
        <p className="mt-3 max-w-3xl text-sm leading-relaxed text-slate-700 sm:text-base">
          Browse research-informed articles, inspirational pioneer stories, interactive Myth vs. Fact
          cards, and classroom inclusion toolkits across Education, Technology, Leadership, Sports,
          and Society.
        </p>

        {/* Search & Filters */}
        <div className="mt-6 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="relative flex-1 max-w-md">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search articles, pioneer stories, or topics..."
              className="w-full rounded-xl border border-purple-200 bg-white py-2.5 pl-10 pr-4 text-sm text-slate-900 focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-200"
            />
          </div>

          <div className="flex flex-wrap gap-2">
            {(['all', 'article', 'story', 'resource'] as const).map((type) => (
              <button
                key={type}
                type="button"
                onClick={() => setSelectedType(type)}
                className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition ${
                  selectedType === type
                    ? 'bg-purple-800 text-white'
                    : 'bg-white text-slate-700 border border-purple-100 hover:bg-purple-50'
                }`}
              >
                {type === 'all'
                  ? 'All Formats'
                  : type === 'article'
                    ? 'Articles'
                    : type === 'story'
                      ? 'Pioneer Stories'
                      : 'Toolkits & Resources'}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          {(['All', ...AWARENESS_CATEGORIES] as const).map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                selectedCategory === cat
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'bg-white/90 text-slate-700 border border-slate-200 hover:border-blue-300'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Articles & Resources Grid */}
      <section className="mt-12">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-2xl font-bold text-slate-900">
            Articles, Stories & Educational Resources ({filteredArticles.length})
          </h2>
        </div>

        {loading ? (
          <div className="mt-6 grid gap-6 md:grid-cols-3">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-56 animate-pulse rounded-2xl bg-purple-100/60" />
            ))}
          </div>
        ) : filteredArticles.length === 0 ? (
          <div className="mt-6 rounded-2xl border border-dashed border-purple-200 bg-white p-10 text-center">
            <p className="text-sm font-semibold text-slate-700">
              No awareness resources match your current search or filter.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('All');
                setSelectedType('all');
              }}
              className="mt-3 rounded-xl bg-purple-100 px-4 py-2 text-xs font-semibold text-purple-800 hover:bg-purple-200"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredArticles.map((article) => (
              <article
                key={article.id}
                className="flex flex-col justify-between rounded-2xl border border-purple-100 bg-white p-6 shadow-card transition hover:-translate-y-0.5 hover:shadow-soft"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="rounded-full bg-purple-50 px-3 py-1 font-semibold text-purple-800 border border-purple-100">
                      {article.category}
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-full bg-blue-50 px-2.5 py-1 font-semibold text-blue-700 capitalize">
                      {article.articleType === 'story'
                        ? 'Pioneer Story'
                        : article.articleType === 'resource'
                          ? 'Toolkit'
                          : 'Article'}
                    </span>
                  </div>

                  <h3 className="mt-4 font-display text-lg font-bold text-slate-900">
                    {article.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{article.summary}</p>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4">
                  <span className="inline-flex items-center gap-1 text-xs text-slate-500">
                    <Clock className="h-3.5 w-3.5" />
                    {article.readTimeMinutes} min read
                  </span>
                  <button
                    type="button"
                    onClick={() => handleOpenArticle(article)}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-purple-700 hover:text-purple-900"
                  >
                    Read Full Piece
                    <BookOpen className="h-4 w-4" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      {/* Myth vs Fact Interactive Cards */}
      <section className="mt-16">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-purple-700">
              Interactive Learning
            </span>
            <h2 className="mt-1 font-display text-2xl font-bold text-slate-900">
              Myth vs. Fact Cards
            </h2>
          </div>
          <p className="text-xs text-slate-500">Click any card to reveal the evidence-based fact.</p>
        </div>

        <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {MYTH_VS_FACT_CARDS.map((card) => {
            const flipped = Boolean(revealedMyths[card.id]);
            return (
              <button
                key={card.id}
                type="button"
                onClick={() => toggleMyth(card.id)}
                className={`flex min-h-[210px] flex-col justify-between rounded-2xl border p-6 text-left transition duration-200 shadow-card ${
                  flipped
                    ? 'border-emerald-200 bg-emerald-50/60'
                    : 'border-purple-100 bg-white hover:border-purple-300'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wide ${
                        flipped
                          ? 'bg-emerald-100 text-emerald-800'
                          : 'bg-rose-50 text-rose-700'
                      }`}
                    >
                      {flipped ? 'Fact' : 'Common Myth'}
                    </span>
                    <span className="text-xs font-medium text-slate-500">{card.category}</span>
                  </div>

                  <p className="mt-4 font-display text-base font-bold text-slate-900">
                    {flipped ? card.fact : `“${card.myth}”`}
                  </p>
                  {flipped && (
                    <p className="mt-2 text-xs leading-relaxed text-slate-700">
                      {card.explanation}
                    </p>
                  )}
                </div>

                <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-purple-700">
                  <RotateCw className="h-3.5 w-3.5" />
                  {flipped ? 'Show Myth Again' : 'Tap to Reveal Fact'}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Common Gender Stereotypes & Explanations */}
      <section className="mt-16">
        <h2 className="font-display text-2xl font-bold text-slate-900">
          Common Gender Stereotypes & Why They Hold Students Back
        </h2>
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          {COMMON_STEREOTYPES.map((item) => (
            <div
              key={item.id}
              className="rounded-2xl border border-purple-100 bg-white p-6 shadow-card"
            >
              <div className="flex items-center justify-between">
                <span className="rounded-full bg-purple-100 px-3 py-1 text-xs font-semibold text-purple-800">
                  {item.domain}
                </span>
              </div>
              <h3 className="mt-3 font-display text-lg font-bold text-slate-900">{item.title}</h3>
              <div className="mt-3 space-y-2 text-sm text-slate-600">
                <p>
                  <strong className="text-slate-800">The Stereotype:</strong> {item.stereotype}
                </p>
                <p>
                  <strong className="text-slate-800">Impact on Students:</strong> {item.impact}
                </p>
                <p className="rounded-xl bg-blue-50/70 p-3 text-blue-950">
                  <strong className="inline-flex items-center gap-1 text-blue-800">
                    <Lightbulb className="h-4 w-4" />
                    Reality:
                  </strong>{' '}
                  {item.truth}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Interactive Quiz */}
      <section className="mt-16 rounded-3xl border border-purple-200 bg-equalpath-soft p-8">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-purple-700">
          <Award className="h-4 w-4" />
          Interactive Knowledge Check
        </div>
        <h2 className="mt-2 font-display text-2xl font-bold text-slate-900">
          Test Your Equality & Career Inclusion Literacy
        </h2>

        <div className="mt-6 space-y-6">
          {EQUALITY_QUIZ_QUESTIONS.map((q, idx) => (
            <div key={q.id} className="rounded-2xl bg-white p-5 shadow-sm border border-purple-100">
              <p className="font-semibold text-slate-900">
                {idx + 1}. {q.question}
              </p>
              <div className="mt-3 grid gap-2 sm:grid-cols-2">
                {q.options.map((opt, optIdx) => {
                  const chosen = quizAnswers[q.id] === optIdx;
                  const isCorrect = optIdx === q.correctIndex;
                  let style = 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-purple-50';
                  if (quizSubmitted) {
                    if (isCorrect) style = 'border-emerald-400 bg-emerald-50 text-emerald-900';
                    else if (chosen) style = 'border-rose-300 bg-rose-50 text-rose-900';
                  } else if (chosen) {
                    style = 'border-purple-600 bg-purple-50 text-purple-900 font-semibold';
                  }

                  return (
                    <button
                      key={opt}
                      type="button"
                      disabled={quizSubmitted}
                      onClick={() => setQuizAnswers((prev) => ({ ...prev, [q.id]: optIdx }))}
                      className={`flex items-center justify-between rounded-xl border px-4 py-3 text-left text-sm transition ${style}`}
                    >
                      <span>{opt}</span>
                      {quizSubmitted && isCorrect && (
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
                      )}
                      {quizSubmitted && chosen && !isCorrect && (
                        <XCircle className="h-4 w-4 shrink-0 text-rose-600" />
                      )}
                    </button>
                  );
                })}
              </div>
              {quizSubmitted && (
                <p className="mt-3 text-xs font-medium text-purple-900 bg-purple-50 rounded-lg px-3 py-2">
                  {q.explanation}
                </p>
              )}
            </div>
          ))}
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
          {quizSubmitted ? (
            <div className="flex items-center gap-4">
              <span className="inline-flex items-center gap-2 rounded-xl bg-white px-4 py-2 text-sm font-bold text-purple-900 shadow-sm">
                <Sparkles className="h-4 w-4 text-purple-600" />
                Your Score: {quizScore} / {EQUALITY_QUIZ_QUESTIONS.length}
              </span>
              <button
                type="button"
                onClick={() => {
                  setQuizAnswers({});
                  setQuizSubmitted(false);
                }}
                className="rounded-xl border border-purple-300 bg-white px-4 py-2 text-sm font-semibold text-purple-800 hover:bg-purple-50"
              >
                Retake Quiz
              </button>
            </div>
          ) : (
            <button
              type="button"
              disabled={Object.keys(quizAnswers).length < EQUALITY_QUIZ_QUESTIONS.length}
              onClick={() => setQuizSubmitted(true)}
              className="rounded-xl bg-equalpath-gradient px-6 py-2.5 text-sm font-semibold text-white disabled:cursor-not-allowed disabled:opacity-50"
            >
              Check Answers
            </button>
          )}
        </div>
      </section>

      {/* Article Reader Modal */}
      {activeArticle && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
        >
          <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl bg-white p-6 shadow-2xl sm:p-8">
            <div className="flex items-start justify-between gap-4 border-b border-slate-100 pb-4">
              <div>
                <div className="flex items-center gap-2 text-xs">
                  <span className="rounded-full bg-purple-100 px-3 py-1 font-semibold text-purple-800">
                    {activeArticle.category}
                  </span>
                  <span className="text-slate-500">
                    {activeArticle.readTimeMinutes} min read · {activeArticle.authorName}
                  </span>
                </div>
                <h2 className="mt-3 font-display text-2xl font-bold text-slate-900">
                  {activeArticle.title}
                </h2>
              </div>
              <button
                type="button"
                onClick={handleCloseArticle}
                aria-label="Close article reader"
                className="rounded-xl p-2 text-slate-500 hover:bg-slate-100"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-5 space-y-4 text-sm leading-relaxed text-slate-700 sm:text-base">
              <p className="font-medium text-purple-900">{activeArticle.summary}</p>
              {activeArticle.content.map((para, index) => (
                <p key={index}>{para}</p>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
