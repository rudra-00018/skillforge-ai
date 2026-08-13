import React, { useState } from 'react';
import { StudentProfile, ExperienceLevel } from '../types';
import { Target, Clock, Calendar, CheckCircle2, AlertCircle, Plus, X } from 'lucide-react';

interface ProfileFormProps {
  initialProfile?: Partial<StudentProfile>;
  onSubmitProfile: (profileData: Partial<StudentProfile>) => void;
  isLoading?: boolean;
}

const COMMON_ROLE_SUGGESTIONS = [
  'Full Stack Software Engineer',
  'Frontend Developer (React/TypeScript)',
  'Backend Engineer (Node/Python)',
  'AI/ML Applications Engineer',
  'DevOps & Cloud Engineer',
  'Data Engineer',
  'Mobile App Developer'
];

const COMMON_INTEREST_SUGGESTIONS = [
  'React & Web Systems',
  'Cloud Infrastructure (AWS/GCP)',
  'API & Microservices Architecture',
  'AI Integration & LLM Apps',
  'Database Performance & SQL',
  'System Design & Scalability',
  'CI/CD Pipelines & Automation',
  'Mobile & Responsive UI'
];

export const ProfileForm: React.FC<ProfileFormProps> = ({
  initialProfile = {},
  onSubmitProfile,
  isLoading = false
}) => {
  const [fullName, setFullName] = useState(initialProfile.fullName || 'Alex Chen');
  const [email, setEmail] = useState(initialProfile.email || 'alex.chen@university.edu');
  const [targetRole, setTargetRole] = useState(initialProfile.targetRole || 'Full Stack Software Engineer');
  const [primaryInterests, setPrimaryInterests] = useState<string[]>(
    initialProfile.primaryInterests || ['React & Web Systems', 'Cloud Infrastructure', 'API Design']
  );
  const [newInterestInput, setNewInterestInput] = useState('');
  const [experienceLevel, setExperienceLevel] = useState<ExperienceLevel>(
    initialProfile.experienceLevel || 'Intermediate'
  );
  const [weeklyHours, setWeeklyHours] = useState<number>(initialProfile.weeklyHours || 12);
  const [targetTimelineMonths, setTargetTimelineMonths] = useState<number>(
    initialProfile.targetTimelineMonths || 3
  );

  const [errors, setErrors] = useState<Record<string, string>>({});

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!fullName.trim()) newErrors.fullName = 'Full name is required.';
    if (!email.trim() || !email.includes('@')) newErrors.email = 'Valid email address is required.';
    if (!targetRole.trim()) newErrors.targetRole = 'Target role is required.';
    if (primaryInterests.length === 0) newErrors.primaryInterests = 'Select at least one interest area.';
    if (weeklyHours < 1 || weeklyHours > 80) newErrors.weeklyHours = 'Enter commitment between 1 and 80 hours/week.';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleAddInterest = (interestStr: string) => {
    const trimmed = interestStr.trim();
    if (trimmed && !primaryInterests.includes(trimmed)) {
      setPrimaryInterests([...primaryInterests, trimmed]);
      setNewInterestInput('');
    }
  };

  const handleRemoveInterest = (interestToRemove: string) => {
    setPrimaryInterests(primaryInterests.filter(i => i !== interestToRemove));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateForm()) {
      onSubmitProfile({
        fullName,
        email,
        targetRole,
        primaryInterests,
        experienceLevel,
        weeklyHours,
        targetTimelineMonths
      });
    }
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white border border-slate-200 rounded-xl p-6 shadow-2xs space-y-6">
      <div>
        <h3 className="text-xl font-semibold tracking-tight text-slate-900">
          Career Goal & Personalization Profile
        </h3>
        <p className="text-base text-slate-600 mt-1">
          Specify your desired role and schedule to tailor AI roadmap recommendations and timeline.
        </p>
      </div>

      {/* Field Group 1: Personal Identification */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="fullName-field" className="block text-xs font-medium uppercase tracking-wider text-slate-700 mb-1">
            Full Name <span className="text-rose-500">*</span>
          </label>
          <input
            id="fullName-field"
            type="text"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="e.g. Alex Chen"
            className={`w-full px-3.5 py-2.5 rounded-lg border text-sm text-slate-900 focus:outline-hidden focus:ring-2 focus:ring-indigo-500/20 bg-white ${
              errors.fullName ? 'border-rose-400 bg-rose-50/20' : 'border-slate-300 focus:border-indigo-600'
            }`}
          />
          {errors.fullName && <p className="mt-1 text-xs text-rose-600">{errors.fullName}</p>}
        </div>

        <div>
          <label htmlFor="email-field" className="block text-xs font-medium uppercase tracking-wider text-slate-700 mb-1">
            Student Email Address <span className="text-rose-500">*</span>
          </label>
          <input
            id="email-field"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="e.g. alex@university.edu"
            className={`w-full px-3.5 py-2.5 rounded-lg border text-sm text-slate-900 focus:outline-hidden focus:ring-2 focus:ring-indigo-500/20 bg-white ${
              errors.email ? 'border-rose-400 bg-rose-50/20' : 'border-slate-300 focus:border-indigo-600'
            }`}
          />
          {errors.email && <p className="mt-1 text-xs text-rose-600">{errors.email}</p>}
        </div>
      </div>

      {/* Field Group 2: Target Role Selection */}
      <div>
        <label htmlFor="targetRole-field" className="block text-xs font-medium uppercase tracking-wider text-slate-700 mb-1">
          Target Role / Career Aim <span className="text-rose-500">*</span>
        </label>
        <div className="relative">
          <input
            id="targetRole-field"
            type="text"
            value={targetRole}
            onChange={(e) => setTargetRole(e.target.value)}
            placeholder="e.g. Full Stack Software Engineer"
            className={`w-full px-3.5 py-2.5 rounded-lg border text-sm text-slate-900 focus:outline-hidden focus:ring-2 focus:ring-indigo-500/20 bg-white ${
              errors.targetRole ? 'border-rose-400 bg-rose-50/20' : 'border-slate-300 focus:border-indigo-600'
            }`}
          />
        </div>
        {errors.targetRole && <p className="mt-1 text-xs text-rose-600">{errors.targetRole}</p>}

        {/* Preset Suggestions */}
        <div className="mt-2 flex flex-wrap gap-1.5">
          <span className="text-xs text-slate-500 self-center mr-1">Quick Suggestions:</span>
          {COMMON_ROLE_SUGGESTIONS.slice(0, 4).map((role, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => setTargetRole(role)}
              className="px-2.5 py-1 rounded-md text-xs font-medium bg-slate-100 hover:bg-slate-200 text-slate-700 border border-slate-200 transition-colors"
            >
              {role}
            </button>
          ))}
        </div>
      </div>

      {/* Field Group 3: Primary Interests */}
      <div>
        <label className="block text-xs font-medium uppercase tracking-wider text-slate-700 mb-1">
          Primary Interests & Learning Tags <span className="text-rose-500">*</span>
        </label>

        <div className="flex flex-wrap gap-2 mb-2 p-3 bg-slate-50 border border-slate-200 rounded-lg min-h-[50px]">
          {primaryInterests.map((interest, idx) => (
            <span
              key={idx}
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-indigo-50 text-indigo-800 border border-indigo-200 text-xs font-medium"
            >
              {interest}
              <button
                type="button"
                onClick={() => handleRemoveInterest(interest)}
                className="hover:text-indigo-950 focus:outline-hidden"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </span>
          ))}

          {primaryInterests.length === 0 && (
            <span className="text-xs text-slate-400 self-center">No interest tags selected yet.</span>
          )}
        </div>

        <div className="flex gap-2">
          <input
            type="text"
            value={newInterestInput}
            onChange={(e) => setNewInterestInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                e.preventDefault();
                handleAddInterest(newInterestInput);
              }
            }}
            placeholder="Add custom interest tag (e.g. Distributed Systems)..."
            className="flex-1 px-3.5 py-2 rounded-lg border border-slate-300 text-sm text-slate-900 focus:outline-hidden focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-600 bg-white"
          />
          <button
            type="button"
            onClick={() => handleAddInterest(newInterestInput)}
            className="px-3.5 py-2 bg-slate-100 hover:bg-slate-200 text-slate-800 border border-slate-300 text-xs font-medium rounded-lg flex items-center gap-1 transition-colors"
          >
            <Plus className="h-4 w-4" />
            Add Tag
          </button>
        </div>
        {errors.primaryInterests && <p className="mt-1 text-xs text-rose-600">{errors.primaryInterests}</p>}

        {/* Common Interest Shortcuts */}
        <div className="mt-2 flex flex-wrap gap-1.5">
          {COMMON_INTEREST_SUGGESTIONS.map((item, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => handleAddInterest(item)}
              disabled={primaryInterests.includes(item)}
              className={`px-2 py-0.5 rounded-md text-xs font-medium border transition-colors ${
                primaryInterests.includes(item)
                  ? 'bg-slate-100 text-slate-400 border-slate-200 cursor-not-allowed'
                  : 'bg-white hover:bg-slate-100 text-slate-700 border-slate-300'
              }`}
            >
              + {item}
            </button>
          ))}
        </div>
      </div>

      {/* Field Group 4: Schedule & Experience Parameters */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
        <div>
          <label htmlFor="experience-level-select" className="block text-xs font-medium uppercase tracking-wider text-slate-700 mb-1">
            Experience Level <span className="text-rose-500">*</span>
          </label>
          <select
            id="experience-level-select"
            value={experienceLevel}
            onChange={(e) => setExperienceLevel(e.target.value as ExperienceLevel)}
            className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm text-slate-900 bg-white focus:outline-hidden focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-600"
          >
            <option value="Beginner">Beginner (0-1 yrs)</option>
            <option value="Intermediate">Intermediate (1-3 yrs)</option>
            <option value="Advanced">Advanced (3+ yrs)</option>
          </select>
        </div>

        <div>
          <label htmlFor="weekly-hours-input" className="block text-xs font-medium uppercase tracking-wider text-slate-700 mb-1">
            Weekly Commitment <span className="text-rose-500">*</span>
          </label>
          <div className="relative">
            <input
              id="weekly-hours-input"
              type="number"
              min={1}
              max={60}
              value={weeklyHours}
              onChange={(e) => setWeeklyHours(parseInt(e.target.value) || 0)}
              className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm text-slate-900 bg-white focus:outline-hidden focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-600"
            />
            <span className="absolute right-3 top-2.5 text-xs text-slate-500">
              hrs/week
            </span>
          </div>
          {errors.weeklyHours && <p className="mt-1 text-xs text-rose-600">{errors.weeklyHours}</p>}
        </div>

        <div>
          <label htmlFor="target-timeline-select" className="block text-xs font-medium uppercase tracking-wider text-slate-700 mb-1">
            Target Timeline <span className="text-rose-500">*</span>
          </label>
          <select
            id="target-timeline-select"
            value={targetTimelineMonths}
            onChange={(e) => setTargetTimelineMonths(parseInt(e.target.value))}
            className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm text-slate-900 bg-white focus:outline-hidden focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-600"
          >
            <option value={1}>1 Month Sprint</option>
            <option value={3}>3 Months Standard Roadmap</option>
            <option value={6}>6 Months Comprehensive Program</option>
          </select>
        </div>
      </div>

      {/* Form Submission Buttons */}
      <div className="flex justify-end pt-4 border-t border-slate-200">
        <button
          type="submit"
          disabled={isLoading}
          className="bg-indigo-600 hover:bg-indigo-700 text-white font-medium rounded-lg px-6 py-2.5 text-sm flex items-center gap-2 transition-colors shadow-xs disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <CheckCircle2 className="h-4 w-4" />
          Save & Update AI Profile
        </button>
      </div>
    </form>
  );
};
