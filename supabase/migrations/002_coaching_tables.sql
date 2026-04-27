-- Migration 002: Coaching Tables
-- Run AFTER 001_create_tables.sql

-- COACHING_PROFILES
create table public.coaching_profiles (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null unique references public.users(id) on delete cascade,
  coaching_tone text default 'steady' check (
    coaching_tone in ('hype','steady','logical','friend')
  ),
  weekly_focus text,
  fading_level int default 0 check (fading_level between 0 and 5),
  consecutive_sessions_completed int default 0,
  total_restarts int default 0,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- DAILY_CHECKINS
create table public.daily_checkins (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.users(id) on delete cascade,
  checkin_date date not null,
  energy_score int check (energy_score between 1 and 5),
  win_text text,
  barrier_type text check (barrier_type in (
    'overwhelmed','life_stuff','dont_know_where_to_start',
    'feeling_behind','none','other'
  )),
  barrier_text text,
  coach_response text,
  reframe_triggered boolean default false,
  reframe_helpful boolean,
  created_at timestamptz default now(),
  unique(user_id, checkin_date)
);
create index idx_checkins_user_date on public.daily_checkins(user_id, checkin_date);

-- WIN_LOG
create table public.win_log (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.users(id) on delete cascade,
  win_text text not null,
  win_type text check (win_type in (
    'sprint_complete','quiz_score','streak_milestone',
    'checkin_entry','accuracy_improvement','coach_detected'
  )),
  source_id uuid,
  xp_bonus int default 0,
  logged_at timestamptz default now()
);
create index idx_wins_user on public.win_log(user_id, logged_at desc);

-- BARRIER_LOG
create table public.barrier_log (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.users(id) on delete cascade,
  barrier_type text not null,
  barrier_text text,
  session_date date not null,
  resolved boolean default false,
  resolution_note text,
  logged_at timestamptz default now()
);
create index idx_barriers_user on public.barrier_log(user_id, logged_at desc);
