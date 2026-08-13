import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Compass, Sparkles, CheckCircle2, ArrowRight, ShieldCheck, Database, Award } from 'lucide-react';

interface LandingPageProps {
  onQuickStartDemo: () => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({ onQuickStartDemo }) => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isSignUp, setIsSignUp] = useState(false);

  const handleAuthSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !password.trim()) return;
    // Direct student to onboarding flow
    navigate('/onboarding');
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col justify-between">
      {/* Top Header */}
      <header className="border-b border-slate-200 bg-white sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="h-9 w-9 rounded-lg bg-indigo-600 flex items-center justify-center text-white shadow-xs">
              <Compass className="h-5 w-5" />
            </div>
            <span className="text-xl font-semibold tracking-tight text-slate-900">
              SkillForge <span className="text-indigo-600">AI</span>
            </span>
          </div>

          <button
            onClick={onQuickStartDemo}
            className="bg-indigo-50 hover:bg-indigo-100 text-indigo-700 border border-indigo-200 font-medium px-4 py-2 rounded-lg text-xs flex items-center gap-1.5 transition-colors"
          >
            <Sparkles className="h-3.5 w-3.5 text-indigo-600" />
            Launch Demo Account
          </button>
        </div>
      </header>

      {/* Main Content Hero & Auth Section */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center flex-1">
        {/* Left Column: Value Proposition */}
        <div className="lg:col-span-7 space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 text-indigo-700 border border-indigo-200 text-xs font-semibold">
            <Sparkles className="h-3.5 w-3.5" />
            AI-Powered Career & Learning Mentor
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-slate-900 leading-tight">
            Bridge your skill gaps with personalized AI roadmaps & industry portfolio guidance.
          </h1>

          <p className="text-base text-slate-600 leading-relaxed">
            SkillForge AI analyzes your resume, detects technical skill deficiencies against target industry roles, and crafts adaptive learning roadmaps with project recommendations and interview preparation.
          </p>

          {/* Key Benefit Points */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
            <div className="flex items-start gap-2 text-xs text-slate-700 font-medium">
              <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
              <span>Automatic Resume & Skill Parsing</span>
            </div>
            <div className="flex items-start gap-2 text-xs text-slate-700 font-medium">
              <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
              <span>Personalized Multi-Phase Roadmaps</span>
            </div>
            <div className="flex items-start gap-2 text-xs text-slate-700 font-medium">
              <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
              <span>Project & Certification Recommendations</span>
            </div>
            <div className="flex items-start gap-2 text-xs text-slate-700 font-medium">
              <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
              <span>Analytics & Study Hours Tracker</span>
            </div>
          </div>

          {/* Action CTAs */}
          <div className="pt-4 flex flex-wrap items-center gap-3">
            <button
              onClick={() => navigate('/onboarding')}
              className="bg-indigo-600 hover:bg-indigo-700 text-white font-medium px-6 py-3 rounded-lg text-sm flex items-center gap-2 transition-colors shadow-xs"
            >
              Start Resume Skill Extraction
              <ArrowRight className="h-4 w-4" />
            </button>

            <button
              onClick={onQuickStartDemo}
              className="bg-slate-100 hover:bg-slate-200 text-slate-800 border border-slate-300 font-medium px-5 py-3 rounded-lg text-sm transition-colors"
            >
              Explore Sample Student Roadmap
            </button>
          </div>
        </div>

        {/* Right Column: Clean Student Auth Form */}
        <div className="lg:col-span-5">
          <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-xs space-y-6">
            <div>
              <h2 className="text-xl font-bold tracking-tight text-slate-900">
                {isSignUp ? 'Create Student Account' : 'Student Login'}
              </h2>
              <p className="text-xs text-slate-500 mt-1">
                Enter your credentials to access your personalized learning dashboard.
              </p>
            </div>

            <form onSubmit={handleAuthSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-medium uppercase tracking-wider text-slate-700 mb-1">
                  Email Address <span className="text-rose-500">*</span>
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="student@university.edu"
                  className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm text-slate-900 focus:outline-hidden focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-600 bg-white"
                />
              </div>

              <div>
                <label className="block text-xs font-medium uppercase tracking-wider text-slate-700 mb-1">
                  Password <span className="text-rose-500">*</span>
                </label>
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm text-slate-900 focus:outline-hidden focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-600 bg-white"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-2.5 rounded-lg text-sm transition-colors shadow-xs"
              >
                {isSignUp ? 'Sign Up & Begin Onboarding' : 'Sign In to SkillForge AI'}
              </button>
            </form>

            <div className="text-center pt-2 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
              <button
                type="button"
                onClick={() => setIsSignUp(!isSignUp)}
                className="text-indigo-600 font-semibold hover:underline"
              >
                {isSignUp ? 'Already have an account? Sign In' : "Don't have an account? Sign Up"}
              </button>

              <button
                type="button"
                onClick={onQuickStartDemo}
                className="text-slate-600 hover:text-slate-900 underline"
              >
                Skip Auth (Demo)
              </button>
            </div>
          </div>
        </div>
      </main>

      {/* Minimal Footer */}
      <footer className="border-t border-slate-200 bg-white py-4 text-center text-xs text-slate-500">
        <p>SkillForge AI — Student Personalized Learning & Career Platform</p>
      </footer>
    </div>
  );
};
