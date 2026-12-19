import { AWARENESS_ARTICLES } from '../data/awarenessData';
import { CAREERS_CATALOG } from '../data/careersData';
import { DEMO_SURVEY_RESPONSES } from '../data/surveyData';
import { isSupabaseConfigured, supabase } from '../lib/supabase';
import {
  AwarenessArticle,
  AwarenessCategory,
  Career,
  SavedCareerRecord,
  SurveyResponse,
  UserProfile,
} from '../types';
import { generateSimulatedAIReply } from '../utils/aiAssistantEngine';

const KEYS = {
  ARTICLES: 'equalpath_articles_v1',
  SURVEYS: 'equalpath_survey_responses_v1',
  SAVED_CAREERS: 'equalpath_saved_careers_v1',
  PROFILES: 'equalpath_profiles_v1',
};

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function writeStorage<T>(key: string, value: T): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // ignore storage quota errors gracefully
  }
}

// CAREERS
export async function fetchCareers(): Promise<Career[]> {
  if (isSupabaseConfigured && supabase) {
    const { data, error } = await supabase
      .from('careers')
      .select('*')
      .eq('is_published', true)
      .order('title');
    if (!error && data && data.length > 0) {
      return data.map((row) => ({
        id: row.id,
        slug: row.slug,
        title: row.title,
        category: row.category,
        shortDescription: row.short_description,
        overview: row.overview,
        requiredSkills: row.required_skills ?? [],
        relevantSubjects: row.relevant_subjects ?? [],
        interests: row.interests ?? [],
        strengths: row.strengths ?? [],
        preferredActivities: row.preferred_activities ?? [],
        learningRoadmap: row.learning_roadmap ?? [],
        suggestedCourses: row.suggested_courses ?? [],
        growthOutlook: row.growth_outlook ?? 'Growing Demand',
      }));
    }
  }
  return CAREERS_CATALOG;
}

// AWARENESS ARTICLES
export async function fetchArticles(includeUnpublished = false): Promise<AwarenessArticle[]> {
  if (isSupabaseConfigured && supabase) {
    let query = supabase
      .from('awareness_articles')
      .select('*')
      .order('created_at', { ascending: false });
    if (!includeUnpublished) {
      query = query.eq('is_published', true);
    }
    const { data, error } = await query;
    if (!error && data && data.length > 0) {
      return data.map((row) => ({
        id: row.id,
        slug: row.slug,
        title: row.title,
        category: row.category,
        articleType: row.article_type,
        summary: row.summary,
        content: typeof row.content === 'string' ? row.content.split('\n\n') : row.content ?? [],
        authorName: row.author_name,
        readTimeMinutes: row.read_time_minutes,
        featured: row.featured,
        isPublished: row.is_published,
        createdAt: row.created_at,
      }));
    }
  }

  const stored = readStorage<AwarenessArticle[]>(KEYS.ARTICLES, AWARENESS_ARTICLES);
  if (stored.length === 0) {
    writeStorage(KEYS.ARTICLES, AWARENESS_ARTICLES);
    return AWARENESS_ARTICLES;
  }
  return includeUnpublished ? stored : stored.filter((a) => a.isPublished);
}

export async function saveArticleAdmin(
  article: Omit<AwarenessArticle, 'id' | 'slug' | 'createdAt'> & { id?: string },
): Promise<AwarenessArticle> {
  const slug = article.title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');

  if (isSupabaseConfigured && supabase) {
    const payload = {
      title: article.title,
      slug,
      category: article.category,
      article_type: article.articleType,
      summary: article.summary,
      content: article.content.join('\n\n'),
      author_name: article.authorName,
      read_time_minutes: article.readTimeMinutes,
      featured: article.featured,
      is_published: article.isPublished,
      updated_at: new Date().toISOString(),
    };

    if (article.id) {
      const { data, error } = await supabase
        .from('awareness_articles')
        .update(payload)
        .eq('id', article.id)
        .select()
        .single();
      if (error) throw new Error(error.message);
      return {
        ...article,
        id: data.id,
        slug: data.slug,
        createdAt: data.created_at,
      };
    } else {
      const { data, error } = await supabase
        .from('awareness_articles')
        .insert(payload)
        .select()
        .single();
      if (error) throw new Error(error.message);
      return {
        ...article,
        id: data.id,
        slug: data.slug,
        createdAt: data.created_at,
      };
    }
  }

  const current = readStorage<AwarenessArticle[]>(KEYS.ARTICLES, AWARENESS_ARTICLES);
  if (article.id) {
    const updated = current.map((a) =>
      a.id === article.id ? { ...a, ...article, slug } : a,
    );
    writeStorage(KEYS.ARTICLES, updated);
    return updated.find((a) => a.id === article.id)!;
  }

  const created: AwarenessArticle = {
    ...article,
    id: `art-${Date.now()}`,
    slug,
    createdAt: new Date().toISOString(),
  };
  writeStorage(KEYS.ARTICLES, [created, ...current]);
  return created;
}

export async function deleteArticleAdmin(articleId: string): Promise<void> {
  if (isSupabaseConfigured && supabase) {
    const { error } = await supabase.from('awareness_articles').delete().eq('id', articleId);
    if (error) throw new Error(error.message);
    return;
  }
  const current = readStorage<AwarenessArticle[]>(KEYS.ARTICLES, AWARENESS_ARTICLES);
  writeStorage(
    KEYS.ARTICLES,
    current.filter((a) => a.id !== articleId),
  );
}

// ANONYMOUS SURVEY RESPONSES
export async function fetchSurveyResponses(includeAllForAdmin = false): Promise<{
  responses: SurveyResponse[];
  hasLiveSubmissions: boolean;
}> {
  if (isSupabaseConfigured && supabase) {
    let query = supabase
      .from('survey_responses')
      .select('*')
      .order('submitted_at', { ascending: false });
    if (!includeAllForAdmin) {
      query = query.eq('moderation_status', 'approved');
    }
    const { data, error } = await query;
    if (!error && data && data.length > 0) {
      const live: SurveyResponse[] = data.map((row) => ({
        id: row.id,
        surveyId: row.survey_id,
        categoryFocus: (row.category_focus || 'Education') as AwarenessCategory,
        discouragedByGender: row.discouraged_by_gender,
        stereotypesInfluence: row.stereotypes_influence,
        unequalTreatment: row.unequal_treatment,
        institutionEqualityRating: row.institution_equality_rating,
        primaryChallenge: row.primary_challenge,
        suggestedChanges: row.suggested_changes ?? '',
        moderationStatus: row.moderation_status,
        submittedAt: row.submitted_at,
        isDemoData: false,
      }));
      return { responses: live, hasLiveSubmissions: true };
    }
  }

  const localUserResponses = readStorage<SurveyResponse[]>(KEYS.SURVEYS, []);
  const combined = [...localUserResponses, ...DEMO_SURVEY_RESPONSES];
  const filtered = includeAllForAdmin
    ? combined
    : combined.filter((r) => r.moderationStatus === 'approved');
  return {
    responses: filtered,
    hasLiveSubmissions: localUserResponses.length > 0,
  };
}

export interface AnonymousSurveySubmission {
  categoryFocus: AwarenessCategory;
  discouragedByGender: 'Yes' | 'No' | 'Unsure';
  stereotypesInfluence: 'Strongly Agree' | 'Agree' | 'Neutral' | 'Disagree';
  unequalTreatment: 'Yes' | 'No' | 'Prefer not to say';
  institutionEqualityRating: number;
  primaryChallenge: string;
  suggestedChanges: string;
}

export async function submitAnonymousSurvey(
  payload: AnonymousSurveySubmission,
): Promise<SurveyResponse> {
  // Privacy safeguard: never accept or attach userId, name, email, or phone
  const cleanText = payload.suggestedChanges.trim().slice(0, 1000);
  const rating = Math.min(5, Math.max(1, Math.round(payload.institutionEqualityRating)));

  if (isSupabaseConfigured && supabase) {
    const { data, error } = await supabase
      .from('survey_responses')
      .insert({
        survey_id: '11111111-1111-1111-1111-111111111111',
        category_focus: payload.categoryFocus,
        discouraged_by_gender: payload.discouragedByGender,
        stereotypes_influence: payload.stereotypesInfluence,
        unequal_treatment: payload.unequalTreatment,
        institution_equality_rating: rating,
        primary_challenge: payload.primaryChallenge,
        suggested_changes: cleanText,
        moderation_status: 'approved',
      })
      .select()
      .single();

    if (error) throw new Error(error.message);
    return {
      id: data.id,
      surveyId: data.survey_id,
      categoryFocus: data.category_focus,
      discouragedByGender: data.discouraged_by_gender,
      stereotypesInfluence: data.stereotypes_influence,
      unequalTreatment: data.unequal_treatment,
      institutionEqualityRating: data.institution_equality_rating,
      primaryChallenge: data.primary_challenge,
      suggestedChanges: data.suggested_changes ?? '',
      moderationStatus: data.moderation_status,
      submittedAt: data.submitted_at,
      isDemoData: false,
    };
  }

  const created: SurveyResponse = {
    id: `anon-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    surveyId: '11111111-1111-1111-1111-111111111111',
    categoryFocus: payload.categoryFocus,
    discouragedByGender: payload.discouragedByGender,
    stereotypesInfluence: payload.stereotypesInfluence,
    unequalTreatment: payload.unequalTreatment,
    institutionEqualityRating: rating,
    primaryChallenge: payload.primaryChallenge,
    suggestedChanges: cleanText,
    moderationStatus: 'approved',
    submittedAt: new Date().toISOString(),
    isDemoData: false,
  };

  const existing = readStorage<SurveyResponse[]>(KEYS.SURVEYS, []);
  writeStorage(KEYS.SURVEYS, [created, ...existing]);
  return created;
}

export async function moderateSurveyResponseAdmin(
  responseId: string,
  status: 'approved' | 'flagged' | 'archived',
): Promise<void> {
  if (isSupabaseConfigured && supabase) {
    const { error } = await supabase
      .from('survey_responses')
      .update({ moderation_status: status })
      .eq('id', responseId);
    if (error) throw new Error(error.message);
    return;
  }
  const existing = readStorage<SurveyResponse[]>(KEYS.SURVEYS, []);
  writeStorage(
    KEYS.SURVEYS,
    existing.map((r) => (r.id === responseId ? { ...r, moderationStatus: status } : r)),
  );
}

export async function deleteSurveyResponseAdmin(responseId: string): Promise<void> {
  if (isSupabaseConfigured && supabase) {
    const { error } = await supabase.from('survey_responses').delete().eq('id', responseId);
    if (error) throw new Error(error.message);
    return;
  }
  const existing = readStorage<SurveyResponse[]>(KEYS.SURVEYS, []);
  writeStorage(
    KEYS.SURVEYS,
    existing.filter((r) => r.id !== responseId),
  );
}

// SAVED CAREERS
export async function fetchSavedCareers(userId: string): Promise<SavedCareerRecord[]> {
  if (isSupabaseConfigured && supabase) {
    const { data, error } = await supabase
      .from('saved_careers')
      .select('*')
      .eq('user_id', userId)
      .order('created_at', { ascending: false });
    if (!error && data) {
      return data.map((row) => ({
        id: row.id,
        userId: row.user_id,
        careerId: row.career_id,
        notes: row.notes ?? '',
        createdAt: row.created_at,
      }));
    }
  }
  const all = readStorage<SavedCareerRecord[]>(KEYS.SAVED_CAREERS, []);
  return all.filter((item) => item.userId === userId);
}

export async function toggleSaveCareer(
  userId: string,
  careerId: string,
): Promise<{ saved: boolean }> {
  if (isSupabaseConfigured && supabase) {
    const { data: existing } = await supabase
      .from('saved_careers')
      .select('id')
      .eq('user_id', userId)
      .eq('career_id', careerId)
      .maybeSingle();

    if (existing) {
      const { error } = await supabase.from('saved_careers').delete().eq('id', existing.id);
      if (error) throw new Error(error.message);
      return { saved: false };
    }

    const { error } = await supabase
      .from('saved_careers')
      .insert({ user_id: userId, career_id: careerId, notes: '' });
    if (error) throw new Error(error.message);
    return { saved: true };
  }

  const all = readStorage<SavedCareerRecord[]>(KEYS.SAVED_CAREERS, []);
  const exists = all.find((r) => r.userId === userId && r.careerId === careerId);
  if (exists) {
    writeStorage(
      KEYS.SAVED_CAREERS,
      all.filter((r) => !(r.userId === userId && r.careerId === careerId)),
    );
    return { saved: false };
  }
  const created: SavedCareerRecord = {
    id: `saved-${Date.now()}`,
    userId,
    careerId,
    notes: '',
    createdAt: new Date().toISOString(),
  };
  writeStorage(KEYS.SAVED_CAREERS, [created, ...all]);
  return { saved: true };
}

// ADMIN METRICS
export async function fetchRegisteredUsersCount(): Promise<number> {
  if (isSupabaseConfigured && supabase) {
    const { count, error } = await supabase
      .from('profiles')
      .select('*', { count: 'exact', head: true });
    if (!error && typeof count === 'number') {
      return count;
    }
  }
  const localProfiles = readStorage<UserProfile[]>(KEYS.PROFILES, []);
  return Math.max(localProfiles.length, 2);
}

// EQUALPATH AI ASSISTANT
export async function askEqualPathAI(
  message: string,
): Promise<{ reply: string; mode: 'live' | 'simulation' }> {
  if (isSupabaseConfigured && supabase) {
    try {
      const { data, error } = await supabase.functions.invoke('equalpath-ai', {
        body: { message },
      });
      if (!error && data?.reply && data?.mode === 'live') {
        return { reply: data.reply, mode: 'live' };
      }
    } catch {
      // fall through cleanly to simulation mode
    }
  }

  return {
    reply: generateSimulatedAIReply(message),
    mode: 'simulation',
  };
}
