import React, { useState } from 'react';
import { InterviewQuestion } from '../types';
import { HelpCircle, Eye, EyeOff, CheckCircle2, MessageSquare, ChevronRight, Award } from 'lucide-react';

interface InterviewSimulatorProps {
  questions: InterviewQuestion[];
}

export const InterviewSimulator: React.FC<InterviewSimulatorProps> = ({ questions }) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [showAnswer, setShowAnswer] = useState(false);
  const [userPracticeAnswer, setUserPracticeAnswer] = useState('');
  const [reviewedCount, setReviewedCount] = useState(0);

  if (!questions || questions.length === 0) {
    return (
      <div className="bg-white border border-slate-200 rounded-xl p-8 text-center text-slate-500 space-y-2">
        <HelpCircle className="h-8 w-8 mx-auto text-slate-400" />
        <p className="text-base font-medium text-slate-800">No interview questions loaded.</p>
        <p className="text-xs">Generate a roadmap to get AI-tailored interview practice questions.</p>
      </div>
    );
  }

  const currentQ = questions[activeIndex];

  const handleNext = () => {
    setShowAnswer(false);
    setUserPracticeAnswer('');
    setActiveIndex((prev) => (prev + 1) % questions.length);
  };

  const handleToggleAnswer = () => {
    if (!showAnswer) {
      setReviewedCount((c) => Math.min(questions.length, c + 1));
    }
    setShowAnswer(!showAnswer);
  };

  return (
    <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-2xs space-y-6">
      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-4">
        <div>
          <h3 className="text-xl font-semibold tracking-tight text-slate-900 flex items-center gap-2">
            <MessageSquare className="h-5 w-5 text-indigo-600" />
            AI Interview Prep & Q&A Simulator
          </h3>
          <p className="text-sm text-slate-600 mt-0.5">
            Targeted interview questions tailored to your identified skill gap areas.
          </p>
        </div>

        <div className="flex items-center gap-2 text-xs font-medium text-slate-600">
          <span className="px-3 py-1 bg-indigo-50 text-indigo-700 border border-indigo-200 rounded-md">
            Question {activeIndex + 1} of {questions.length}
          </span>
        </div>
      </div>

      {/* Main Flashcard Card */}
      <div className="bg-slate-50 border border-slate-200 rounded-xl p-6 space-y-4">
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs font-semibold uppercase tracking-wider px-2.5 py-1 rounded-md bg-indigo-100 text-indigo-800">
            Topic: {currentQ.topic}
          </span>
          <span className={`text-xs font-medium px-2.5 py-1 rounded-md border ${
            currentQ.difficulty === 'Beginner'
              ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
              : currentQ.difficulty === 'Intermediate'
              ? 'bg-amber-50 text-amber-800 border-amber-200'
              : 'bg-rose-50 text-rose-800 border-rose-200'
          }`}>
            {currentQ.difficulty} Difficulty
          </span>
        </div>

        <h4 className="text-lg font-semibold text-slate-900 leading-snug">
          "{currentQ.question}"
        </h4>

        {/* User Practice Input Textarea */}
        <div className="space-y-1.5 pt-2">
          <label className="block text-xs font-medium uppercase tracking-wider text-slate-700">
            Practice Your Answer (Optional Draft):
          </label>
          <textarea
            value={userPracticeAnswer}
            onChange={(e) => setUserPracticeAnswer(e.target.value)}
            placeholder="Type your outline response here before revealing the model answer..."
            rows={3}
            className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm text-slate-900 bg-white placeholder-slate-400 focus:outline-hidden focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-600"
          />
        </div>

        {/* Action Toggle Button */}
        <div className="flex items-center justify-between pt-2">
          <button
            onClick={handleToggleAnswer}
            className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-medium rounded-lg text-sm flex items-center gap-2 transition-colors shadow-xs"
          >
            {showAnswer ? (
              <>
                <EyeOff className="h-4 w-4" />
                Hide Model Answer
              </>
            ) : (
              <>
                <Eye className="h-4 w-4" />
                Reveal Model Answer & Key Points
              </>
            )}
          </button>

          <button
            onClick={handleNext}
            className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-800 border border-slate-300 font-medium rounded-lg text-sm flex items-center gap-1.5 transition-colors"
          >
            Next Question
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>

        {/* Model Answer & Scoring Points Box */}
        {showAnswer && (
          <div className="mt-4 pt-4 border-t border-slate-200 space-y-4 bg-white p-4 rounded-lg border border-slate-200">
            <div>
              <p className="text-xs font-medium uppercase tracking-wider text-indigo-700 mb-1">
                AI Recommended Model Answer:
              </p>
              <p className="text-sm text-slate-800 leading-relaxed bg-indigo-50/50 p-3 rounded-lg border border-indigo-100">
                {currentQ.modelAnswer}
              </p>
            </div>

            <div>
              <p className="text-xs font-medium uppercase tracking-wider text-slate-700 mb-2">
                Key Scoring Points Interviewers Expect:
              </p>
              <ul className="space-y-1.5">
                {currentQ.keyPoints.map((point, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-xs text-slate-700">
                    <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
