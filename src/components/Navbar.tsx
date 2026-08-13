import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { 
  Compass, 
  Map, 
  BarChart2, 
  BookOpen, 
  User, 
  Database, 
  FileText,
  Sparkles
} from 'lucide-react';
import { isSupabaseConfigured } from '../lib/supabase';
import { StudentProfile } from '../types';

interface NavbarProps {
  profile: StudentProfile | null;
  onOpenSupabaseModal: () => void;
  onOpenDocModal: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  profile,
  onOpenSupabaseModal,
  onOpenDocModal
}) => {
  const navigate = useNavigate();

  return (
    <header className="bg-white border-b border-slate-200 sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Brand Logo & Name */}
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => navigate('/roadmap')}>
            <div className="h-9 w-9 rounded-lg bg-indigo-600 flex items-center justify-center text-white shadow-xs">
              <Compass className="h-5 w-5" />
            </div>
            <div>
              <span className="text-xl font-semibold tracking-tight text-slate-900 block leading-none">
                SkillForge <span className="text-indigo-600">AI</span>
              </span>
              <span className="text-xs font-medium text-slate-500 hidden sm:inline">
                Career & Learning Mentor
              </span>
            </div>
          </div>

          {/* Navigation Tabs */}
          <nav className="hidden md:flex items-center space-x-1">
            <NavLink
              to="/roadmap"
              className={({ isActive }) =>
                `px-3.5 py-2 rounded-lg text-sm font-medium transition-colors flex items-center gap-2 ${
                  isActive
                    ? 'bg-indigo-50 text-indigo-700'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                }`
              }
            >
              <Map className="h-4 w-4" />
              Learning Roadmap
            </NavLink>

            <NavLink
              to="/dashboard"
              className={({ isActive }) =>
                `px-3.5 py-2 rounded-lg text-sm font-medium transition-colors flex items-center gap-2 ${
                  isActive
                    ? 'bg-indigo-50 text-indigo-700'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                }`
              }
            >
              <BarChart2 className="h-4 w-4" />
              Progress & Analytics
            </NavLink>

            <NavLink
              to="/recommendations"
              className={({ isActive }) =>
                `px-3.5 py-2 rounded-lg text-sm font-medium transition-colors flex items-center gap-2 ${
                  isActive
                    ? 'bg-indigo-50 text-indigo-700'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                }`
              }
            >
              <BookOpen className="h-4 w-4" />
              Projects & Interview Prep
            </NavLink>

            <NavLink
              to="/profile"
              className={({ isActive }) =>
                `px-3.5 py-2 rounded-lg text-sm font-medium transition-colors flex items-center gap-2 ${
                  isActive
                    ? 'bg-indigo-50 text-indigo-700'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                }`
              }
            >
              <User className="h-4 w-4" />
              Skill Matrix
            </NavLink>
          </nav>

          {/* Action Tools & User Profile */}
          <div className="flex items-center gap-2">
            <button
              onClick={onOpenDocModal}
              className="px-2.5 py-1.5 rounded-lg text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 border border-slate-300 transition-colors flex items-center gap-1.5"
              title="View Product Spec & Documentation"
            >
              <FileText className="h-3.5 w-3.5 text-slate-600" />
              <span className="hidden sm:inline">MVP Spec & UX</span>
            </button>

            <button
              onClick={onOpenSupabaseModal}
              className={`px-2.5 py-1.5 rounded-lg text-xs font-medium border transition-colors flex items-center gap-1.5 ${
                isSupabaseConfigured
                  ? 'bg-emerald-50 text-emerald-800 border-emerald-200 hover:bg-emerald-100'
                  : 'bg-amber-50 text-amber-800 border-amber-200 hover:bg-amber-100'
              }`}
            >
              <Database className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">
                {isSupabaseConfigured ? 'Supabase Connected' : 'Supabase SQL Setup'}
              </span>
            </button>

            {profile && (
              <div 
                onClick={() => navigate('/profile')}
                className="flex items-center gap-2 pl-2 border-l border-slate-200 cursor-pointer hover:opacity-80 transition-opacity"
              >
                <div className="h-8 w-8 rounded-full bg-indigo-100 text-indigo-700 border border-indigo-200 font-semibold text-xs flex items-center justify-center">
                  {profile.fullName.split(' ').map(n => n[0]).join('')}
                </div>
                <div className="hidden lg:block text-left">
                  <p className="text-xs font-medium text-slate-900 leading-tight">
                    {profile.fullName}
                  </p>
                  <p className="text-[10px] text-slate-500 truncate max-w-[110px]">
                    {profile.targetRole}
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Sub-Navigation Bar */}
      <div className="md:hidden border-t border-slate-200 bg-slate-50 px-2 py-1.5 flex justify-around">
        <NavLink
          to="/roadmap"
          className={({ isActive }) =>
            `p-2 rounded-lg text-xs font-medium flex flex-col items-center gap-1 ${
              isActive ? 'text-indigo-600 font-semibold' : 'text-slate-600'
            }`
          }
        >
          <Map className="h-4 w-4" />
          Roadmap
        </NavLink>
        <NavLink
          to="/dashboard"
          className={({ isActive }) =>
            `p-2 rounded-lg text-xs font-medium flex flex-col items-center gap-1 ${
              isActive ? 'text-indigo-600 font-semibold' : 'text-slate-600'
            }`
          }
        >
          <BarChart2 className="h-4 w-4" />
          Analytics
        </NavLink>
        <NavLink
          to="/recommendations"
          className={({ isActive }) =>
            `p-2 rounded-lg text-xs font-medium flex flex-col items-center gap-1 ${
              isActive ? 'text-indigo-600 font-semibold' : 'text-slate-600'
            }`
          }
        >
          <BookOpen className="h-4 w-4" />
          Projects
        </NavLink>
        <NavLink
          to="/profile"
          className={({ isActive }) =>
            `p-2 rounded-lg text-xs font-medium flex flex-col items-center gap-1 ${
              isActive ? 'text-indigo-600 font-semibold' : 'text-slate-600'
            }`
          }
        >
          <User className="h-4 w-4" />
          Profile
        </NavLink>
      </div>
    </header>
  );
};
