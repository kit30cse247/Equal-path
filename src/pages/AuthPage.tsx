import React, { useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import {
  UserCheck,
  UserPlus,
  ShieldCheck,
  Loader2,
  AlertCircle,
  KeyRound,
} from 'lucide-react';
import {
  DEMO_ADMIN_EMAIL,
  DEMO_ADMIN_PASSWORD,
  DEMO_STUDENT_EMAIL,
  DEMO_STUDENT_PASSWORD,
  useAuth,
} from '../context/AuthContext';
import { useToast } from '../context/ToastContext';

type AuthTab = 'student-login' | 'register' | 'admin-login';

export function AuthPage() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { user, login, registerStudent, isSupabaseMode } = useAuth();
  const { showToast } = useToast();

  const initialTab: AuthTab =
    searchParams.get('mode') === 'register'
      ? 'register'
      : searchParams.get('tab') === 'admin'
        ? 'admin-login'
        : 'student-login';

  const [tab, setTab] = useState<AuthTab>(initialTab);
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [institution, setInstitution] = useState('');
  const [educationLevel, setEducationLevel] = useState('Undergraduate');

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    if (user) {
      navigate(user.role === 'admin' ? '/admin' : '/dashboard', { replace: true });
    }
  }, [user, navigate]);

  const handleTabSwitch = (next: AuthTab) => {
    setTab(next);
    setErrorMsg('');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setSubmitting(true);

    try {
      if (tab === 'register') {
        await registerStudent({
          fullName,
          email,
          password,
          institution,
          educationLevel,
        });
        showToast('Welcome to EqualPath! Your student account is ready.', 'success');
        navigate('/dashboard');
      } else if (tab === 'admin-login') {
        await login({ email, password, expectedRole: 'admin' });
        showToast('Signed in to EqualPath Administrator Portal.', 'success');
        navigate('/admin');
      } else {
        await login({ email, password, expectedRole: 'student' });
        showToast('Welcome back to your EqualPath dashboard!', 'success');
        navigate('/dashboard');
      }
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Authentication failed.';
      setErrorMsg(msg);
    } finally {
      setSubmitting(false);
    }
  };

  const fillDemoStudent = () => {
    setTab('student-login');
    setEmail(DEMO_STUDENT_EMAIL);
    setPassword(DEMO_STUDENT_PASSWORD);
    setErrorMsg('');
  };

  const fillDemoAdmin = () => {
    setTab('admin-login');
    setEmail(DEMO_ADMIN_EMAIL);
    setPassword(DEMO_ADMIN_PASSWORD);
    setErrorMsg('');
  };

  return (
    <div className="mx-auto max-w-2xl px-4 py-12 sm:px-6">
      <div className="rounded-3xl border border-purple-100 bg-white p-6 shadow-soft sm:p-10">
        <div className="text-center">
          <h1 className="font-display text-3xl font-extrabold text-slate-950">
            EqualPath Account Portal
          </h1>
          <p className="mt-2 text-sm text-slate-600">
            Save career roadmaps, track your skill growth, or manage campus resources.
          </p>
        </div>

        {/* Role / Mode Tabs */}
        <div className="mt-7 grid grid-cols-3 gap-2 rounded-2xl bg-purple-50 p-1.5">
          <button
            type="button"
            onClick={() => handleTabSwitch('student-login')}
            className={`inline-flex items-center justify-center gap-1.5 rounded-xl px-3 py-2.5 text-xs font-bold transition sm:text-sm ${
              tab === 'student-login'
                ? 'bg-white text-purple-900 shadow-sm'
                : 'text-slate-600 hover:text-purple-800'
            }`}
          >
            <UserCheck className="h-4 w-4" />
            Student Login
          </button>
          <button
            type="button"
            onClick={() => handleTabSwitch('register')}
            className={`inline-flex items-center justify-center gap-1.5 rounded-xl px-3 py-2.5 text-xs font-bold transition sm:text-sm ${
              tab === 'register'
                ? 'bg-white text-purple-900 shadow-sm'
                : 'text-slate-600 hover:text-purple-800'
            }`}
          >
            <UserPlus className="h-4 w-4" />
            Register
          </button>
          <button
            type="button"
            onClick={() => handleTabSwitch('admin-login')}
            className={`inline-flex items-center justify-center gap-1.5 rounded-xl px-3 py-2.5 text-xs font-bold transition sm:text-sm ${
              tab === 'admin-login'
                ? 'bg-white text-purple-900 shadow-sm'
                : 'text-slate-600 hover:text-purple-800'
            }`}
          >
            <ShieldCheck className="h-4 w-4" />
            Admin Login
          </button>
        </div>

        {errorMsg && (
          <div
            role="alert"
            className="mt-5 flex items-center gap-2.5 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm font-medium text-rose-800"
          >
            <AlertCircle className="h-5 w-5 shrink-0" />
            {errorMsg}
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          {tab === 'register' && (
            <>
              <div>
                <label htmlFor="auth-name" className="block text-xs font-bold text-slate-700">
                  Full Name *
                </label>
                <input
                  id="auth-name"
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Enter your name"
                  className="mt-1.5 w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm focus:border-purple-500 focus:outline-none"
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="auth-inst" className="block text-xs font-bold text-slate-700">
                    School / University
                  </label>
                  <input
                    id="auth-inst"
                    type="text"
                    value={institution}
                    onChange={(e) => setInstitution(e.target.value)}
                    placeholder="Optional"
                    className="mt-1.5 w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm focus:border-purple-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="auth-level" className="block text-xs font-bold text-slate-700">
                    Education Level
                  </label>
                  <select
                    id="auth-level"
                    value={educationLevel}
                    onChange={(e) => setEducationLevel(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm focus:border-purple-500 focus:outline-none"
                  >
                    <option value="High School">High School</option>
                    <option value="Undergraduate">Undergraduate</option>
                    <option value="Postgraduate">Postgraduate</option>
                    <option value="Vocational / Self-Taught">Vocational / Self-Taught</option>
                  </select>
                </div>
              </div>
            </>
          )}

          <div>
            <label htmlFor="auth-email" className="block text-xs font-bold text-slate-700">
              Email Address *
            </label>
            <input
              id="auth-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder={tab === 'admin-login' ? 'admin@equalpath.edu' : 'you@university.edu'}
              className="mt-1.5 w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm focus:border-purple-500 focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor="auth-password" className="block text-xs font-bold text-slate-700">
              Password *
            </label>
            <input
              id="auth-password"
              type="password"
              required
              minLength={8}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Minimum 8 characters"
              className="mt-1.5 w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm focus:border-purple-500 focus:outline-none"
            />
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-equalpath-gradient px-6 py-3 text-sm font-semibold text-white shadow-soft transition hover:opacity-95 disabled:opacity-60"
          >
            {submitting && <Loader2 className="h-4 w-4 animate-spin" />}
            {tab === 'register'
              ? 'Create Student Account'
              : tab === 'admin-login'
                ? 'Sign In as Administrator'
                : 'Sign In to Student Dashboard'}
          </button>
        </form>

        {/* Clearly Documented Demo Credentials Panel */}
        <div className="mt-8 rounded-2xl border border-blue-200 bg-blue-50/70 p-5">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-blue-900">
            <KeyRound className="h-4 w-4" />
            Prototype Demo Credentials ({isSupabaseMode ? 'Supabase Connected' : 'Local Demo Mode'})
          </div>
          <p className="mt-1 text-xs text-slate-600">
            For hackathon or project presentation testing, use the demo accounts below (never use
            demo credentials in production):
          </p>
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            <div className="rounded-xl bg-white p-3 text-xs border border-blue-100">
              <p className="font-bold text-slate-900">Demo Student</p>
              <p className="mt-0.5 text-slate-600">Email: {DEMO_STUDENT_EMAIL}</p>
              <p className="text-slate-600">Pass: {DEMO_STUDENT_PASSWORD}</p>
              <button
                type="button"
                onClick={fillDemoStudent}
                className="mt-2 font-semibold text-purple-700 hover:underline"
              >
                Auto-fill Student Login
              </button>
            </div>
            <div className="rounded-xl bg-white p-3 text-xs border border-blue-100">
              <p className="font-bold text-slate-900">Demo Administrator</p>
              <p className="mt-0.5 text-slate-600">Email: {DEMO_ADMIN_EMAIL}</p>
              <p className="text-slate-600">Pass: {DEMO_ADMIN_PASSWORD}</p>
              <button
                type="button"
                onClick={fillDemoAdmin}
                className="mt-2 font-semibold text-purple-700 hover:underline"
              >
                Auto-fill Admin Login
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
