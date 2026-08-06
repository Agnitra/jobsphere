 📖 Overview

JobSphere is a modern full-stack job portal designed to simplify recruitment and job searching. It provides an intuitive experience for candidates, recruiters, and administrators while leveraging Supabase for authentication, database, storage, and real-time capabilities.

The platform focuses on:

- Fast Job Discovery
- Secure Authentication
- Resume Management
- AI-ready Architecture
- Recruiter Dashboard
- Admin Controls
- Real-time Notifications
- Responsive User Experience

---

# ✨ Features

## 👨‍💻 Job Seeker

- Secure Sign Up/Login
- OAuth Authentication
- Complete User Profile
- Resume Upload
- Resume Management
- Apply to Jobs
- Save Jobs
- Bookmark Companies
- Job Alerts
- Search Jobs
- Advanced Filters
- View Application Status
- Personalized Dashboard
- Notification Center

---

## 🏢 Recruiter

- Company Profile
- Create Jobs
- Edit Jobs
- Delete Jobs
- Manage Applicants
- Resume Review
- Company Dashboard
- Hiring Analytics
- Candidate Shortlisting

---

## 🛠 Admin

- User Management
- Recruiter Verification
- Company Approval
- Job Moderation
- Reports Dashboard
- Analytics
- Platform Monitoring

---

# 🏗 Architecture

```
                    Internet
                        │
                Next.js Frontend
                        │
         ┌──────────────┼──────────────┐
         │              │              │
         │              │              │
 Supabase Auth    PostgreSQL DB   Storage
         │              │              │
         └──────────────┼──────────────┘
                        │
               Edge Functions
                        │
               Email / AI Services
```

---

# 🧩 Tech Stack

## Frontend

- Next.js 16
- React 19
- TypeScript
- Tailwind CSS
- Shadcn UI
- React Hook Form
- Zod
- TanStack Query
- Zustand

---

## Backend

- Supabase
- PostgreSQL
- Edge Functions
- Row Level Security (RLS)
- Supabase Auth
- Supabase Storage

---

## DevOps

- Vercel
- GitHub Actions
- ESLint
- Prettier
- Husky
- Docker (Optional)

---

# 📂 Project Structure

```
jobsphere/

├── app/
│
├── components/
│
├── hooks/
│
├── lib/
│
├── services/
│
├── supabase/
│
├── types/
│
├── public/
│
├── middleware.ts
│
├── package.json
│
└── README.md
```

---

# 🚀 Installation

Clone the repository

```bash
git clone https://github.com/agnitra/jobsphere.git
```

Move into project

```bash
cd jobsphere
```

Install dependencies

```bash
npm install
```

Start development server

```bash
npm run dev
```

Build production

```bash
npm run build
```

Run production

```bash
npm start
```

---

# ⚙ Environment Variables

Create

```
.env.local
```

Example

```env
NEXT_PUBLIC_SUPABASE_URL=

NEXT_PUBLIC_SUPABASE_ANON_KEY=

SUPABASE_SERVICE_ROLE_KEY=

NEXT_PUBLIC_SITE_URL=http://localhost:3000

DATABASE_URL=

RESEND_API_KEY=

OPENAI_API_KEY=
```

---

# 🗄 Database

Production PostgreSQL using Supabase.

Major tables include:

- profiles
- users
- companies
- recruiters
- jobs
- applications
- resumes
- saved_jobs
- notifications
- skills
- experiences
- educations
- bookmarks
- interviews
- audit_logs

---

# 🔐 Security

- Row Level Security
- JWT Authentication
- OAuth Login
- Secure Cookies
- SQL Injection Protection
- XSS Protection
- CSRF Protection
- Input Validation
- File Validation
- Rate Limiting

---

# 📈 Performance

- Server Components
- Image Optimization
- Code Splitting
- Lazy Loading
- Infinite Scroll
- Query Caching
- Edge Functions
- CDN Deployment

---

# 🤖 Future AI Features

- AI Resume Analyzer
- Resume Score
- ATS Compatibility
- AI Job Matching
- AI Cover Letter Generator
- AI Interview Questions
- AI Career Roadmap
- AI Salary Prediction

---

# 📋 Development Workflow

```
Feature Branch
        │
        ▼
Development
        │
        ▼
Pull Request
        │
        ▼
Code Review
        │
        ▼
Testing
        │
        ▼
Production
```

---

# 🧪 Testing

Run unit tests

```bash
npm test
```

Run lint

```bash
npm run lint
```

Type check

```bash
npm run type-check
```

---

# 📌 Roadmap

- [x] Authentication
- [x] User Dashboard
- [x] Recruiter Dashboard
- [x] Job Posting
- [x] Applications
- [x] Resume Upload
- [ ] AI Resume Review
- [ ] AI Job Matching
- [ ] Resume Score
- [ ] Interview Scheduler
- [ ] Email Notifications
- [ ] Mobile App
- [ ] Analytics Dashboard

---

