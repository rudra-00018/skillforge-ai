import React from 'react';
import { ProjectRecommendation, CertificationRecommendation } from '../types';
import { Code, Github, ExternalLink, Award, CheckCircle2, Clock } from 'lucide-react';

interface ProjectCardProps {
  project: ProjectRecommendation;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({ project }) => {
  return (
    <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-2xs space-y-4 flex flex-col justify-between">
      <div className="space-y-3">
        <div className="flex items-center justify-between gap-2">
          <span className={`text-xs font-medium px-2.5 py-1 rounded-md border ${
            project.difficulty === 'Beginner'
              ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
              : project.difficulty === 'Intermediate'
              ? 'bg-indigo-50 text-indigo-800 border-indigo-200'
              : 'bg-amber-50 text-amber-800 border-amber-200'
          }`}>
            {project.difficulty}
          </span>
          <span className="text-xs text-slate-500 flex items-center gap-1">
            <Clock className="h-3.5 w-3.5" />
            {project.estimatedHours} hrs estimated
          </span>
        </div>

        <h4 className="text-lg font-semibold tracking-tight text-slate-900">
          {project.title}
        </h4>

        <p className="text-sm text-slate-600 leading-relaxed">
          {project.description}
        </p>

        <div>
          <p className="text-xs font-medium uppercase tracking-wider text-slate-500 mb-1.5">
            Skills Targeted:
          </p>
          <div className="flex flex-wrap gap-1.5">
            {project.targetSkills.map((sk, idx) => (
              <span key={idx} className="text-xs px-2 py-0.5 rounded-md bg-slate-100 text-slate-700 border border-slate-200">
                {sk}
              </span>
            ))}
          </div>
        </div>

        {project.githubIdeas && project.githubIdeas.length > 0 && (
          <div className="p-3 bg-slate-50 border border-slate-200 rounded-lg text-xs space-y-1">
            <p className="font-semibold text-slate-800 flex items-center gap-1.5">
              <Github className="h-4 w-4 text-slate-700" />
              GitHub Starter Architecture Ideas:
            </p>
            <ul className="list-disc list-inside text-slate-600 space-y-0.5 pl-1">
              {project.githubIdeas.map((idea, i) => (
                <li key={i}>{idea}</li>
              ))}
            </ul>
          </div>
        )}
      </div>

      <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
        <span className="truncate max-w-[220px]">
          Deliverable: <strong className="text-slate-800">{project.deliverable}</strong>
        </span>
        <button
          onClick={() => alert(`Starting project guide for: ${project.title}`)}
          className="px-3 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white font-medium rounded-lg transition-colors shrink-0"
        >
          View Project Guide
        </button>
      </div>
    </div>
  );
};

export const CertificationCard: React.FC<{ cert: CertificationRecommendation }> = ({ cert }) => {
  return (
    <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-2xs flex items-start justify-between gap-4">
      <div className="space-y-1.5">
        <div className="flex items-center gap-2">
          <Award className="h-5 w-5 text-amber-600 shrink-0" />
          <h5 className="text-base font-semibold text-slate-900">{cert.title}</h5>
        </div>
        <p className="text-xs text-slate-500">Issued by {cert.issuer}</p>
        <div className="flex flex-wrap gap-1.5 pt-1">
          {cert.skillsAddressed.map((sk, i) => (
            <span key={i} className="text-[11px] px-2 py-0.5 rounded-md bg-emerald-50 text-emerald-800 border border-emerald-200 font-medium">
              {sk}
            </span>
          ))}
        </div>
      </div>

      <div className="text-right shrink-0">
        <span className="text-xs font-bold text-indigo-600 bg-indigo-50 border border-indigo-200 px-2 py-1 rounded-md block mb-2">
          {cert.relevanceScore}% Match
        </span>
        <a
          href={cert.url}
          target="_blank"
          rel="noopener noreferrer"
          className="text-xs font-medium text-slate-700 hover:text-indigo-600 flex items-center justify-end gap-1 hover:underline"
        >
          Details
          <ExternalLink className="h-3 w-3" />
        </a>
      </div>
    </div>
  );
};
