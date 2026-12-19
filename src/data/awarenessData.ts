import { AwarenessArticle, MythFactCard, StereotypeExplanation } from '../types';

export const ILLUSTRATIVE_HOME_STATS = [
  {
    value: '68%',
    label: 'Students noticing subtle subject bias (Illustrative Sample)',
    detail: 'Sample baseline showing why early awareness & mentorship matter.',
  },
  {
    value: '8',
    label: 'Skill-Matched Career Pathways',
    detail: 'Engineering, Healthcare, Arts, Business, Science, Law, Sports & Education.',
  },
  {
    value: '100%',
    label: 'Ability-Only Recommendations',
    detail: 'Zero gender fields collected or used in career matching algorithms.',
  },
  {
    value: '24/7',
    label: 'Anonymous Student Feedback',
    detail: 'Safe voice reporting with zero names, emails, or phone numbers stored.',
  },
];

export const FICTIONAL_TESTIMONIALS = [
  {
    id: 'test-1',
    name: 'Aarav M. (Fictional Sample Student)',
    role: 'Undergraduate Nursing & Health Informatics Student',
    quote:
      'People told me nursing wasn’t a typical path for me. EqualPath’s skill explorer matched my empathy and biology strengths directly to Health Informatics, giving me the confidence to pursue what I truly care about.',
  },
  {
    id: 'test-2',
    name: 'Maya R. (Fictional Sample Student)',
    role: 'First-Year Robotics Engineering Student',
    quote:
      'Growing up, I rarely saw people like me in hardware labs. Reading the Awareness Hub stories and exploring a concrete robotics roadmap helped me see that engineering belongs to anyone curious enough to build.',
  },
  {
    id: 'test-3',
    name: 'Jordan K. (Fictional Sample Student)',
    role: 'Early Childhood & STEM Education Fellow',
    quote:
      'EqualPath gave our campus a safe anonymous survey to report classroom bias. Seeing our collective data turned into real mentorship programs showed us that student voices truly create change.',
  },
];

export const AWARENESS_ARTICLES: AwarenessArticle[] = [
  {
    id: 'art-1',
    slug: 'breaking-the-stem-stereotype-early',
    title: 'Breaking the STEM Stereotype Before High School',
    category: 'Technology',
    articleType: 'article',
    summary:
      'How subtle classroom language and gendered toy marketing shape confidence in math and computing — and how educators can reverse it.',
    content: [
      'Research consistently shows that young children show no inherent gender gap in mathematical or spatial reasoning. Yet by middle school, cultural messaging begins sorting subjects into "for boys" and "for girls" boxes.',
      'When students hear subtle remarks — such as praising girls for neatness while praising boys for raw brilliance — they internalize fixed ideas about who belongs in computer labs, robotics clubs, or engineering tracks.',
      'EqualPath encourages schools and students to evaluate subjects strictly through curiosity and skill growth. Coding, electronics, and design thinking are creative human tools open to everyone.',
      'Actionable takeaway: Seek project-based clubs, pair programming, and diverse role models so every learner sees engineering as a welcoming space for their ideas.',
    ],
    authorName: 'EqualPath Education Lab',
    readTimeMinutes: 5,
    featured: true,
    isPublished: true,
    createdAt: '2026-11-18T10:00:00Z',
  },
  {
    id: 'art-2',
    slug: 'caring-professions-belong-to-everyone',
    title: 'Why Care, Nursing, and Early Education Need All Voices',
    category: 'Education',
    articleType: 'article',
    summary:
      'Gender equality isn’t only about opening STEM — it’s also about removing stigma around caregiving, teaching, and counseling.',
    content: [
      'True gender equality frees everyone from narrow expectations. Just as women and non-binary learners deserve full access to engineering and leadership, men and boys deserve encouragement to pursue nursing, early childhood education, social work, and psychology.',
      'Healthcare teams and classrooms thrive when they reflect the full diversity of the communities they serve. Empathy, patience, and communication are universal human strengths, not gendered traits.',
      'When students choose care-centered careers based on genuine strengths rather than social pressure, both professionals and the communities they support flourish.',
    ],
    authorName: 'Dr. Priya Nair (Curriculum Advisor)',
    readTimeMinutes: 4,
    featured: true,
    isPublished: true,
    createdAt: '2026-11-24T09:30:00Z',
  },
  {
    id: 'art-3',
    slug: 'inclusive-leadership-in-student-organizations',
    title: 'Redefining Leadership Beyond Loudness and Stereotypes',
    category: 'Leadership',
    articleType: 'article',
    summary:
      'Why assertive leadership is often praised in some students and labeled "bossy" in others — and how teams can build fair culture.',
    content: [
      'In student clubs and group projects, leadership roles frequently default along traditional stereotypes: technical lead vs. note-taker, speaker vs. organizer.',
      'Fair leadership culture rotates responsibilities intentionally so every student practices public speaking, budgeting, technical architecture, and strategic decision-making.',
      'Inclusive leaders measure capability by preparation, listening, and integrity rather than outdated expectations of how a leader "should" look or sound.',
    ],
    authorName: 'EqualPath Leadership Collective',
    readTimeMinutes: 4,
    featured: true,
    isPublished: true,
    createdAt: '2026-12-01T14:15:00Z',
  },
  {
    id: 'art-4',
    slug: 'fair-play-breaking-barriers-in-athletics',
    title: 'Fair Play: Equal Investment and Respect in Campus Sports',
    category: 'Sports',
    articleType: 'article',
    summary:
      'Examining funding gaps, media coverage, and coaching opportunities in school and collegiate athletics.',
    content: [
      'Sports build teamwork, resilience, and lifelong physical health. Yet unequal field time, coaching budgets, and media visibility still sideline many student athletes.',
      'Similarly, disciplines like dance, gymnastics, and figure skating are sometimes unfairly stigmatized for boys, while contact and strength sports face skepticism for girls.',
      'Athletic excellence is built on discipline, biomechanics, and joy in movement — opportunities every campus can make genuinely equal.',
    ],
    authorName: 'EqualPath Wellness & Athletics',
    readTimeMinutes: 4,
    featured: false,
    isPublished: true,
    createdAt: '2026-12-04T11:00:00Z',
  },
  {
    id: 'art-5',
    slug: 'everyday-micro-biases-in-society',
    title: 'Spotting Everyday Gender Assumptions in Career Advice',
    category: 'Society',
    articleType: 'article',
    summary:
      'From career fair brochures to family dinner conversations, learn how subtle assumptions shape choices — and how to reframe them.',
    content: [
      'Most gender bias in education today isn’t written into official rules — it appears in offhand advice like "Are you sure that major isn’t too intense?" or assuming who will lead a lab experiment.',
      'Naming these patterns gives students and counselors a shared vocabulary to pause, reflect, and ask: "Would I give this exact same advice to another student with the same grades and skills?"',
      'EqualPath’s Anonymous Student Survey helps institutions spot where hidden bias still operates so communities can replace assumptions with real support.',
    ],
    authorName: 'EqualPath Research Desk',
    readTimeMinutes: 5,
    featured: false,
    isPublished: true,
    createdAt: '2026-12-08T16:40:00Z',
  },
  {
    id: 'art-6',
    slug: 'story-grace-hopper-compiler-pioneer',
    title: 'Pioneer Spotlight: Grace Hopper & Modern Programming',
    category: 'Technology',
    articleType: 'story',
    summary:
      'How Rear Admiral Grace Hopper pioneered the first compiler and championed human-readable programming languages.',
    content: [
      'In the 1940s and 1950s, when computing was dismissed by many as routine clerical work or closed to women in senior engineering, Grace Hopper envisioned machines programmed in English-like statements.',
      'Her work on the A-0 compiler and COBOL transformed software engineering from obscure machine codes into an accessible creative discipline used across the globe.',
      'Lesson for students: Groundbreaking innovation happens when curious thinkers refuse to accept "we have always done it this way."',
    ],
    authorName: 'EqualPath Historical Archive',
    readTimeMinutes: 4,
    featured: false,
    isPublished: true,
    createdAt: '2026-12-09T08:00:00Z',
  },
  {
    id: 'art-7',
    slug: 'story-katherine-johnson-orbital-math',
    title: 'Pioneer Spotlight: Katherine Johnson’s Orbital Calculations',
    category: 'Leadership',
    articleType: 'story',
    summary:
      'Breaking both racial and gender barriers at NASA, Katherine Johnson’s precision mathematics helped guide historic spaceflight.',
    content: [
      'Working as a "human computer" at Langley Research Center, Katherine Johnson insisted on attending technical briefings previously closed to women so she could understand the full physics behind orbital trajectories.',
      'Her analytical rigor became so trusted that astronauts specifically asked for her to verify electronic computer calculations before launch.',
      'Her legacy reminds students that asking to be in the room where decisions happen is often the first step to reshaping an entire field.',
    ],
    authorName: 'EqualPath Historical Archive',
    readTimeMinutes: 4,
    featured: false,
    isPublished: true,
    createdAt: '2026-12-10T12:00:00Z',
  },
  {
    id: 'art-8',
    slug: 'resource-educator-toolkit-inclusive-classrooms',
    title: 'Educational Resource: Inclusive Classroom & Counseling Checklist',
    category: 'Education',
    articleType: 'resource',
    summary:
      'A practical guide for students, teachers, and club leaders to audit syllabi, project roles, and mentorship fairness.',
    content: [
      '1. Audit Representation: Include examples of diverse scientists, artists, entrepreneurs, and educators in every unit.',
      '2. Rotate Lab & Group Roles: Ensure every team member rotates through coding, hardware assembly, design, data analysis, and presenting.',
      '3. Skill-First Advising: Base course and scholarship recommendations on documented interest, effort, and aptitude.',
      '4. Safe Feedback Loops: Offer anonymous student check-ins each semester to catch exclusion early.',
    ],
    authorName: 'EqualPath Educator Network',
    readTimeMinutes: 3,
    featured: false,
    isPublished: true,
    createdAt: '2026-12-12T10:00:00Z',
  },
];

export const COMMON_STEREOTYPES: StereotypeExplanation[] = [
  {
    id: 'st-1',
    title: '"Technical fields are naturally male-suited"',
    domain: 'Technology',
    stereotype: 'Belief that coding, engineering, and physics align inherently with men.',
    impact: 'Discourages talented students from enrolling in AP/advanced computing and lowers confidence in labs.',
    truth: 'Historically, women pioneered early computing; ability depends on practice, mentorship, and access — never gender.',
  },
  {
    id: 'st-2',
    title: '"Caregiving and teaching are women’s work"',
    domain: 'Education',
    stereotype: 'Stigma against men pursuing nursing, counseling, or early childhood education.',
    impact: 'Limits compassionate students from fulfilling careers and reduces diversity in schools and hospitals.',
    truth: 'Empathy, patience, and pedagogical skill are human capacities that strengthen healthcare and classrooms when everyone participates.',
  },
  {
    id: 'st-3',
    title: '"Assertive leaders are strong vs. difficult"',
    domain: 'Leadership',
    stereotype: 'Double standards that praise decisiveness in men while penalizing identical behavior in women.',
    impact: 'Makes students hesitate to run for student council, lead startups, or speak up in seminars.',
    truth: 'Effective leadership comes in many styles — collaborative, analytical, visionary — and belongs to all genders equally.',
  },
  {
    id: 'st-4',
    title: '"Athletic capability is strictly divided by expectations"',
    domain: 'Sports',
    stereotype: 'Dismissing women’s competitive sports or shaming men in expressive sports like dance and gymnastics.',
    impact: 'Causes high dropout rates in youth athletics and unequal school sports funding.',
    truth: 'Every student benefits from sports science, fair coaching, and freedom to choose any athletic discipline.',
  },
];

export const MYTH_VS_FACT_CARDS: MythFactCard[] = [
  {
    id: 'mf-1',
    category: 'Technology',
    myth: 'Coding and engineering interest is determined by biological gender differences.',
    fact: 'Early exposure, inclusive clubs, and encouraging mentorship explain participation gaps — not innate talent.',
    explanation: 'When introductory computer science courses focus on real-world problem solving and supportive peer learning, participation across genders rises dramatically.',
  },
  {
    id: 'mf-2',
    category: 'Leadership',
    myth: 'Diverse teams move slower because people have different perspectives.',
    fact: 'Inclusive, gender-diverse teams consistently make more thorough decisions and avoid blind spots.',
    explanation: 'Varied lived experiences help product, policy, and research teams spot usability issues and ethical risks earlier.',
  },
  {
    id: 'mf-3',
    category: 'Education',
    myth: 'Gender stereotypes only affect women and girls.',
    fact: 'Rigid gender roles restrict everyone — discouraging boys from arts, nursing, teaching, and expressing vulnerability.',
    explanation: 'Equal opportunity means freeing every learner to follow their genuine curiosity without social ridicule.',
  },
  {
    id: 'mf-4',
    category: 'Society',
    myth: 'If there is no written rule banning someone, equal opportunity already exists.',
    fact: 'Informal bias, lack of role models, and unsafe environments create real barriers even when policies look neutral on paper.',
    explanation: 'Anonymous student feedback helps uncover invisible barriers so schools can build genuinely welcoming cultures.',
  },
  {
    id: 'mf-5',
    category: 'Sports',
    myth: 'Sports coaching and physiology careers are mostly for former male athletes.',
    fact: 'Sports science, physiotherapy, and coaching leadership depend on kinesiology, empathy, and tactical knowledge.',
    explanation: 'Certified coaching and sports medicine thrive when specialists of all backgrounds guide athletes.',
  },
  {
    id: 'mf-6',
    category: 'Technology',
    myth: 'Career aptitude tools need gender to give accurate recommendations.',
    fact: 'Gender adds bias, not accuracy. Matching on skills, interests, subjects, and goals yields fairer, stronger career guidance.',
    explanation: 'EqualPath deliberately excludes gender from its career matching engine so every pathway remains open to your talent.',
  },
];

export interface EqualityQuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export const EQUALITY_QUIZ_QUESTIONS: EqualityQuizQuestion[] = [
  {
    id: 'q1',
    question: 'What is the most fair and effective basis for recommending careers to students?',
    options: [
      'Traditional roles in their community',
      'Skills, interests, strengths, and personal goals',
      'Gender-balanced quotas per classroom',
      'Only their highest single exam score',
    ],
    correctIndex: 1,
    explanation: 'Matching careers to skills, curiosity, strengths, and goals respects individual potential without gender bias.',
  },
  {
    id: 'q2',
    question: 'Why should an anonymous campus equality survey avoid collecting names, emails, or phone numbers?',
    options: [
      'To shorten the form load time',
      'So students feel safe sharing honest experiences without fear of retaliation',
      'Because databases cannot store email text',
      'Only administrators are allowed to have emails',
    ],
    correctIndex: 1,
    explanation: 'Strict anonymity builds psychological safety so students can report bias or exclusion honestly.',
  },
  {
    id: 'q3',
    question: 'How can group projects in STEM or Humanities prevent gendered role sorting?',
    options: [
      'Assign presenters based on confidence alone',
      'Let the fastest volunteer take technical tasks every week',
      'Rotate technical, research, design, and presentation roles among all members',
      'Keep teams separated by subject stereotypes',
    ],
    correctIndex: 2,
    explanation: 'Rotating project roles ensures every student builds hands-on confidence across technical and leadership skills.',
  },
];
