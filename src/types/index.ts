export type UserRole = 'student' | 'admin';

export type CareerCategory =
  | 'Engineering and Technology'
  | 'Medicine and Healthcare'
  | 'Arts and Design'
  | 'Business and Management'
  | 'Science and Research'
  | 'Law and Public Services'
  | 'Sports and Fitness'
  | 'Education';

export const CAREER_CATEGORIES: CareerCategory[] = [
  'Engineering and Technology',
  'Medicine and Healthcare',
  'Arts and Design',
  'Business and Management',
  'Science and Research',
  'Law and Public Services',
  'Sports and Fitness',
  'Education',
];

export interface RoadmapStep {
  phase: string;
  title: string;
  description: string;
}

export interface CourseRecommendation {
  title: string;
  provider: string;
  type: 'Course' | 'Certification' | 'Bootcamp' | 'Degree Path';
}

export interface Career {
  id: string;
  slug: string;
  title: string;
  category: CareerCategory;
  shortDescription: string;
  overview: string;
  requiredSkills: string[];
  relevantSubjects: string[];
  interests: string[];
  strengths: string[];
  preferredActivities: string[];
  learningRoadmap: RoadmapStep[];
  suggestedCourses: CourseRecommendation[];
  growthOutlook: string;
}

export interface CareerExplorerInput {
  interests: string[];
  favoriteSubjects: string[];
  skills: string[];
  strengths: string[];
  preferredActivities: string[];
  careerGoal: string;
}

export interface CareerMatch {
  career: Career;
  matchScore: number;
  matchedSkills: string[];
  matchedInterests: string[];
  matchedSubjects: string[];
  matchReason: string;
}

export type AwarenessCategory =
  | 'Education'
  | 'Technology'
  | 'Leadership'
  | 'Sports'
  | 'Society';

export const AWARENESS_CATEGORIES: AwarenessCategory[] = [
  'Education',
  'Technology',
  'Leadership',
  'Sports',
  'Society',
];

export interface AwarenessArticle {
  id: string;
  slug: string;
  title: string;
  category: AwarenessCategory;
  articleType: 'article' | 'story' | 'resource';
  summary: string;
  content: string[];
  authorName: string;
  readTimeMinutes: number;
  featured: boolean;
  isPublished: boolean;
  createdAt: string;
}

export interface MythFactCard {
  id: string;
  category: AwarenessCategory;
  myth: string;
  fact: string;
  explanation: string;
}

export interface StereotypeExplanation {
  id: string;
  title: string;
  domain: AwarenessCategory;
  stereotype: string;
  impact: string;
  truth: string;
}

export interface SurveyResponse {
  id: string;
  surveyId: string;
  categoryFocus: AwarenessCategory;
  discouragedByGender: 'Yes' | 'No' | 'Unsure';
  stereotypesInfluence: 'Strongly Agree' | 'Agree' | 'Neutral' | 'Disagree';
  unequalTreatment: 'Yes' | 'No' | 'Prefer not to say';
  institutionEqualityRating: number;
  primaryChallenge: string;
  suggestedChanges: string;
  moderationStatus: 'approved' | 'flagged' | 'archived';
  submittedAt: string;
  isDemoData?: boolean;
}

export interface UserProfile {
  id: string;
  fullName: string;
  email: string;
  role: UserRole;
  institution: string;
  educationLevel: string;
  interests: string[];
  favoriteSubjects: string[];
  skills: string[];
  strengths: string[];
  preferredActivities: string[];
  careerGoal: string;
  hasCompletedSurvey: boolean;
  recentlyViewedArticleIds: string[];
  createdAt: string;
}

export interface SavedCareerRecord {
  id: string;
  userId: string;
  careerId: string;
  notes: string;
  createdAt: string;
}

export interface AIChatMessage {
  id: string;
  sender: 'user' | 'assistant';
  content: string;
  mode?: 'live' | 'simulation';
  timestamp: string;
}
