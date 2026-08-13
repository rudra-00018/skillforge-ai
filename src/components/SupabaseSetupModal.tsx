import React, { useState } from 'react';
import { Database, Check, Copy, X, ExternalLink, AlertCircle } from 'lucide-react';
import { SUPABASE_SCHEMA_SQL, isSupabaseConfigured } from '../lib/supabase';

interface SupabaseSetupModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const SupabaseSetupModal: React.FC<SupabaseSetupModalProps> = ({ isOpen, onClose }) => {
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const handleCopySql = () => {
    navigator.clipboard.writeText(SUPABASE_SCHEMA_SQL);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white border border-slate-200 rounded-2xl max-w-2xl w-full p-6 shadow-xl space-y-5 my-8">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-100 pb-4">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center">
              <Database className="h-5 w-5" />
            </div>
            <div>
              <h3 className="text-xl font-semibold tracking-tight text-slate-900">
                Supabase PostgreSQL Database Setup
              </h3>
              <p className="text-xs text-slate-500">
                Schema SQL & Connection Configuration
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

        {/* Connection Status Banner */}
        <div className={`p-4 rounded-xl border text-sm flex items-start gap-3 ${
          isSupabaseConfigured
            ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
            : 'bg-amber-50 border-amber-200 text-amber-900'
        }`}>
          <AlertCircle className={`h-5 w-5 shrink-0 mt-0.5 ${isSupabaseConfigured ? 'text-emerald-600' : 'text-amber-600'}`} />
          <div>
            <p className="font-semibold">
              Status: {isSupabaseConfigured ? 'Supabase Connected' : 'Local Storage Mode Active (Optional Setup)'}
            </p>
            <p className="text-xs mt-1 leading-relaxed">
              {isSupabaseConfigured
                ? 'Your app is actively synchronized with your remote Supabase PostgreSQL database.'
                : 'SkillForge AI is currently saving your profile, resume skill extraction, and roadmap items in browser storage. To persist data in Supabase, add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY to your environment variables.'}
            </p>
          </div>
        </div>

        {/* Step-by-Step Instructions */}
        <div className="space-y-3">
          <h4 className="text-sm font-semibold text-slate-900 uppercase tracking-wider">
            Quick Supabase Table Initialization:
          </h4>
          <ol className="list-decimal list-inside text-xs text-slate-700 space-y-1.5 leading-relaxed">
            <li>Create a free project at <a href="https://supabase.com" target="_blank" rel="noreferrer" className="text-indigo-600 font-semibold underline">Supabase.com</a>.</li>
            <li>Navigate to the <strong>SQL Editor</strong> tab in your Supabase dashboard.</li>
            <li>Copy the SQL script below and click <strong>Run</strong>.</li>
            <li>Copy your Project URL and Anon Public Key into <code className="bg-slate-100 px-1 py-0.5 rounded text-indigo-700">.env.example</code> or Secrets panel.</li>
          </ol>
        </div>

        {/* SQL Script Viewer & Copy */}
        <div>
          <div className="flex items-center justify-between mb-1.5">
            <span className="text-xs font-semibold text-slate-700 uppercase tracking-wider">
              PostgreSQL Migration SQL Script:
            </span>
            <button
              onClick={handleCopySql}
              className="px-3 py-1 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-medium rounded-lg flex items-center gap-1.5 transition-colors shadow-xs"
            >
              {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
              {copied ? 'Copied SQL!' : 'Copy SQL Script'}
            </button>
          </div>

          <pre className="p-4 bg-slate-900 text-slate-100 rounded-xl font-mono text-[11px] overflow-x-auto max-h-52 border border-slate-800 leading-relaxed">
            {SUPABASE_SCHEMA_SQL}
          </pre>
        </div>

        {/* Modal Footer */}
        <div className="flex justify-end pt-3 border-t border-slate-100">
          <button
            onClick={onClose}
            className="px-5 py-2 bg-slate-100 hover:bg-slate-200 text-slate-800 font-medium rounded-lg text-sm transition-colors"
          >
            Close Window
          </button>
        </div>
      </div>
    </div>
  );
};
