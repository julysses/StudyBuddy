-- Migration 003: Row Level Security
-- Run AFTER 002_coaching_tables.sql

-- Enable RLS on every table
alter table public.users enable row level security;
alter table public.courses enable row level security;
alter table public.units enable row level security;
alter table public.study_kits enable row level security;
alter table public.quizzes enable row level security;
alter table public.quiz_attempts enable row level security;
alter table public.study_schedule enable row level security;
alter table public.sprint_sessions enable row level security;
alter table public.user_progress enable row level security;
alter table public.audio_kits enable row level security;
alter table public.coaching_profiles enable row level security;
alter table public.daily_checkins enable row level security;
alter table public.win_log enable row level security;
alter table public.barrier_log enable row level security;

-- Users: own row only
create policy "users_self" on public.users
  for all using (auth.uid() = id) with check (auth.uid() = id);

-- Courses: own rows only
create policy "courses_owner" on public.courses
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- Units: via owned course
create policy "units_via_course" on public.units
  for all using (exists (
    select 1 from public.courses c
    where c.id = units.course_id and c.user_id = auth.uid()
  ));

-- Study kits: via owned unit
create policy "kits_via_unit" on public.study_kits
  for all using (exists (
    select 1 from public.units u
    join public.courses c on c.id = u.course_id
    where u.id = study_kits.unit_id and c.user_id = auth.uid()
  ));

-- Quizzes: via owned unit
create policy "quizzes_via_unit" on public.quizzes
  for all using (exists (
    select 1 from public.units u
    join public.courses c on c.id = u.course_id
    where u.id = quizzes.unit_id and c.user_id = auth.uid()
  ));

-- Audio kits: via owned unit
create policy "audio_via_unit" on public.audio_kits
  for all using (exists (
    select 1 from public.units u
    join public.courses c on c.id = u.course_id
    where u.id = audio_kits.unit_id and c.user_id = auth.uid()
  ));

-- All user_id-based tables
create policy "quiz_attempts_owner" on public.quiz_attempts
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

create policy "schedule_owner" on public.study_schedule
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

create policy "sprints_owner" on public.sprint_sessions
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

create policy "progress_owner" on public.user_progress
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

create policy "coaching_profiles_owner" on public.coaching_profiles
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

create policy "checkins_owner" on public.daily_checkins
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

create policy "wins_owner" on public.win_log
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

create policy "barriers_owner" on public.barrier_log
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
