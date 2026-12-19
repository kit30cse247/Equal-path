import { Link } from 'react-router-dom';
import {
  Target,
  Eye,
  AlertTriangle,
  Sparkles,
  Scale,
  ArrowRight,
  GraduationCap,
} from 'lucide-react';

export function AboutPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="rounded-3xl bg-equalpath-soft border border-purple-100 p-8 sm:p-12">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-1 text-xs font-semibold text-purple-800 shadow-sm">
          <Sparkles className="h-3.5 w-3.5 text-purple-600" />
          About EqualPath
        </span>
        <h1 className="mt-4 font-display text-3xl font-extrabold text-slate-950 sm:text-4xl">
          Building a Future Guided by Talent, Not Stereotypes
        </h1>
        <p className="mt-4 max-w-3xl text-base leading-relaxed text-slate-700">
          EqualPath is an inclusive educational and social-impact platform created to dismantle
          gender stereotypes in education, skill development, and career guidance.
        </p>

        {/* Exact Mission Statement */}
        <div className="mt-8 rounded-2xl bg-equalpath-gradient p-6 text-white shadow-soft sm:p-8">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-purple-200">
            <Target className="h-4 w-4" />
            Our Mission
          </div>
          <p className="mt-2 font-display text-xl font-bold leading-snug sm:text-2xl">
            “To create a world where every individual can pursue their dreams without being
            limited by gender stereotypes.”
          </p>
        </div>
      </div>

      {/* Vision & Core Explanations */}
      <div className="mt-12 grid gap-8 lg:grid-cols-2">
        <div className="rounded-2xl border border-purple-100 bg-white p-7 shadow-card">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-purple-100 text-purple-800">
            <AlertTriangle className="h-5 w-5" />
          </div>
          <h2 className="mt-4 font-display text-2xl font-bold text-slate-900">
            What Are Gender Stereotypes?
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-600">
            Gender stereotypes are rigid, generalized beliefs about the traits, interests, subjects,
            and careers people “should” choose based on their gender. Examples include assuming
            engineering and leadership belong to men, while caregiving, teaching, or creative arts
            belong exclusively to women.
          </p>
          <p className="mt-3 text-sm leading-relaxed text-slate-600">
            Though often passed down casually as “helpful advice,” stereotypes shrink human
            potential before students even get the chance to discover what they love.
          </p>
        </div>

        <div className="rounded-2xl border border-blue-100 bg-white p-7 shadow-card">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-100 text-blue-800">
            <GraduationCap className="h-5 w-5" />
          </div>
          <h2 className="mt-4 font-display text-2xl font-bold text-slate-900">
            How Gender Discrimination Affects Students
          </h2>
          <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-slate-600">
            <li>
              • <strong>Subject Discouragement:</strong> Talented learners get steered away from
              computer science, nursing, physics, or design before trying them.
            </li>
            <li>
              • <strong>Confidence & Imposter Syndrome:</strong> Being underrepresented in a lab or
              classroom leads students to doubt abilities they clearly possess.
            </li>
            <li>
              • <strong>Unequal Opportunities:</strong> Bias in group roles, athletic funding, or
              mentorship limits scholarships and leadership growth.
            </li>
          </ul>
        </div>

        <div className="rounded-2xl border border-purple-100 bg-white p-7 shadow-card">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-100 text-emerald-800">
            <Scale className="h-5 w-5" />
          </div>
          <h2 className="mt-4 font-display text-2xl font-bold text-slate-900">
            Why Equal Opportunities Matter
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-600">
            When every student is evaluated on curiosity, effort, and skill rather than gender,
            society gains stronger scientists, kinder healthcare teams, fairer policymakers, and
            more innovative products. Equality isn’t zero-sum — when barriers fall, everyone wins.
          </p>
        </div>

        <div className="rounded-2xl border border-blue-100 bg-white p-7 shadow-card">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-purple-100 text-purple-800">
            <Eye className="h-5 w-5" />
          </div>
          <h2 className="mt-4 font-display text-2xl font-bold text-slate-900">
            Our Vision for Institutions
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-600">
            EqualPath envisions campuses where career counseling runs strictly on aptitude and
            passion, classrooms rotate leadership fairly, and anonymous student feedback turns
            lived experiences into measurable institutional improvements.
          </p>
        </div>
      </div>

      {/* CTA */}
      <div className="mt-12 flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-purple-200 bg-white p-8 shadow-card">
        <div>
          <h3 className="font-display text-xl font-bold text-slate-900">
            Ready to experience bias-free career discovery?
          </h3>
          <p className="mt-1 text-sm text-slate-600">
            Try our skill-based explorer or share your voice anonymously in our campus survey.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link
            to="/careers"
            className="inline-flex items-center gap-2 rounded-xl bg-equalpath-gradient px-5 py-2.5 text-sm font-semibold text-white"
          >
            Explore Careers
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            to="/survey"
            className="rounded-xl border border-purple-200 px-5 py-2.5 text-sm font-semibold text-purple-900 hover:bg-purple-50"
          >
            Take Anonymous Survey
          </Link>
        </div>
      </div>
    </div>
  );
}
