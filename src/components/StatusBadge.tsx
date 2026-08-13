import React from 'react';
import { Circle, Clock, CheckCircle2, XCircle } from 'lucide-react';
import { TaskStatus } from '../types';

interface StatusBadgeProps {
  status: TaskStatus;
  size?: 'sm' | 'md';
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({ status, size = 'md' }) => {
  const isSmall = size === 'sm';

  switch (status) {
    case 'Not Started':
      return (
        <span className={`inline-flex items-center gap-1.5 font-medium rounded-md bg-slate-100 text-slate-700 border border-slate-200 ${
          isSmall ? 'text-[11px] px-2 py-0.5' : 'text-xs px-2.5 py-1'
        }`}>
          <Circle className={isSmall ? 'h-3 w-3 text-slate-500' : 'h-3.5 w-3.5 text-slate-500'} />
          Not Started
        </span>
      );

    case 'In Progress':
      return (
        <span className={`inline-flex items-center gap-1.5 font-medium rounded-md bg-amber-50 text-amber-800 border border-amber-200 ${
          isSmall ? 'text-[11px] px-2 py-0.5' : 'text-xs px-2.5 py-1'
        }`}>
          <Clock className={isSmall ? 'h-3 w-3 text-amber-600' : 'h-3.5 w-3.5 text-amber-600'} />
          In Progress
        </span>
      );

    case 'Completed':
      return (
        <span className={`inline-flex items-center gap-1.5 font-medium rounded-md bg-emerald-50 text-emerald-800 border border-emerald-200 ${
          isSmall ? 'text-[11px] px-2 py-0.5' : 'text-xs px-2.5 py-1'
        }`}>
          <CheckCircle2 className={isSmall ? 'h-3 w-3 text-emerald-600' : 'h-3.5 w-3.5 text-emerald-600'} />
          Completed
        </span>
      );

    case 'Skipped':
      return (
        <span className={`inline-flex items-center gap-1.5 font-medium rounded-md bg-rose-50 text-rose-700 border border-rose-200 ${
          isSmall ? 'text-[11px] px-2 py-0.5' : 'text-xs px-2.5 py-1'
        }`}>
          <XCircle className={isSmall ? 'h-3 w-3 text-rose-500' : 'h-3.5 w-3.5 text-rose-500'} />
          Skipped
        </span>
      );

    default:
      return null;
  }
};
