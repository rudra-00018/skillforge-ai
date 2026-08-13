import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ResumeUpload } from '../components/ResumeUpload';
import { ProfileForm } from '../components/ProfileForm';
import { StudentProfile, ExtractedSkillsResult, RoadmapData } from '../types';
import { saveProfile, saveRoadmap } from '../lib/storage';
import { CheckCircle2, Compass, Loader2, ArrowRight, ArrowLeft, Sparkles, AlertCircle } from 'lucide-react';

interface OnboardingPageProps {
  onOnboardingComplete: (profile: StudentProfile, roadmap: RoadmapData) => void;
}

export const OnboardingPage: React.FC<OnboardingPageProps> = ({ onOnboardingComplete }) => {
  const navigate = useNavigate();

  const [currentStep, setCurrentStep] = useState<number>(1);
  const [extractedData, setExtractedData] = useState<ExtractedSkillsResult | null>(null);
  const [resumeText, setResumeText] = useState<string>('');
  const [resumeFileName, setResumeFileName] = useState<string>('');

  const [profileData, setProfileData] = useState<Partial<StudentProfile>>({
    fullName: 'Alex Chen',
    email: 'alex.chen@university.edu',
    targetRole: 'Full Stack Software Engineer',
    primaryInterests: ['React & Web Systems', 'Cloud Infrastructure', 'API Design'],
    experienceLevel: 'Intermediate',
    weeklyHours: 12,
    targetTimelineMonths: 3
  });

  const [isGeneratingRoadmap, setIsGeneratingRoadmap] = useState<boolean>(false);
  const [generationStage, setGenerationStage] = useState<string>('');
  const [generationError, setGenerationError] = useState<string | null>(null);

  const handleExtractionComplete = (result: ExtractedSkillsResult, text: string, fileName: string) => {
    setExtractedData(result);
    setResumeText(text);
    setResumeFileName(fileName);
    if (result.suggestedRoles && result.suggestedRoles.length > 0) {
      setProfileData((prev) => ({ ...prev, targetRole: result.suggestedRoles[0] }));
    }
  };

  const handleProfileFormSubmit = (updatedProfileData: Partial<StudentProfile>) => {
    setProfileData((prev) => ({ ...prev, ...updatedProfileData }));
    setCurrentStep(3); // Advance to Roadmap Generation
  };

  const handleGenerateRoadmap = async () => {
    setIsGeneratingRoadmap(true);
    setGenerationError(null);

    try {
      setGenerationStage('Connecting to AI engine for target role gap analysis...');
      await new Promise((r) => setTimeout(r, 600));

      const finalSkills = extractedData?.extractedSkills || [
        { id: 's1', name: 'JavaScript / TypeScript', category: 'Technical', proficiency: 7 },
        { id: 's2', name: 'React.js', category: 'Framework', proficiency: 8 },
        { id: 's3', name: 'HTML5 & CSS3', category: 'Technical', proficiency: 8 }
      ];

      const finalGaps = extractedData?.identifiedGaps || [
        'SQL Optimization & Indexing',
        'Docker & Containerization',
        'System Architecture'
      ];

      setGenerationStage('Generating structured learning milestones and actionable tasks...');

      const response = await fetch('/api/generate-roadmap', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          targetRole: profileData.targetRole || 'Software Engineer',
          primaryInterests: profileData.primaryInterests || ['Web Systems'],
          experienceLevel: profileData.experienceLevel || 'Intermediate',
          weeklyHours: profileData.weeklyHours || 12,
          targetTimelineMonths: profileData.targetTimelineMonths || 3,
          extractedSkills: finalSkills,
          identifiedGaps: finalGaps
        })
      });

      setGenerationStage('Formatting project ideas, certifications & interview questions...');

      if (!response.ok) {
        const errJson = await response.json();
        throw new Error(errJson.details || errJson.error || 'Roadmap generation failed.');
      }

      const generatedRoadmapPayload = await response.json();

      // Construct final student profile object
      const fullStudentProfile: StudentProfile = {
        id: 'user-' + Date.now(),
        email: profileData.email || 'student@university.edu',
        fullName: profileData.fullName || 'Alex Chen',
        targetRole: profileData.targetRole || 'Full Stack Software Engineer',
        primaryInterests: profileData.primaryInterests || [],
        experienceLevel: profileData.experienceLevel || 'Intermediate',
        weeklyHours: profileData.weeklyHours || 12,
        targetTimelineMonths: profileData.targetTimelineMonths || 3,
        resumeFileName,
        resumeText,
        skills: finalSkills,
        identifiedGaps: finalGaps,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      };

      // Construct final roadmap object
      const fullRoadmap: RoadmapData = {
        id: 'roadmap-' + Date.now(),
        userId: fullStudentProfile.id,
        targetRole: fullStudentProfile.targetRole,
        generatedAt: new Date().toISOString(),
        overallProgress: 0,
        milestones: generatedRoadmapPayload.milestones || [],
        projects: generatedRoadmapPayload.projects || [],
        certifications: generatedRoadmapPayload.certifications || [],
        interviewQuestions: generatedRoadmapPayload.interviewQuestions || []
      };

      await saveProfile(fullStudentProfile);
      await saveRoadmap(fullRoadmap);

      onOnboardingComplete(fullStudentProfile, fullRoadmap);
      navigate('/roadmap');
    } catch (err: any) {
      console.error('Roadmap generation error:', err);
      setGenerationError(err.message || 'Failed to generate personalized AI roadmap. Please try again.');
    } finally {
      setIsGeneratingRoadmap(false);
      setGenerationStage('');
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto space-y-8">
        {/* Wizard Header */}
        <div className="text-center space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 text-indigo-700 border border-indigo-200 text-xs font-semibold">
            <Sparkles className="h-3.5 w-3.5" />
            SkillForge AI Onboarding Wizard
          </div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900">
            Personalized Career Setup
          </h1>
          <p className="text-sm text-slate-600 max-w-xl mx-auto">
            Upload your resume, verify your skill matrix, and generate an AI-tailored learning path.
          </p>
        </div>

        {/* Wizard Step Progress Bar */}
        <div className="flex items-center justify-between max-w-2xl mx-auto border-b border-slate-200 pb-4">
          <div className={`flex items-center gap-2 text-xs font-semibold ${
            currentStep === 1 ? 'text-indigo-600' : currentStep > 1 ? 'text-emerald-700' : 'text-slate-400'
          }`}>
            <span className={`h-6 w-6 rounded-full flex items-center justify-center font-mono ${
              currentStep === 1 ? 'bg-indigo-600 text-white' : currentStep > 1 ? 'bg-emerald-600 text-white' : 'bg-slate-200 text-slate-600'
            }`}>
              1
            </span>
            <span>Resume & Skills</span>
          </div>

          <div className="w-8 h-0.5 bg-slate-200" />

          <div className={`flex items-center gap-2 text-xs font-semibold ${
            currentStep === 2 ? 'text-indigo-600' : currentStep > 2 ? 'text-emerald-700' : 'text-slate-400'
          }`}>
            <span className={`h-6 w-6 rounded-full flex items-center justify-center font-mono ${
              currentStep === 2 ? 'bg-indigo-600 text-white' : currentStep > 2 ? 'bg-emerald-600 text-white' : 'bg-slate-200 text-slate-600'
            }`}>
              2
            </span>
            <span>Goals & Target Role</span>
          </div>

          <div className="w-8 h-0.5 bg-slate-200" />

          <div className={`flex items-center gap-2 text-xs font-semibold ${
            currentStep === 3 ? 'text-indigo-600' : 'text-slate-400'
          }`}>
            <span className={`h-6 w-6 rounded-full flex items-center justify-center font-mono ${
              currentStep === 3 ? 'bg-indigo-600 text-white' : 'bg-slate-200 text-slate-600'
            }`}>
              3
            </span>
            <span>Generate Roadmap</span>
          </div>
        </div>

        {/* Step 1: Resume Upload & Skill Extraction */}
        {currentStep === 1 && (
          <div className="space-y-6">
            <ResumeUpload
              onExtractionComplete={handleExtractionComplete}
              targetRole={profileData.targetRole}
              initialResumeText={resumeText}
            />

            <div className="flex justify-between items-center pt-2">
              <button
                type="button"
                onClick={() => navigate('/')}
                className="text-xs text-slate-600 hover:text-slate-900 flex items-center gap-1"
              >
                <ArrowLeft className="h-4 w-4" />
                Back to Home
              </button>

              <button
                type="button"
                onClick={() => setCurrentStep(2)}
                disabled={!extractedData}
                className="bg-indigo-600 hover:bg-indigo-700 text-white font-medium rounded-lg px-6 py-2.5 text-sm flex items-center gap-2 transition-colors disabled:opacity-50 disabled:cursor-not-allowed shadow-xs"
              >
                Proceed to Goals & Target Role
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        )}

        {/* Step 2: Define Career Goals & Profile */}
        {currentStep === 2 && (
          <div className="space-y-6">
            <ProfileForm
              initialProfile={profileData}
              onSubmitProfile={handleProfileFormSubmit}
            />

            <div className="flex justify-between items-center pt-2">
              <button
                type="button"
                onClick={() => setCurrentStep(1)}
                className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-medium rounded-lg flex items-center gap-1.5"
              >
                <ArrowLeft className="h-4 w-4" />
                Back to Resume Step
              </button>
            </div>
          </div>
        )}

        {/* Step 3: AI Roadmap Generation Final Step */}
        {currentStep === 3 && (
          <div className="bg-white border border-slate-200 rounded-xl p-8 shadow-2xs space-y-6 text-center">
            <div className="h-16 w-16 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center mx-auto">
              <Sparkles className="h-8 w-8" />
            </div>

            <div className="space-y-2 max-w-lg mx-auto">
              <h3 className="text-2xl font-bold tracking-tight text-slate-900">
                Ready to Generate Your AI Roadmap
              </h3>
              <p className="text-sm text-slate-600">
                The AI engine will synthesize your extracted skills, target role (<strong>{profileData.targetRole}</strong>), and schedule ({profileData.weeklyHours} hrs/week) to create a custom milestone plan.
              </p>
            </div>

            {generationError && (
              <div className="p-4 rounded-lg bg-rose-50 border border-rose-200 text-rose-800 text-sm max-w-md mx-auto flex items-start gap-2.5 text-left">
                <AlertCircle className="h-5 w-5 text-rose-600 shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold">Generation Error</p>
                  <p className="mt-0.5">{generationError}</p>
                </div>
              </div>
            )}

            {isGeneratingRoadmap && (
              <div className="p-4 rounded-lg bg-indigo-50 border border-indigo-200 text-indigo-900 space-y-2 max-w-md mx-auto">
                <div className="flex items-center justify-center gap-2">
                  <Loader2 className="h-5 w-5 text-indigo-600 animate-spin" />
                  <span className="font-medium text-sm">Building Personalized Roadmap...</span>
                </div>
                <p className="text-xs text-indigo-700 font-mono">{generationStage}</p>
              </div>
            )}

            <div className="flex justify-center gap-4 pt-4">
              <button
                type="button"
                onClick={() => setCurrentStep(2)}
                disabled={isGeneratingRoadmap}
                className="px-5 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-800 text-sm font-medium rounded-lg transition-colors"
              >
                Back to Profile
              </button>

              <button
                type="button"
                onClick={handleGenerateRoadmap}
                disabled={isGeneratingRoadmap}
                className="px-6 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium rounded-lg transition-colors flex items-center gap-2 shadow-xs disabled:opacity-50"
              >
                {isGeneratingRoadmap ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Generating...
                  </>
                ) : (
                  <>
                    <Sparkles className="h-4 w-4" />
                    Generate AI Roadmap Now
                  </>
                )}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
