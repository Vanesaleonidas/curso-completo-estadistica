-- ============================================================
-- Meridian MVP — Initial Schema
-- Run this in your Supabase SQL Editor (Database > SQL Editor)
-- ============================================================

-- -------------------------------------------------------
-- 0. Extensions
-- -------------------------------------------------------
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";


-- -------------------------------------------------------
-- 1. Users (extends auth.users, auto-populated by trigger)
-- -------------------------------------------------------
CREATE TABLE public.users (
  id          UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email       TEXT UNIQUE NOT NULL,
  full_name   TEXT,
  created_at  TIMESTAMPTZ DEFAULT NOW(),
  updated_at  TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE public.users ENABLE ROW LEVEL SECURITY;

CREATE POLICY "users_select_own" ON public.users
  FOR SELECT USING (auth.uid() = id);

CREATE POLICY "users_update_own" ON public.users
  FOR UPDATE USING (auth.uid() = id);

-- Auto-create user profile row on signup
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER SET search_path = public
AS $$
BEGIN
  INSERT INTO public.users (id, email, full_name)
  VALUES (
    NEW.id,
    NEW.email,
    NEW.raw_user_meta_data ->> 'full_name'
  );
  RETURN NEW;
END;
$$;

CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();


-- -------------------------------------------------------
-- 2. Career State
-- -------------------------------------------------------
CREATE TYPE public.career_state_type AS ENUM (
  'INTERNAL_PLATEAU',
  'ROLE_RECONFIGURATION',
  'PRE_MOVE_CLARITY',
  'ACTIVE_TRANSITION'
);

CREATE TABLE public.career_state (
  id                  UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id             UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
  state_type          public.career_state_type NOT NULL,
  diagnostic_answers  JSONB NOT NULL,
  ai_summary          TEXT,
  is_active           BOOLEAN DEFAULT TRUE,
  classified_at       TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE public.career_state ENABLE ROW LEVEL SECURITY;

CREATE POLICY "career_state_select_own" ON public.career_state
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "career_state_insert_own" ON public.career_state
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "career_state_update_own" ON public.career_state
  FOR UPDATE USING (auth.uid() = user_id);

-- Index for fast lookup of active state per user
CREATE INDEX idx_career_state_user_active
  ON public.career_state (user_id, is_active)
  WHERE is_active = TRUE;


-- -------------------------------------------------------
-- 3. Monthly Plan
-- -------------------------------------------------------
CREATE TABLE public.monthly_plan (
  id                UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id           UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
  career_state_id   UUID NOT NULL REFERENCES public.career_state(id),
  month_year        TEXT NOT NULL,        -- format: YYYY-MM  e.g. '2026-02'
  focus_area        TEXT NOT NULL,
  primary_goal      TEXT NOT NULL,
  ai_rationale      TEXT,
  status            TEXT NOT NULL DEFAULT 'active'
                    CHECK (status IN ('active', 'completed', 'archived')),
  created_at        TIMESTAMPTZ DEFAULT NOW(),
  updated_at        TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE public.monthly_plan ENABLE ROW LEVEL SECURITY;

CREATE POLICY "monthly_plan_select_own" ON public.monthly_plan
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "monthly_plan_insert_own" ON public.monthly_plan
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "monthly_plan_update_own" ON public.monthly_plan
  FOR UPDATE USING (auth.uid() = user_id);

-- One active plan per user at a time
CREATE UNIQUE INDEX idx_monthly_plan_one_active_per_user
  ON public.monthly_plan (user_id)
  WHERE status = 'active';


-- -------------------------------------------------------
-- 4. Milestones
-- -------------------------------------------------------
CREATE TABLE public.milestones (
  id           UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  plan_id      UUID NOT NULL REFERENCES public.monthly_plan(id) ON DELETE CASCADE,
  user_id      UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
  title        TEXT NOT NULL,
  description  TEXT,
  due_week     INTEGER NOT NULL CHECK (due_week BETWEEN 1 AND 4),
  priority     TEXT NOT NULL DEFAULT 'medium'
               CHECK (priority IN ('low', 'medium', 'high')),
  status       TEXT NOT NULL DEFAULT 'pending'
               CHECK (status IN ('pending', 'in_progress', 'completed', 'skipped')),
  adapted      BOOLEAN NOT NULL DEFAULT FALSE,
  created_at   TIMESTAMPTZ DEFAULT NOW(),
  updated_at   TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE public.milestones ENABLE ROW LEVEL SECURITY;

CREATE POLICY "milestones_select_own" ON public.milestones
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "milestones_insert_own" ON public.milestones
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "milestones_update_own" ON public.milestones
  FOR UPDATE USING (auth.uid() = user_id);

CREATE INDEX idx_milestones_plan_week
  ON public.milestones (plan_id, due_week);


-- -------------------------------------------------------
-- 5. Check-ins
-- -------------------------------------------------------
CREATE TABLE public.checkins (
  id                       UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id                  UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
  plan_id                  UUID NOT NULL REFERENCES public.monthly_plan(id) ON DELETE CASCADE,
  week_number              INTEGER NOT NULL CHECK (week_number BETWEEN 1 AND 4),
  mood_score               INTEGER CHECK (mood_score BETWEEN 1 AND 5),
  progress_summary         TEXT,
  blockers                 TEXT,
  wins                     TEXT,
  completed_milestone_ids  UUID[] NOT NULL DEFAULT '{}',
  ai_feedback              TEXT,
  checked_in_at            TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE (plan_id, week_number)   -- one check-in per week per plan
);

ALTER TABLE public.checkins ENABLE ROW LEVEL SECURITY;

CREATE POLICY "checkins_select_own" ON public.checkins
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "checkins_insert_own" ON public.checkins
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "checkins_update_own" ON public.checkins
  FOR UPDATE USING (auth.uid() = user_id);
