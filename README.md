# AI Workplace Productivity Assistant

A modern, responsive web application that helps professionals automate everyday workplace tasks using AI: drafting emails, summarizing meetings, and planning work. Built with [Lovable](https://lovable.dev).

**Repository:** https://github.com/MJAY999/ai-productivity-webapp

## Project Overview

Professionals spend a large share of their week on repetitive tasks such as writing emails in the right tone, turning long meeting notes into clear actions, and organizing tasks by priority. This project provides a SaaS-style dashboard with three AI-powered tools that produce a reviewable first draft in seconds, so users can edit rather than start from a blank page.

The project demonstrates structured prompt engineering, practical use of AI tools, and responsible AI practices such as disclaimers, input validation and human review.

## Features Implemented

### Smart Email Generator
- Generates context-based professional emails with a subject line.
- Tone options: formal, informal, persuasive.
- Audience options: client, manager, team, colleague.

### Meeting Notes Summarizer
- Converts lengthy notes into a concise summary.
- Extracts key points, decisions, and action items with owners.
- Highlights deadlines and responsibilities.

### AI Task Planner
- Generates structured daily or weekly plans.
- Prioritizes tasks by urgency and importance.
- Suggests time optimization strategies.

### Platform and UX
- Modern dashboard UI with sidebar navigation.
- Responsive design for mobile and desktop.
- Editable AI outputs, so users can refine results before use.
- Loading states and friendly error messages.

### Prompt Engineering
- Structured prompts for each tool, with a defined role, rules and output format.
- Parameterized tone and audience guidance.
- Grounding rules: use only the information provided and avoid inventing facts, names or dates.

### Responsible AI
- Visible disclaimer that AI output may contain mistakes or bias and must be reviewed.
- Guidance not to enter passwords, ID numbers or confidential personal data.
- Input validation to reduce misuse and low-quality requests.

## Technologies and Tools Used

| Area | Tools |
|------|-------|
| App builder | [Lovable](https://lovable.dev) |
| Frontend | React, TypeScript, Vite |
| Styling and UI | Tailwind CSS, shadcn/ui |
| AI | Large language model API integrated through Lovable (structured system and user prompts) |
| Version control | Git and GitHub |

> Update this table if your project uses additional services (for example Supabase, or a specific AI provider and model).

## Setup Instructions

### Prerequisites
- [Node.js](https://nodejs.org/) 18 or later and npm (a version manager such as [nvm](https://github.com/nvm-sh/nvm) is recommended).
- Git.

### Run locally

1. Clone the repository:
   ```bash
   git clone https://github.com/MJAY999/ai-productivity-webapp.git
   cd ai-productivity-webapp
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. If the app needs environment variables (for example an AI or backend key), create a `.env` file in the project root and add them. Never commit secrets to GitHub.
4. Start the development server:
   ```bash
   npm run dev
   ```
5. Open the local URL shown in the terminal (usually `http://localhost:5173`).

### Build for production
```bash
npm run build
npm run preview
```

### Editing and deploying with Lovable
- Open your project in Lovable to continue editing with prompts. Changes sync with this GitHub repository.
- Use Lovable's **Share → Publish** option to deploy the app.

## Responsible Use

AI output can contain mistakes or bias. Always review and edit results before sending or acting on them. Do not enter sensitive personal or confidential information. This tool does not provide professional advice.

## Author

Morgan Jc McKenzie
https://github.com/MJAY999

## License

This project is intended for educational, demonstration, and portfolio purposes.
