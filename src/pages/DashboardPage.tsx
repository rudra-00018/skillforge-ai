import React, { useState } from 'react';
import { RoadmapData, StudentProfile, ProgressLog } from '../types';
import { AnalyticsCharts } from '../components/AnalyticsCharts';
import { logTaskActivity } from '../lib/storage';
import { BarChart2, Plus, Clock, Award, CheckCircle2 } from 'lucide-react';

interface DashboardPageProps {
  roadmap: RoadmapData | null;
  profile: StudentProfile | null;
  progressLogs: ProgressLog[];
  onUpdateLogs: (logs: ProgressLog[]) => void;
}

export const DashboardPage: React.FC<DashboardPageProps> = ({
  roadmap,
  profile,
  progressLogs,
  onUpdateLogs
}) => {
  const [logHoursInput, setLogHoursInput] = useState<number>(2.0);
  const [logTasksCountInput, setLogTasksCountInput] = useState<number>(1);
  const [loggedSuccess, setLoggedSuccess] = useState<boolean>(false);

  if (!roadmap || !profile) {
    return (
      <div className="max-w-4xl mx-auto py-16 text-center space-y-3">
        <BarChart2 className="h-10 w-10 text-indigo-600 mx-auto" />
        <h3 className="text-xl font-bold text-slate-900">No Profile Data Available</h3>
        <p className="text-sm text-slate-600">Please complete onboarding to view analytics.</p>
      </div>
    );
  }

  const handleManualLogActivity = async (e: React.FormEvent) => {
    e.preventDefault();
    const updated = await logTaskActivity(logHoursInput, logTasksCountInput > 0);
    onUpdateLogs(updated);
    setLoggedSuccess(true);
    setTimeout(() => setLoggedSuccess(false), 3000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Dashboard Page Title */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white border border-slate-200 rounded-xl p-6 shadow-2xs">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900">
            Progress Analytics & Skill Growth
          </h1>
          <p className="text-sm text-slate-600 mt-1">
            Real-time visual breakdown of completed roadmap tasks, study time, and skill proficiency benchmarks.
          </p>
        </div>

        {/* Quick Activity Log Bar */}
        <form onSubmit={handleManualLogActivity} className="flex items-center gap-2 bg-slate-50 p-3 rounded-xl border border-slate-200 shrink-0">
          <div>
            <label className="block text-[10px] font-semibold uppercase text-slate-500">Log Study Hours</label>
            <input
              type="number"
              step={0.5}
              min={0.5}
              max={12}
              value={logHoursInput}
              onChange={(e) => setLogHoursInput(parseFloat(e.target.value) || 0)}
              className="w-20 px-2 py-1 text-xs border border-slate-300 rounded bg-white"
            />
          </div>

          <button
            type="submit"
            className="bg-indigo-600 hover:bg-indigo-700 text-white font-medium text-xs px-3 py-2 rounded-lg flex items-center gap-1 transition-colors self-end shadow-xs"
          >
            <Plus className="h-3.5 w-3.5" />
            Log Hours
          </button>
        </form>
      </div>

      {loggedSuccess && (
        <div className="p-3 bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-semibold rounded-lg flex items-center gap-2">
          <CheckCircle2 className="h-4 w-4 text-emerald-600" />
          <span>Study activity logged successfully! Analytics updated.</span>
        </div>
      )}

      {/* Main Recharts Dashboard Component */}
      <AnalyticsCharts
        roadmap={roadmap}
        profile={profile}
        progressLogs={progressLogs}
      />
    </div>
  );
};
