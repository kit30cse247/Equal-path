import { Career } from '../types';

export const INTEREST_OPTIONS = [
  'Building Digital Tools & Apps',
  'Healthcare & Helping People Heal',
  'Visual Storytelling & Art',
  'Leading Teams & Entrepreneurship',
  'Discovering How Nature Works',
  'Advocacy, Policy & Justice',
  'Athletics, Coaching & Wellness',
  'Teaching & Mentoring Learners',
  'Data, Logic & Puzzles',
  'Sustainability & Environment',
];

export const SUBJECT_OPTIONS = [
  'Computer Science',
  'Mathematics',
  'Physics',
  'Biology',
  'Chemistry',
  'Art & Design',
  'Literature & Writing',
  'Economics & Business',
  'Civics & History',
  'Physical Education',
  'Psychology',
];

export const SKILL_OPTIONS = [
  'Problem Solving',
  'Programming',
  'Data Analysis',
  'Empathy & Care',
  'Visual Design',
  'Public Speaking',
  'Scientific Inquiry',
  'Leadership',
  'Strategic Thinking',
  'Physical Coaching',
  'Curriculum Design',
  'Legal Reasoning',
  'User Research',
  'Financial Literacy',
];

export const STRENGTH_OPTIONS = [
  'Analytical Thinking',
  'Creativity & Imagination',
  'Compassion & Patience',
  'Resilience Under Pressure',
  'Clear Communication',
  'Attention to Detail',
  'Collaborative Teamwork',
  'Curiosity & Experimentation',
];

export const ACTIVITY_OPTIONS = [
  'Designing prototypes or interfaces',
  'Solving coding or math challenges',
  'Caring for patients or community health',
  'Leading club projects or events',
  'Running lab experiments & research',
  'Debating ethics, law, or social policy',
  'Training athletes or leading fitness sessions',
  'Explaining tricky topics to peers',
];

export const CAREER_GOAL_OPTIONS = [
  'Build inclusive technology that solves real problems',
  'Improve community health and clinical care',
  'Create impactful visual experiences and products',
  'Launch or manage ethical organizations',
  'Advance scientific discovery and climate solutions',
  'Protect human rights and shape fair public policy',
  'Promote physical health, sports access, and performance',
  'Empower the next generation through education',
];

export const CAREERS_CATALOG: Career[] = [
  {
    id: 'car-software-engineer',
    slug: 'software-systems-engineer',
    title: 'Software & AI Systems Engineer',
    category: 'Engineering and Technology',
    shortDescription:
      'Design scalable web applications, intelligent tools, and accessible digital products used by millions.',
    overview:
      'Software engineers combine logical problem-solving with creativity to build applications, developer platforms, and ethical AI tools. Success depends on curiosity, persistence, and collaborative engineering — never stereotypes.',
    requiredSkills: ['Programming', 'Problem Solving', 'Data Analysis', 'User Research'],
    relevantSubjects: ['Computer Science', 'Mathematics', 'Physics'],
    interests: ['Building Digital Tools & Apps', 'Data, Logic & Puzzles'],
    strengths: ['Analytical Thinking', 'Attention to Detail', 'Curiosity & Experimentation'],
    preferredActivities: ['Solving coding or math challenges', 'Designing prototypes or interfaces'],
    learningRoadmap: [
      { phase: 'Stage 1', title: 'Core Programming Foundations', description: 'Master Python or TypeScript, data structures, and version control with Git.' },
      { phase: 'Stage 2', title: 'Full-Stack Web & APIs', description: 'Build interactive React frontends backed by relational databases and REST/GraphQL APIs.' },
      { phase: 'Stage 3', title: 'System Design & Testing', description: 'Practice automated testing, accessibility (WCAG), and scalable cloud architecture.' },
      { phase: 'Stage 4', title: 'Open Source & Portfolio', description: 'Ship 3 real-world projects and contribute to inclusive community software.' },
    ],
    suggestedCourses: [
      { title: 'CS50x: Introduction to Computer Science', provider: 'Harvard / edX', type: 'Course' },
      { title: 'Full-Stack TypeScript & React Specialization', provider: 'freeCodeCamp', type: 'Certification' },
      { title: 'Accessible Web Engineering', provider: 'W3C / WAI', type: 'Course' },
    ],
    growthOutlook: 'Very High Demand (+22% projected 10-year growth)',
  },
  {
    id: 'car-robotics-engineer',
    slug: 'robotics-mechatronics-engineer',
    title: 'Robotics & Clean-Tech Engineer',
    category: 'Engineering and Technology',
    shortDescription:
      'Develop autonomous machines, assistive prosthetics, and smart renewable energy hardware.',
    overview:
      'Robotics engineers bridge mechanical design, embedded electronics, and control software to solve physical-world challenges in healthcare, agriculture, and clean energy.',
    requiredSkills: ['Problem Solving', 'Programming', 'Scientific Inquiry', 'Strategic Thinking'],
    relevantSubjects: ['Physics', 'Mathematics', 'Computer Science'],
    interests: ['Building Digital Tools & Apps', 'Sustainability & Environment'],
    strengths: ['Analytical Thinking', 'Curiosity & Experimentation', 'Resilience Under Pressure'],
    preferredActivities: ['Solving coding or math challenges', 'Running lab experiments & research'],
    learningRoadmap: [
      { phase: 'Stage 1', title: 'Mechanics & Circuits', description: 'Learn CAD modeling, basic electronics, and microcontroller programming (Arduino/ESP32).' },
      { phase: 'Stage 2', title: 'Control Systems & Embedded C++', description: 'Program sensors, actuators, and feedback loops for autonomous movement.' },
      { phase: 'Stage 3', title: 'ROS & Computer Vision', description: 'Use Robot Operating System (ROS 2) and vision libraries for perception.' },
      { phase: 'Stage 4', title: 'Hardware Prototypes', description: 'Enter robotics competitions or build assistive devices for local communities.' },
    ],
    suggestedCourses: [
      { title: 'Modern Robotics Specialization', provider: 'Northwestern / Coursera', type: 'Certification' },
      { title: 'Embedded Systems Engineering', provider: 'MIT OpenCourseWare', type: 'Course' },
    ],
    growthOutlook: 'Strong Growth (+14% across automation & clean energy)',
  },
  {
    id: 'car-clinical-physician',
    slug: 'clinical-physician-surgeon',
    title: 'Physician & Community Health Specialist',
    category: 'Medicine and Healthcare',
    shortDescription:
      'Diagnose, treat, and prevent illness while advancing equitable healthcare access for diverse communities.',
    overview:
      'Modern medicine welcomes compassionate thinkers and decisive problem solvers of all backgrounds — whether in surgery, pediatrics, psychiatry, or community medicine.',
    requiredSkills: ['Empathy & Care', 'Scientific Inquiry', 'Problem Solving', 'Leadership'],
    relevantSubjects: ['Biology', 'Chemistry', 'Psychology'],
    interests: ['Healthcare & Helping People Heal', 'Discovering How Nature Works'],
    strengths: ['Compassion & Patience', 'Resilience Under Pressure', 'Attention to Detail'],
    preferredActivities: ['Caring for patients or community health', 'Running lab experiments & research'],
    learningRoadmap: [
      { phase: 'Stage 1', title: 'Pre-Medical Sciences', description: 'Build deep fluency in human biology, organic chemistry, and biochemistry.' },
      { phase: 'Stage 2', title: 'Clinical Shadowing & Volunteering', description: 'Gain hands-on perspective in community clinics and patient advocacy.' },
      { phase: 'Stage 3', title: 'Medical School & Rotations', description: 'Complete clinical rotations across internal medicine, surgery, and family care.' },
      { phase: 'Stage 4', title: 'Residency & Specialization', description: 'Specialize in a chosen medical discipline and lead patient-centered research.' },
    ],
    suggestedCourses: [
      { title: 'Anatomy & Physiology Foundations', provider: 'Khan Academy / OpenStax', type: 'Course' },
      { title: 'Social Determinants of Health', provider: 'Johns Hopkins / Coursera', type: 'Certification' },
    ],
    growthOutlook: 'Essential & Resilient Demand Worldwide',
  },
  {
    id: 'car-nursing-health-informatics',
    slug: 'nursing-health-informatics-lead',
    title: 'Nurse Practitioner & Health Informatics Lead',
    category: 'Medicine and Healthcare',
    shortDescription:
      'Deliver holistic patient care while using clinical data systems to make hospitals safer and fairer.',
    overview:
      'Advanced practice nurses and clinical informaticists are indispensable healthcare leaders who combine bedside empathy with medical diagnostics and digital health analytics.',
    requiredSkills: ['Empathy & Care', 'Data Analysis', 'Leadership', 'Problem Solving'],
    relevantSubjects: ['Biology', 'Psychology', 'Computer Science'],
    interests: ['Healthcare & Helping People Heal', 'Data, Logic & Puzzles'],
    strengths: ['Compassion & Patience', 'Clear Communication', 'Collaborative Teamwork'],
    preferredActivities: ['Caring for patients or community health', 'Leading club projects or events'],
    learningRoadmap: [
      { phase: 'Stage 1', title: 'Nursing & Clinical Foundations', description: 'Complete Bachelor of Science in Nursing (BSN) and clinical licensure.' },
      { phase: 'Stage 2', title: 'Bedside & Community Practice', description: 'Develop triage, patient education, and interdisciplinary care skills.' },
      { phase: 'Stage 3', title: 'Health Data & Informatics', description: 'Learn electronic health record systems, clinical quality metrics, and patient safety.' },
      { phase: 'Stage 4', title: 'Advanced Practice Certification', description: 'Pursue MSN/NP or Nursing Informatics certification.' },
    ],
    suggestedCourses: [
      { title: 'Health Informatics Specialization', provider: 'Johns Hopkins / Coursera', type: 'Certification' },
      { title: 'Compassionate Care & Clinical Communication', provider: 'Stanford Online', type: 'Course' },
    ],
    growthOutlook: 'Rapid Growth (+38% for Nurse Practitioners)',
  },
  {
    id: 'car-ux-product-designer',
    slug: 'ux-product-designer',
    title: 'UX / Inclusive Product Designer',
    category: 'Arts and Design',
    shortDescription:
      'Craft intuitive digital interfaces, accessible experiences, and human-centered design systems.',
    overview:
      'UX and product designers blend visual artistry, psychology, and user research so everyone — regardless of background or ability — can use technology effortlessly.',
    requiredSkills: ['Visual Design', 'User Research', 'Empathy & Care', 'Problem Solving'],
    relevantSubjects: ['Art & Design', 'Psychology', 'Computer Science'],
    interests: ['Visual Storytelling & Art', 'Building Digital Tools & Apps'],
    strengths: ['Creativity & Imagination', 'Clear Communication', 'Attention to Detail'],
    preferredActivities: ['Designing prototypes or interfaces', 'Explaining tricky topics to peers'],
    learningRoadmap: [
      { phase: 'Stage 1', title: 'Visual & Typography Basics', description: 'Study color contrast, hierarchy, layout grids, and accessibility principles.' },
      { phase: 'Stage 2', title: 'UX Research & Wireframing', description: 'Conduct user interviews, journey mapping, and usability testing.' },
      { phase: 'Stage 3', title: 'Interactive Prototyping', description: 'Master Figma components, design tokens, and responsive prototyping.' },
      { phase: 'Stage 4', title: 'Case Study Portfolio', description: 'Publish 3 end-to-end inclusive product case studies.' },
    ],
    suggestedCourses: [
      { title: 'Google UX Design Professional Certificate', provider: 'Coursera', type: 'Certification' },
      { title: 'Inclusive Design & Accessibility', provider: 'Interaction Design Foundation', type: 'Course' },
    ],
    growthOutlook: 'High Growth (+16% across digital product teams)',
  },
  {
    id: 'car-creative-director-media',
    slug: 'creative-director-storyteller',
    title: 'Creative Director & Multimedia Producer',
    category: 'Arts and Design',
    shortDescription:
      'Lead visual campaigns, documentary storytelling, and brand experiences that challenge stereotypes.',
    overview:
      'Creative directors guide illustrators, filmmakers, writers, and designers to craft stories that shape culture and represent diverse voices authentically.',
    requiredSkills: ['Visual Design', 'Public Speaking', 'Leadership', 'Strategic Thinking'],
    relevantSubjects: ['Art & Design', 'Literature & Writing', 'Civics & History'],
    interests: ['Visual Storytelling & Art', 'Leading Teams & Entrepreneurship'],
    strengths: ['Creativity & Imagination', 'Clear Communication', 'Collaborative Teamwork'],
    preferredActivities: ['Designing prototypes or interfaces', 'Leading club projects or events'],
    learningRoadmap: [
      { phase: 'Stage 1', title: 'Visual Craft & Storytelling', description: 'Build skills in graphic design, motion graphics, or film editing.' },
      { phase: 'Stage 2', title: 'Narrative Strategy', description: 'Learn how campaigns communicate values cleanly across digital and print media.' },
      { phase: 'Stage 3', title: 'Creative Team Collaboration', description: 'Direct student publications, short films, or social-impact media campaigns.' },
      { phase: 'Stage 4', title: 'Portfolio & Creative Leadership', description: 'Curate multi-medium campaigns demonstrating vision and execution.' },
    ],
    suggestedCourses: [
      { title: 'Graphic Design Specialization', provider: 'CalArts / Coursera', type: 'Certification' },
      { title: 'Digital Storytelling & Media Impact', provider: 'FutureLearn', type: 'Course' },
    ],
    growthOutlook: 'Steady Growth in Digital Media & Brand Impact',
  },
  {
    id: 'car-product-manager',
    slug: 'ethical-product-business-strategist',
    title: 'Product Manager & Social Entrepreneur',
    category: 'Business and Management',
    shortDescription:
      'Guide cross-functional teams to launch sustainable ventures and high-impact products.',
    overview:
      'Product managers and entrepreneurs translate community needs into viable strategies, uniting engineering, design, finance, and ethical leadership.',
    requiredSkills: ['Leadership', 'Strategic Thinking', 'Data Analysis', 'Public Speaking'],
    relevantSubjects: ['Economics & Business', 'Mathematics', 'Computer Science'],
    interests: ['Leading Teams & Entrepreneurship', 'Building Digital Tools & Apps'],
    strengths: ['Clear Communication', 'Collaborative Teamwork', 'Analytical Thinking'],
    preferredActivities: ['Leading club projects or events', 'Designing prototypes or interfaces'],
    learningRoadmap: [
      { phase: 'Stage 1', title: 'Business & Market Foundations', description: 'Learn customer discovery, unit economics, and ethical business models.' },
      { phase: 'Stage 2', title: 'Analytics & Prioritization', description: 'Use SQL, spreadsheets, and A/B experiments to evaluate real impact.' },
      { phase: 'Stage 3', title: 'Cross-Functional Execution', description: 'Lead a student startup, hackathon team, or social enterprise initiative.' },
      { phase: 'Stage 4', title: 'Product Strategy Leadership', description: 'Master roadmapping, stakeholder alignment, and inclusive team culture.' },
    ],
    suggestedCourses: [
      { title: 'Digital Product Management', provider: 'University of Virginia / Coursera', type: 'Certification' },
      { title: 'Social Entrepreneurship & Impact', provider: 'Acumen Academy', type: 'Course' },
    ],
    growthOutlook: 'High Demand Across Tech & Social Enterprises',
  },
  {
    id: 'car-financial-analyst',
    slug: 'impact-finance-analyst',
    title: 'Impact Finance & ESG Analyst',
    category: 'Business and Management',
    shortDescription:
      'Evaluate investments, corporate equity metrics, and sustainable economic growth strategies.',
    overview:
      'Impact finance professionals use quantitative modeling and governance research to channel capital toward fair, sustainable, and accountable organizations.',
    requiredSkills: ['Financial Literacy', 'Data Analysis', 'Strategic Thinking', 'Problem Solving'],
    relevantSubjects: ['Economics & Business', 'Mathematics', 'Civics & History'],
    interests: ['Leading Teams & Entrepreneurship', 'Sustainability & Environment'],
    strengths: ['Analytical Thinking', 'Attention to Detail', 'Clear Communication'],
    preferredActivities: ['Solving coding or math challenges', 'Debating ethics, law, or social policy'],
    learningRoadmap: [
      { phase: 'Stage 1', title: 'Accounting & Financial Modeling', description: 'Build fluency in financial statements, Excel modeling, and valuation.' },
      { phase: 'Stage 2', title: 'Quantitative Data Tools', description: 'Learn Python or R for portfolio risk and ESG scoring analysis.' },
      { phase: 'Stage 3', title: 'ESG & Equity Frameworks', description: 'Study global reporting standards and gender-lens investing metrics.' },
      { phase: 'Stage 4', title: 'Industry Credentials', description: 'Prepare for CFA or Sustainable Investing certifications.' },
    ],
    suggestedCourses: [
      { title: 'Financial Markets & Valuation', provider: 'Yale / Coursera', type: 'Course' },
      { title: 'ESG & Sustainable Finance', provider: 'CFA Institute', type: 'Certification' },
    ],
    growthOutlook: 'Strong Growth (+12% in Sustainable Finance)',
  },
  {
    id: 'car-biomedical-researcher',
    slug: 'biomedical-climate-scientist',
    title: 'Biomedical & Climate Research Scientist',
    category: 'Science and Research',
    shortDescription:
      'Conduct laboratory and computational research to cure disease and safeguard ecosystems.',
    overview:
      'Scientific discovery thrives on diverse perspectives and rigorous inquiry. Researchers design experiments, publish peer-reviewed insights, and pioneer tomorrow’s breakthroughs.',
    requiredSkills: ['Scientific Inquiry', 'Data Analysis', 'Problem Solving', 'Public Speaking'],
    relevantSubjects: ['Biology', 'Chemistry', 'Mathematics'],
    interests: ['Discovering How Nature Works', 'Sustainability & Environment'],
    strengths: ['Curiosity & Experimentation', 'Attention to Detail', 'Analytical Thinking'],
    preferredActivities: ['Running lab experiments & research', 'Solving coding or math challenges'],
    learningRoadmap: [
      { phase: 'Stage 1', title: 'Experimental Foundations', description: 'Master lab safety, statistical analysis, and scientific writing.' },
      { phase: 'Stage 2', title: 'Undergraduate Research', description: 'Join a faculty lab or citizen-science project to co-author research posters.' },
      { phase: 'Stage 3', title: 'Computational Science', description: 'Combine Python/R bioinformatics or climate modeling with wet-lab skills.' },
      { phase: 'Stage 4', title: 'Graduate Fellowship & Publication', description: 'Pursue M.S./Ph.D. or R&D fellowships in biotech or climate science.' },
    ],
    suggestedCourses: [
      { title: 'Genomic Data Science', provider: 'Johns Hopkins / Coursera', type: 'Certification' },
      { title: 'Climate Science & Solutions', provider: 'edX', type: 'Course' },
    ],
    growthOutlook: 'Strong Growth (+17% in Life & Environmental Sciences)',
  },
  {
    id: 'car-data-scientist',
    slug: 'ethical-data-scientist',
    title: 'Data Scientist & Algorithmic Fairness Researcher',
    category: 'Science and Research',
    shortDescription:
      'Uncover patterns in complex datasets while auditing algorithms to eliminate hidden bias.',
    overview:
      'Data scientists apply statistics and machine learning to medicine, climate, and social policy — ensuring models serve all people fairly without replicating historical prejudice.',
    requiredSkills: ['Data Analysis', 'Programming', 'Scientific Inquiry', 'Problem Solving'],
    relevantSubjects: ['Mathematics', 'Computer Science', 'Psychology'],
    interests: ['Data, Logic & Puzzles', 'Discovering How Nature Works'],
    strengths: ['Analytical Thinking', 'Curiosity & Experimentation', 'Attention to Detail'],
    preferredActivities: ['Solving coding or math challenges', 'Running lab experiments & research'],
    learningRoadmap: [
      { phase: 'Stage 1', title: 'Probability & Statistics', description: 'Master hypothesis testing, regression, and statistical inference.' },
      { phase: 'Stage 2', title: 'Python, SQL & Visualization', description: 'Clean datasets, build SQL queries, and communicate insights clearly.' },
      { phase: 'Stage 3', title: 'Machine Learning & Fairness', description: 'Train predictive models and audit them for bias and transparency.' },
      { phase: 'Stage 4', title: 'Research & Domain Projects', description: 'Publish reproducible notebooks addressing education or health equity.' },
    ],
    suggestedCourses: [
      { title: 'Data Science MicroMasters', provider: 'MITx / edX', type: 'Certification' },
      { title: 'Fairness & Ethics in AI', provider: 'University of Helsinki', type: 'Course' },
    ],
    growthOutlook: 'Very High Growth (+35% projected demand)',
  },
  {
    id: 'car-civil-rights-attorney',
    slug: 'human-rights-public-policy-advocate',
    title: 'Civil Rights Lawyer & Public Policy Analyst',
    category: 'Law and Public Services',
    shortDescription:
      'Draft equitable legislation, defend constitutional rights, and reform institutional policies.',
    overview:
      'Legal and public policy leaders ensure laws protect equal access to education, workplace safety, and civic representation regardless of gender or background.',
    requiredSkills: ['Legal Reasoning', 'Public Speaking', 'Strategic Thinking', 'Empathy & Care'],
    relevantSubjects: ['Civics & History', 'Literature & Writing', 'Economics & Business'],
    interests: ['Advocacy, Policy & Justice', 'Leading Teams & Entrepreneurship'],
    strengths: ['Clear Communication', 'Analytical Thinking', 'Resilience Under Pressure'],
    preferredActivities: ['Debating ethics, law, or social policy', 'Leading club projects or events'],
    learningRoadmap: [
      { phase: 'Stage 1', title: 'Argumentation & Civic Foundations', description: 'Develop persuasive legal writing, debate, and constitutional literacy.' },
      { phase: 'Stage 2', title: 'Policy Internships & Clinics', description: 'Support legal aid nonprofits, student government, or legislative offices.' },
      { phase: 'Stage 3', title: 'Law School or MPP Degree', description: 'Specialize in civil rights, labor equality, or public administration.' },
      { phase: 'Stage 4', title: 'Bar Admission & Advocacy', description: 'Advocate in courts, public agencies, or international human rights bodies.' },
    ],
    suggestedCourses: [
      { title: 'Justice & Ethics in Public Policy', provider: 'Harvard / edX', type: 'Course' },
      { title: 'Human Rights Law & Gender Equality', provider: 'UN Women Training Centre', type: 'Certification' },
    ],
    growthOutlook: 'Steady Demand in Public Interest & Governance',
  },
  {
    id: 'car-diplomat-social-program-lead',
    slug: 'public-service-program-director',
    title: 'Public Service & Social Impact Director',
    category: 'Law and Public Services',
    shortDescription:
      'Design city and nonprofit programs that expand scholarships, mentorship, and safe communities.',
    overview:
      'Public service directors organize large-scale community initiatives, partnering with schools, governments, and nonprofits to turn equality goals into measurable reality.',
    requiredSkills: ['Leadership', 'Public Speaking', 'Legal Reasoning', 'Strategic Thinking'],
    relevantSubjects: ['Civics & History', 'Psychology', 'Economics & Business'],
    interests: ['Advocacy, Policy & Justice', 'Teaching & Mentoring Learners'],
    strengths: ['Collaborative Teamwork', 'Clear Communication', 'Compassion & Patience'],
    preferredActivities: ['Debating ethics, law, or social policy', 'Leading club projects or events'],
    learningRoadmap: [
      { phase: 'Stage 1', title: 'Community Organizing', description: 'Lead volunteer drives, campus inclusion committees, or civic outreach.' },
      { phase: 'Stage 2', title: 'Program Evaluation', description: 'Learn grant writing, budgeting, and impact measurement.' },
      { phase: 'Stage 3', title: 'Public Administration Training', description: 'Study public policy implementation and cross-sector partnerships.' },
      { phase: 'Stage 4', title: 'Director Leadership', description: 'Manage municipal or NGO initiatives promoting educational equity.' },
    ],
    suggestedCourses: [
      { title: 'Public Policy Analysis & Impact', provider: 'LSE / Coursera', type: 'Course' },
      { title: 'Nonprofit Leadership Certificate', provider: 'Philanthropy University', type: 'Certification' },
    ],
    growthOutlook: 'Consistent Need in Civic & Nonprofit Sectors',
  },
  {
    id: 'car-sports-scientist',
    slug: 'sports-scientist-performance-coach',
    title: 'Sports Scientist & Athletic Performance Coach',
    category: 'Sports and Fitness',
    shortDescription:
      'Apply biomechanics, nutrition, and inclusive coaching to help athletes of all genders excel.',
    overview:
      'Sports science dismantles myths about athleticism by grounding training in physiology, injury prevention, and empowering coaching leadership.',
    requiredSkills: ['Physical Coaching', 'Scientific Inquiry', 'Leadership', 'Empathy & Care'],
    relevantSubjects: ['Physical Education', 'Biology', 'Psychology'],
    interests: ['Athletics, Coaching & Wellness', 'Healthcare & Helping People Heal'],
    strengths: ['Resilience Under Pressure', 'Collaborative Teamwork', 'Compassion & Patience'],
    preferredActivities: ['Training athletes or leading fitness sessions', 'Caring for patients or community health'],
    learningRoadmap: [
      { phase: 'Stage 1', title: 'Kinesiology & Biomechanics', description: 'Study human movement, anatomy, and safe strength conditioning.' },
      { phase: 'Stage 2', title: 'Coaching & First-Aid Certification', description: 'Earn accredited coaching, CPR, and youth safeguarding credentials.' },
      { phase: 'Stage 3', title: 'Performance Analytics', description: 'Use wearable telemetry and sports psychology to support athletes.' },
      { phase: 'Stage 4', title: 'Team & Collegiate Coaching', description: 'Lead inclusive athletic programs and rehabilitation clinics.' },
    ],
    suggestedCourses: [
      { title: 'Science of Exercise & Performance', provider: 'CU Boulder / Coursera', type: 'Course' },
      { title: 'Certified Strength & Conditioning Foundations', provider: 'NASM / NSCA Prep', type: 'Certification' },
    ],
    growthOutlook: 'Growing Demand (+11% in Sports Wellness & Rehab)',
  },
  {
    id: 'car-physical-therapist',
    slug: 'sports-rehab-physiotherapist',
    title: 'Sports Physiotherapist & Wellness Educator',
    category: 'Sports and Fitness',
    shortDescription:
      'Restore mobility, prevent sports injuries, and champion equitable athletic rehabilitation.',
    overview:
      'Physiotherapists combine deep anatomical knowledge with hands-on care to empower patients and athletes to recover strength and confidence.',
    requiredSkills: ['Physical Coaching', 'Empathy & Care', 'Problem Solving', 'Scientific Inquiry'],
    relevantSubjects: ['Physical Education', 'Biology', 'Chemistry'],
    interests: ['Athletics, Coaching & Wellness', 'Healthcare & Helping People Heal'],
    strengths: ['Compassion & Patience', 'Resilience Under Pressure', 'Attention to Detail'],
    preferredActivities: ['Training athletes or leading fitness sessions', 'Caring for patients or community health'],
    learningRoadmap: [
      { phase: 'Stage 1', title: 'Exercise Science Degree', description: 'Complete coursework in anatomy, kinesiology, and physiology.' },
      { phase: 'Stage 2', title: 'Clinical Rehabilitation Hours', description: 'Assist licensed physical therapists in sports and hospital settings.' },
      { phase: 'Stage 3', title: 'Doctor of Physical Therapy (DPT)', description: 'Complete clinical rotations in orthopedics and neuromuscular rehab.' },
      { phase: 'Stage 4', title: 'Board Licensure & Practice', description: 'Launch inclusive community wellness and injury-prevention programs.' },
    ],
    suggestedCourses: [
      { title: 'Musculoskeletal Anatomy', provider: 'HarvardX / edX', type: 'Course' },
      { title: 'Athletic Injury Prevention', provider: 'FutureLearn', type: 'Course' },
    ],
    growthOutlook: 'High Growth (+15% in Rehabilitation Care)',
  },
  {
    id: 'car-stem-educator',
    slug: 'inclusive-stem-educator',
    title: 'Inclusive STEM & Humanities Educator',
    category: 'Education',
    shortDescription:
      'Inspire classrooms where every student feels confident exploring science, arts, and leadership.',
    overview:
      'Educators shape the earliest beliefs students form about what they can achieve. Inclusive teaching breaks classroom bias before stereotypes take root.',
    requiredSkills: ['Curriculum Design', 'Public Speaking', 'Empathy & Care', 'Leadership'],
    relevantSubjects: ['Literature & Writing', 'Mathematics', 'Computer Science', 'Psychology'],
    interests: ['Teaching & Mentoring Learners', 'Discovering How Nature Works'],
    strengths: ['Clear Communication', 'Compassion & Patience', 'Creativity & Imagination'],
    preferredActivities: ['Explaining tricky topics to peers', 'Leading club projects or events'],
    learningRoadmap: [
      { phase: 'Stage 1', title: 'Subject Mastery & Pedagogy', description: 'Pair deep subject knowledge with inclusive, active-learning methods.' },
      { phase: 'Stage 2', title: 'Peer Tutoring & Workshops', description: 'Mentor younger students in coding clubs, science fairs, or writing labs.' },
      { phase: 'Stage 3', title: 'Teaching Credential & Practicum', description: 'Complete supervised classroom instruction and bias-free assessment design.' },
      { phase: 'Stage 4', title: 'Curriculum Innovation', description: 'Design project-based curricula celebrating diverse role models.' },
    ],
    suggestedCourses: [
      { title: 'Inclusive Teaching for Equitable Classrooms', provider: 'ColumbiaX / edX', type: 'Course' },
      { title: 'Modern Learning Design Certificate', provider: 'ISTE', type: 'Certification' },
    ],
    growthOutlook: 'Vital & High-Impact Career Globally',
  },
  {
    id: 'car-edtech-learning-architect',
    slug: 'edtech-learning-architect',
    title: 'EdTech Curriculum & Learning Architect',
    category: 'Education',
    shortDescription:
      'Build interactive digital courses, simulations, and barrier-free learning platforms.',
    overview:
      'Learning architects combine pedagogy, storytelling, and educational technology to reach learners everywhere — regardless of geography or social expectations.',
    requiredSkills: ['Curriculum Design', 'Visual Design', 'User Research', 'Programming'],
    relevantSubjects: ['Psychology', 'Computer Science', 'Art & Design', 'Literature & Writing'],
    interests: ['Teaching & Mentoring Learners', 'Building Digital Tools & Apps'],
    strengths: ['Creativity & Imagination', 'Clear Communication', 'Curiosity & Experimentation'],
    preferredActivities: ['Explaining tricky topics to peers', 'Designing prototypes or interfaces'],
    learningRoadmap: [
      { phase: 'Stage 1', title: 'Instructional Design Models', description: 'Learn backward design, formative assessment, and accessible multimedia.' },
      { phase: 'Stage 2', title: 'Interactive Learning Tools', description: 'Create interactive quizzes, simulations, and micro-learning modules.' },
      { phase: 'Stage 3', title: 'Learner Analytics', description: 'Use feedback data to close engagement gaps across student groups.' },
      { phase: 'Stage 4', title: 'EdTech Product Portfolio', description: 'Launch open educational resources (OER) for underserved learners.' },
    ],
    suggestedCourses: [
      { title: 'Instructional Design MicroMasters', provider: 'UMGC / edX', type: 'Certification' },
      { title: 'Designing Accessible Digital Learning', provider: 'CAST UDL', type: 'Course' },
    ],
    growthOutlook: 'Strong Growth (+13% in Digital Education)',
  },
];
