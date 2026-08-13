import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI, Type } from '@google/genai';
import dotenv from 'dotenv';
import { createServer as createViteServer } from 'vite';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 3000;

app.use(express.json({ limit: '10mb' }));

/**
 * Initialize Gemini Client securely on server side
 */
const getGeminiClient = () => {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    console.warn('GEMINI_API_KEY environment variable is missing.');
  }
  return new GoogleGenAI({
    apiKey: apiKey || '',
    httpOptions: {
      headers: {
        'User-Agent': 'SkillForge-AI/1.0',
      },
    },
  });
};

// Health Check Endpoint
app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    timestamp: new Date().toISOString(),
    geminiConfigured: Boolean(process.env.GEMINI_API_KEY),
  });
});

/**
 * Endpoint 1: Extract Skills and Gaps from Resume Text / Document
 */
app.post('/api/extract-skills', async (req, res) => {
  try {
    const { resumeText, targetRole } = req.body;

    if (!resumeText || typeof resumeText !== 'string' || !resumeText.trim()) {
      return res.status(400).json({ error: 'Resume text is required for skill extraction.' });
    }

    const ai = getGeminiClient();

    const prompt = `You are an expert career counselor and technical resume parser for SkillForge AI.
Analyze the following student resume text and compare it against industry standards for tech/professional roles (especially target role: "${targetRole || 'Software Engineer'}").

Resume Text:
"""
${resumeText.slice(0, 8000)}
"""

Extract:
1. Candidate summary (1-2 sentences).
2. Estimated experience level (Beginner, Intermediate, or Advanced).
3. Estimated years of active experience.
4. Extracted skills list with categories (Technical, Tool, Framework, Soft Skill, Domain Knowledge) and proficiency rating (1 to 10).
5. Identified skill gaps (missing core skills or areas needing development for the target role).
6. 3 suggested matching target roles.`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.6-flash',
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            summary: { type: Type.STRING },
            experienceLevel: { type: Type.STRING, description: 'Beginner, Intermediate, or Advanced' },
            yearsOfExperience: { type: Type.NUMBER },
            extractedSkills: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  id: { type: Type.STRING },
                  name: { type: Type.STRING },
                  category: { type: Type.STRING, description: 'Technical, Tool, Framework, Soft Skill, or Domain Knowledge' },
                  proficiency: { type: Type.NUMBER, description: '1 to 10 rating' },
                  isGap: { type: Type.BOOLEAN }
                },
                required: ['name', 'category', 'proficiency']
              }
            },
            identifiedGaps: {
              type: Type.ARRAY,
              items: { type: Type.STRING }
            },
            suggestedRoles: {
              type: Type.ARRAY,
              items: { type: Type.STRING }
            }
          },
          required: ['summary', 'experienceLevel', 'extractedSkills', 'identifiedGaps', 'suggestedRoles']
        }
      }
    });

    const parsedData = JSON.parse(response.text || '{}');
    return res.json(parsedData);
  } catch (error: any) {
    console.error('Skill extraction error:', error);
    return res.status(500).json({
      error: 'Failed to extract skills from resume.',
      details: error.message || 'Gemini API processing failed.'
    });
  }
});

/**
 * Endpoint 2: Generate Personalized Learning Roadmap
 */
app.post('/api/generate-roadmap', async (req, res) => {
  try {
    const { targetRole, primaryInterests, experienceLevel, weeklyHours, targetTimelineMonths, extractedSkills, identifiedGaps } = req.body;

    if (!targetRole) {
      return res.status(400).json({ error: 'Target role is required to generate a roadmap.' });
    }

    const ai = getGeminiClient();

    const prompt = `You are SkillForge AI, an elite career mentor.
Generate a structured, personalized, multi-phase learning roadmap for a student aiming to become a "${targetRole}".

Student Background:
- Experience Level: ${experienceLevel || 'Beginner'}
- Weekly Study Commitment: ${weeklyHours || 10} hours/week
- Target Completion Timeline: ${targetTimelineMonths || 3} months
- Stated Interests: ${Array.isArray(primaryInterests) ? primaryInterests.join(', ') : 'Software Engineering'}
- Existing Skills: ${Array.isArray(extractedSkills) ? extractedSkills.map((s: any) => `${s.name} (${s.proficiency}/10)`).join(', ') : 'Basic programming'}
- Identified Skill Gaps to Bridge: ${Array.isArray(identifiedGaps) ? identifiedGaps.join(', ') : 'Core domain knowledge'}

Construct a roadmap with:
1. 3 sequential Phase Milestones (Phase 1, Phase 2, Phase 3). Each milestone must address specific skill gaps.
2. 3 actionable learning Tasks per milestone. Each task must have clear titles, descriptions, estimated hours, skill tag, and learning resource links.
3. 2 recommended industry Projects that bridge key skill gaps and look great on a portfolio. Include GitHub starter ideas.
4. 2 relevant industry Certifications.
5. 3 tailored Interview Preparation questions with model answers and scoring key points.`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.6-flash',
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            milestones: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  id: { type: Type.STRING },
                  title: { type: Type.STRING },
                  phaseOrder: { type: Type.NUMBER },
                  description: { type: Type.STRING },
                  targetSkillGaps: {
                    type: Type.ARRAY,
                    items: { type: Type.STRING }
                  },
                  tasks: {
                    type: Type.ARRAY,
                    items: {
                      type: Type.OBJECT,
                      properties: {
                        id: { type: Type.STRING },
                        title: { type: Type.STRING },
                        description: { type: Type.STRING },
                        status: { type: Type.STRING, description: 'Default "Not Started"' },
                        estimatedHours: { type: Type.NUMBER },
                        skillTag: { type: Type.STRING },
                        resourceUrl: { type: Type.STRING }
                      },
                      required: ['title', 'description', 'estimatedHours', 'skillTag']
                    }
                  }
                },
                required: ['title', 'phaseOrder', 'description', 'tasks']
              }
            },
            projects: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  id: { type: Type.STRING },
                  title: { type: Type.STRING },
                  difficulty: { type: Type.STRING, description: 'Beginner, Intermediate, or Advanced' },
                  description: { type: Type.STRING },
                  targetSkills: {
                    type: Type.ARRAY,
                    items: { type: Type.STRING }
                  },
                  estimatedHours: { type: Type.NUMBER },
                  githubIdeas: {
                    type: Type.ARRAY,
                    items: { type: Type.STRING }
                  },
                  deliverable: { type: Type.STRING }
                },
                required: ['title', 'difficulty', 'description', 'targetSkills', 'estimatedHours', 'deliverable']
              }
            },
            certifications: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  id: { type: Type.STRING },
                  title: { type: Type.STRING },
                  issuer: { type: Type.STRING },
                  relevanceScore: { type: Type.NUMBER },
                  url: { type: Type.STRING },
                  skillsAddressed: {
                    type: Type.ARRAY,
                    items: { type: Type.STRING }
                  }
                },
                required: ['title', 'issuer', 'relevanceScore', 'url']
              }
            },
            interviewQuestions: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  id: { type: Type.STRING },
                  question: { type: Type.STRING },
                  topic: { type: Type.STRING },
                  difficulty: { type: Type.STRING },
                  modelAnswer: { type: Type.STRING },
                  keyPoints: {
                    type: Type.ARRAY,
                    items: { type: Type.STRING }
                  }
                },
                required: ['question', 'topic', 'difficulty', 'modelAnswer', 'keyPoints']
              }
            }
          },
          required: ['milestones', 'projects', 'certifications', 'interviewQuestions']
        }
      }
    });

    const parsed = JSON.parse(response.text || '{}');
    return res.json(parsed);
  } catch (error: any) {
    console.error('Roadmap generation error:', error);
    return res.status(500).json({
      error: 'Failed to generate personalized learning roadmap.',
      details: error.message || 'Gemini processing error.'
    });
  }
});

/**
 * Start Express server + Vite middleware
 */
async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`SkillForge AI Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
