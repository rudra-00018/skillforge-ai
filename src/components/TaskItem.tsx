import React, { useState } from 'react';
import { RoadmapTask, TaskStatus } from '../types';
import { StatusBadge } from './StatusBadge';
import { Clock, ExternalLink, Check, FileText, ChevronDown, ChevronUp } from 'lucide-react';

interface TaskItemProps {
  task: RoadmapTask;
  onStatusChange: (taskId: string, newStatus: TaskStatus, hoursSpent?: number, notes?: string) => void;
}

export const TaskItem: React.FC<TaskItemProps> = ({ task, onStatusChange }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [notes, setNotes] = useState(task.notes || '');
  const [hoursSpent, setHoursSpent] = useState<number>(task.timeSpentHours || task.estimatedHours);

  // Allowed transitions map according to specification
  const getAllowedTransitions = (currentStatus: TaskStatus): TaskStatus[] => {
    switch (currentStatus) {
      case 'Not Started':
        return ['In Progress', 'Skipped'];
      case 'In Progress':
        return ['Completed', 'Skipped', 'Not Started'];
      case 'Completed':
        return ['In Progress'];
      case 'Skipped':
        return ['Not Started', 'In Progress'];
      default:
        return ['Not Started', 'In Progress', 'Completed', 'Skipped'];
    }
  };

  const allowedNextStatuses = getAllowedTransitions(task.status);

  const handleStatusSelect = (nextStatus: TaskStatus) => {
    onStatusChange(task.id, nextStatus, hoursSpent, notes);
  };

  const handleSaveNotes = () => {
    onStatusChange(task.id, task.status, hoursSpent, notes);
  };

  return (
    <div className={`border rounded-lg p-4 transition-all ${
      task.status === 'Completed'
        ? 'bg-emerald-50/20 border-emerald-200'
        : task.status === 'In Progress'
        ? 'bg-amber-50/20 border-amber-200'
        : task.status === 'Skipped'
        ? 'bg-rose-50/20 border-rose-200'
        : 'bg-white border-slate-200'
    }`}>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        {/* Task Title & Details */}
        <div className="space-y-1 flex-1">
          <div className="flex items-center gap-2 flex-wrap">
            <h5 className="text-base font-semibold text-slate-900">
              {task.title}
            </h5>
            <span className="text-[11px] font-medium px-2 py-0.5 rounded-sm bg-slate-100 text-slate-700 border border-slate-200">
              {task.skillTag}
            </span>
            <span className="text-xs text-slate-500 inline-flex items-center gap-1">
              <Clock className="h-3 w-3" />
              {task.estimatedHours} hrs est.
            </span>
          </div>

          <p className="text-sm text-slate-600 leading-relaxed">
            {task.description}
          </p>
        </div>

        {/* Status Badge & Actions */}
        <div className="flex items-center gap-3 shrink-0">
          <StatusBadge status={task.status} />

          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="p-1.5 text-slate-500 hover:text-slate-800 hover:bg-slate-100 rounded-md transition-colors"
            title="Toggle task reflection notes & log hours"
          >
            {isExpanded ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Allowed Status Transition Controls */}
      <div className="mt-3 pt-3 border-t border-slate-200/80 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-1.5 flex-wrap">
          <span className="text-xs font-medium text-slate-500 mr-1">Move to:</span>
          {allowedNextStatuses.map((st) => (
            <button
              key={st}
              onClick={() => handleStatusSelect(st)}
              className={`text-xs font-medium px-2.5 py-1 rounded-md border transition-colors ${
                st === 'Completed'
                  ? 'bg-emerald-600 hover:bg-emerald-700 text-white border-emerald-600'
                  : st === 'In Progress'
                  ? 'bg-amber-100 hover:bg-amber-200 text-amber-900 border-amber-300'
                  : st === 'Skipped'
                  ? 'bg-rose-100 hover:bg-rose-200 text-rose-800 border-rose-300'
                  : 'bg-slate-100 hover:bg-slate-200 text-slate-700 border-slate-300'
              }`}
            >
              Mark {st}
            </button>
          ))}
        </div>

        {task.resourceUrl && (
          <a
            href={task.resourceUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs font-medium text-indigo-600 hover:text-indigo-800 flex items-center gap-1 hover:underline"
          >
            Recommended Resource
            <ExternalLink className="h-3 w-3" />
          </a>
        )}
      </div>

      {/* Expanded Details / Reflection Notes Editor */}
      {isExpanded && (
        <div className="mt-4 pt-3 border-t border-slate-200 space-y-3 bg-slate-50 p-3 rounded-lg">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-[11px] font-medium uppercase tracking-wider text-slate-700 mb-1">
                Hours Logged on Task
              </label>
              <input
                type="number"
                min={0}
                max={100}
                step={0.5}
                value={hoursSpent}
                onChange={(e) => setHoursSpent(parseFloat(e.target.value) || 0)}
                className="w-full px-3 py-1.5 border border-slate-300 rounded-md text-xs text-slate-900 bg-white"
              />
            </div>

            <div>
              <label className="block text-[11px] font-medium uppercase tracking-wider text-slate-700 mb-1">
                Reflection Notes / Takeaways
              </label>
              <input
                type="text"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Key takeaways or code snippets practiced..."
                className="w-full px-3 py-1.5 border border-slate-300 rounded-md text-xs text-slate-900 bg-white"
              />
            </div>
          </div>

          <div className="flex justify-end">
            <button
              onClick={handleSaveNotes}
              className="px-3 py-1 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-medium rounded-md flex items-center gap-1"
            >
              <Check className="h-3.5 w-3.5" />
              Save Reflection Log
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
