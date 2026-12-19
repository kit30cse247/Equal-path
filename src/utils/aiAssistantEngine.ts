interface SimulatedRule {
  keywords: string[];
  reply: string;
}

const SIMULATION_RULES: SimulatedRule[] = [
  {
    keywords: ['engineering', 'tech', 'coding', 'software', 'robot', 'computer', 'stem'],
    reply:
      'Engineering and Technology welcome anyone who enjoys solving problems and building useful systems! Start with core programming (Python or TypeScript), practice small projects, and join inclusive coding communities. Remember: software and robotics skills grow through curiosity and practice — never gender stereotypes. Would you like to explore our Software & AI Systems Engineer or Robotics roadmap in the Career Explorer?',
  },
  {
    keywords: ['nurse', 'nursing', 'medicine', 'doctor', 'health', 'care', 'biology'],
    reply:
      'Medicine, Nursing, and Health Informatics combine scientific rigor with deep human care. Regardless of outdated stereotypes about caregiving or surgical roles, healthcare desperately needs compassionate analytical thinkers of all genders. Focus on Biology, Chemistry, and clinical volunteering to build your foundation.',
  },
  {
    keywords: ['stereotype', 'bias', 'discouraged', 'unequal', 'gender', 'equality', 'barrier'],
    reply:
      'Gender stereotypes are oversimplified social labels about what subjects, traits, or jobs suit someone based on gender. They hurt everyone — discouraging some students from STEM or leadership, and discouraging others from teaching, arts, or nursing. Your abilities define your opportunities, not your gender. If you’ve faced bias, you can share it safely on our Anonymous Student Survey page without entering any personal details.',
  },
  {
    keywords: ['design', 'art', 'ux', 'creative', 'media', 'drawing'],
    reply:
      'Arts and Design careers — especially UX / Inclusive Product Design and Multimedia Production — bridge creativity, psychology, and technology. Build a portfolio of 2–3 real case studies focusing on accessibility and clear storytelling.',
  },
  {
    keywords: ['business', 'leader', 'leadership', 'finance', 'startup', 'manage'],
    reply:
      'Business, Product Management, and Impact Finance thrive on strategic thinking, ethical leadership, and clear communication. Look for student clubs, case competitions, or social-impact projects where you can practice decision-making and teamwork.',
  },
  {
    keywords: ['law', 'policy', 'rights', 'justice', 'diplomat', 'public'],
    reply:
      'Law and Public Services empower you to protect civil rights and shape fairer institutions. Practice structured argumentation, debate, civic volunteering, and policy writing — voices from all backgrounds make justice systems stronger.',
  },
  {
    keywords: ['sport', 'fitness', 'coach', 'athlete', 'physio'],
    reply:
      'Sports Science, Athletic Coaching, and Physiotherapy apply biomechanics, nutrition, and psychology to help people thrive. Every athlete and coach deserves equal investment and respect regardless of gender.',
  },
  {
    keywords: ['teach', 'education', 'mentor', 'curriculum', 'edtech'],
    reply:
      'Educators and EdTech Learning Architects multiply opportunity for entire generations. Combine mastery of a favorite subject with inclusive pedagogy and peer tutoring to make classrooms welcoming for everyone.',
  },
  {
    keywords: ['skill', 'roadmap', 'learn', 'course', 'career', 'choose', 'help'],
    reply:
      'To choose a rewarding career without gender limits, focus on four signals: (1) topics you lose track of time exploring, (2) skills you enjoy practicing, (3) problems you want to help solve, and (4) subjects that energize you. Try the EqualPath Career Explorer to get personalized, skill-matched pathways and courses!',
  },
];

export function generateSimulatedAIReply(userMessage: string): string {
  const lower = userMessage.toLowerCase();

  for (const rule of SIMULATION_RULES) {
    if (rule.keywords.some((kw) => lower.includes(kw))) {
      return rule.reply;
    }
  }

  return 'That is a thoughtful question! At EqualPath, we believe your talent, curiosity, and dedication — never gender — should guide your educational and career journey. Ask me about specific career fields (like Technology, Medicine, Design, Law, Sports, or Education), how to overcome gender stereotypes, or what skills to build next!';
}
