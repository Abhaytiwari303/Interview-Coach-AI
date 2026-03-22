
## 🧠 Frontend Thinking & Design Decisions

This project was built with a focus on "Frontend Thinking" as requested by Thinkly Labs. Key decisions include:

- **Immersive User Experience**: Used a high-contrast dark theme with `framer-motion` for smooth, purposeful transitions that mimic a high-stakes interview environment.
- **Session Persistence**: Implemented `localStorage` syncing for chat history. An interview is high-stakes—a simple refresh shouldn't wipe progress.
- **Thoughtful Utilities**: Added a "Copy Feedback" feature. Users use this tool to learn; making it easy to save AI-generated "Ideal Answers" shows empathy for the user's goal.
- **State Management**: Robust handling of loading (typing animations), error states (network failure alerts), and empty states (AI-initiated greeting).
- **Responsive Architecture**: A custom-built sidebar that collapses on mobile but provides critical metrics (Average Score, Question Count) at a glance on desktop.

## 🛠️ Technical Stack

- **Framework**: Next.js 15 (App Router)
- **AI Engine**: Llama 3.3 via SambaNova API (OpenAI Compatible)
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Icons**: Lucide React

A full-stack AI chatbot web app designed to simulate software engineering interviews and provide real-time feedback.

## Features

- **Role Selection**: Choose between Backend Developer, Frontend Developer, or AI/ML Engineer.
- **AI Interviewer**: Powered by Gemini 1.5 Flash, acting as a strict but helpful interviewer.
- **Real-time Feedback**: Get scores (out of 10), improvement suggestions, and ideal answers after every response.
- **Modern UI**: Sleek dark theme with ChatGPT-like interface and smooth animations (Framer Motion).
- **Progress Tracking**: Tracks your progress through a 10-question interview session.
- **Typing Effects**: Realistic delay and typing indicators for a natural chat experience.

## Tech Stack

- **Framework**: [Next.js 15 (App Router)](https://nextjs.org/)
- **AI SDK**: [@google/generative-ai](https://www.npmjs.com/package/@google/generative-ai)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Animations**: [Framer Motion](https://www.framer.com/motion/)

## Getting Started

### Prerequisites

- Node.js 18.x or later
- A Gemini API Key (Get one at [Google AI Studio](https://aistudio.google.com/))

### Installation

1. Clone or download the project.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Set up environment variables:
   Create a `.env.local` file in the root directory and add your Gemini API Key:
   ```env
   GEMINI_API_KEY=your_actual_api_key_here
   ```

### Running Locally

To start the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Deployment

This app is optimized for [Vercel](https://vercel.com/):
1. Push your code to GitHub.
2. Link your repository to Vercel.
3. Add `GEMINI_API_KEY` to your environment variables in Vercel settings.
4. Deploy!

## Usage

1. Select your target role on the landing page.
2. Click **Start Interview**.
3. Answer the interviewer's questions. 
4. Receive feedback and scores as you progress.
5. complete 10 questions to finish the session.
