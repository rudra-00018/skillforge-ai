import React, { useState } from 'react';
import { StudentProfile } from '../types';
import { ProfileForm } from '../components/ProfileForm';
import { ResumeUpload } from '../components/ResumeUpload';
import { saveProfile } from '../lib/storage';
import { User, FileText, CheckCircle2, Download, AlertCircle, Sparkles, RefreshCw } from 'lucide-react';

interface ProfilePageProps {
  profile: StudentProfile | null;
  onUpdateProfile: (profile: StudentProfile) => void;
}

export const ProfilePage: React.FC<ProfilePageProps> = ({ profile, onUpdateProfile }) => {
  const [activeTab, setActiveTab] = useState<'SKILLS' | 'EDIT_PROFILE' | 'RE_UPLOAD'>('SKILLS');
  const [isSaving, setIsSaving] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);

  if (!profile) {
    return (
      <div className="max-w-4xl mx-auto py-16 text-center space-y-3 text-slate-500">
        <User className="h-10 w-10 text-indigo-600 mx-auto" />
        <h3 className="text-xl font-bold text-slate-900">No Student Profile Loaded</h3>
        <p className="text-xs">Complete onboarding to create your profile.</p>
      </div>
    );
  }

  const handleProfileFormSubmit = async (updatedData: Partial<StudentProfile>) => {
    setIsSaving(true);
    const newProfileObj: StudentProfile = {
      ...profile,
      ...updatedData,
      updatedAt: new Date().toISOString()
    };
    const saved = await saveProfile(newProfileObj);
    onUpdateProfile(saved);
    setIsSaving(false);
    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 3000);
  };

  const handleExportProfileJson = () => {
    const jsonStr = JSON.stringify(profile, null, 2);
    const blob = new Blob([jsonStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${profile.fullName.replace(/\s+/g, '_')}_SkillForge_Profile.json`;
    a.click();
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Top Banner */}
      <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-2xs space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-4">
          <div className="flex items-center gap-4">
            <div className="h-14 w-14 rounded-full bg-indigo-100 text-indigo-700 border border-indigo-200 font-bold text-lg flex items-center justify-center shrink-0">
              {profile.fullName.split(' ').map(n => n[0]).join('')}
            </div>
            <div>
              <h1 className="text-2xl font-bold tracking-tight text-slate-900">
                {profile.fullName}
              </h1>
              <p className="text-xs font-medium text-slate-500">
                {profile.targetRole} • {profile.experienceLevel} Level
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleExportProfileJson}
              className="px-3.5 py-2 bg-slate-100 hover:bg-slate-200 text-slate-800 border border-slate-300 rounded-lg text-xs font-medium flex items-center gap-1.5 transition-colors"
            >
              <Download className="h-3.5 w-3.5" />
              Export Profile JSON
            </button>
          </div>
        </div>

        {/* Tab Selection Bar */}
        <div className="flex items-center gap-2 border-b border-slate-200 pb-1">
          <button
            onClick={() => setActiveTab('SKILLS')}
            className={`px-4 py-2 rounded-lg text-xs font-semibold transition-colors ${
              activeTab === 'SKILLS'
                ? 'bg-indigo-600 text-white'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
            }`}
          >
            Skill Matrix & Gap Overview
          </button>

          <button
            onClick={() => setActiveTab('EDIT_PROFILE')}
            className={`px-4 py-2 rounded-lg text-xs font-semibold transition-colors ${
              activeTab === 'EDIT_PROFILE'
                ? 'bg-indigo-600 text-white'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
            }`}
          >
            Edit Goal Parameters
          </button>

          <button
            onClick={() => setActiveTab('RE_UPLOAD')}
            className={`px-4 py-2 rounded-lg text-xs font-semibold transition-colors ${
              activeTab === 'RE_UPLOAD'
                ? 'bg-indigo-600 text-white'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
            }`}
          >
            Re-Upload Resume
          </button>
        </div>
      </div>

      {saveSuccess && (
        <div className="p-3 bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-semibold rounded-lg flex items-center gap-2">
          <CheckCircle2 className="h-4 w-4 text-emerald-600" />
          <span>Profile parameters saved successfully!</span>
        </div>
      )}

      {/* Tab 1: Skill Matrix & Gap Areas */}
      {activeTab === 'SKILLS' && (
        <div className="space-y-6">
          {/* Identified Skill Gaps Banner */}
          {profile.identifiedGaps && profile.identifiedGaps.length > 0 && (
            <div className="bg-amber-50 border border-amber-200 rounded-xl p-5 space-y-2">
              <h4 className="text-sm font-bold text-amber-900 uppercase tracking-wider flex items-center gap-2">
                <AlertCircle className="h-4 w-4 text-amber-600" />
                Target Role Gap Areas to Bridge:
              </h4>
              <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2 text-xs text-amber-950 font-medium pt-1">
                {profile.identifiedGaps.map((gap, i) => (
                  <li key={i} className="bg-white p-2.5 rounded-lg border border-amber-200 shadow-2xs flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full bg-amber-500 shrink-0" />
                    <span>{gap}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Full Extracted Skill Grid */}
          <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-2xs space-y-4">
            <h4 className="text-lg font-semibold tracking-tight text-slate-900">
              Extracted Skill Matrix ({profile.skills.length} Total Skills)
            </h4>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {profile.skills.map((sk) => (
                <div
                  key={sk.id}
                  className={`p-3.5 rounded-lg border flex items-center justify-between ${
                    sk.isGap
                      ? 'bg-amber-50/50 border-amber-200 text-amber-900'
                      : 'bg-slate-50 border-slate-200 text-slate-900'
                  }`}
                >
                  <div>
                    <p className="text-sm font-semibold">{sk.name}</p>
                    <p className="text-[11px] text-slate-500">{sk.category}</p>
                  </div>
                  <span className="text-xs font-bold px-2 py-1 bg-white rounded-md border border-slate-200 shadow-2xs">
                    {sk.proficiency}/10
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Tab 2: Edit Profile Form */}
      {activeTab === 'EDIT_PROFILE' && (
        <ProfileForm
          initialProfile={profile}
          onSubmitProfile={handleProfileFormSubmit}
          isLoading={isSaving}
        />
      )}

      {/* Tab 3: Re-upload Resume */}
      {activeTab === 'RE_UPLOAD' && (
        <ResumeUpload
          onExtractionComplete={async (result, text, fileName) => {
            const updatedProfile: StudentProfile = {
              ...profile,
              resumeFileName: fileName,
              resumeText: text,
              skills: result.extractedSkills,
              identifiedGaps: result.identifiedGaps,
              updatedAt: new Date().toISOString()
            };
            const saved = await saveProfile(updatedProfile);
            onUpdateProfile(saved);
            setActiveTab('SKILLS');
          }}
          targetRole={profile.targetRole}
          initialResumeText={profile.resumeText}
        />
      )}
    </div>
  );
};
