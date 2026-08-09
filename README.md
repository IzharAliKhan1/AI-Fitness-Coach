# AI Fitness Coach — Full-Stack Web Application

Production-grade full-stack **AI Fitness Coach** web application built with **Next.js App Router**, **TypeScript**, **MongoDB / Mongoose**, **Tailwind CSS**, **JWT Authentication**, and **AI Provider Abstractions (OpenAI & Gemini)**.

---

## 🌟 Application Features

### 1. End User Web Application
- **Secure Authentication & RBAC**: JWT token sessions, bcrypt password hashing, HTTP-only cookies, and role enforcement (`USER` / `ADMIN`).
- **3-Step Onboarding Wizard**: Profile metrics collection, 4-angle body photo uploads (Front, Back, Left, Right), goal selection (`weight_loss`, `muscle_gain`, `maintenance`, `recomposition`), and automated initial AI plan generation.
- **4-Angle Computer Vision Body Analysis**: Landmark estimation, posture score calculation, and symmetry evaluation with explicit medical disclaimers.
- **AI Diet Plan Generator**: Versioned meal plans with daily calorie targets, macro distribution (protein, carbs, fat), ingredient lists, and allergy awareness.
- **AI Workout Plan Generator**: Customized home/gym training splits complete with exercise sets, reps, rest timers, and execution instructions.
- **Daily Habit & Streak Engine**: Log meals, water intake, workouts, and sleep to build streaks with 30-day consistency history.
- **Weekly Progress & Body Logs**: Weight tracking, progress photos comparison, and AI-generated progress insights.
- **RAG AI Fitness Assistant**: Conversational AI coach with retrieval-augmented context (user goals, macro targets, habit history) and emergency medical guardrails.

### 2. Advanced Admin Control Panel (`/admin`)
- **System Analytics Dashboard**: Real-time aggregation of Total Users, Active Users, DAU/WAU metrics, total AI requests, average latency, and token consumption.
- **User Management Desk**: Search users by name/email, status filtering (`active`, `suspended`, `banned`), role controls, and onboarding inspection.
- **AI Output Inspector**: Monitor generated diet plans, workout routines, and chatbot response logs.
- **Versioned Prompt Template Editor**: Create and manage prompt templates for diet, workout, body analysis, chatbot RAG, and progress insights with version control history.
- **Image & Chat Moderation Desk**: Review uploaded 4-view body photos and flagged chatbot queries.
- **Plan Management & Admin Override**: Manually adjust calories/meals or workout routines with audit reason tracking.
- **System Audit & AI Usage Logs**: Complete security audit trails of all admin actions, overrides, and AI token usages.

---

## 🏗️ Tech Stack

- **Frontend & Server Actions**: Next.js 14 App Router, TypeScript, React 18, Tailwind CSS, Lucide Icons
- **Database**: MongoDB & Mongoose Schemas with compound indexing
- **Authentication**: JWT (`jose`), `bcryptjs`, server-side RBAC guards (`requireAuth`, `requireAdmin`)
- **Validation**: Zod schema validation for all client/server data flows
- **AI Provider Layer**: Pluggable interface supporting OpenAI and Google Gemini with Zod output validation
- **Computer Vision**: 4-angle posture landmark & body symmetry analysis abstraction
- **Storage**: Local disk / Object storage abstraction for body images and progress photos

---

## 🚀 Quick Setup Instructions

### 1. Prerequisites
- **Node.js** v18+ installed
- **MongoDB** running locally (`mongodb://localhost:27017/ai-fitness-coach`) or a MongoDB Atlas connection URI

### 2. Environment Setup
Create or verify `.env.local`:

```env
MONGODB_URI=mongodb://localhost:27017/ai-fitness-coach
JWT_SECRET=super-secret-jwt-key-change-this-in-production-32-chars-min
AUTH_COOKIE_NAME=ai_fitness_session

AI_PROVIDER=openai
OPENAI_API_KEY=your_openai_api_key_here
GEMINI_API_KEY=your_gemini_api_key_here

ADMIN_EMAIL=admin@aifitness.com
ADMIN_PASSWORD=AdminPassword123!
```

### 3. Install Dependencies
```bash
npm install
```

### 4. Seed Database (Default Admin & Sample Data)
```bash
npm run seed
```

Default Seed Credentials:
- **Admin Login**: `admin@aifitness.com` / `AdminPassword123!`
- **User Login**: `user@example.com` / `UserPassword123!`

### 5. Run Development Server
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 🧪 Testing

Run automated unit tests for Zod schemas, auth guards, and AI safety guardrails:

```bash
npm test
```

---

## 🔒 Important Disclaimers

> [!IMPORTANT]
> **Medical & Safety Disclaimer:**
> AI Fitness Coach provides general fitness, dietary, and habit recommendations. It is NOT a medically certified application and does not provide medical diagnoses or treatment. The built-in safety guardrails intercept high-risk or emergency inquiries and advise users to consult qualified healthcare professionals.
