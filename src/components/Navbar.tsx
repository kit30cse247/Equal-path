import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import {
  Menu,
  X,
  LogOut,
  LayoutDashboard,
  ShieldCheck,
  Sparkles,
  UserCircle2,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { EqualPathLogo } from './EqualPathLogo';

const NAV_ITEMS = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/awareness', label: 'Awareness Hub' },
  { to: '/careers', label: 'Career Explorer' },
  { to: '/survey', label: 'Survey' },
  { to: '/analytics', label: 'Analytics' },
  { to: '/assistant', label: 'AI Assistant' },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { user, logout, isSupabaseMode } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    showToast('You have been signed out safely.', 'info');
    setMobileOpen(false);
    navigate('/');
  };

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    `rounded-xl px-3 py-2 text-sm font-medium transition ${
      isActive
        ? 'bg-purple-100 text-purple-900 font-semibold'
        : 'text-slate-600 hover:bg-purple-50 hover:text-purple-800'
    }`;

  return (
    <header className="sticky top-0 z-40 border-b border-purple-100/80 bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <Link to="/" className="focus:outline-none" onClick={() => setMobileOpen(false)}>
          <EqualPathLogo />
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Main navigation">
          {NAV_ITEMS.map((item) => (
            <NavLink key={item.to} to={item.to} className={navLinkClass} end={item.to === '/'}>
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden items-center gap-2.5 lg:flex">
          <span
            title={
              isSupabaseMode
                ? 'Connected to live Supabase backend'
                : 'Running in local prototype mode with browser persistence'
            }
            className={`hidden xl:inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium ${
              isSupabaseMode
                ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                : 'bg-purple-50 text-purple-700 border border-purple-200'
            }`}
          >
            <Sparkles className="h-3 w-3" />
            {isSupabaseMode ? 'Supabase Live' : 'Demo Mode'}
          </span>

          {user ? (
            <>
              <Link
                to={user.role === 'admin' ? '/admin' : '/dashboard'}
                className="inline-flex items-center gap-2 rounded-xl bg-purple-50 px-3.5 py-2 text-sm font-semibold text-purple-900 transition hover:bg-purple-100"
              >
                {user.role === 'admin' ? (
                  <ShieldCheck className="h-4 w-4 text-purple-700" />
                ) : (
                  <LayoutDashboard className="h-4 w-4 text-purple-700" />
                )}
                {user.role === 'admin' ? 'Admin Portal' : 'Dashboard'}
              </Link>
              <button
                type="button"
                onClick={handleLogout}
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 px-3 py-2 text-sm font-medium text-slate-600 transition hover:border-rose-200 hover:bg-rose-50 hover:text-rose-700"
              >
                <LogOut className="h-4 w-4" />
                Logout
              </button>
            </>
          ) : (
            <>
              <Link
                to="/auth"
                className="inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-sm font-semibold text-purple-800 transition hover:bg-purple-50"
              >
                <UserCircle2 className="h-4 w-4" />
                Login
              </Link>
              <Link
                to="/auth?mode=register"
                className="rounded-xl bg-equalpath-gradient px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:opacity-95"
              >
                Get Started
              </Link>
            </>
          )}
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((o) => !o)}
          className="inline-flex items-center justify-center rounded-xl p-2 text-slate-700 hover:bg-purple-50 lg:hidden"
          aria-label="Toggle navigation menu"
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="border-t border-purple-100 bg-white px-4 pb-5 pt-3 lg:hidden">
          <div className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                onClick={() => setMobileOpen(false)}
                className={navLinkClass}
              >
                {item.label}
              </NavLink>
            ))}
          </div>
          <div className="mt-4 flex flex-col gap-2 border-t border-slate-100 pt-4">
            {user ? (
              <>
                <Link
                  to={user.role === 'admin' ? '/admin' : '/dashboard'}
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-purple-100 px-4 py-2.5 text-sm font-semibold text-purple-900"
                >
                  {user.role === 'admin' ? (
                    <ShieldCheck className="h-4 w-4" />
                  ) : (
                    <LayoutDashboard className="h-4 w-4" />
                  )}
                  {user.role === 'admin' ? 'Admin Portal' : 'Student Dashboard'}
                </Link>
                <button
                  type="button"
                  onClick={handleLogout}
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-medium text-slate-700"
                >
                  <LogOut className="h-4 w-4" />
                  Logout ({user.fullName})
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/auth"
                  onClick={() => setMobileOpen(false)}
                  className="rounded-xl border border-purple-200 px-4 py-2.5 text-center text-sm font-semibold text-purple-800"
                >
                  Student / Admin Login
                </Link>
                <Link
                  to="/auth?mode=register"
                  onClick={() => setMobileOpen(false)}
                  className="rounded-xl bg-equalpath-gradient px-4 py-2.5 text-center text-sm font-semibold text-white"
                >
                  Create Student Account
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
