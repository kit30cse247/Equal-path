import { AwarenessCategory, SurveyResponse } from '../types';

export const SURVEY_CHALLENGES = [
  'Peer & Family Expectations',
  'Lack of Role Models',
  'Classroom Bias',
  'Unsafe or Unwelcoming Spaces',
  'Limited Mentorship',
];

const daysAgoIso = (daysAgo: number): string => {
  const date = new Date();
  date.setDate(date.getDate() - daysAgo);
  return date.toISOString();
};

// Clearly labeled illustrative demonstration dataset used when live submissions are absent or combined with live responses
export const DEMO_SURVEY_RESPONSES: SurveyResponse[] = [
  {
    id: 'demo-1',
    surveyId: '11111111-1111-1111-1111-111111111111',
    categoryFocus: 'Technology',
    discouragedByGender: 'Yes',
    stereotypesInfluence: 'Strongly Agree',
    unequalTreatment: 'Yes',
    institutionEqualityRating: 3,
    primaryChallenge: 'Classroom Bias',
    suggestedChanges: 'Rotate lab leadership roles and invite diverse alumni engineers to speak.',
    moderationStatus: 'approved',
    submittedAt: daysAgoIso(2),
    isDemoData: true,
  },
  {
    id: 'demo-2',
    surveyId: '11111111-1111-1111-1111-111111111111',
    categoryFocus: 'Education',
    discouragedByGender: 'Yes',
    stereotypesInfluence: 'Agree',
    unequalTreatment: 'No',
    institutionEqualityRating: 4,
    primaryChallenge: 'Peer & Family Expectations',
    suggestedChanges: 'Host parent-student career workshops highlighting skill-based pathways.',
    moderationStatus: 'approved',
    submittedAt: daysAgoIso(4),
    isDemoData: true,
  },
  {
    id: 'demo-3',
    surveyId: '11111111-1111-1111-1111-111111111111',
    categoryFocus: 'Leadership',
    discouragedByGender: 'No',
    stereotypesInfluence: 'Strongly Agree',
    unequalTreatment: 'Yes',
    institutionEqualityRating: 3,
    primaryChallenge: 'Lack of Role Models',
    suggestedChanges: 'Create cross-department mentorship circles for student club presidents.',
    moderationStatus: 'approved',
    submittedAt: daysAgoIso(5),
    isDemoData: true,
  },
  {
    id: 'demo-4',
    surveyId: '11111111-1111-1111-1111-111111111111',
    categoryFocus: 'Sports',
    discouragedByGender: 'Yes',
    stereotypesInfluence: 'Agree',
    unequalTreatment: 'Yes',
    institutionEqualityRating: 2,
    primaryChallenge: 'Unsafe or Unwelcoming Spaces',
    suggestedChanges: 'Allocate equal practice hours and coaching support across all campus teams.',
    moderationStatus: 'approved',
    submittedAt: daysAgoIso(6),
    isDemoData: true,
  },
  {
    id: 'demo-5',
    surveyId: '11111111-1111-1111-1111-111111111111',
    categoryFocus: 'Society',
    discouragedByGender: 'No',
    stereotypesInfluence: 'Agree',
    unequalTreatment: 'No',
    institutionEqualityRating: 4,
    primaryChallenge: 'Peer & Family Expectations',
    suggestedChanges: 'Normalise men entering nursing and teaching through campus spotlights.',
    moderationStatus: 'approved',
    submittedAt: daysAgoIso(11),
    isDemoData: true,
  },
  {
    id: 'demo-6',
    surveyId: '11111111-1111-1111-1111-111111111111',
    categoryFocus: 'Technology',
    discouragedByGender: 'Yes',
    stereotypesInfluence: 'Strongly Agree',
    unequalTreatment: 'Yes',
    institutionEqualityRating: 2,
    primaryChallenge: 'Limited Mentorship',
    suggestedChanges: 'Beginner-friendly coding bootcamps where no prior hardware background is assumed.',
    moderationStatus: 'approved',
    submittedAt: daysAgoIso(14),
    isDemoData: true,
  },
  {
    id: 'demo-7',
    surveyId: '11111111-1111-1111-1111-111111111111',
    categoryFocus: 'Education',
    discouragedByGender: 'No',
    stereotypesInfluence: 'Neutral',
    unequalTreatment: 'No',
    institutionEqualityRating: 5,
    primaryChallenge: 'Limited Mentorship',
    suggestedChanges: 'Keep expanding peer tutoring and anonymous feedback channels every semester.',
    moderationStatus: 'approved',
    submittedAt: daysAgoIso(18),
    isDemoData: true,
  },
  {
    id: 'demo-8',
    surveyId: '11111111-1111-1111-1111-111111111111',
    categoryFocus: 'Leadership',
    discouragedByGender: 'Yes',
    stereotypesInfluence: 'Strongly Agree',
    unequalTreatment: 'Yes',
    institutionEqualityRating: 3,
    primaryChallenge: 'Classroom Bias',
    suggestedChanges: 'Bias-awareness training for teaching assistants and project evaluators.',
    moderationStatus: 'approved',
    submittedAt: daysAgoIso(22),
    isDemoData: true,
  },
  {
    id: 'demo-9',
    surveyId: '11111111-1111-1111-1111-111111111111',
    categoryFocus: 'Society',
    discouragedByGender: 'Unsure',
    stereotypesInfluence: 'Agree',
    unequalTreatment: 'Prefer not to say',
    institutionEqualityRating: 3,
    primaryChallenge: 'Lack of Role Models',
    suggestedChanges: 'Publish transparent scholarship and career placement opportunities.',
    moderationStatus: 'approved',
    submittedAt: daysAgoIso(28),
    isDemoData: true,
  },
  {
    id: 'demo-10',
    surveyId: '11111111-1111-1111-1111-111111111111',
    categoryFocus: 'Sports',
    discouragedByGender: 'No',
    stereotypesInfluence: 'Disagree',
    unequalTreatment: 'No',
    institutionEqualityRating: 4,
    primaryChallenge: 'Limited Mentorship',
    suggestedChanges: 'Offer mixed-skill recreational leagues welcoming newcomers.',
    moderationStatus: 'approved',
    submittedAt: daysAgoIso(40),
    isDemoData: true,
  },
  {
    id: 'demo-11',
    surveyId: '11111111-1111-1111-1111-111111111111',
    categoryFocus: 'Technology',
    discouragedByGender: 'No',
    stereotypesInfluence: 'Agree',
    unequalTreatment: 'No',
    institutionEqualityRating: 4,
    primaryChallenge: 'Lack of Role Models',
    suggestedChanges: 'Showcase diverse open-source contributors in intro CS classes.',
    moderationStatus: 'approved',
    submittedAt: daysAgoIso(52),
    isDemoData: true,
  },
  {
    id: 'demo-12',
    surveyId: '11111111-1111-1111-1111-111111111111',
    categoryFocus: 'Education',
    discouragedByGender: 'Yes',
    stereotypesInfluence: 'Strongly Agree',
    unequalTreatment: 'Yes',
    institutionEqualityRating: 2,
    primaryChallenge: 'Peer & Family Expectations',
    suggestedChanges: 'Provide counselors trained in stereotype-free aptitude assessment.',
    moderationStatus: 'approved',
    submittedAt: daysAgoIso(65),
    isDemoData: true,
  },
];

export interface SurveyInsightsSummary {
  totalSubmissions: number;
  discouragedPct: number;
  unequalTreatmentPct: number;
  stereotypeAwarenessPct: number;
  avgEqualityScore: number;
  topChallenge: string;
  topCategory: AwarenessCategory | 'All';
  insights: string[];
}

export function computeSurveyInsights(responses: SurveyResponse[]): SurveyInsightsSummary {
  const total = responses.length;
  if (total === 0) {
    return {
      totalSubmissions: 0,
      discouragedPct: 0,
      unequalTreatmentPct: 0,
      stereotypeAwarenessPct: 0,
      avgEqualityScore: 0,
      topChallenge: 'No responses in current filter',
      topCategory: 'All',
      insights: ['No survey responses match the active filter yet. Submit an anonymous response or broaden your filters.'],
    };
  }

  const discouragedCount = responses.filter((r) => r.discouragedByGender === 'Yes').length;
  const unequalCount = responses.filter((r) => r.unequalTreatment === 'Yes').length;
  const awareCount = responses.filter(
    (r) => r.stereotypesInfluence === 'Strongly Agree' || r.stereotypesInfluence === 'Agree',
  ).length;
  const avgScore =
    responses.reduce((acc, r) => acc + r.institutionEqualityRating, 0) / total;

  const challengeCounts: Record<string, number> = {};
  const categoryCounts: Record<string, number> = {};
  for (const r of responses) {
    challengeCounts[r.primaryChallenge] = (challengeCounts[r.primaryChallenge] || 0) + 1;
    categoryCounts[r.categoryFocus] = (categoryCounts[r.categoryFocus] || 0) + 1;
  }

  const topChallenge = Object.entries(challengeCounts).sort((a, b) => b[1] - a[1])[0]?.[0] ?? 'None';
  const topCategory = (Object.entries(categoryCounts).sort((a, b) => b[1] - a[1])[0]?.[0] ??
    'Education') as AwarenessCategory;

  const discouragedPct = Math.round((discouragedCount / total) * 100);
  const unequalTreatmentPct = Math.round((unequalCount / total) * 100);
  const stereotypeAwarenessPct = Math.round((awareCount / total) * 100);
  const avgEqualityScore = Number(avgScore.toFixed(1));

  const insights: string[] = [
    `${stereotypeAwarenessPct}% of respondents recognize that gender stereotypes influence career decisions, highlighting strong awareness alongside persistent cultural pressure.`,
    `${discouragedPct}% reported being discouraged from a subject due to gender, with "${topChallenge}" cited as the leading barrier.`,
    `Perceived institutional equality averages ${avgEqualityScore} / 5.0 across ${total} response(s), with "${topCategory}" drawing the highest volume of feedback.`,
    avgEqualityScore < 3.5
      ? 'Recommended Action: Prioritize structured mentorship programs, bias-free academic advising, and rotating team roles in classrooms.'
      : 'Recommended Action: Maintain transparent feedback loops and expand visible role models across non-traditional pathways.',
  ];

  return {
    totalSubmissions: total,
    discouragedPct,
    unequalTreatmentPct,
    stereotypeAwarenessPct,
    avgEqualityScore,
    topChallenge,
    topCategory,
    insights,
  };
}
