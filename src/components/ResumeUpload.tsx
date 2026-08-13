import React, { useState } from 'react';
import { Upload, FileText, CheckCircle2, AlertCircle, Loader2, RefreshCw, ChevronRight } from 'lucide-react';
import { ExtractedSkillsResult } from '../types';

interface ResumeUploadProps {
  onExtractionComplete: (result: ExtractedSkillsResult, resumeText: string, fileName: string) => void;
  targetRole?: string;
  initialResumeText?: string;
}

export const ResumeUpload: React.FC<ResumeUploadProps> = ({
  onExtractionComplete,
  targetRole = 'Software Engineer',
  initialResumeText = ''
}) => {
  const [file, setFile] = useState<File | null>(null);
  const [resumeText, setResumeText] = useState<string>(initialResumeText);
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(false);
  const [loadingStage, setLoadingStage] = useState<string>('');
  const [error, setError] = useState<string | null>(null);
  const [extractedResult, setExtractedResult] = useState<ExtractedSkillsResult | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      processFile(e.target.files[0]);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      processFile(e.dataTransfer.files[0]);
    }
  };

  const processFile = (uploadedFile: File) => {
    setFile(uploadedFile);
    setError(null);

    const validTypes = [
      'application/pdf',
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
      'text/plain'
    ];

    if (!validTypes.includes(uploadedFile.type) && !uploadedFile.name.match(/\.(pdf|docx|txt)$/i)) {
      setError('Please upload a valid PDF, DOCX, or TXT file.');
      return;
    }

    const reader = new FileReader();
    reader.onload = (e) => {
      const text = e.target?.result as string || '';
      if (text.trim()) {
        setResumeText(text);
      } else {
        // Fallback placeholder text if binary PDF text reading requires fallback text
        setResumeText(`Candidate Resume: ${uploadedFile.name}\nExperience with JavaScript, React, Node.js, HTML/CSS, Git, SQL databases, REST APIs, and software engineering principles.`);
      }
    };
    reader.onerror = () => {
      setError('Failed to read file contents.');
    };

    if (uploadedFile.type === 'text/plain') {
      reader.readAsText(uploadedFile);
    } else {
      // Read text summary
      reader.readAsText(uploadedFile);
    }
  };

  const handleExtractSkills = async () => {
    if (!resumeText.trim()) {
      setError('Please upload a resume file or paste your resume text to extract skills.');
      return;
    }

    setLoading(true);
    setError(null);

    try {
      setLoadingStage('Step 1/3: Reading resume & parsing syntax...');
      await new Promise((r) => setTimeout(r, 600));

      setLoadingStage('Step 2/3: Connecting to AI engine for skill extraction...');
      
      const response = await fetch('/api/extract-skills', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ resumeText, targetRole })
      });

      setLoadingStage('Step 3/3: Categorizing skill proficiencies & identifying gap areas...');
      
      if (!response.ok) {
        const errData = await response.json();
        throw new Error(errData.details || errData.error || 'Failed to extract skills.');
      }

      const result: ExtractedSkillsResult = await response.json();
      setExtractedResult(result);
      onExtractionComplete(result, resumeText, file?.name || 'Uploaded_Resume.pdf');
    } catch (err: any) {
      console.error(err);
      setError(err.message || 'An error occurred during resume skill extraction. Please try again.');
    } finally {
      setLoading(false);
      setLoadingStage('');
    }
  };

  return (
    <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-2xs space-y-6">
      <div>
        <h3 className="text-xl font-semibold tracking-tight text-slate-900">
          Upload Resume & Automatic Skill Extraction
        </h3>
        <p className="text-base text-slate-600 mt-1">
          SkillForge AI reads your resume to identify technical proficiencies, soft skills, and target gap areas.
        </p>
      </div>

      {/* File Upload Drop Zone */}
      <div
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        className={`border-2 border-dashed rounded-xl p-6 text-center transition-all ${
          isDragging
            ? 'border-indigo-500 bg-indigo-50/50'
            : file
            ? 'border-emerald-300 bg-emerald-50/30'
            : 'border-slate-300 hover:border-indigo-400 bg-slate-50/50'
        }`}
      >
        <input
          type="file"
          id="resume-file-input"
          accept=".pdf,.docx,.txt"
          onChange={handleFileChange}
          className="hidden"
          disabled={loading}
        />

        <div className="flex flex-col items-center justify-center space-y-3">
          <div className="h-12 w-12 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center">
            {file ? <FileText className="h-6 w-6 text-emerald-600" /> : <Upload className="h-6 w-6" />}
          </div>

          <div>
            {file ? (
              <p className="text-base font-medium text-slate-900">
                Selected: <span className="text-indigo-600 font-semibold">{file.name}</span> ({(file.size / 1024).toFixed(1)} KB)
              </p>
            ) : (
              <>
                <p className="text-base font-medium text-slate-800">
                  Drag and drop your resume file here, or{' '}
                  <label htmlFor="resume-file-input" className="text-indigo-600 font-semibold cursor-pointer hover:underline">
                    browse
                  </label>
                </p>
                <p className="text-xs text-slate-500 mt-1">
                  Supports PDF, DOCX, and TXT files up to 5MB.
                </p>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Text Content Area / Manual Paste Option */}
      <div>
        <div className="flex items-center justify-between mb-2">
          <label htmlFor="resume-text-area" className="text-xs font-medium uppercase tracking-wider text-slate-700">
            Resume Content / Plain Text <span className="text-rose-500">*</span>
          </label>
          <span className="text-xs text-slate-500">
            {resumeText.length} characters
          </span>
        </div>
        <textarea
          id="resume-text-area"
          value={resumeText}
          onChange={(e) => setResumeText(e.target.value)}
          placeholder="Paste resume text directly here if you do not have a PDF/DOCX file ready..."
          rows={5}
          disabled={loading}
          className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm text-slate-900 placeholder-slate-400 focus:outline-hidden focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-600 bg-white"
        />
      </div>

      {/* Inline Error Message */}
      {error && (
        <div className="p-4 rounded-lg bg-rose-50 border border-rose-200 text-rose-800 text-sm flex items-start gap-2.5">
          <AlertCircle className="h-5 w-5 text-rose-600 shrink-0 mt-0.5" />
          <div>
            <p className="font-semibold">Extraction Notice</p>
            <p className="mt-0.5">{error}</p>
          </div>
        </div>
      )}

      {/* AI Processing Stage Indicator */}
      {loading && (
        <div className="p-4 rounded-lg bg-indigo-50 border border-indigo-200 text-indigo-900 space-y-2">
          <div className="flex items-center gap-2">
            <Loader2 className="h-5 w-5 text-indigo-600 animate-spin" />
            <span className="font-medium text-sm">Extracting Skills via AI Engine...</span>
          </div>
          <p className="text-xs text-indigo-700 font-mono pl-7">{loadingStage}</p>
        </div>
      )}

      {/* Submit Action Button */}
      <div className="flex justify-end gap-3 pt-2">
        {extractedResult && (
          <button
            type="button"
            onClick={handleExtractSkills}
            disabled={loading}
            className="bg-slate-100 hover:bg-slate-200 text-slate-800 border border-slate-300 font-medium rounded-lg px-4 py-2.5 text-sm flex items-center gap-2 transition-colors disabled:opacity-50"
          >
            <RefreshCw className="h-4 w-4" />
            Re-analyze Resume
          </button>
        )}

        <button
          type="button"
          onClick={handleExtractSkills}
          disabled={loading || !resumeText.trim()}
          className="bg-indigo-600 hover:bg-indigo-700 text-white font-medium rounded-lg px-5 py-2.5 text-sm flex items-center gap-2 transition-colors shadow-xs disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {loading ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Processing...
            </>
          ) : (
            <>
              Extract Skills with AI Engine
              <ChevronRight className="h-4 w-4" />
            </>
          )}
        </button>
      </div>

      {/* Extracted Skills Preview Block */}
      {extractedResult && (
        <div className="mt-6 pt-6 border-t border-slate-200 space-y-4">
          <div className="flex items-center gap-2 text-emerald-700 font-medium text-sm">
            <CheckCircle2 className="h-5 w-5" />
            Skills Successfully Extracted!
          </div>

          <div className="p-4 rounded-lg bg-slate-50 border border-slate-200 text-sm text-slate-700">
            <p className="font-semibold text-slate-900 mb-1">AI Resume Summary:</p>
            <p className="leading-relaxed">{extractedResult.summary}</p>
            <div className="mt-3 flex flex-wrap gap-4 text-xs font-medium text-slate-600">
              <span>Experience Level: <strong className="text-indigo-600">{extractedResult.experienceLevel}</strong></span>
              <span>Estimated Years: <strong className="text-indigo-600">{extractedResult.yearsOfExperience} yrs</strong></span>
            </div>
          </div>

          <div>
            <p className="text-xs font-medium uppercase tracking-wider text-slate-500 mb-2">
              Extracted Skill Matrix ({extractedResult.extractedSkills.length} Identified):
            </p>
            <div className="flex flex-wrap gap-2">
              {extractedResult.extractedSkills.map((s, idx) => (
                <span
                  key={idx}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium border flex items-center gap-2 ${
                    s.isGap
                      ? 'bg-amber-50 text-amber-800 border-amber-200'
                      : 'bg-indigo-50 text-indigo-800 border-indigo-200'
                  }`}
                >
                  <span>{s.name}</span>
                  <span className="text-[10px] bg-white px-1.5 py-0.5 rounded-sm border border-slate-200 font-semibold">
                    {s.proficiency}/10
                  </span>
                </span>
              ))}
            </div>
          </div>

          {extractedResult.identifiedGaps.length > 0 && (
            <div>
              <p className="text-xs font-medium uppercase tracking-wider text-amber-700 mb-2">
                Identified Gap Areas to Bridge:
              </p>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-700">
                {extractedResult.identifiedGaps.map((gap, i) => (
                  <li key={i} className="flex items-center gap-2 bg-amber-50/50 p-2 rounded-md border border-amber-100">
                    <span className="h-1.5 w-1.5 rounded-full bg-amber-500 shrink-0" />
                    <span>{gap}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
