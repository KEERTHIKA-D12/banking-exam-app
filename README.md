# 🏦 Banking Exam Prep Portal

A personal banking exam preparation web application built with **Next.js 14**, **Tailwind CSS**, and **Firebase**.

---

## 📁 Folder Structure

```
Banking-Exam-App/
├── frontend/                          ← Next.js App (run this)
│   ├── public/                        ← Static assets (images, icons)
│   ├── src/
│   │   ├── app/                       ← All pages (Next.js App Router)
│   │   │   ├── layout.js              ← Root layout (HTML shell)
│   │   │   ├── page.js                ← Redirects to /login
│   │   │   ├── providers.jsx          ← AuthProvider wrapper
│   │   │   ├── (auth)/
│   │   │   │   └── login/page.jsx     ← Login / Create Account page
│   │   │   └── (app)/
│   │   │       ├── layout.jsx         ← Protected layout (sidebar + navbar)
│   │   │       ├── dashboard/         ← Dashboard page
│   │   │       ├── question-bank/     ← Question Bank page
│   │   │       ├── mock-test/         ← Mock Test page
│   │   │       ├── results/           ← Result Analysis page
│   │   │       ├── practice/          ← Practice Models page
│   │   │       └── performance/       ← Performance page
│   │   ├── components/
│   │   │   ├── Sidebar.jsx            ← Left navigation sidebar
│   │   │   └── Navbar.jsx             ← Top header bar
│   │   ├── context/
│   │   │   └── AuthContext.jsx        ← Firebase Auth state management
│   │   ├── lib/
│   │   │   └── firebase.js            ← Firebase initialization
│   │   └── styles/
│   │       └── globals.css            ← Global Tailwind + custom styles
│   ├── package.json
│   ├── next.config.js
│   ├── tailwind.config.js
│   ├── postcss.config.js
│   └── jsconfig.json
├── database/
│   └── schema.md                      ← Firestore database structure docs
└── README.md                          ← This file
```

---

## 🚀 How to Run (Step by Step)

### Step 1 — Open Terminal
Press `Win + R`, type `cmd`, press Enter.

### Step 2 — Navigate to the frontend folder
```bash
cd C:\Users\keert\.gemini\antigravity\scratch\Banking-Exam-App\frontend
```

### Step 3 — Install packages (only needed ONCE)
```bash
npm install
```
Wait for it to finish. You'll see a `node_modules` folder appear.

### Step 4 — Start the development server
```bash
npm run dev
```

### Step 5 — Open your browser
Go to: **http://localhost:3000**

You'll be automatically redirected to the login page.

---

## 🔐 How to Use

1. Open http://localhost:3000
2. Click **"Create Account"** tab
3. Enter your email and a password (min 6 characters)
4. Click **"Create My Account"**
5. You'll be redirected to the **Dashboard**
6. Use the **left sidebar** to navigate between pages

> **Next time** you visit, use **"Sign In"** with the same email/password.

---

## 📄 Pages

| Page | URL | Description |
|------|-----|-------------|
| Login | `/login` | Sign in or create account |
| Dashboard | `/dashboard` | Overview and quick actions |
| Question Bank | `/question-bank` | Browse questions by exam/topic |
| Mock Test | `/mock-test` | Full-length practice tests |
| Result Analysis | `/results` | Test history and scores |
| Practice Models | `/practice` | Topic-wise practice |
| Performance | `/performance` | Progress analytics |

---

## ✅ Phase 1 Checklist

- [x] Project folder structure created
- [x] Next.js 14 with Tailwind CSS set up
- [x] Firebase connected (Auth + Firestore)
- [x] Login / Create Account page
- [x] Protected routing (redirect to login if not signed in)
- [x] Sidebar navigation with all 6 pages
- [x] Top navbar with page titles
- [x] Dashboard with stats and quick actions
- [x] Question Bank with filter UI
- [x] Mock Test with exam pack cards
- [x] Result Analysis with history table
- [x] Practice Models with topic cards
- [x] Performance with analytics layout
- [x] Database schema documented

---

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| Next.js 14 | React framework with App Router |
| Tailwind CSS | Styling with utility classes |
| Firebase Auth | User login/signup |
| Firebase Firestore | Database for questions, tests, results |
| Lucide React | Icons |

---

## 🔧 Troubleshooting

**"Module not found" error?**
→ Run `npm install` again inside the `frontend/` folder.

**White screen or error after login?**
→ Check browser console (F12) for error messages and share them.

**Port 3000 already in use?**
→ Run `npm run dev -- --port 3001` to use port 3001.

**Firebase auth errors?**
→ Make sure Email/Password is enabled in Firebase Console → Authentication.

---

*Phase 1 Complete • Built with ❤️ for banking exam aspirants*
