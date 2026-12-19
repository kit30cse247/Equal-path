-- EqualPath Row Level Security (RLS) Policies

alter table public.profiles enable row level security;
alter table public.careers enable row level security;
alter table public.skills enable row level security;
alter table public.career_skills enable row level security;
alter table public.awareness_articles enable row level security;
alter table public.surveys enable row level security;
alter table public.survey_questions enable row level security;
alter table public.survey_responses enable row level security;
alter table public.saved_careers enable row level security;

-- Helper function to check admin role without recursion
create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.profiles
    where id = auth.uid() and role = 'admin'
  );
$$;

-- PROFILES
create policy "Users can view own profile"
  on public.profiles for select
  using (auth.uid() = id or public.is_admin());

create policy "Users can update own non-role profile fields"
  on public.profiles for update
  using (auth.uid() = id)
  with check (
    auth.uid() = id
    and role = (select p.role from public.profiles p where p.id = auth.uid())
  );

create policy "Users can insert own profile"
  on public.profiles for insert
  with check (auth.uid() = id and role = 'student');

-- CAREERS & SKILLS (Public read for published; Admin write)
create policy "Anyone can read published careers"
  on public.careers for select
  using (is_published = true or public.is_admin());

create policy "Admins can manage careers"
  on public.careers for all
  using (public.is_admin())
  with check (public.is_admin());

create policy "Anyone can read skills"
  on public.skills for select
  using (true);

create policy "Admins can manage skills"
  on public.skills for all
  using (public.is_admin())
  with check (public.is_admin());

create policy "Anyone can read career_skills"
  on public.career_skills for select
  using (true);

create policy "Admins can manage career_skills"
  on public.career_skills for all
  using (public.is_admin())
  with check (public.is_admin());

-- AWARENESS ARTICLES (Public read for published; Admin full CRUD)
create policy "Anyone can read published awareness articles"
  on public.awareness_articles for select
  using (is_published = true or public.is_admin());

create policy "Admins can manage awareness articles"
  on public.awareness_articles for all
  using (public.is_admin())
  with check (public.is_admin());

-- SURVEYS & SURVEY QUESTIONS (Public read active; Admin write)
create policy "Anyone can read active surveys"
  on public.surveys for select
  using (is_active = true or public.is_admin());

create policy "Admins can manage surveys"
  on public.surveys for all
  using (public.is_admin())
  with check (public.is_admin());

create policy "Anyone can read survey questions"
  on public.survey_questions for select
  using (true);

create policy "Admins can manage survey questions"
  on public.survey_questions for all
  using (public.is_admin())
  with check (public.is_admin());

-- SURVEY RESPONSES (Anonymous insert allowed; public aggregate read of approved only; admin moderation)
create policy "Anyone can submit an anonymous survey response"
  on public.survey_responses for insert
  with check (
    moderation_status = 'approved'
    and institution_equality_rating between 1 and 5
  );

create policy "Public can view approved anonymous survey responses for analytics"
  on public.survey_responses for select
  using (moderation_status = 'approved' or public.is_admin());

create policy "Admins can update or delete survey responses for moderation"
  on public.survey_responses for update
  using (public.is_admin())
  with check (public.is_admin());

create policy "Admins can delete survey responses"
  on public.survey_responses for delete
  using (public.is_admin());

-- SAVED CAREERS (Strictly owner-only)
create policy "Students can view own saved careers"
  on public.saved_careers for select
  using (auth.uid() = user_id);

create policy "Students can insert own saved careers"
  on public.saved_careers for insert
  with check (auth.uid() = user_id);

create policy "Students can delete own saved careers"
  on public.saved_careers for delete
  using (auth.uid() = user_id);
