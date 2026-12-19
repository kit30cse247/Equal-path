import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { isSupabaseConfigured, supabase } from '../lib/supabase';
import { UserProfile, UserRole } from '../types';

const STORAGE_PROFILES_KEY = 'equalpath_profiles_v1';
const STORAGE_SESSION_KEY = 'equalpath_active_session_v1';

// Clearly labeled demonstration credentials for local prototype testing only.
// In live Supabase mode, create real users via Supabase Auth & assign admin role in SQL.
export const DEMO_ADMIN_EMAIL =
  (import.meta.env.VITE_DEMO_ADMIN_EMAIL as string | undefined) || 'admin@equalpath.edu';
export const DEMO_ADMIN_PASSWORD =
  (import.meta.env.VITE_DEMO_ADMIN_PASSWORD as string | undefined) || 'EqualPathAdmin!2026';

export const DEMO_STUDENT_EMAIL = 'student@equalpath.edu';
export const DEMO_STUDENT_PASSWORD = 'StudentPass!2026';

interface StoredLocalAccount {
  profile: UserProfile;
  password: string;
}

const DEFAULT_LOCAL_ACCOUNTS: StoredLocalAccount[] = [
  {
    password: DEMO_STUDENT_PASSWORD,
    profile: {
      id: 'demo-student-001',
      fullName: 'Alex Rivera (Demo Student)',
      email: DEMO_STUDENT_EMAIL,
      role: 'student',
      institution: 'EqualPath Demo University',
      educationLevel: 'Undergraduate',
      interests: ['Building Digital Tools & Apps', 'Data, Logic & Puzzles'],
      favoriteSubjects: ['Computer Science', 'Mathematics'],
      skills: ['Programming', 'Problem Solving', 'Data Analysis'],
      strengths: ['Analytical Thinking', 'Curiosity & Experimentation'],
      preferredActivities: ['Solving coding or math challenges'],
      careerGoal: 'Build inclusive technology that solves real problems',
      hasCompletedSurvey: false,
      recentlyViewedArticleIds: ['art-1', 'art-2'],
      createdAt: '2026-12-01T09:00:00Z',
    },
  },
  {
    password: DEMO_ADMIN_PASSWORD,
    profile: {
      id: 'demo-admin-001',
      fullName: 'EqualPath Administrator',
      email: DEMO_ADMIN_EMAIL,
      role: 'admin',
      institution: 'EqualPath Platform Governance',
      educationLevel: 'Staff / Administrator',
      interests: [],
      favoriteSubjects: [],
      skills: ['Leadership', 'Strategic Thinking'],
      strengths: ['Clear Communication'],
      preferredActivities: [],
      careerGoal: 'Promote safe, bias-free educational opportunities',
      hasCompletedSurvey: true,
      recentlyViewedArticleIds: [],
      createdAt: '2026-11-15T09:00:00Z',
    },
  },
];

function getLocalAccounts(): StoredLocalAccount[] {
  try {
    const raw = localStorage.getItem(STORAGE_PROFILES_KEY);
    if (!raw) {
      localStorage.setItem(STORAGE_PROFILES_KEY, JSON.stringify(DEFAULT_LOCAL_ACCOUNTS));
      return DEFAULT_LOCAL_ACCOUNTS;
    }
    const parsed = JSON.parse(raw) as StoredLocalAccount[];
    return parsed.length > 0 ? parsed : DEFAULT_LOCAL_ACCOUNTS;
  } catch {
    return DEFAULT_LOCAL_ACCOUNTS;
  }
}

function saveLocalAccounts(accounts: StoredLocalAccount[]) {
  try {
    localStorage.setItem(STORAGE_PROFILES_KEY, JSON.stringify(accounts));
  } catch {
    // ignore storage errors
  }
}

interface RegisterInput {
  fullName: string;
  email: string;
  password: string;
  institution: string;
  educationLevel: string;
}

interface LoginInput {
  email: string;
  password: string;
  expectedRole?: UserRole;
}

interface AuthContextValue {
  user: UserProfile | null;
  loading: boolean;
  isSupabaseMode: boolean;
  registerStudent: (input: RegisterInput) => Promise<UserProfile>;
  login: (input: LoginInput) => Promise<UserProfile>;
  logout: () => Promise<void>;
  updateProfile: (patch: Partial<UserProfile>) => Promise<void>;
  recordViewedArticle: (articleId: string) => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

function mapDbProfile(row: Record<string, unknown>): UserProfile {
  return {
    id: String(row.id),
    fullName: String(row.full_name ?? 'Student'),
    email: String(row.email ?? ''),
    role: (row.role === 'admin' ? 'admin' : 'student') as UserRole,
    institution: String(row.institution ?? ''),
    educationLevel: String(row.education_level ?? 'Undergraduate'),
    interests: (row.interests as string[]) ?? [],
    favoriteSubjects: (row.favorite_subjects as string[]) ?? [],
    skills: (row.skills as string[]) ?? [],
    strengths: (row.strengths as string[]) ?? [],
    preferredActivities: (row.preferred_activities as string[]) ?? [],
    careerGoal: String(row.career_goal ?? ''),
    hasCompletedSurvey: Boolean(row.has_completed_survey),
    recentlyViewedArticleIds: (row.recently_viewed_articles as string[]) ?? [],
    createdAt: String(row.created_at ?? new Date().toISOString()),
  };
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);

  const loadSupabaseProfile = useCallback(async (userId: string) => {
    if (!supabase) return null;
    const { data, error } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', userId)
      .maybeSingle();
    if (!error && data) {
      return mapDbProfile(data);
    }
    return null;
  }, []);

  useEffect(() => {
    let active = true;

    async function init() {
      if (isSupabaseConfigured && supabase) {
        const { data } = await supabase.auth.getSession();
        if (data.session?.user && active) {
          const profile = await loadSupabaseProfile(data.session.user.id);
          if (active) setUser(profile);
        }
        if (active) setLoading(false);
        return;
      }

      const activeId = localStorage.getItem(STORAGE_SESSION_KEY);
      if (activeId) {
        const found = getLocalAccounts().find((acc) => acc.profile.id === activeId);
        if (found && active) {
          setUser(found.profile);
        }
      }
      if (active) setLoading(false);
    }

    init();

    if (isSupabaseConfigured && supabase) {
      const { data: sub } = supabase.auth.onAuthStateChange(async (_event, session) => {
        if (session?.user) {
          const profile = await loadSupabaseProfile(session.user.id);
          setUser(profile);
        } else {
          setUser(null);
        }
      });
      return () => {
        active = false;
        sub.subscription.unsubscribe();
      };
    }

    return () => {
      active = false;
    };
  }, [loadSupabaseProfile]);

  const registerStudent = async (input: RegisterInput): Promise<UserProfile> => {
    const emailClean = input.email.trim().toLowerCase();
    const nameClean = input.fullName.trim();

    if (nameClean.length < 2) {
      throw new Error('Please enter your full name (at least 2 characters).');
    }
    if (!emailClean.includes('@')) {
      throw new Error('Please enter a valid email address.');
    }
    if (input.password.length < 8) {
      throw new Error('Password must be at least 8 characters long.');
    }

    if (isSupabaseConfigured && supabase) {
      const { data, error } = await supabase.auth.signUp({
        email: emailClean,
        password: input.password,
        options: {
          data: {
            full_name: nameClean,
            role: 'student',
          },
        },
      });
      if (error) throw new Error(error.message);
      if (!data.user) {
        throw new Error('Registration pending email verification. Please check your inbox.');
      }
      await supabase
        .from('profiles')
        .update({
          full_name: nameClean,
          institution: input.institution.trim(),
          education_level: input.educationLevel,
        })
        .eq('id', data.user.id);

      const profile = await loadSupabaseProfile(data.user.id);
      if (!profile) {
        throw new Error('Account created! Please check your email to confirm and log in.');
      }
      setUser(profile);
      return profile;
    }

    const accounts = getLocalAccounts();
    if (accounts.some((acc) => acc.profile.email.toLowerCase() === emailClean)) {
      throw new Error('An account with this email already exists. Please log in instead.');
    }

    const newProfile: UserProfile = {
      id: `student-${Date.now()}`,
      fullName: nameClean,
      email: emailClean,
      role: 'student',
      institution: input.institution.trim(),
      educationLevel: input.educationLevel,
      interests: [],
      favoriteSubjects: [],
      skills: [],
      strengths: [],
      preferredActivities: [],
      careerGoal: '',
      hasCompletedSurvey: false,
      recentlyViewedArticleIds: [],
      createdAt: new Date().toISOString(),
    };

    saveLocalAccounts([...accounts, { password: input.password, profile: newProfile }]);
    localStorage.setItem(STORAGE_SESSION_KEY, newProfile.id);
    setUser(newProfile);
    return newProfile;
  };

  const login = async (input: LoginInput): Promise<UserProfile> => {
    const emailClean = input.email.trim().toLowerCase();

    if (isSupabaseConfigured && supabase) {
      const { data, error } = await supabase.auth.signInWithPassword({
        email: emailClean,
        password: input.password,
      });
      if (error) throw new Error(error.message);
      const profile = data.user ? await loadSupabaseProfile(data.user.id) : null;
      if (!profile) throw new Error('Unable to load user profile.');
      if (input.expectedRole && profile.role !== input.expectedRole) {
        await supabase.auth.signOut();
        throw new Error(
          input.expectedRole === 'admin'
            ? 'Access denied: this account does not have administrator privileges.'
            : 'Please use the Admin Login tab for administrator accounts.',
        );
      }
      setUser(profile);
      return profile;
    }

    const accounts = getLocalAccounts();
    const match = accounts.find(
      (acc) => acc.profile.email.toLowerCase() === emailClean && acc.password === input.password,
    );

    if (!match) {
      throw new Error('Invalid email or password. Check the demo credentials or register a new account.');
    }

    if (input.expectedRole && match.profile.role !== input.expectedRole) {
      throw new Error(
        input.expectedRole === 'admin'
          ? 'Access denied: student accounts cannot access the Admin Portal.'
          : 'This is an administrator account. Please switch to the Admin Login tab.',
      );
    }

    localStorage.setItem(STORAGE_SESSION_KEY, match.profile.id);
    setUser(match.profile);
    return match.profile;
  };

  const logout = async () => {
    if (isSupabaseConfigured && supabase) {
      await supabase.auth.signOut();
    }
    localStorage.removeItem(STORAGE_SESSION_KEY);
    setUser(null);
  };

  const updateProfile = async (patch: Partial<UserProfile>) => {
    if (!user) return;
    const updated: UserProfile = { ...user, ...patch };

    if (isSupabaseConfigured && supabase) {
      const { error } = await supabase
        .from('profiles')
        .update({
          full_name: updated.fullName,
          institution: updated.institution,
          education_level: updated.educationLevel,
          interests: updated.interests,
          favorite_subjects: updated.favoriteSubjects,
          skills: updated.skills,
          strengths: updated.strengths,
          preferred_activities: updated.preferredActivities,
          career_goal: updated.careerGoal,
          has_completed_survey: updated.hasCompletedSurvey,
          recently_viewed_articles: updated.recentlyViewedArticleIds,
          updated_at: new Date().toISOString(),
        })
        .eq('id', user.id);
      if (error) throw new Error(error.message);
      setUser(updated);
      return;
    }

    const accounts = getLocalAccounts();
    saveLocalAccounts(
      accounts.map((acc) =>
        acc.profile.id === user.id ? { ...acc, profile: updated } : acc,
      ),
    );
    setUser(updated);
  };

  const recordViewedArticle = async (articleId: string) => {
    if (!user) return;
    const nextIds = [
      articleId,
      ...user.recentlyViewedArticleIds.filter((id) => id !== articleId),
    ].slice(0, 6);
    await updateProfile({ recentlyViewedArticleIds: nextIds });
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        isSupabaseMode: isSupabaseConfigured,
        registerStudent,
        login,
        logout,
        updateProfile,
        recordViewedArticle,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used inside AuthProvider');
  }
  return ctx;
}
