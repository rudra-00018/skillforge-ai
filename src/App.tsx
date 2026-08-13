import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { SupabaseSetupModal } from './components/SupabaseSetupModal';
import { DocumentationModal } from './components/DocumentationModal';
import { LandingPage } from './pages/LandingPage';
import { OnboardingPage } from './pages/OnboardingPage';
import { RoadmapPage } from './pages/RoadmapPage';
import { DashboardPage } from './pages/DashboardPage';
import { RecommendationsPage } from './pages/RecommendationsPage';
import { ProfilePage } from './pages/ProfilePage';
import { StudentProfile, RoadmapData, ProgressLog } from './types';
import {
  getProfile,
  getRoadmap,
  getProgressLogs,
  SAMPLE_PROFILE,
  SAMPLE_ROADMAP,
  saveProfile,
  saveRoadmap
} from './lib/storage';

function AppContent() {
  const location = useLocation();

  const [profile, setProfile] = useState<StudentProfile | null>(null);
  const [roadmap, setRoadmap] = useState<RoadmapData | null>(null);
  const [progressLogs, setProgressLogs] = useState<ProgressLog[]>([]);
  const [isLoadingData, setIsLoadingData] = useState<boolean>(true);

  const [isSupabaseModalOpen, setIsSupabaseModalOpen] = useState<boolean>(false);
  const [isDocModalOpen, setIsDocModalOpen] = useState<boolean>(false);

  useEffect(() => {
    async function loadData() {
      setIsLoadingData(true);
      const p = await getProfile();
      const r = await getRoadmap();
      const l = await getProgressLogs();

      setProfile(p);
      setRoadmap(r);
      setProgressLogs(l);
      setIsLoadingData(false);
    }
    loadData();
  }, []);

  const handleQuickStartDemo = async () => {
    await saveProfile(SAMPLE_PROFILE);
    await saveRoadmap(SAMPLE_ROADMAP);
    setProfile(SAMPLE_PROFILE);
    setRoadmap(SAMPLE_ROADMAP);
  };

  const handleOnboardingComplete = (newProfile: StudentProfile, newRoadmap: RoadmapData) => {
    setProfile(newProfile);
    setRoadmap(newRoadmap);
  };

  const isLandingOrOnboarding = location.pathname === '/' || location.pathname === '/onboarding';

  if (isLoadingData) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <div className="text-center space-y-3">
          <div className="h-8 w-8 rounded-full border-2 border-indigo-600 border-t-transparent animate-spin mx-auto" />
          <p className="text-sm font-medium text-slate-700">Loading SkillForge AI Environment...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans flex flex-col justify-between">
      {!isLandingOrOnboarding && (
        <Navbar
          profile={profile}
          onOpenSupabaseModal={() => setIsSupabaseModalOpen(true)}
          onOpenDocModal={() => setIsDocModalOpen(true)}
        />
      )}

      <main className="flex-1">
        <Routes>
          <Route
            path="/"
            element={
              <LandingPage
                onQuickStartDemo={async () => {
                  await handleQuickStartDemo();
                  window.location.href = '/roadmap';
                }}
              />
            }
          />

          <Route
            path="/onboarding"
            element={<OnboardingPage onOnboardingComplete={handleOnboardingComplete} />}
          />

          <Route
            path="/roadmap"
            element={
              <RoadmapPage
                roadmap={roadmap}
                profile={profile}
                onUpdateRoadmap={(updated) => setRoadmap(updated)}
              />
            }
          />

          <Route
            path="/dashboard"
            element={
              <DashboardPage
                roadmap={roadmap}
                profile={profile}
                progressLogs={progressLogs}
                onUpdateLogs={(updatedLogs) => setProgressLogs(updatedLogs)}
              />
            }
          />

          <Route
            path="/recommendations"
            element={<RecommendationsPage roadmap={roadmap} />}
          />

          <Route
            path="/profile"
            element={
              <ProfilePage
                profile={profile}
                onUpdateProfile={(updatedProfile) => setProfile(updatedProfile)}
              />
            }
          />

          <Route path="*" element={<Navigate to="/roadmap" replace />} />
        </Routes>
      </main>

      {/* Supabase PostgreSQL Setup Modal */}
      <SupabaseSetupModal
        isOpen={isSupabaseModalOpen}
        onClose={() => setIsSupabaseModalOpen(false)}
      />

      {/* Product Specification & Architecture Modal */}
      <DocumentationModal
        isOpen={isDocModalOpen}
        onClose={() => setIsDocModalOpen(false)}
      />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}
