import { Link } from 'react-router-dom';
import { Mail, Globe, HeartHandshake, Shield } from 'lucide-react';
import { EqualPathLogo } from './EqualPathLogo';

export function Footer() {
  return (
    <footer className="border-t border-purple-100 bg-slate-950 text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <EqualPathLogo light />
            <p className="mt-4 text-sm leading-relaxed text-slate-400">
              Your Talent. Your Future. No Gender Limits. Empowering learners to explore careers
              based solely on abilities, curiosity, and ambition.
            </p>
            <p className="mt-4 inline-flex items-center gap-1.5 text-xs font-medium text-purple-300">
              <HeartHandshake className="h-4 w-4" />
              Equal Opportunities. Unlimited Possibilities.
            </p>
          </div>

          <div>
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-white">
              Explore Platform
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link to="/about" className="transition hover:text-purple-300">
                  About Us & Mission
                </Link>
              </li>
              <li>
                <Link to="/awareness" className="transition hover:text-purple-300">
                  Awareness Hub
                </Link>
              </li>
              <li>
                <Link to="/careers" className="transition hover:text-purple-300">
                  Skill-Based Career Explorer
                </Link>
              </li>
              <li>
                <Link to="/survey" className="transition hover:text-purple-300">
                  Anonymous Student Survey
                </Link>
              </li>
              <li>
                <Link to="/analytics" className="transition hover:text-purple-300">
                  Feedback Analytics
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-white">
              Privacy & Safeguards
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link
                  to="/survey#privacy"
                  className="inline-flex items-center gap-1.5 transition hover:text-purple-300"
                >
                  <Shield className="h-3.5 w-3.5 text-purple-400" />
                  Privacy Policy & Anonymity
                </Link>
              </li>
              <li>
                <Link to="/assistant" className="transition hover:text-purple-300">
                  EqualPath AI Assistant
                </Link>
              </li>
              <li>
                <Link to="/auth" className="transition hover:text-purple-300">
                  Student & Admin Portal
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-white">
              Contact & Community
            </h3>
            <p className="mt-4 text-sm text-slate-400">
              Questions from educators, student clubs, or institutions?
            </p>
            <a
              href="mailto:hello@equalpath.edu"
              className="mt-3 inline-flex items-center gap-2 text-sm font-medium text-purple-300 hover:text-white"
            >
              <Mail className="h-4 w-4" />
              hello@equalpath.edu
            </a>
            <div className="mt-5 flex items-center gap-3">
              <a
                href="#top"
                aria-label="EqualPath Community Portal"
                className="flex h-9 w-9 items-center justify-center rounded-xl bg-slate-800 text-slate-300 transition hover:bg-purple-700 hover:text-white"
              >
                <Globe className="h-4 w-4" />
              </a>
              <Link
                to="/assistant"
                aria-label="Open EqualPath AI Assistant"
                className="rounded-xl bg-slate-800 px-3 py-2 text-xs font-semibold text-purple-200 transition hover:bg-purple-700 hover:text-white"
              >
                Ask AI Mentor
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-slate-800 pt-6 text-xs text-slate-500 sm:flex-row">
          <p>© {new Date().getFullYear()} EqualPath Initiative. Your Future Has No Gender.</p>
          <p>Built with inclusive design & zero-gender-bias career matching.</p>
        </div>
      </div>
    </footer>
  );
}
