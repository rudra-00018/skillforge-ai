import React from 'react';
import { RoadmapMilestone, TaskStatus } from '../types';
import { TaskItem } from './TaskItem';
import { CheckCircle2, Layers, AlertCircle } from 'lucide-react';

interface MilestoneCardProps {
  milestone: RoadmapMilestone;
  onStatusChange: (taskId: string, newStatus: TaskStatus, hoursSpent?: number, notes?: string) => void;
}

export const MilestoneCard: React.FC<MilestoneCardProps> = ({
  milestone,
  onStatusChange
}) => {
  const totalTasks = milestone.tasks.length;
  const completedTasks = milestone.tasks.filter(t => t.status === 'Completed').length;
  const inProgressTasks = milestone.tasks.filter(t => t.status === 'In Progress').length;
  const progressPercent = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;

  return (
    <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-2xs space-y-4">
      {/* Milestone Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="h-6 w-6 rounded-full bg-indigo-100 text-indigo-700 font-bold text-xs flex items-center justify-center">
              P{milestone.phaseOrder}
            </span>
            <h4 className="text-lg font-semibold tracking-tight text-slate-900">
              {milestone.title}
            </h4>
          </div>
          <p className="text-sm text-slate-600">
            {milestone.description}
          </p>
        </div>

        {/* Phase Progress Gauge */}
        <div className="shrink-0 bg-slate-50 p-3 rounded-lg border border-slate-200 min-w-[160px]">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-700 mb-1">
            <span>Phase Progress</span>
            <span className="text-indigo-600 font-bold">{progressPercent}%</span>
          </div>
          <div className="w-full h-2 bg-slate-200 rounded-full overflow-hidden">
            <div
              className="h-full bg-indigo-600 rounded-full transition-all duration-300"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
          <p className="text-[11px] text-slate-500 mt-1">
            {completedTasks} of {totalTasks} completed ({inProgressTasks} in progress)
          </p>
        </div>
      </div>

      {/* Target Skill Gaps Addressed */}
      {milestone.targetSkillGaps && milestone.targetSkillGaps.length > 0 && (
        <div className="flex items-center gap-2 text-xs text-amber-800 bg-amber-50 px-3 py-1.5 rounded-lg border border-amber-200">
          <AlertCircle className="h-4 w-4 text-amber-600 shrink-0" />
          <span>
            Bridges Skill Gaps: <strong>{milestone.targetSkillGaps.join(', ')}</strong>
          </span>
        </div>
      )}

      {/* List of Tasks */}
      <div className="space-y-3 pt-2">
        <p className="text-xs font-medium uppercase tracking-wider text-slate-500">
          Actionable Milestone Tasks ({milestone.tasks.length}):
        </p>
        {milestone.tasks.map((task) => (
          <TaskItem key={task.id} task={task} onStatusChange={onStatusChange} />
        ))}
      </div>
    </div>
  );
};
