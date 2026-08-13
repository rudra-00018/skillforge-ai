import { StudentProfile, RoadmapData, ProgressLog, TaskStatus } from '../types';
import { supabase, isSupabaseConfigured } from './supabase';

const PROFILE_STORAGE_KEY = 'skillforge_active_profile';
const ROADMAP_STORAGE_KEY = 'skillforge_active_roadmap';
const LOGS_STORAGE_KEY = 'skillforge_progress_logs';

/**
 * Default sample profile for instant demo experience
 */
export const SAMPLE_PROFILE: StudentProfile = {
  id: 'demo-student-01',
  email: 'alex.chen@university.edu',
  fullName: 'Alex Chen',
  targetRole: 'Full Stack Software Engineer',
  primaryInterests: ['React & Web Systems', 'Cloud Infrastructure', 'API Design', 'AI Engineering'],
  experienceLevel: 'Intermediate',
  weeklyHours: 12,
  targetTimelineMonths: 3,
  resumeFileName: 'Alex_Chen_Resume_2026.pdf',
  resumeText: 'Computer Science senior with experience in React, JavaScript, Node.js, HTML/CSS, Git, and REST APIs. Built personal projects in full-stack web development.',
  skills: [
    { id: 's1', name: 'JavaScript / TypeScript', category: 'Technical', proficiency: 7 },
    { id: 's2', name: 'React.js', category: 'Framework', proficiency: 8 },
    { id: 's3', name: 'HTML5 & Tailwind CSS', category: 'Framework', proficiency: 8 },
    { id: 's4', name: 'Node.js & Express', category: 'Framework', proficiency: 6 },
    { id: 's5', name: 'Git & Version Control', category: 'Tool', proficiency: 7 },
    { id: 's6', name: 'SQL & Relational DBs', category: 'Technical', proficiency: 4, isGap: true },
    { id: 's7', name: 'Docker & Containerization', category: 'Tool', proficiency: 3, isGap: true },
    { id: 's8', name: 'System Design & Scalability', category: 'Domain Knowledge', proficiency: 2, isGap: true },
    { id: 's9', name: 'CI/CD Pipelines', category: 'Tool', proficiency: 2, isGap: true },
    { id: 's10', name: 'Problem Solving & Testing', category: 'Soft Skill', proficiency: 7 }
  ],
  identifiedGaps: [
    'SQL Optimization & Indexing',
    'Docker & Container Orchestration',
    'System Architecture & Microservices',
    'Automated Testing (Jest/Cypress)',
    'CI/CD Deployment Pipelines'
  ],
  createdAt: new Date().toISOString(),
  updatedAt: new Date().toISOString()
};

/**
 * Sample roadmap data for demo experience
 */
export const SAMPLE_ROADMAP: RoadmapData = {
  id: 'roadmap-demo-01',
  userId: 'demo-student-01',
  targetRole: 'Full Stack Software Engineer',
  generatedAt: new Date(Date.now() - 86400000 * 5).toISOString(),
  overallProgress: 38,
  milestones: [
    {
      id: 'm1',
      title: 'Phase 1: Database Mastery & ORM Integration',
      phaseOrder: 1,
      description: 'Master relational data modeling, complex SQL queries, transaction management, and ORM abstractions.',
      targetSkillGaps: ['SQL Optimization & Indexing'],
      tasks: [
        {
          id: 't1_1',
          milestoneId: 'm1',
          title: 'Relational Schema Design & Normalization',
          description: 'Design 1NF, 2NF, and 3NF schemas for a multi-tenant e-commerce application.',
          status: 'Completed',
          estimatedHours: 4,
          timeSpentHours: 4.5,
          skillTag: 'SQL & Relational DBs',
          resourceUrl: 'https://postgresqltutorial.com',
          notes: 'Completed database diagram and practice queries.'
        },
        {
          id: 't1_2',
          milestoneId: 'm1',
          title: 'Advanced SQL Join Operations & Query Indexing',
          description: 'Practice EXPLAIN ANALYZE on queries with over 100k records and optimize indexes.',
          status: 'Completed',
          estimatedHours: 6,
          timeSpentHours: 6,
          skillTag: 'SQL Optimization & Indexing',
          resourceUrl: 'https://use-the-index-luke.com',
          notes: 'Learned B-Tree index structure vs Hash index.'
        },
        {
          id: 't1_3',
          milestoneId: 'm1',
          title: 'Prisma / Drizzle ORM Setup & Migrations',
          description: 'Integrate Prisma/Drizzle with PostgreSQL in Express REST service with automatic schema migration.',
          status: 'In Progress',
          estimatedHours: 5,
          timeSpentHours: 2,
          skillTag: 'SQL & Relational DBs',
          resourceUrl: 'https://prisma.io/docs',
          notes: 'Configured client, working on seed scripts.'
        }
      ]
    },
    {
      id: 'm2',
      title: 'Phase 2: Containerization & Cloud Deployment',
      phaseOrder: 2,
      description: 'Package microservices into Docker containers and deploy with CI/CD automation.',
      targetSkillGaps: ['Docker & Container Orchestration', 'CI/CD Deployment Pipelines'],
      tasks: [
        {
          id: 't2_1',
          milestoneId: 'm2',
          title: 'Dockerfile Multi-stage Builds for Node & React',
          description: 'Construct lightweight multi-stage Dockerfiles optimizing image size under 150MB.',
          status: 'In Progress',
          estimatedHours: 5,
          timeSpentHours: 1,
          skillTag: 'Docker & Containerization',
          resourceUrl: 'https://docs.docker.com/develop/develop-images/multistage-build/'
        },
        {
          id: 't2_2',
          milestoneId: 'm2',
          title: 'Docker Compose Local Orchestration',
          description: 'Spin up React frontend, Express API, and PostgreSQL DB with persistent volumes using docker-compose.',
          status: 'Not Started',
          estimatedHours: 6,
          timeSpentHours: 0,
          skillTag: 'Docker & Containerization'
        },
        {
          id: 't2_3',
          milestoneId: 'm2',
          title: 'GitHub Actions CI/CD Pipeline Configuration',
          description: 'Automate linting, unit tests, and Docker image publishing to Cloud registry on git push.',
          status: 'Not Started',
          estimatedHours: 7,
          timeSpentHours: 0,
          skillTag: 'CI/CD Pipelines'
        }
      ]
    },
    {
      id: 'm3',
      title: 'Phase 3: System Design & Production Readiness',
      phaseOrder: 3,
      description: 'Architect scalable web applications, implement caching, rate limiting, and automated testing.',
      targetSkillGaps: ['System Architecture & Microservices', 'Automated Testing (Jest/Cypress)'],
      tasks: [
        {
          id: 't3_1',
          milestoneId: 'm3',
          title: 'REST API Caching with Redis & Rate Limiting',
          description: 'Implement distributed memory cache and token-bucket rate limiting middleware.',
          status: 'Not Started',
          estimatedHours: 8,
          timeSpentHours: 0,
          skillTag: 'System Architecture & Microservices'
        },
        {
          id: 't3_2',
          milestoneId: 'm3',
          title: 'End-to-End Testing Suite with Playwright/Cypress',
          description: 'Write robust automated tests for key user journeys including auth and form submissions.',
          status: 'Not Started',
          estimatedHours: 6,
          timeSpentHours: 0,
          skillTag: 'Automated Testing (Jest/Cypress)'
        },
        {
          id: 't3_3',
          milestoneId: 'm3',
          title: 'System Design Mock Interview & Load Balancing Case Study',
          description: 'Analyze design requirements for a URL shortener and real-time chat service.',
          status: 'Not Started',
          estimatedHours: 8,
          timeSpentHours: 0,
          skillTag: 'System Architecture & Microservices'
        }
      ]
    }
  ],
  projects: [
    {
      id: 'p1',
      title: 'Containerized Microservices E-Commerce API',
      difficulty: 'Intermediate',
      description: 'Build a production-ready REST API with user auth, product catalog, Stripe checkout mock, PostgreSQL storage, and Redis caching.',
      targetSkills: ['Node.js & Express', 'SQL & Relational DBs', 'Docker & Containerization', 'Redis Caching'],
      estimatedHours: 25,
      githubIdeas: [
        'Add multi-stage Dockerfile for production build',
        'Implement database connection pooling & schema migrations',
        'Add Swagger API documentation'
      ],
      deliverable: 'GitHub Repository with Docker Compose setup & live API deployment'
    },
    {
      id: 'p2',
      title: 'Real-Time Distributed Task Queue & Monitoring Dashboard',
      difficulty: 'Advanced',
      description: 'Develop an asynchronous job processing system with WebSockets, worker pools, and analytical progress metrics.',
      targetSkills: ['TypeScript', 'System Architecture & Microservices', 'CI/CD Pipelines'],
      estimatedHours: 30,
      githubIdeas: [
        'Use BullMQ or Redis stream for queue management',
        'Create interactive visual dashboard in React & Recharts',
        'Add GitHub Actions workflow for automated test coverage'
      ],
      deliverable: 'Full-Stack Application with load test benchmarks'
    }
  ],
  certifications: [
    {
      id: 'c1',
      title: 'AWS Certified Developer - Associate',
      issuer: 'Amazon Web Services',
      relevanceScore: 96,
      url: 'https://aws.amazon.com/certification/certified-developer-associate/',
      skillsAddressed: ['Cloud Infrastructure', 'CI/CD Pipelines', 'Docker & Containerization']
    },
    {
      id: 'c2',
      title: 'Meta Front-End & Back-End Developer Professional Certificate',
      issuer: 'Coursera / Meta',
      relevanceScore: 92,
      url: 'https://coursera.org',
      skillsAddressed: ['React.js', 'SQL Optimization & Indexing', 'API Design']
    }
  ],
  interviewQuestions: [
    {
      id: 'q1',
      question: 'How do B-Tree indexes improve SQL database query performance, and what are the trade-offs when inserting data?',
      topic: 'Database Architecture',
      difficulty: 'Intermediate',
      modelAnswer: 'B-Tree indexes allow O(log N) search lookup time instead of scanning every row in disk (O(N)). However, indexes incur storage overhead and degrade INSERT/UPDATE performance because the index tree structure must be updated synchronously.',
      keyPoints: [
        'O(log N) lookup vs table scan',
        'Trade-off: slower writes and disk overhead',
        'Use composite indexes for multi-column WHERE clauses'
      ]
    },
    {
      id: 'q2',
      question: 'What is the difference between monolithic and microservice architecture, and how do you handle data consistency across services?',
      topic: 'System Design',
      difficulty: 'Advanced',
      modelAnswer: 'Monoliths house all domains in one codebase sharing a database. Microservices isolate domain bounded contexts into independent services. Data consistency across microservices is typically maintained using Event-Driven Architecture, Saga patterns, or eventual consistency via message queues.',
      keyPoints: [
        'Bounded context isolation',
        'Eventual consistency vs ACID transactions',
        'Saga pattern for multi-service workflows'
      ]
    },
    {
      id: 'q3',
      question: 'Explain how Docker container layers work and why multi-stage builds are essential for production containers.',
      topic: 'DevOps & Tooling',
      difficulty: 'Intermediate',
      modelAnswer: 'Docker builds read instructions sequentially, creating cached immutable filesystem layers. Multi-stage builds allow compiling code with heavy dev toolchains in an initial stage, then copying only compiled build artifacts into a lightweight runtime image (e.g., Alpine Node).',
      keyPoints: [
        'Immutable cached filesystem layers',
        'Separation of build stage vs runtime stage',
        'Drastic reduction in final image size & attack surface'
      ]
    }
  ]
};

export const SAMPLE_PROGRESS_LOGS: ProgressLog[] = [
  { id: 'l1', userId: 'demo-student-01', date: '2026-08-08', hoursSpent: 2.5, completedTasksCount: 1, skillGrowthScore: 42 },
  { id: 'l2', userId: 'demo-student-01', date: '2026-08-09', hoursSpent: 3.0, completedTasksCount: 1, skillGrowthScore: 48 },
  { id: 'l3', userId: 'demo-student-01', date: '2026-08-10', hoursSpent: 1.5, completedTasksCount: 0, skillGrowthScore: 50 },
  { id: 'l4', userId: 'demo-student-01', date: '2026-08-11', hoursSpent: 4.0, completedTasksCount: 2, skillGrowthScore: 62 },
  { id: 'l5', userId: 'demo-student-01', date: '2026-08-12', hoursSpent: 2.0, completedTasksCount: 1, skillGrowthScore: 68 }
];

/**
 * Local Data Access Layer
 */
export async function getProfile(): Promise<StudentProfile | null> {
  if (isSupabaseConfigured && supabase) {
    try {
      const { data, error } = await supabase.from('profiles').select('*').limit(1).single();
      if (!error && data) {
        return {
          id: data.id,
          email: data.email,
          fullName: data.full_name,
          targetRole: data.target_role,
          primaryInterests: data.primary_interests || [],
          experienceLevel: data.experience_level,
          weeklyHours: data.weekly_hours,
          targetTimelineMonths: data.target_timeline_months,
          resumeFileName: data.resume_file_name,
          resumeText: data.resume_text,
          skills: data.skills || [],
          identifiedGaps: data.identified_gaps || [],
          createdAt: data.created_at,
          updatedAt: data.updated_at
        };
      }
    } catch {
      // Fallback to local
    }
  }

  const stored = localStorage.getItem(PROFILE_STORAGE_KEY);
  if (stored) {
    try { return JSON.parse(stored); } catch { /* ignore */ }
  }
  return SAMPLE_PROFILE;
}

export async function saveProfile(profile: StudentProfile): Promise<StudentProfile> {
  localStorage.setItem(PROFILE_STORAGE_KEY, JSON.stringify(profile));

  if (isSupabaseConfigured && supabase) {
    try {
      await supabase.from('profiles').upsert({
        id: profile.id,
        full_name: profile.fullName,
        email: profile.email,
        target_role: profile.targetRole,
        primary_interests: profile.primaryInterests,
        experience_level: profile.experienceLevel,
        weekly_hours: profile.weeklyHours,
        target_timeline_months: profile.targetTimelineMonths,
        resume_file_name: profile.resumeFileName,
        resume_text: profile.resumeText,
        skills: profile.skills,
        identified_gaps: profile.identifiedGaps,
        updated_at: new Date().toISOString()
      });
    } catch {
      /* fallback silently to local */
    }
  }

  return profile;
}

export async function getRoadmap(): Promise<RoadmapData | null> {
  if (isSupabaseConfigured && supabase) {
    try {
      const { data, error } = await supabase.from('roadmaps').select('*').limit(1).single();
      if (!error && data) {
        return {
          id: data.id,
          userId: data.profile_id,
          targetRole: data.target_role,
          generatedAt: data.created_at,
          overallProgress: data.overall_progress,
          milestones: data.milestones || [],
          projects: data.projects || [],
          certifications: data.certifications || [],
          interviewQuestions: data.interview_questions || []
        };
      }
    } catch {
      /* Fallback to local */
    }
  }

  const stored = localStorage.getItem(ROADMAP_STORAGE_KEY);
  if (stored) {
    try { return JSON.parse(stored); } catch { /* ignore */ }
  }
  return SAMPLE_ROADMAP;
}

export async function saveRoadmap(roadmap: RoadmapData): Promise<RoadmapData> {
  // Calculate progress
  let totalTasks = 0;
  let completedTasks = 0;
  roadmap.milestones.forEach(m => {
    m.tasks.forEach(t => {
      totalTasks++;
      if (t.status === 'Completed') completedTasks++;
    });
  });

  const updatedProgress = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;
  roadmap.overallProgress = updatedProgress;

  localStorage.setItem(ROADMAP_STORAGE_KEY, JSON.stringify(roadmap));

  if (isSupabaseConfigured && supabase) {
    try {
      await supabase.from('roadmaps').upsert({
        id: roadmap.id,
        profile_id: roadmap.userId,
        target_role: roadmap.targetRole,
        overall_progress: updatedProgress,
        milestones: roadmap.milestones,
        projects: roadmap.projects,
        certifications: roadmap.certifications,
        interview_questions: roadmap.interviewQuestions,
        updated_at: new Date().toISOString()
      });
    } catch {
      /* Local fallback */
    }
  }

  return roadmap;
}

export async function getProgressLogs(): Promise<ProgressLog[]> {
  const stored = localStorage.getItem(LOGS_STORAGE_KEY);
  if (stored) {
    try { return JSON.parse(stored); } catch { /* ignore */ }
  }
  return SAMPLE_PROGRESS_LOGS;
}

export async function logTaskActivity(hours: number, taskCompleted: boolean): Promise<ProgressLog[]> {
  const logs = await getProgressLogs();
  const todayStr = new Date().toISOString().split('T')[0];
  const existingIndex = logs.findIndex(l => l.date === todayStr);

  const activeRoadmap = await getRoadmap();
  const currentGrowth = activeRoadmap ? activeRoadmap.overallProgress + 20 : 50;

  if (existingIndex >= 0) {
    logs[existingIndex].hoursSpent += hours;
    if (taskCompleted) logs[existingIndex].completedTasksCount += 1;
    logs[existingIndex].skillGrowthScore = currentGrowth;
  } else {
    logs.push({
      id: 'log-' + Date.now(),
      userId: activeRoadmap?.userId || 'user-1',
      date: todayStr,
      hoursSpent: hours,
      completedTasksCount: taskCompleted ? 1 : 0,
      skillGrowthScore: currentGrowth
    });
  }

  localStorage.setItem(LOGS_STORAGE_KEY, JSON.stringify(logs));
  return logs;
}
