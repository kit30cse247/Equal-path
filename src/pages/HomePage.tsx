import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Compass,
  MessageSquareHeart,
  Sparkles,
  BookOpen,
  ShieldCheck,
  Quote,
  BarChart3,
  Bot,
} from 'lucide-react';
import {
  FICTIONAL_TESTIMONIALS,
  ILLUSTRATIVE_HOME_STATS,
} from '../data/awarenessData';
import { CAREERS_CATALOG } from '../data/careersData';
import { fetchArticles } from '../services/dataService';
import { AwarenessArticle } from '../types';

export function HomePage() {
  const [featuredArticles, setFeaturedArticles] = useState<AwarenessArticle[]>([]);

  useEffect(() => {
    fetchArticles().then((articles) => {
      setFeaturedArticles(articles.filter((a) => a.featured).slice(0, 3));
    });
  }, []);

  return (
    <div id="top">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-equalpath-soft border-b border-purple-100">
        <div className="pointer-events-none absolute -top-24 right-0 h-96 w-96 rounded-full bg-purple-300/25 blur-3xl" />
        <div className="pointer-events-none absolute bottom-0 -left-24 h-80 w-80 rounded-full bg-blue-300/25 blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 sm:py-24 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-2 rounded-full border border-purple-200 bg-white/90 px-4 py-1.5 text-xs font-semibold text-purple-800 shadow-sm">
              <Sparkles className="h-3.5 w-3.5 text-purple-600" />
              Your Talent. Your Future. No Gender Limits.
            </span>

            <h1 className="mt-6 font-display text-4xl font-extrabold tracking-tight text-slate-950 sm:text-5xl lg:text-6xl">
              Your Dreams Have <span className="text-equalpath-gradient">No Gender.</span>
            </h1>

            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-600">
              EqualPath empowers students to choose subjects, careers, and leadership paths based
              on curiosity, skills, and ambition — never outdated gender expectations.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                to="/careers"
                className="inline-flex items-center gap-2 rounded-2xl bg-equalpath-gradient px-6 py-3.5 text-base font-semibold text-white shadow-soft transition hover:opacity-95"
              >
                <Compass className="h-5 w-5" />
                Explore Your Future
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/survey"
                className="inline-flex items-center gap-2 rounded-2xl border border-purple-200 bg-white px-6 py-3.5 text-base font-semibold text-purple-900 shadow-sm transition hover:border-purple-300 hover:bg-purple-50"
              >
                <MessageSquareHeart className="h-5 w-5 text-purple-700" />
                Share Your Voice
              </Link>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-6 text-xs font-medium text-slate-600">
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="h-4 w-4 text-emerald-600" />
                100% Anonymous Student Survey
              </span>
              <span className="inline-flex items-center gap-1.5">
                <BarChart3 className="h-4 w-4 text-blue-600" />
                Live Analytics & AI Insights
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Bot className="h-4 w-4 text-purple-600" />
                Unbiased Career Mentor
              </span>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-3xl border border-purple-200/80 bg-white/95 p-7 shadow-soft backdrop-blur">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-purple-700">
                  How EqualPath Works
                </span>
                <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
                  Skill-First Engine
                </span>
              </div>

              <div className="mt-6 space-y-4">
                {[
                  {
                    step: '01',
                    title: 'Map Your Skills & Interests',
                    desc: 'Share favorite subjects, strengths, and activities — zero gender inputs ever asked.',
                  },
                  {
                    step: '02',
                    title: 'Discover Roadmaps & Courses',
                    desc: 'Explore 8 career categories with concrete learning steps and certifications.',
                  },
                  {
                    step: '03',
                    title: 'Speak Up Safely & Anonymously',
                    desc: 'Submit bias experiences anonymously to drive real institutional change.',
                  },
                ].map((item) => (
                  <div
                    key={item.step}
                    className="flex gap-4 rounded-2xl border border-slate-100 bg-slate-50/80 p-4"
                  >
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-purple-100 font-display text-sm font-bold text-purple-800">
                      {item.step}
                    </span>
                    <div>
                      <h2 className="font-display text-sm font-bold text-slate-900">
                        {item.title}
                      </h2>
                      <p className="mt-1 text-xs leading-relaxed text-slate-600">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Statistics Section (Illustrative Sample Data) */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-purple-700">
              Platform Impact & Context
            </span>
            <h2 className="mt-2 font-display text-3xl font-bold text-slate-900">
              Why Equal Opportunities Matter
            </h2>
          </div>
          <span className="inline-flex w-fit items-center rounded-full border border-amber-200 bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-800">
            Note: Statistics include clearly labelled illustrative sample data
          </span>
        </div>

        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {ILLUSTRATIVE_HOME_STATS.map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl border border-purple-100 bg-white p-6 shadow-card"
            >
              <p className="font-display text-3xl font-extrabold text-equalpath-gradient">
                {stat.value}
              </p>
              <h3 className="mt-2 text-sm font-bold text-slate-900">{stat.label}</h3>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-600">{stat.detail}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Career Exploration Preview */}
      <section className="bg-slate-900 py-16 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-purple-300">
                Career Exploration Preview
              </span>
              <h2 className="mt-2 font-display text-3xl font-bold">
                Matched by Talent, Never Stereotypes
              </h2>
              <p className="mt-2 max-w-2xl text-sm text-slate-300">
                "Your abilities define your opportunities, not your gender." Explore paths across
                all 8 disciplines with tailored roadmaps.
              </p>
            </div>
            <Link
              to="/careers"
              className="inline-flex w-fit items-center gap-2 rounded-xl bg-white px-5 py-2.5 text-sm font-semibold text-purple-900 transition hover:bg-purple-50"
            >
              Launch Career Explorer
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {CAREERS_CATALOG.slice(0, 3).map((career) => (
              <div
                key={career.id}
                className="flex flex-col justify-between rounded-2xl border border-slate-800 bg-slate-800/70 p-6"
              >
                <div>
                  <span className="inline-block rounded-full bg-purple-950/90 px-3 py-1 text-xs font-semibold text-purple-200 border border-purple-700/50">
                    {career.category}
                  </span>
                  <h3 className="mt-4 font-display text-lg font-bold text-white">
                    {career.title}
                  </h3>
                  <p className="mt-2 text-sm text-slate-300">{career.shortDescription}</p>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {career.requiredSkills.slice(0, 3).map((s) => (
                      <span
                        key={s}
                        className="rounded-lg bg-slate-700/80 px-2.5 py-1 text-xs text-slate-200"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
                <Link
                  to="/careers"
                  className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-purple-300 hover:text-white"
                >
                  See skills & roadmap
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Awareness Articles */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-purple-700">
              Awareness Hub
            </span>
            <h2 className="mt-2 font-display text-3xl font-bold text-slate-900">
              Featured Equality Insights
            </h2>
          </div>
          <Link
            to="/awareness"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-purple-700 hover:text-purple-900"
          >
            Browse all articles & Myth vs. Fact
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {featuredArticles.map((article) => (
            <article
              key={article.id}
              className="flex flex-col justify-between rounded-2xl border border-purple-100 bg-white p-6 shadow-card transition hover:-translate-y-0.5 hover:shadow-soft"
            >
              <div>
                <div className="flex items-center justify-between text-xs">
                  <span className="rounded-full bg-blue-50 px-3 py-1 font-semibold text-blue-800">
                    {article.category}
                  </span>
                  <span className="text-slate-500">{article.readTimeMinutes} min read</span>
                </div>
                <h3 className="mt-4 font-display text-lg font-bold text-slate-900">
                  {article.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{article.summary}</p>
              </div>
              <Link
                to={`/awareness?article=${article.slug}`}
                className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-purple-700 hover:text-purple-900"
              >
                <BookOpen className="h-4 w-4" />
                Read Article
              </Link>
            </article>
          ))}
        </div>
      </section>

      {/* Fictional Sample Testimonials */}
      <section className="border-t border-purple-100 bg-equalpath-soft py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <span className="inline-flex rounded-full border border-purple-200 bg-white px-3 py-1 text-xs font-semibold text-purple-800">
              Fictional Sample Student Stories (Illustrative Demo)
            </span>
            <h2 className="mt-3 font-display text-3xl font-bold text-slate-900">
              Confidence Without Labels
            </h2>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {FICTIONAL_TESTIMONIALS.map((item) => (
              <div
                key={item.id}
                className="rounded-2xl border border-purple-100 bg-white p-6 shadow-card"
              >
                <Quote className="h-7 w-7 text-purple-300" />
                <p className="mt-3 text-sm leading-relaxed text-slate-700">“{item.quote}”</p>
                <div className="mt-5 border-t border-slate-100 pt-4">
                  <p className="text-sm font-bold text-slate-900">{item.name}</p>
                  <p className="text-xs text-purple-700">{item.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Central Message Banner */}
      <section className="bg-equalpath-gradient py-12 text-center text-white">
        <div className="mx-auto max-w-4xl px-4">
          <p className="font-display text-2xl font-extrabold tracking-tight sm:text-3xl">
            “Equal Opportunities. Unlimited Possibilities. Your Future Has No Gender.”
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-4">
            <Link
              to="/careers"
              className="rounded-xl bg-white px-5 py-2.5 text-sm font-bold text-purple-900 hover:bg-purple-50"
            >
              Find Your Skill Match
            </Link>
            <Link
              to="/auth?mode=register"
              className="rounded-xl border border-white/40 bg-white/10 px-5 py-2.5 text-sm font-bold text-white hover:bg-white/20"
            >
              Create Free Student Account
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
