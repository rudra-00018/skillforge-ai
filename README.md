# SkillForge AI 🚀

> An intelligent career mentor and skill development platform designed to generate personalized learning roadmaps, extract actionable skills from resumes, recommend real-world projects, and simulate interactive mock interviews.

![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)
![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![TailwindCSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)
![Express](https://img.shields.io/badge/Express.js-404D59?style=for-the-badge&logo=express&logoColor=white)
![Supabase](https://img.shields.io/badge/Supabase-3ECF8E?style=for-the-badge&logo=supabase&logoColor=white)

---

## ✨ Features

- 🧠 **Personalized Career Roadmaps**: Dynamic, step-by-step learning paths tailored to your current background and target career goals.
- 📄 **Resume Skill Extractor**: Upload or paste resumes to extract key competencies, identify skill gaps, and receive targeted improvement suggestions.
- 🎯 **Project Recommendations**: Curated hands-on projects designed to bridge identified skill gaps with practical experience.
- 🎙️ **Interactive AI Interview Simulator**: Real-time behavioral and technical mock interview practice with instant feedback and performance scoring.
- 📊 **Progress & Analytics Dashboard**: Visual progress tracking across roadmap milestones, completed tasks, and interview scores.

---

## 🛠️ Tech Stack

- **Frontend**: React 19, TypeScript, Tailwind CSS, Motion, Recharts, Lucide Icons
- **Backend**: Express.js, Node.js (bundled with esbuild)
- **Database & Auth**: Supabase (with resilient local fallback mode)
- **Build Tooling**: Vite 6, tsx

---

## 🚀 Getting Started

### Prerequisites

- Node.js (v18+ recommended)
- npm or bun

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/rudra-00018/skillforge-ai.git
   cd skillforge-ai
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure Environment Variables**
   Create a `.env` file in the root directory (or copy from `.env.example`):
   ```env
   GEMINI_API_KEY=your_gemini_api_key_here
   VITE_SUPABASE_URL=your_supabase_url
   VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
   ```

4. **Run the Development Server**
   ```bash
   npm run dev
   ```
   The application will be available at `http://localhost:5173`.

---

## 📜 Available Scripts

- `npm run dev`: Starts the Express server and Vite development frontend in development mode.
- `npm run build`: Bundles the React app with Vite and compiles server code with esbuild for production.
- `npm run start`: Runs the production server build (`dist/server.cjs`).
- `npm run lint`: Runs TypeScript type checking without emitting files.

---

## 📄 License

Distributed under the MIT License.
