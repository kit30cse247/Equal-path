-- EqualPath Seed Data (Illustrative Demonstration Data)
-- Run after schema.sql and rls.sql in Supabase SQL Editor.

insert into public.surveys (id, slug, title, description, is_active)
values (
  '11111111-1111-1111-1111-111111111111',
  'student-gender-equality-2026',
  'Student Gender Equality & Career Freedom Survey',
  'An anonymous survey capturing student experiences with subject selection, classroom inclusion, and career stereotypes.',
  true
)
on conflict (slug) do nothing;

insert into public.survey_questions (survey_id, question_order, question_key, prompt, question_type, options, is_required)
values
  ('11111111-1111-1111-1111-111111111111', 1, 'discouraged_by_gender', 'Have you ever been discouraged from choosing a subject because of your gender?', 'yes_no', '["Yes","No","Unsure"]'::jsonb, true),
  ('11111111-1111-1111-1111-111111111111', 2, 'stereotypes_influence', 'Do you think gender stereotypes influence career decisions?', 'multiple_choice', '["Strongly Agree","Agree","Neutral","Disagree"]'::jsonb, true),
  ('11111111-1111-1111-1111-111111111111', 3, 'unequal_treatment', 'Have you experienced unequal treatment in educational environments?', 'yes_no', '["Yes","No","Prefer not to say"]'::jsonb, true),
  ('11111111-1111-1111-1111-111111111111', 4, 'institution_equality_rating', 'Do you believe your institution provides equal opportunities? (1 = Not at all, 5 = Completely)', 'rating', '[1,2,3,4,5]'::jsonb, true),
  ('11111111-1111-1111-1111-111111111111', 5, 'primary_challenge', 'Which barrier most affects students pursuing non-traditional fields?', 'multiple_choice', '["Peer & Family Expectations","Lack of Role Models","Classroom Bias","Unsafe or Unwelcoming Spaces","Limited Mentorship"]'::jsonb, true),
  ('11111111-1111-1111-1111-111111111111', 6, 'suggested_changes', 'What changes would you like to see to improve gender equality?', 'open_text', '[]'::jsonb, false)
on conflict (survey_id, question_key) do nothing;

insert into public.skills (name, skill_group, description) values
  ('Problem Solving', 'Analytical', 'Breaking down complex challenges into structured solutions'),
  ('Programming', 'Technical', 'Writing software, scripts, and computational models'),
  ('Data Analysis', 'Analytical', 'Interpreting quantitative trends and evidence'),
  ('Empathy & Care', 'Interpersonal', 'Supporting people attentively and compassionately'),
  ('Visual Design', 'Creative', 'Communicating ideas through layout, color, and composition'),
  ('Public Speaking', 'Communication', 'Presenting arguments and inspiring groups clearly'),
  ('Scientific Inquiry', 'Analytical', 'Formulating hypotheses and testing them systematically'),
  ('Leadership', 'Management', 'Coordinating teams toward shared goals'),
  ('Strategic Thinking', 'Management', 'Planning long-term outcomes and resource allocation'),
  ('Physical Coaching', 'Athletic', 'Guiding physical training, resilience, and wellness'),
  ('Curriculum Design', 'Educational', 'Structuring engaging learning experiences'),
  ('Legal Reasoning', 'Analytical', 'Evaluating policy, rights, and evidence fairly')
on conflict (name) do nothing;
