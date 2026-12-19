import { Career, CareerExplorerInput, CareerMatch } from '../types';

/**
 * Pure skill-based, interest-based career recommendation engine.
 * IMPORTANT: Gender is NEVER collected, stored, or referenced in scoring.
 */
export function matchCareersBySkills(
  careers: Career[],
  input: CareerExplorerInput,
): CareerMatch[] {
  const goalLower = input.careerGoal.trim().toLowerCase();

  const matches = careers.map((career): CareerMatch => {
    const matchedSkills = career.requiredSkills.filter((skill) =>
      input.skills.includes(skill),
    );
    const matchedInterests = career.interests.filter((interest) =>
      input.interests.includes(interest),
    );
    const matchedSubjects = career.relevantSubjects.filter((subject) =>
      input.favoriteSubjects.includes(subject),
    );
    const matchedStrengths = career.strengths.filter((strength) =>
      input.strengths.includes(strength),
    );
    const matchedActivities = career.preferredActivities.filter((activity) =>
      input.preferredActivities.includes(activity),
    );

    const skillRatio =
      career.requiredSkills.length > 0
        ? matchedSkills.length / career.requiredSkills.length
        : 0;
    const interestRatio =
      career.interests.length > 0
        ? matchedInterests.length / career.interests.length
        : 0;
    const subjectRatio =
      career.relevantSubjects.length > 0
        ? matchedSubjects.length / career.relevantSubjects.length
        : 0;
    const strengthRatio =
      career.strengths.length > 0
        ? matchedStrengths.length / career.strengths.length
        : 0;
    const activityRatio =
      career.preferredActivities.length > 0
        ? matchedActivities.length / career.preferredActivities.length
        : 0;

    let goalBoost = 0;
    if (goalLower) {
      const careerText = `${career.title} ${career.category} ${career.shortDescription} ${career.overview}`.toLowerCase();
      const keywords = goalLower
        .split(/\s+/)
        .filter((word) => word.length >= 4);
      const hits = keywords.filter((word) => careerText.includes(word)).length;
      goalBoost = Math.min(1, hits / 2);
    }

    const weightedScore =
      skillRatio * 36 +
      interestRatio * 22 +
      subjectRatio * 16 +
      strengthRatio * 12 +
      activityRatio * 9 +
      goalBoost * 5;

    // Ensure meaningful spread when user selects only a few inputs
    const totalSignals =
      matchedSkills.length +
      matchedInterests.length +
      matchedSubjects.length +
      matchedStrengths.length +
      matchedActivities.length;

    const normalizedScore =
      totalSignals === 0
        ? 25
        : Math.min(99, Math.max(32, Math.round(weightedScore + Math.min(12, totalSignals * 2))));

    const reasons: string[] = [];
    if (matchedSkills.length > 0) {
      reasons.push(`matches your skills in ${matchedSkills.slice(0, 2).join(' & ')}`);
    }
    if (matchedInterests.length > 0) {
      reasons.push(`aligns with your interest in ${matchedInterests[0]}`);
    }
    if (matchedSubjects.length > 0) {
      reasons.push(`builds on ${matchedSubjects.slice(0, 2).join(' & ')}`);
    }
    if (matchedStrengths.length > 0) {
      reasons.push(`leverages ${matchedStrengths[0]}`);
    }

    const matchReason =
      reasons.length > 0
        ? `Recommended because it ${reasons.join(', ')}.`
        : 'Broadly compatible foundation path to expand your current skill profile.';

    return {
      career,
      matchScore: normalizedScore,
      matchedSkills,
      matchedInterests,
      matchedSubjects,
      matchReason,
    };
  });

  return matches.sort((a, b) => b.matchScore - a.matchScore);
}
