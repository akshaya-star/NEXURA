import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface User {
  user_id: string;
  email: string;
  full_name: string;
  career_goals: string[];
  language_preference: string;
  streak_count: number;
  xp_total: number;
}

export interface SkillGap {
  skill_name: string;
  severity: 'high' | 'medium' | 'low';
  required_level: number;
  current_level: number;
  learning_hours?: number;
}

export interface AnalysisResult {
  analysis_id: string;
  readiness_score: number;
  technical_gaps: SkillGap[];
  soft_skill_gaps: SkillGap[];
  certification_gaps: string[];
  matched_skills: { skill_name: string; confidence_score: number }[];
}

export interface RoadmapTask {
  task_id: string;
  day_number: number;
  week_number: number;
  title: string;
  task_type: 'video' | 'reading' | 'hands-on' | 'quiz';
  topic: string;
  content_body?: string;
  estimated_minutes: number;
  is_completed: boolean;
  scheduled_date: string;
}

export interface Roadmap {
  roadmap_id: string;
  career_goal: string;
  duration_days: number;
  total_tasks: number;
  completed_tasks: number;
  start_date: string;
  tasks: RoadmapTask[];
}

interface NexuraState {
  user: User | null;
  token: string | null;
  analysis: AnalysisResult | null;
  roadmap: Roadmap | null;
  employabilityScore: number;
  resumeUploaded: boolean;
  jdUploaded: boolean;

  setUser: (user: User | null) => void;
  setToken: (token: string | null) => void;
  setAnalysis: (analysis: AnalysisResult | null) => void;
  setRoadmap: (roadmap: Roadmap | null) => void;
  setEmployabilityScore: (score: number) => void;
  setResumeUploaded: (v: boolean) => void;
  setJdUploaded: (v: boolean) => void;
  logout: () => void;
}

export const useStore = create<NexuraState>()(
  persist(
    (set) => ({
      user: null,
      token: null,
      analysis: null,
      roadmap: null,
      employabilityScore: 0,
      resumeUploaded: false,
      jdUploaded: false,

      setUser: (user) => set({ user }),
      setToken: (token) => set({ token }),
      setAnalysis: (analysis) => set({ analysis }),
      setRoadmap: (roadmap) => set({ roadmap }),
      setEmployabilityScore: (employabilityScore) => set({ employabilityScore }),
      setResumeUploaded: (resumeUploaded) => set({ resumeUploaded }),
      setJdUploaded: (jdUploaded) => set({ jdUploaded }),
      logout: () =>
        set({
          user: null,
          token: null,
          analysis: null,
          roadmap: null,
          employabilityScore: 0,
        }),
    }),
    { name: 'nexura-storage' }
  )
);
