-- EqualPath Database Schema (PostgreSQL / Supabase)
-- Tables: profiles, careers, skills, career_skills, awareness_articles,
--         surveys, survey_questions, survey_responses, saved_careers

create extension if not exists "pgcrypto";

-- 1. Profiles (extends auth.users; deliberately excludes gender fields)
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null check (char_length(trim(full_name)) >= 2),
  email text not null unique,
  role text not null default 'student' check (role in ('student', 'admin')),
  institution text default '',
  education_level text default 'Undergraduate',
  interests text[] not null default '{}',
  favorite_subjects text[] not null default '{}',
  skills text[] not null default '{}',
  strengths text[] not null default '{}',
  preferred_activities text[] not null default '{}',
  career_goal text default '',
  has_completed_survey boolean not null default false,
  recently_viewed_articles uuid[] not null default '{}',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 2. Careers
create table if not exists public.careers (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  category text not null check (
    category in (
      'Engineering and Technology',
      'Medicine and Healthcare',
      'Arts and Design',
      'Business and Management',
      'Science and Research',
      'Law and Public Services',
      'Sports and Fitness',
      'Education'
    )
  ),
  short_description text not null,
  overview text not null,
  required_skills text[] not null default '{}',
  relevant_subjects text[] not null default '{}',
  interests text[] not null default '{}',
  strengths text[] not null default '{}',
  preferred_activities text[] not null default '{}',
  learning_roadmap jsonb not null default '[]'::jsonb,
  suggested_courses jsonb not null default '[]'::jsonb,
  growth_outlook text not null default 'High Growth',
  is_published boolean not null default true,
  created_at timestamptz not null default now()
);

-- 3. Skills (normalized skill catalog + relational bridge to careers)
create table if not exists public.skills (
  id uuid primary key default gen_random_uuid(),
  name text not null unique,
  skill_group text not null,
  description text not null default ''
);

create table if not exists public.career_skills (
  career_id uuid not null references public.careers(id) on delete cascade,
  skill_id uuid not null references public.skills(id) on delete cascade,
  importance integer not null default 3 check (importance between 1 and 5),
  primary key (career_id, skill_id)
);

-- 4. Awareness Articles
create table if not exists public.awareness_articles (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  category text not null check (
    category in ('Education', 'Technology', 'Leadership', 'Sports', 'Society')
  ),
  article_type text not null default 'article' check (
    article_type in ('article', 'story', 'resource')
  ),
  summary text not null,
  content text not null,
  author_name text not null default 'EqualPath Editorial Team',
  read_time_minutes integer not null default 4 check (read_time_minutes > 0),
  featured boolean not null default false,
  is_published boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 5. Surveys
create table if not exists public.surveys (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  description text not null,
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

-- 6. Survey Questions
create table if not exists public.survey_questions (
  id uuid primary key default gen_random_uuid(),
  survey_id uuid not null references public.surveys(id) on delete cascade,
  question_order integer not null,
  question_key text not null,
  prompt text not null,
  question_type text not null check (
    question_type in ('yes_no', 'multiple_choice', 'rating', 'open_text')
  ),
  options jsonb not null default '[]'::jsonb,
  is_required boolean not null default true,
  unique (survey_id, question_key)
);

-- 7. Survey Responses (strictly anonymous: no user_id, name, email, or phone)
create table if not exists public.survey_responses (
  id uuid primary key default gen_random_uuid(),
  survey_id uuid not null references public.surveys(id) on delete cascade,
  category_focus text not null default 'Education',
  discouraged_by_gender text not null check (discouraged_by_gender in ('Yes', 'No', 'Unsure')),
  stereotypes_influence text not null check (stereotypes_influence in ('Strongly Agree', 'Agree', 'Neutral', 'Disagree')),
  unequal_treatment text not null check (unequal_treatment in ('Yes', 'No', 'Prefer not to say')),
  institution_equality_rating integer not null check (institution_equality_rating between 1 and 5),
  primary_challenge text not null,
  suggested_changes text default '',
  answers jsonb not null default '{}'::jsonb,
  moderation_status text not null default 'approved' check (moderation_status in ('approved', 'flagged', 'archived')),
  submitted_at timestamptz not null default now()
);

-- 8. Saved Careers
create table if not exists public.saved_careers (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  career_id uuid not null references public.careers(id) on delete cascade,
  notes text default '',
  created_at timestamptz not null default now(),
  unique (user_id, career_id)
);

-- Trigger to auto-create profile on Supabase Auth signup
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, full_name, email, role)
  values (
    new.id,
    coalesce(new.raw_user_meta_data->>'full_name', split_part(new.email, '@', 1)),
    new.email,
    case
      when coalesce(new.raw_user_meta_data->>'role', 'student') = 'admin' then 'student'
      else 'student'
    end
  )
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();
