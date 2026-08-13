import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || '';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || '';

export const isSupabaseConfigured = Boolean(supabaseUrl && supabaseAnonKey);

export const supabase = isSupabaseConfigured
  ? createClient(supabaseUrl, supabaseAnonKey)
  : null;

/**
 * SQL Schema definition for Supabase PostgreSQL database
 * Used in Supabase Setup modal & documentation
 */
export const SUPABASE_SCHEMA_SQL = `-- SkillForge AI Supabase PostgreSQL Database Setup Schema
-- Run this in your Supabase SQL Editor to initialize all tables

-- 1. Profiles Table
CREATE TABLE IF NOT EXISTS public.profiles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  full_name TEXT NOT NULL,
  email TEXT NOT NULL,
  target_role TEXT NOT NULL,
  primary_interests TEXT[] DEFAULT '{}',
  experience_level TEXT NOT NULL DEFAULT 'Beginner',
  weekly_hours INT DEFAULT 10,
  target_timeline_months INT DEFAULT 3,
  resume_file_name TEXT,
  resume_text TEXT,
  skills JSONB DEFAULT '[]'::jsonb,
  identified_gaps TEXT[] DEFAULT '{}',
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 2. Roadmaps Table
CREATE TABLE IF NOT EXISTS public.roadmaps (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  profile_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE,
  target_role TEXT NOT NULL,
  overall_progress INT DEFAULT 0,
  milestones JSONB NOT NULL DEFAULT '[]'::jsonb,
  projects JSONB NOT NULL DEFAULT '[]'::jsonb,
  certifications JSONB NOT NULL DEFAULT '[]'::jsonb,
  interview_questions JSONB NOT NULL DEFAULT '[]'::jsonb,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 3. Progress Logs Table
CREATE TABLE IF NOT EXISTS public.progress_logs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  profile_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE,
  log_date DATE DEFAULT CURRENT_DATE,
  hours_spent NUMERIC(4,2) DEFAULT 0,
  completed_tasks_count INT DEFAULT 0,
  skill_growth_score INT DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- RLS (Row Level Security) Policies
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.roadmaps ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.progress_logs ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow individual read/write access" ON public.profiles
  FOR ALL USING (true);

CREATE POLICY "Allow roadmap read/write access" ON public.roadmaps
  FOR ALL USING (true);

CREATE POLICY "Allow progress log read/write access" ON public.progress_logs
  FOR ALL USING (true);
`;
