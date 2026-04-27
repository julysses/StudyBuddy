-- Migration 001: Core Tables
-- Run in Supabase SQL editor FIRST

-- USERS (extends auth.users)
create table public.users (
  id uuid primary key references auth.users(id) on delete cascade,
  email text not null unique,
  full_name text,
  adhd_profile jsonb default '{}'::jsonb,
  notification_prefs jsonb default '{"push": true, "email": true}'::jsonb,
  onboarding_complete boolean default false,
  created_at timestamptz default now()
);

-- COURSES
create table public.courses (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.users(id) on delete cascade,
  title text not null,
  subject_type text check (subject_type in ('STEM','Humanities','Law','Business','Pre-Med','Other')),
  exam_date date not null,
  daily_hours numeric(3,1) not null check (daily_hours between 0.5 and 8.0),
  schedule_mode text default 'standard' check (schedule_mode in ('standard','quick_start')),
  created_at timestamptz default now()
);
create index idx_courses_user on public.courses(user_id);

-- UNITS
create table public.units (
  id uuid primary key default gen_random_uuid(),
  course_id uuid not null references public.courses(id) on delete cascade,
  title text not null,
  raw_content text not null,
  source_type text check (source_type in ('pdf','docx','youtube','text','audio','image')),
  source_url text,
  complexity_score int check (complexity_score between 1 and 10),
  order_index int default 0,
  created_at timestamptz default now()
);
create index idx_units_course on public.units(course_id);

-- STUDY_KITS
create table public.study_kits (
  id uuid primary key default gen_random_uuid(),
  unit_id uuid not null unique references public.units(id) on delete cascade,
  big_picture text,
  mnemonic_vault jsonb default '[]'::jsonb,
  eli5 jsonb default '[]'::jsonb,
  color_map jsonb default '[]'::jsonb,
  concept_scores jsonb default '[]'::jsonb,
  generated_at timestamptz default now()
);

-- QUIZZES
create table public.quizzes (
  id uuid primary key default gen_random_uuid(),
  unit_id uuid not null unique references public.units(id) on delete cascade,
  questions jsonb not null,
  answers jsonb not null,
  created_at timestamptz default now()
);

-- QUIZ_ATTEMPTS
create table public.quiz_attempts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.users(id) on delete cascade,
  quiz_id uuid not null references public.quizzes(id) on delete cascade,
  responses jsonb not null,
  confidence_scores jsonb default '[]'::jsonb,
  score numeric(5,2),
  weak_spots jsonb default '[]'::jsonb,
  attempted_at timestamptz default now()
);
create index idx_quiz_attempts_user on public.quiz_attempts(user_id);

-- STUDY_SCHEDULE
create table public.study_schedule (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.users(id) on delete cascade,
  course_id uuid not null references public.courses(id) on delete cascade,
  scheduled_date date not null,
  sprint_count int not null,
  topics jsonb not null,
  status text default 'pending' check (status in ('pending','in_progress','completed','missed')),
  completed_at timestamptz
);
create index idx_schedule_user_date on public.study_schedule(user_id, scheduled_date);

-- SPRINT_SESSIONS
create table public.sprint_sessions (
  id uuid primary key default gen_random_uuid(),
  schedule_id uuid references public.study_schedule(id) on delete cascade,
  user_id uuid not null references public.users(id) on delete cascade,
  unit_id uuid references public.units(id),
  started_at timestamptz default now(),
  completed_at timestamptz,
  duration_sec int,
  xp_earned int default 0
);

-- USER_PROGRESS
create table public.user_progress (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.users(id) on delete cascade,
  course_id uuid references public.courses(id) on delete cascade,
  total_xp int default 0,
  current_level int default 1,
  current_streak int default 0,
  longest_streak int default 0,
  last_session_at timestamptz,
  badges jsonb default '[]'::jsonb,
  unique(user_id, course_id)
);

-- AUDIO_KITS
create table public.audio_kits (
  id uuid primary key default gen_random_uuid(),
  unit_id uuid not null unique references public.units(id) on delete cascade,
  script_text text not null,
  audio_url text,
  duration_sec int,
  generated_at timestamptz default now()
);
