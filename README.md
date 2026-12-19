# EqualPath – Breaking Gender Barriers

> **"Your Talent. Your Future. No Gender Limits."**
> **"Equal Opportunities. Unlimited Possibilities. Your Future Has No Gender."**

EqualPath is an inclusive educational and social-impact web application built with **React, TypeScript, Tailwind CSS, Recharts, Lucide React, and Supabase**.

## Key Features

- **Home & About EqualPath:** Clear mission statement, gender stereotype education, illustrative sample statistics, and clearly labelled fictional student testimonials.
- **Awareness Hub:** Browseable and searchable articles, pioneer stories, educator toolkits across Education, Technology, Leadership, Sports, and Society, interactive **Myth vs. Fact** cards, and an interactive **Equality Literacy Quiz**.
- **Skill-Based Career Explorer:** Recommends careers across all 8 disciplines strictly from interests, favorite subjects, skills, strengths, preferred activities, and career goals — **zero gender inputs or assumptions**.
- **Anonymous Student Survey:** Collects experiences without storing names, emails, phone numbers, or user IDs, paired with clear privacy safeguards.
- **Feedback Analytics Dashboard:** Interactive Recharts Bar, Pie, and Doughnut visualizations with category/period filters and dynamic AI Insights summaries (clearly distinguishing demonstration baseline data from live submissions).
- **Student & Admin Dashboards:** Role-based access control separating student progress/saved careers from admin content management and anonymous feedback moderation.
- **EqualPath AI Assistant:** Uses a secure Supabase Edge Function (`supabase/functions/equalpath-ai`) when configured and automatically operates in a clearly labelled local simulation mode when no external AI key is attached.

## Local Development

```bash
npm install
npm run dev
```

## Supabase Setup (Optional Live Backend)

The application works immediately out-of-the-box in **Demo Mode** (persisting accounts, saved careers, survey submissions, and admin edits in browser storage). To connect a live Supabase project:

1. Copy `.env.example` to `.env` and set `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY`.
2. Run the SQL files in order inside your Supabase SQL Editor:
   - `supabase/schema.sql` (creates `profiles`, `careers`, `skills`, `career_skills`, `awareness_articles`, `surveys`, `survey_questions`, `survey_responses`, `saved_careers`)
   - `supabase/rls.sql` (enables Row Level Security policies)
   - `supabase/seed.sql` (populates initial survey questions and skill definitions)
3. (Optional) Deploy `supabase/functions/equalpath-ai/index.ts` and set `OPENAI_API_KEY` via `supabase secrets set`.

## Prototype Demo Accounts (Testing Only)

- **Demo Student:** `student@equalpath.edu` / `StudentPass!2026`
- **Demo Admin:** `admin@equalpath.edu` / `EqualPathAdmin!2026` (or configure `VITE_DEMO_ADMIN_EMAIL` / `VITE_DEMO_ADMIN_PASSWORD` in `.env`)
