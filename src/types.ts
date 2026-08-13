/**
 * SkillForge AI - Core Type Definitions
 */

export type TaskStatus = 'Not Started' | 'In Progress' | 'Completed' | 'Skipped';

export type ExperienceLevel = 'Beginner' | 'Intermediate' | 'Advanced';

export interface UserSkill {
  id: string;
  name: string;
  category: 'Technical' | 'Tool' | 'Framework' | 'Soft Skill' | 'Domain Knowledge';
  proficiency: number; // 1 to 10
  isGap?: boolean;
}

export interface ExtractedSkillsResult {
  candidateName?: string;
  summary: string;
  experienceLevel: ExperienceLevel;
  yearsOfExperience: number;
  extractedSkills: UserSkill[];
  identifiedGaps: string[];
  suggestedRoles: string[];
}

export interface StudentProfile {
  id: string;
  email: string;
  fullName: string;
  targetRole: string;
  primaryInterests: string[];
  experienceLevel: ExperienceLevel;
  weeklyHours: number;
  targetTimelineMonths: number;
  resumeFileName?: string;
  resumeText?: string;
  skills: UserSkill[];
  identifiedGaps: string[];
  createdAt: string;
  updatedAt: string;
}

export interface RoadmapTask {
  id: string;
  milestoneId: string;
  title: string;
  description: string;
  status: TaskStatus;
  estimatedHours: number;
  timeSpentHours: number;
  skillTag: string;
  resourceUrl?: string;
  notes?: string;
  completedAt?: string;
}

export interface RoadmapMilestone {
  id: string;
  title: string;
  phaseOrder: number;
  description: string;
  targetSkillGaps: string[];
  tasks: RoadmapTask[];
}

export interface ProjectRecommendation {
  id: string;
  title: string;
  difficulty: ExperienceLevel;
  description: string;
  targetSkills: string[];
  estimatedHours: number;
  githubIdeas: string[];
  deliverable: string;
}

export interface CertificationRecommendation {
  id: string;
  title: string;
  issuer: string;
  relevanceScore: number; // 1 to 100
  url: string;
  skillsAddressed: string[];
}

export interface InterviewQuestion {
  id: string;
  question: string;
  topic: string;
  difficulty: ExperienceLevel;
  modelAnswer: string;
  keyPoints: string[];
  userAnswer?: string;
}

export interface RoadmapData {
  id: string;
  userId: string;
  targetRole: string;
  generatedAt: string;
  overallProgress: number; // 0 - 100
  milestones: RoadmapMilestone[];
  projects: ProjectRecommendation[];
  certifications: CertificationRecommendation[];
  interviewQuestions: InterviewQuestion[];
}

export interface ProgressLog {
  id: string;
  userId: string;
  date: string;
  hoursSpent: number;
  completedTasksCount: number;
  skillGrowthScore: number;
}
