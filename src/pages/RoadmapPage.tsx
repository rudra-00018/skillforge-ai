import React, { useState } from 'react';
import { RoadmapData, TaskStatus, StudentProfile } from '../types';
import { MilestoneCard } from '../components/MilestoneCard';
import { saveRoadmap, logTaskActivity } from '../lib/storage';
import { Map, RefreshCw, CheckCircle2, Clock, Sparkles, AlertCircle, Loader2 } from 'lucide-react';

interface RoadmapPageProps {
  roadmap: RoadmapData | null;
  profile: StudentProfile | null;
  onUpdateRoadmap: (updatedRoadmap: RoadmapData) => void;
}

export const RoadmapPage: React.FC<RoadmapPageProps> = ({
  roadmap,
  profile,
  onUpdateRoadmap
}) => {
  const [filterStatus, setFilterStatus] = useState<string>('ALL');
  const [isRegenerating, setIsRegenerating] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  if (!roadmap) {
    return (
      <div className="max-w-4xl mx-auto py-16 px-4 text-center space-y-4">
        <Map className="h-12 w-12 text-indigo-600 mx-auto" />
        <h2 className="text-2xl font-bold text-slate-900">No Active Roadmap Found</h2>
        <p className="text-sm text-slate-600">Please complete the onboarding setup to generate your custom AI roadmap.</p>
        <a href="/onboarding" className="inline-block bg-indigo-600 hover:bg-indigo-700 text-white font-medium px-5 py-2.5 rounded-lg text-sm">
          Start Onboarding Wizard
        </a>
      </div>
    );
  }

  // Handle task status transition
  const handleTaskStatusChange = async (
    taskId: string,
    newStatus: TaskStatus,
    hoursSpent?: number,
    notes?: string
  ) => {
    let taskWasCompletedNow = false;

    const updatedMilestones = roadmap.milestones.map((milestone) => {
      const updatedTasks = milestone.tasks.map((task) => {
        if (task.id === taskId) {
          if (newStatus === 'Completed' && task.status !== 'Completed') {
            taskWasCompletedNow = true;
          }
          return {
            ...task,
            status: newStatus,
            timeSpentHours: hoursSpent !== undefined ? hoursSpent : task.timeSpentHours,
            notes: notes !== undefined ? notes : task.notes,
            completedAt: newStatus === 'Completed' ? new Date().toISOString() : task.completedAt
          };
        }
        return task;
      });
      return { ...milestone, tasks: updatedTasks };
    });

    const updatedRoadmapPayload: RoadmapData = {
      ...roadmap,
      milestones: updatedMilestones
    };

    const saved = await saveRoadmap(updatedRoadmapPayload);
    onUpdateRoadmap(saved);

    // Log progress activity log
    await logTaskActivity(hoursSpent || 1, taskWasCompletedNow);
  };

  const handleRegenerateRoadmap = async () => {
    if (!profile) return;
    setIsRegenerating(true);
    setErrorMsg(null);

    try {
      const response = await fetch('/api/generate-roadmap', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          targetRole: profile.targetRole,
          primaryInterests: profile.primaryInterests,
          experienceLevel: profile.experienceLevel,
          weeklyHours: profile.weeklyHours,
          targetTimelineMonths: profile.targetTimelineMonths,
          extractedSkills: profile.skills,
          identifiedGaps: profile.identifiedGaps
        })
      });

      if (!response.ok) throw new Error('Failed to regenerate roadmap from AI engine.');

      const newRoadmapData = await response.json();

      const freshRoadmap: RoadmapData = {
        ...roadmap,
        generatedAt: new Date().toISOString(),
        milestones: newRoadmapData.milestones || roadmap.milestones,
        projects: newRoadmapData.projects || roadmap.projects,
        certifications: newRoadmapData.certifications || roadmap.certifications,
        interviewQuestions: newRoadmapData.interviewQuestions || roadmap.interviewQuestions
      };

      const saved = await saveRoadmap(freshRoadmap);
      onUpdateRoadmap(saved);
    } catch (err: any) {
      setErrorMsg(err.message || 'Error regenerating roadmap.');
    } finally {
      setIsRegenerating(false);
    }
  };

  // Filter milestones tasks view if filter selected
  const displayMilestones = roadmap.milestones.map((m) => {
    if (filterStatus === 'ALL') return m;
    const filteredTasks = m.tasks.filter((t) => t.status === filterStatus);
    return { ...m, tasks: filteredTasks };
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Top Banner & Progress Meter */}
      <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-2xs space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-100 pb-5">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold px-2.5 py-1 rounded-md bg-indigo-50 text-indigo-700 border border-indigo-200">
                Target Role: {roadmap.targetRole}
              </span>
              <span className="text-xs text-slate-500">
                Generated via AI Engine
              </span>
            </div>
            <h1 className="text-3xl font-bold tracking-tight text-slate-900">
              Personalized Learning Roadmap
            </h1>
            <p className="text-sm text-slate-600">
              Track task completion, update status transitions, and bridge target skill gaps.
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <button
              onClick={handleRegenerateRoadmap}
              disabled={isRegenerating}
              className="bg-slate-100 hover:bg-slate-200 text-slate-800 border border-slate-300 font-medium px-4 py-2.5 rounded-lg text-xs flex items-center gap-2 transition-colors disabled:opacity-50"
            >
              {isRegenerating ? <Loader2 className="h-4 w-4 animate-spin text-indigo-600" /> : <RefreshCw className="h-4 w-4" />}
              Refresh AI Roadmap
            </button>
          </div>
        </div>

        {/* Overall Completion Gauge */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 bg-slate-50 p-4 rounded-xl border border-slate-200">
          <div>
            <p className="text-xs font-medium uppercase tracking-wider text-slate-500 mb-1">Overall Roadmap Completion</p>
            <p className="text-3xl font-bold text-slate-900">{roadmap.overallProgress}%</p>
            <div className="w-full h-2 bg-slate-200 rounded-full mt-2 overflow-hidden">
              <div className="h-full bg-indigo-600 rounded-full" style={{ width: `${roadmap.overallProgress}%` }} />
            </div>
          </div>

          <div>
            <p className="text-xs font-medium uppercase tracking-wider text-slate-500 mb-1">Phases & Tasks</p>
            <p className="text-2xl font-bold text-slate-900">
              {roadmap.milestones.length} Phases / {roadmap.milestones.reduce((acc, m) => acc + m.tasks.length, 0)} Tasks
            </p>
            <p className="text-xs text-slate-500 mt-1">
              Target Commitment: {profile?.weeklyHours || 10} hrs/week
            </p>
          </div>

          <div>
            <p className="text-xs font-medium uppercase tracking-wider text-slate-500 mb-1">Identified Gap Areas</p>
            <div className="flex flex-wrap gap-1 mt-1">
              {profile?.identifiedGaps?.slice(0, 3).map((gap, i) => (
                <span key={i} className="text-[11px] px-2 py-0.5 rounded-md bg-amber-50 text-amber-800 border border-amber-200">
                  {gap}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {errorMsg && (
        <div className="p-4 rounded-lg bg-rose-50 border border-rose-200 text-rose-800 text-sm flex items-center gap-2">
          <AlertCircle className="h-5 w-5 text-rose-600 shrink-0" />
          <span>{errorMsg}</span>
        </div>
      )}

      {/* Filter Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-4">
        <div className="flex items-center gap-1.5 flex-wrap">
          <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 mr-2">
            Filter Tasks:
          </span>
          {['ALL', 'Not Started', 'In Progress', 'Completed', 'Skipped'].map((st) => (
            <button
              key={st}
              onClick={() => setFilterStatus(st)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors ${
                filterStatus === st
                  ? 'bg-indigo-600 text-white border-indigo-600 font-semibold'
                  : 'bg-white hover:bg-slate-100 text-slate-700 border-slate-300'
              }`}
            >
              {st}
            </button>
          ))}
        </div>
      </div>

      {/* Milestone Cards List */}
      <div className="space-y-6">
        {displayMilestones.map((milestone) => (
          <MilestoneCard
            key={milestone.id}
            milestone={milestone}
            onStatusChange={handleTaskStatusChange}
          />
        ))}
      </div>
    </div>
  );
};
