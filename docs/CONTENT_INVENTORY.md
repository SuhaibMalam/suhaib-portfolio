# CONTENT INVENTORY

Verified 2026-11-28 by inspecting local repos, GitHub metadata and live URLs. "Source" says where each fact came from. Anything marked **UNVERIFIED** must not appear on the site as fact.

## 1. Recipe & Nutrition Tracker (flagship)

| Field | Value | Source |
|---|---|---|
| Status | Completed (owner-confirmed). Repo notes and README read as a finished app. | Suhaib, 2026-11-28 |
| Repo | https://github.com/SuhaibMalam/recipe-tracker (public, 27 commits) | `gh repo view` |
| Live demo | https://recipe-tracker-azure.vercel.app (HTTP 200 on 2026-11-28; first load ~10s, likely cold start) | curl |
| Local copy | `C:\Users\Suhaib\Projects\recipie-tracker-next\reciepe-tracker` | filesystem |
| CI | GitHub Actions: format, lint, migrations, tests vs Postgres container, build. Latest run on `main` succeeded 2026-10-18 | `gh run list` |

**Verified stack (package.json):** Next.js 16 App Router, React 19, **plain JavaScript (not TypeScript)**, PostgreSQL (Neon), Prisma 6, Better Auth 1.7, Zod 4, Tailwind CSS 4, Vitest 3, nodemailer, GitHub Actions. Hosted on Vercel (homepage URL).

**Verified features (README + routes + tests):**
- Recipe CRUD: structured ingredient list, numbered method, per-serving nutrition; search by title and ingredient; pagination (12 per page).
- Food log: log a recipe with any servings and day, or a manual entry; daily totals; Undo on delete.
- Dashboard: calories vs optional daily goal, macros, 7-day chart, most-logged recipes.
- Accounts: email/password auth (Better Auth), password reset by email, account settings (rename, change password, delete account), show/hide password toggle.
- Landing page with "Try the demo" button (shared demo account via `POST /api/demo`).

**Verified technical decisions (README, to be spot-checked against code in Phase 6):** log entries are snapshots (`onDelete: SetNull`); user-timezone "today" via cookie and DATE column; normalised ingredient catalogue with `createMany skipDuplicates` in a transaction; per-user scoping in the data layer, 404 not 403; two-layer auth check (`proxy.js` cookie check + `requireUser()`); rate-limited sign-in stored in Postgres; open-redirect guard; security headers.

**DB models:** User, Session, Account, Verification, RateLimit, Recipe, NutritionLog, Ingredient, RecipeIngredient.

**Tests present:** 5 unit and 7 integration test files. Repo notes (2026-09-24) say 27 unit + 17 integration; the repo has changed since, so **re-run before quoting a number**.

**Screenshots (own, from repo docs):** `public/images/projects/recipe-tracker/` dashboard, recipe, log, login.

**UNVERIFIED / do not claim:**
- Lighthouse 100/100/100 appears in repo notes and README but I have not run it. Re-run in Phase 9 before quoting.
- "Third-party API integration": none found in this project (email is via nodemailer). Do not list API integration as a feature here.
- AWS deployment / S3 image upload: repo notes list these as planned. Not built. Do not claim.
- Nightly demo reseed: noted as a to-do in repo notes. Not confirmed.
- The old resume says "In Progress". Outdated; update it.

**Missing info:** none blocking. Repo `PROJECT_STATE.md` is stale (says AWS deployment is "next" though the app is live on Vercel). Worth updating in that repo.

## 2. Library Management System

| Field | Value | Source |
|---|---|---|
| Repo | https://github.com/SuhaibMalam/Library-Management (public) | `gh repo view` |
| Live demo | https://library-management-tau-one.vercel.app (HTTP 200, 0.6s) | curl |
| Local copy | `C:\Users\Suhaib\Projects\library-remake` | filesystem |
| CI | Latest runs on `main` succeeded 2026-10-18 | `gh run list` |

**Verified stack (README):** React 19, React Router, Tailwind CSS, Vite; Node.js, Express 5; MySQL 8 with Sequelize; JWT (7-day) + bcrypt; Node test runner + Supertest against real MySQL; Vercel (client), Render (API), TiDB Cloud (MySQL-compatible).

**Verified features:** catalogue search (title, author, ISBN) and filters; borrow (max 3, 14 days), renew twice, return; librarian book CRUD, check-out/in, late fines of ₹10 per full day; overview stats; admin user management and role promotion; three roles (Admin, Librarian, Member).

**Verified decisions:** `SELECT … FOR UPDATE` transaction stops double-booking the last copy; server-side `requireAuth`/`requireRole`; public sign-up always creates a member; user reloaded per request; unique email/ISBN and `RESTRICT` foreign keys.

**Structure:** `server/src/{app,auth,models,db,seed}.js` + `routes/`; `client/src/{pages,components,api.js,AuthContext.jsx}`. There are models and routes, but **no separate controllers folder**. Do not say "controllers".

**Screenshots:** `public/images/projects/library/` overview, catalogue, book-detail, login.

**Demo credentials** are published in the repo README. The portfolio should not repeat them.

**UNVERIFIED:** test count and CI coverage not yet inspected. Free-tier API sleeps when idle (first sign-in can take up to a minute): say so on the page.

## 3. Office Meeting Management System (include, lowest prominence)

| Field | Value | Source |
|---|---|---|
| Repo | https://github.com/SuhaibMalam/OfficeMeetingManagement (public, last push 2024-12-12) | `gh repo list` |
| Stack | ASP.NET (Web Forms), C#, JavaScript, MS Access, Visual Studio | README, file tree |
| Features | Register, book a meeting (user, room, time, date), track meetings, update/delete; employee and admin login pages exist | README, file tree |
| Live demo / screenshots | none | n/a |

**Presentation rule (owner decision):** short, factual, past project, last in the list. No ".NET" in headings, skills or positioning. Describe as "a web app for booking office meeting rooms". The stack can be stated plainly in body text only.
**Missing:** no screenshots. Do not invent any.

## 4. Experience: React Native Developer Intern, Differenz System (Feb 2024 to Oct 2024)

Draft copy for review (rewording of resume facts only, no new facts, no confidential detail):

> Eight-month internship on Hawes, a live mobile application built by a cross-functional Agile team. I developed and maintained product features, worked on user authentication flows, UI improvements and bug fixes, managed state with Redux Toolkit including asynchronous operations, and integrated third-party REST APIs while keeping UI behaviour consistent across platforms. Day to day that meant sprint planning and code reviews. Also used: React Navigation, localization, Realm DB, LottieView.

Rules: present as internship work, not my project. No client data, business logic or screenshots from Hawes.

## 5. About text (draft for review)

> I'm Suhaib, a full-stack JavaScript developer in Surat, India. I build web apps with React, Next.js and Node.js, and I've shipped mobile features in React Native during an eight-month internship. My recent work is two deployed full-stack projects with real authentication, role-based access and relational databases. I care about clean, maintainable code and interfaces that people can actually use.

Checks: no .NET wording; "deployed" is true (both demos live). "Role-based access" is only true of the Library project, so the sentence is loose. Tighten at review.

## 6. Profile, skills, education

- Contact: suhaibmalam2026@gmail.com, GitHub SuhaibMalam, LinkedIn suhaib-malam, **phone +91 9998875762 shown publicly (owner decision 2026-11-28)**, Surat, Gujarat.
- Skills: use the grouped list in `CLAUDE.md` section 4. TypeScript is **not** on the resume and neither project uses it (both are JavaScript). Do not list TypeScript as a skill. The portfolio itself will be the first TypeScript project; add it only once built.
- Education: M.Sc. Web & Mobile Technology (2025, CGPA 8.7); B.Sc. Computer Science (2023), Shree Ramkrishna Institute of Computer Education & Applied Sciences.

## 7. Other repos found (not in scope)

- `TodoList`: explicitly excluded.
- `Accountibility-Pact` (JavaScript, pushed 2026-10-28): not mentioned in the brief. Excluded unless you say otherwise.

## 8. Open items for Suhaib

1. Resume PDF: the only resume found (`library-remake/Suhaib_Malam_Resume.docx`) is the old one with the ".NET Core" headline. I did not publish it. Provide the updated resume, or approve me drafting a corrected one from section 4 of `CLAUDE.md`.
2. Confirm the Recipe Tracker "Try the demo" button is fine to link directly (it signs visitors into a shared demo account).
3. Accountibility-Pact: include or ignore?
4. Do you want the stale Recipe Tracker `PROJECT_STATE.md` fixed in that repo? I did not touch it.
