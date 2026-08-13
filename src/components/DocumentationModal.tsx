import React from 'react';
import { FileText, X, CheckCircle2, ShieldAlert, Sparkles, Layers } from 'lucide-react';

interface DocumentationModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const DocumentationModal: React.FC<DocumentationModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white border border-slate-200 rounded-2xl max-w-4xl w-full p-6 sm:p-8 shadow-2xl space-y-6 my-8 max-h-[90vh] overflow-y-auto">
        {/* Modal Header */}
        <div className="flex items-center justify-between border-b border-slate-200 pb-4 sticky top-0 bg-white z-10">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-xl bg-indigo-600 text-white flex items-center justify-center">
              <FileText className="h-5 w-5" />
            </div>
            <div>
              <h3 className="text-xl font-bold tracking-tight text-slate-900">
                SkillForge AI — Finalized MVP & UI/UX Specification
              </h3>
              <p className="text-xs text-slate-500">
                Product Requirements, Architecture, and Design System
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-slate-700 rounded-lg transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* 12 SECTIONS OF MVP SPECIFICATION */}
        <div className="space-y-8 text-slate-800 text-sm">
          {/* Section 1 */}
          <section className="space-y-2">
            <h4 className="text-base font-bold text-indigo-700 flex items-center gap-2">
              <span className="h-6 w-6 rounded-md bg-indigo-100 text-indigo-800 text-xs flex items-center justify-center font-mono">01</span>
              Problem Statement
            </h4>
            <p className="text-slate-700 leading-relaxed bg-slate-50 p-4 rounded-xl border border-slate-200">
              Students frequently struggle to identify specific skill gaps, build realistic learning roadmaps, and curate industry-ready portfolio projects. Existing educational platforms offer generic, one-size-fits-all recommendations instead of adaptive, personalized mentorship tailored to actual candidate skills. SkillForge AI bridges this gap by automatically parsing student resumes, detecting skill deficiencies against target industry roles, and crafting actionable, step-by-step learning roadmaps with real-time progress analytics.
            </p>
          </section>

          {/* Section 2 & 3 */}
          <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-2">
              <h4 className="text-base font-bold text-indigo-700 flex items-center gap-2">
                <span className="h-6 w-6 rounded-md bg-indigo-100 text-indigo-800 text-xs flex items-center justify-center font-mono">02</span>
                User Roles
              </h4>
              <p className="text-xs text-slate-700 leading-relaxed">
                <strong>Primary Role: Student / Learner</strong> — An ambitious computer science or engineering student seeking to bridge skill gaps, upload their resume, obtain a personalized career roadmap, track task completion, and prepare for industry technical interviews.
              </p>
            </div>

            <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-2">
              <h4 className="text-base font-bold text-indigo-700 flex items-center gap-2">
                <span className="h-6 w-6 rounded-md bg-indigo-100 text-indigo-800 text-xs flex items-center justify-center font-mono">03</span>
                Role Needs
              </h4>
              <ul className="list-disc list-inside text-xs text-slate-700 space-y-1">
                <li>Automated resume parsing & skill proficiency extraction</li>
                <li>Clear gap detection relative to target roles</li>
                <li>Actionable step-by-step roadmap with study hour estimates</li>
                <li>Interactive progress tracking & skill growth analytics</li>
              </ul>
            </div>
          </section>

          {/* Section 4 */}
          <section className="space-y-2">
            <h4 className="text-base font-bold text-indigo-700 flex items-center gap-2">
              <span className="h-6 w-6 rounded-md bg-indigo-100 text-indigo-800 text-xs flex items-center justify-center font-mono">04</span>
              Main User Journey
            </h4>
            <div className="p-4 bg-indigo-50/50 rounded-xl border border-indigo-100 text-xs text-indigo-950 font-medium flex flex-wrap items-center gap-2">
              <span>1. Sign Up / Launch</span>
              <span className="text-indigo-400">→</span>
              <span>2. Upload Resume (PDF/DOCX/TXT)</span>
              <span className="text-indigo-400">→</span>
              <span>3. AI Skill Extraction</span>
              <span className="text-indigo-400">→</span>
              <span>4. Enter Target Role & Schedule</span>
              <span className="text-indigo-400">→</span>
              <span>5. AI Roadmap Generation</span>
              <span className="text-indigo-400">→</span>
              <span>6. Interactive Task Progress Tracking</span>
              <span className="text-indigo-400">→</span>
              <span>7. Analytics Dashboard Review</span>
            </div>
          </section>

          {/* Section 5 & 6 */}
          <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-2">
              <h4 className="text-base font-bold text-indigo-700 flex items-center gap-2">
                <span className="h-6 w-6 rounded-md bg-indigo-100 text-indigo-800 text-xs flex items-center justify-center font-mono">05</span>
                Version 1 Feature Scope
              </h4>
              <ul className="list-disc list-inside text-xs text-slate-700 space-y-1">
                <li>Student Authentication & Local/Supabase Storage</li>
                <li>Resume Upload & AI Skill Extraction</li>
                <li>Target Role & Interest Personalization Form</li>
                <li>AI Multi-Phase Learning Roadmap Engine</li>
                <li>Task Status Transition Tracker & Reflection Logs</li>
                <li>Recharts Analytics Dashboard (Growth & Hours)</li>
                <li>Recommended Projects & Interview QA Simulator</li>
              </ul>
            </div>

            <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-2">
              <h4 className="text-base font-bold text-indigo-700 flex items-center gap-2">
                <span className="h-6 w-6 rounded-md bg-indigo-100 text-indigo-800 text-xs flex items-center justify-center font-mono">06</span>
                Application Pages
              </h4>
              <ul className="list-disc list-inside text-xs text-slate-700 space-y-1">
                <li><code>/auth</code> - Student Welcome & Sign In</li>
                <li><code>/onboarding</code> - Resume Upload & Goals Wizard</li>
                <li><code>/roadmap</code> - Main Interactive Learning Roadmap</li>
                <li><code>/dashboard</code> - Analytics & Progress Logs</li>
                <li><code>/recommendations</code> - Projects & Interview Simulator</li>
                <li><code>/profile</code> - Skill Matrix & Resume Profile</li>
              </ul>
            </div>
          </section>

          {/* Section 7 */}
          <section className="space-y-2">
            <h4 className="text-base font-bold text-indigo-700 flex items-center gap-2">
              <span className="h-6 w-6 rounded-md bg-indigo-100 text-indigo-800 text-xs flex items-center justify-center font-mono">07</span>
              Form Fields Specification
            </h4>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs border border-slate-200 rounded-lg overflow-hidden">
                <thead className="bg-slate-100 text-slate-700 font-semibold uppercase">
                  <tr>
                    <th className="p-2 border.b">Form Name</th>
                    <th className="p-2 border-b">Field Name</th>
                    <th className="p-2 border-b">Data Type</th>
                    <th className="p-2 border-b">Mandatory / Optional</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  <tr><td className="p-2">Resume Upload</td><td className="p-2">Resume File</td><td className="p-2">File (PDF/DOCX/TXT)</td><td className="p-2 text-rose-600 font-semibold">Mandatory</td></tr>
                  <tr><td className="p-2">Resume Upload</td><td className="p-2">Resume Plain Text</td><td className="p-2">String</td><td className="p-2 text-rose-600 font-semibold">Mandatory</td></tr>
                  <tr><td className="p-2">Profile Setup</td><td className="p-2">Full Name</td><td className="p-2">String</td><td className="p-2 text-rose-600 font-semibold">Mandatory</td></tr>
                  <tr><td className="p-2">Profile Setup</td><td className="p-2">Student Email</td><td className="p-2">String</td><td className="p-2 text-rose-600 font-semibold">Mandatory</td></tr>
                  <tr><td className="p-2">Profile Setup</td><td className="p-2">Target Role</td><td className="p-2">String</td><td className="p-2 text-rose-600 font-semibold">Mandatory</td></tr>
                  <tr><td className="p-2">Profile Setup</td><td className="p-2">Primary Interests</td><td className="p-2">Array of Strings</td><td className="p-2 text-rose-600 font-semibold">Mandatory</td></tr>
                  <tr><td className="p-2">Profile Setup</td><td className="p-2">Experience Level</td><td className="p-2">Enum (Beginner/Inter/Adv)</td><td className="p-2 text-rose-600 font-semibold">Mandatory</td></tr>
                  <tr><td className="p-2">Profile Setup</td><td className="p-2">Weekly Hours</td><td className="p-2">Number (1-80)</td><td className="p-2 text-rose-600 font-semibold">Mandatory</td></tr>
                  <tr><td className="p-2">Profile Setup</td><td className="p-2">Target Timeline</td><td className="p-2">Number (1, 3, 6 months)</td><td className="p-2 text-rose-600 font-semibold">Mandatory</td></tr>
                  <tr><td className="p-2">Task Update</td><td className="p-2">Status</td><td className="p-2">Enum (Not Started/In Prog/Comp/Skip)</td><td className="p-2 text-rose-600 font-semibold">Mandatory</td></tr>
                  <tr><td className="p-2">Task Update</td><td className="p-2">Hours Logged</td><td className="p-2">Number</td><td className="p-2 text-slate-500">Optional</td></tr>
                  <tr><td className="p-2">Task Update</td><td className="p-2">Reflection Notes</td><td className="p-2">String</td><td className="p-2 text-slate-500">Optional</td></tr>
                </tbody>
              </table>
            </div>
          </section>

          {/* Section 8 */}
          <section className="space-y-2">
            <h4 className="text-base font-bold text-indigo-700 flex items-center gap-2">
              <span className="h-6 w-6 rounded-md bg-indigo-100 text-indigo-800 text-xs flex items-center justify-center font-mono">08</span>
              Status Transition Rules
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div className="p-3 bg-slate-50 rounded-lg border border-slate-200">
                <span className="font-bold text-slate-800">Not Started:</span>
                <p className="text-slate-600 mt-0.5">Allowed Transitions: → <code>In Progress</code> | <code>Skipped</code></p>
              </div>
              <div className="p-3 bg-amber-50/50 rounded-lg border border-amber-200">
                <span className="font-bold text-amber-900">In Progress:</span>
                <p className="text-slate-600 mt-0.5">Allowed Transitions: → <code>Completed</code> | <code>Skipped</code> | <code>Not Started</code></p>
              </div>
              <div className="p-3 bg-emerald-50/50 rounded-lg border border-emerald-200">
                <span className="font-bold text-emerald-900">Completed:</span>
                <p className="text-slate-600 mt-0.5">Allowed Transitions: → <code>In Progress</code> (Reopening)</p>
              </div>
              <div className="p-3 bg-rose-50/50 rounded-lg border border-rose-200">
                <span className="font-bold text-rose-900">Skipped:</span>
                <p className="text-slate-600 mt-0.5">Allowed Transitions: → <code>Not Started</code> | <code>In Progress</code></p>
              </div>
            </div>
          </section>

          {/* Section 10 */}
          <section className="p-4 bg-rose-50 border border-rose-200 rounded-xl space-y-2">
            <h4 className="text-base font-bold text-rose-800 flex items-center gap-2">
              <ShieldAlert className="h-5 w-5 text-rose-600" />
              Features FORBIDDEN from Version 1 Scope:
            </h4>
            <ul className="list-disc list-inside text-xs text-rose-900 space-y-1">
              <li>No social feed / peer messaging chat systems</li>
              <li>No paid course market / payment gateway integrations</li>
              <li>No live human mentor booking or calendaring system</li>
              <li>No public competitive leaderboards with vanity badges</li>
              <li>No multi-role enterprise or recruiter hiring portals</li>
            </ul>
          </section>

          {/* UI/UX DESIGN SYSTEM SPECIFICATION SUMMARY */}
          <section className="pt-4 border-t border-slate-200 space-y-4">
            <h3 className="text-lg font-bold text-slate-900">
              Design System & UI/UX Guidelines Execution
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div className="p-3 bg-slate-50 rounded-lg border border-slate-200">
                <p className="font-semibold text-slate-900">1. Typography Scale (5 Sizes):</p>
                <p className="text-slate-600 mt-1">Display (30px/36px), Section (20px/28px), Subsection (18px/24px), Body (16px/24px), Caption (12px/16px).</p>
              </div>

              <div className="p-3 bg-slate-50 rounded-lg border border-slate-200">
                <p className="font-semibold text-slate-900">2. Colour System:</p>
                <p className="text-slate-600 mt-1">Primary Indigo (#4f46e5), Neutral Slate-50 background, Emerald Success, Amber Warning, Rose Error, Sky Info.</p>
              </div>

              <div className="p-3 bg-slate-50 rounded-lg border border-slate-200">
                <p className="font-semibold text-slate-900">3. Button Hierarchy:</p>
                <p className="text-slate-600 mt-1">Primary (Solid Indigo), Secondary (Outline Slate), Tertiary (Ghost), Destructive (Solid Rose).</p>
              </div>

              <div className="p-3 bg-slate-50 rounded-lg border border-slate-200">
                <p className="font-semibold text-slate-900">4. Anti-Slop Discipline:</p>
                <p className="text-slate-600 mt-1">No heavy gradients, no glassmorphism, no low-contrast gray text, no floating glowing drop-shadows.</p>
              </div>
            </div>
          </section>
        </div>

        {/* Footer */}
        <div className="flex justify-end pt-4 border-t border-slate-200">
          <button
            onClick={onClose}
            className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-medium rounded-lg text-sm transition-colors shadow-xs"
          >
            I Understand the MVP Specification
          </button>
        </div>
      </div>
    </div>
  );
};
