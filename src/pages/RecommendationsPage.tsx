import React, { useState } from 'react';
import { RoadmapData } from '../types';
import { ProjectCard, CertificationCard } from '../components/ProjectCard';
import { InterviewSimulator } from '../components/InterviewSimulator';
import { BookOpen, Award, MessageSquare, Code } from 'lucide-react';

interface RecommendationsPageProps {
  roadmap: RoadmapData | null;
}

export const RecommendationsPage: React.FC<RecommendationsPageProps> = ({ roadmap }) => {
  const [activeTab, setActiveTab] = useState<'PROJECTS' | 'CERTIFICATIONS' | 'INTERVIEW'>('PROJECTS');

  if (!roadmap) {
    return (
      <div className="max-w-4xl mx-auto py-16 text-center text-slate-500">
        <p className="text-base font-semibold text-slate-800">No active roadmap recommendations found.</p>
        <p className="text-xs">Complete onboarding to generate project ideas and interview prep.</p>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Header */}
      <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-2xs space-y-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900">
            Recommended Projects, Certifications & Interview Prep
          </h1>
          <p className="text-sm text-slate-600 mt-1">
            Build industry-ready portfolio deliverables and practice technical interview questions tailored to your skill gaps.
          </p>
        </div>

        {/* Tab Controls */}
        <div className="flex items-center gap-2 border-b border-slate-200 pb-1">
          <button
            onClick={() => setActiveTab('PROJECTS')}
            className={`px-4 py-2 rounded-lg text-xs font-semibold flex items-center gap-2 transition-colors ${
              activeTab === 'PROJECTS'
                ? 'bg-indigo-600 text-white'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
            }`}
          >
            <Code className="h-4 w-4" />
            Portfolio Projects ({roadmap.projects?.length || 0})
          </button>

          <button
            onClick={() => setActiveTab('CERTIFICATIONS')}
            className={`px-4 py-2 rounded-lg text-xs font-semibold flex items-center gap-2 transition-colors ${
              activeTab === 'CERTIFICATIONS'
                ? 'bg-indigo-600 text-white'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
            }`}
          >
            <Award className="h-4 w-4" />
            Certifications ({roadmap.certifications?.length || 0})
          </button>

          <button
            onClick={() => setActiveTab('INTERVIEW')}
            className={`px-4 py-2 rounded-lg text-xs font-semibold flex items-center gap-2 transition-colors ${
              activeTab === 'INTERVIEW'
                ? 'bg-indigo-600 text-white'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
            }`}
          >
            <MessageSquare className="h-4 w-4" />
            Interview Q&A Prep ({roadmap.interviewQuestions?.length || 0})
          </button>
        </div>
      </div>

      {/* Tab 1: Recommended Projects */}
      {activeTab === 'PROJECTS' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {roadmap.projects?.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </div>
      )}

      {/* Tab 2: Recommended Certifications */}
      {activeTab === 'CERTIFICATIONS' && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {roadmap.certifications?.map((cert) => (
              <CertificationCard key={cert.id} cert={cert} />
            ))}
          </div>
        </div>
      )}

      {/* Tab 3: Interview Q&A Simulator */}
      {activeTab === 'INTERVIEW' && (
        <InterviewSimulator questions={roadmap.interviewQuestions || []} />
      )}
    </div>
  );
};
