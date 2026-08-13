import React from 'react';
import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  RadarChart,
  Radar,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  LineChart,
  Line,
  CartesianGrid
} from 'recharts';
import { RoadmapData, ProgressLog, StudentProfile } from '../types';
import { CheckCircle2, Clock, Award, TrendingUp, Target, BarChart2 } from 'lucide-react';

interface AnalyticsChartsProps {
  roadmap: RoadmapData;
  profile: StudentProfile;
  progressLogs: ProgressLog[];
}

export const AnalyticsCharts: React.FC<AnalyticsChartsProps> = ({
  roadmap,
  profile,
  progressLogs
}) => {
  // 1. Task Status Distribution for Pie Chart
  let notStarted = 0;
  let inProgress = 0;
  let completed = 0;
  let skipped = 0;
  let totalHoursEst = 0;
  let totalHoursSpent = 0;

  roadmap.milestones.forEach((m) => {
    m.tasks.forEach((t) => {
      totalHoursEst += t.estimatedHours;
      totalHoursSpent += t.timeSpentHours || 0;
      if (t.status === 'Not Started') notStarted++;
      if (t.status === 'In Progress') inProgress++;
      if (t.status === 'Completed') completed++;
      if (t.status === 'Skipped') skipped++;
    });
  });

  const totalTasks = notStarted + inProgress + completed + skipped;

  const pieData = [
    { name: 'Completed', value: completed, color: '#059669' },
    { name: 'In Progress', value: inProgress, color: '#d97706' },
    { name: 'Not Started', value: notStarted, color: '#94a3b8' },
    { name: 'Skipped', value: skipped, color: '#e11d48' }
  ].filter((d) => d.value > 0);

  // 2. Skill Radar Chart Data
  const radarData = profile.skills.map((s) => ({
    skill: s.name.length > 15 ? s.name.slice(0, 15) + '...' : s.name,
    Current: s.proficiency,
    Target: 9
  }));

  // 3. Phase Completion Bar Chart Data
  const phaseBarData = roadmap.milestones.map((m) => {
    const total = m.tasks.length;
    const done = m.tasks.filter((t) => t.status === 'Completed').length;
    return {
      phase: `Phase ${m.phaseOrder}`,
      Completed: done,
      Remaining: total - done
    };
  });

  // 4. Activity Logs Line Chart Data
  const lineLogsData = progressLogs.map((l) => ({
    date: l.date.slice(5),
    Hours: l.hoursSpent,
    Tasks: l.completedTasksCount,
    Growth: l.skillGrowthScore
  }));

  return (
    <div className="space-y-6">
      {/* Top Key Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-2xs space-y-2">
          <div className="flex items-center justify-between text-slate-500 text-xs font-medium uppercase tracking-wider">
            <span>Roadmap Completion</span>
            <Target className="h-4 w-4 text-indigo-600" />
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-bold tracking-tight text-slate-900">
              {roadmap.overallProgress}%
            </span>
            <span className="text-xs text-emerald-600 font-semibold">
              {completed} / {totalTasks} Tasks
            </span>
          </div>
          <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
            <div className="bg-indigo-600 h-full rounded-full" style={{ width: `${roadmap.overallProgress}%` }} />
          </div>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-2xs space-y-2">
          <div className="flex items-center justify-between text-slate-500 text-xs font-medium uppercase tracking-wider">
            <span>Study Hours Logged</span>
            <Clock className="h-4 w-4 text-amber-600" />
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-bold tracking-tight text-slate-900">
              {totalHoursSpent.toFixed(1)}
            </span>
            <span className="text-xs text-slate-500">
              / {totalHoursEst} Est. Hours
            </span>
          </div>
          <p className="text-xs text-slate-500">
            Target commitment: {profile.weeklyHours} hrs/week
          </p>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-2xs space-y-2">
          <div className="flex items-center justify-between text-slate-500 text-xs font-medium uppercase tracking-wider">
            <span>Skills Being Tracked</span>
            <Award className="h-4 w-4 text-emerald-600" />
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-bold tracking-tight text-slate-900">
              {profile.skills.length}
            </span>
            <span className="text-xs text-amber-700 font-medium">
              {profile.identifiedGaps.length} Gap Areas
            </span>
          </div>
          <p className="text-xs text-slate-500">
            Target Role: {profile.targetRole}
          </p>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-2xs space-y-2">
          <div className="flex items-center justify-between text-slate-500 text-xs font-medium uppercase tracking-wider">
            <span>Skill Growth Score</span>
            <TrendingUp className="h-4 w-4 text-sky-600" />
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-bold tracking-tight text-slate-900">
              {Math.min(100, 40 + roadmap.overallProgress * 0.6).toFixed(0)}
            </span>
            <span className="text-xs text-indigo-600 font-semibold">
              +18 pts this week
            </span>
          </div>
          <p className="text-xs text-slate-500">
            Based on completed roadmap tasks
          </p>
        </div>
      </div>

      {/* Main Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Chart 1: Task Status Breakdown */}
        <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-2xs space-y-4">
          <div className="flex items-center justify-between">
            <h4 className="text-lg font-semibold tracking-tight text-slate-900 flex items-center gap-2">
              <BarChart2 className="h-5 w-5 text-indigo-600" />
              Roadmap Task Breakdown
            </h4>
            <span className="text-xs text-slate-500">{totalTasks} Total Tasks</span>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={55}
                  outerRadius={85}
                  paddingAngle={4}
                  dataKey="value"
                  label={({ name, percent }) => `${name} ${((percent || 0) * 100).toFixed(0)}%`}
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div className="flex justify-center gap-4 text-xs font-medium text-slate-600">
            <div className="flex items-center gap-1.5">
              <span className="h-3 w-3 rounded-full bg-emerald-600" />
              <span>Completed ({completed})</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="h-3 w-3 rounded-full bg-amber-500" />
              <span>In Progress ({inProgress})</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="h-3 w-3 rounded-full bg-slate-400" />
              <span>Not Started ({notStarted})</span>
            </div>
          </div>
        </div>

        {/* Chart 2: Skill Growth Radar Chart */}
        <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-2xs space-y-4">
          <div>
            <h4 className="text-lg font-semibold tracking-tight text-slate-900">
              Skill Proficiency Radar
            </h4>
            <p className="text-xs text-slate-500">Current skill levels vs Industry Target (9/10)</p>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart cx="50%" cy="50%" outerRadius="75%" data={radarData}>
                <PolarGrid stroke="#e2e8f0" />
                <PolarAngleAxis dataKey="skill" tick={{ fill: '#475569', fontSize: 11 }} />
                <PolarRadiusAxis angle={30} domain={[0, 10]} />
                <Radar name="Current Proficiency" dataKey="Current" stroke="#4f46e5" fill="#4f46e5" fillOpacity={0.4} />
                <Radar name="Industry Benchmark" dataKey="Target" stroke="#d97706" fill="#d97706" fillOpacity={0.1} />
                <Tooltip />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Chart 3: Weekly Study Activity & Hours */}
        <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-2xs space-y-4">
          <div className="flex items-center justify-between">
            <h4 className="text-lg font-semibold tracking-tight text-slate-900">
              Recent Study Hours & Activity Log
            </h4>
            <span className="text-xs text-slate-500">Daily Hours Logged</span>
          </div>

          <div className="h-60 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={lineLogsData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="date" tick={{ fontSize: 11, fill: '#64748b' }} />
                <YAxis tick={{ fontSize: 11, fill: '#64748b' }} />
                <Tooltip />
                <Line type="monotone" dataKey="Hours" stroke="#4f46e5" strokeWidth={2.5} activeDot={{ r: 6 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Chart 4: Phase Progress Stacked Bar */}
        <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-2xs space-y-4">
          <div className="flex items-center justify-between">
            <h4 className="text-lg font-semibold tracking-tight text-slate-900">
              Milestone Phase Completion
            </h4>
            <span className="text-xs text-slate-500">Completed vs Pending Tasks</span>
          </div>

          <div className="h-60 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={phaseBarData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="phase" tick={{ fontSize: 11, fill: '#64748b' }} />
                <YAxis tick={{ fontSize: 11, fill: '#64748b' }} />
                <Tooltip />
                <Bar dataKey="Completed" stackId="a" fill="#059669" />
                <Bar dataKey="Remaining" stackId="a" fill="#e2e8f0" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};
