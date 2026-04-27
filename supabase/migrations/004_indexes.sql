-- Migration 004: Additional Performance Indexes
-- Run AFTER 003_rls_policies.sql

-- Sprint sessions: fast lookup by user + date range
create index if not exists idx_sprint_sessions_user_started
  on public.sprint_sessions(user_id, started_at desc);

-- Study schedule: compound for dashboard query (user + status + date)
create index if not exists idx_schedule_user_status_date
  on public.study_schedule(user_id, status, scheduled_date);

-- Quiz attempts: latest attempt per quiz for a user
create index if not exists idx_quiz_attempts_quiz_user
  on public.quiz_attempts(quiz_id, user_id, attempted_at desc);

-- Win log: time-range queries for weekly reset
create index if not exists idx_wins_user_logged
  on public.win_log(user_id, logged_at desc);

-- Barrier log: most frequent barrier type queries
create index if not exists idx_barriers_user_type
  on public.barrier_log(user_id, barrier_type, logged_at desc);

-- Checkins: streak calculation (consecutive dates)
create index if not exists idx_checkins_user_date_desc
  on public.daily_checkins(user_id, checkin_date desc);

-- Units: ordered display within a course
create index if not exists idx_units_course_order
  on public.units(course_id, order_index);
