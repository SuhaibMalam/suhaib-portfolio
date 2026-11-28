# CLAUDE.md: Suhaib Malam personal portfolio

Read this file fully at the start of every session. Then read `PROJECT_STATE.md` (if it exists) to see where the last session stopped. Do not ask me to re-explain anything covered here.

---

## 1. Goal
- Build a personal developer portfolio to put on my resume and share with recruiters.
- Main goal: stronger professional visibility and better chances of getting hired.
- Secondary goals: a substantial frontend project, and learning Figma, TypeScript, Next.js App Router, accessibility, SEO, Playwright testing and deployment.
- The finished project goes on my resume. **Only claim what is actually built and tested.**
- Duration: about 3 to 4 weeks. I am job hunting, so a lean live version ships early (see section 9).
- The result must not look AI-generated or templated. It needs a deliberate design direction that I choose, real content, real screenshots and specific, honest copy.

## 2. Positioning (non-negotiable)
- Positioning: **Full-Stack JavaScript Developer**.
- Target roles: React.js, Next.js, Node.js, MERN Stack, Full-Stack JavaScript, React Native.
- I am **NOT** a .NET developer. Never use ".NET Core", ".NET" or "ASP.NET" in the headline, summary, skills, job targeting or any positioning anywhere on the site. (My old resume said ".NET Core" in the headline. Ignore that.)

## 3. Personal details
- Name: Suhaib Malam
- Location: Surat, Gujarat, India
- Email: suhaibmalam2026@gmail.com
- GitHub: https://github.com/SuhaibMalam
- LinkedIn: https://linkedin.com/in/suhaib-malam
- Phone: +91 9998875762 (on my resume). **Do not show it publicly on the site** unless I say so.

## 4. Resume content (source of truth: reword only, never change facts)

**Summary:** Full-Stack JavaScript Developer with hands-on experience in React.js, React Native and Node.js. Built web applications with REST APIs, authentication, role-based access control and relational databases. Experienced in Redux Toolkit, third-party API integration, and cross-functional Agile teamwork through an eight-month internship on a live mobile application. Focused on clean, maintainable code and reliable, user-focused applications.

**Experience: React Native Developer Intern, Differenz System, Feb 2024 to Oct 2024**
- Contributed to Hawes, a live mobile application, by developing and maintaining product features.
- Worked on user authentication flows, UI improvements and application bug fixes.
- Implemented state management with Redux Toolkit and worked with asynchronous operations.
- Integrated third-party REST APIs and supported consistent cross-platform UI behaviour.
- Collaborated with a cross-functional team using Agile practices, including sprint planning and code reviews.
- Also used: React Navigation, localization, Realm DB, LottieView.
- Present Hawes as internship experience, **not** as my own project. Do not disclose confidential internship information.

**Technical skills (.NET removed):**
- Frontend: React.js, JavaScript (ES6+), HTML5, CSS3, React Native, Redux Toolkit, Redux Thunk/Saga, Bootstrap, Tailwind CSS
- Backend: Node.js, REST API development, JWT authentication, Bcrypt, Sequelize ORM, Prisma
- Databases: MySQL, PostgreSQL, MongoDB, SQLite
- Tools and platforms: Git, GitHub, Vercel, Render
- C#, C++, Java, C, SQL Server and Azure are on my resume. Leave them out of the main skills display unless I say otherwise.

**Education:**
- M.Sc. Web & Mobile Technology, completed 2025, CGPA 8.7. Shree Ramkrishna Institute of Computer Education & Applied Sciences.
- B.Sc. Computer Science, 2023. Same institute.

## 5. Projects

1. **Recipe & Nutrition Tracker** (flagship, most prominent). Next.js, PostgreSQL, Prisma, Better Auth, Tailwind CSS.
   - Status: **COMPLETED** (confirmed by me). My old resume says "In Progress". That is outdated. Remind me to update the resume.
   - Repo and live demo links: *not yet provided. Ask me.*
   - Inspect the actual repo before writing technical details. Never describe anything unimplemented as done.
   - Needs the most detailed case study: overview, problem, features, screenshots, stack, architecture, database schema, authentication, API integration, technical decisions, challenges and solutions, repo, live demo.
2. **Library Management System.** React.js, Node.js, MySQL, Sequelize, JWT, Bcrypt.
   - Demo: https://library-management-tau-one.vercel.app
   - Full-stack architecture, REST APIs, auth, role-based access (Admin, Librarian, Member), organised backend (routes, controllers, models).
   - Shorter case study than Recipe Tracker.
3. **Office Meeting Management System** (ASP.NET, C#, JavaScript, MS Access). **OPEN DECISION.** Recommendation: leave it out. If included, lowest prominence, stated factually as a past project, with no .NET branding in headings or skills.

**Explicit exclusions:** no BizFlow SaaS, no Todo List App, no invented projects, no fabricated features or achievements.

## 6. Tech stack and architecture
- Next.js App Router, TypeScript, Tailwind CSS, React, Lucide icons, CSS animations or Motion where appropriate, Playwright, Git/GitHub, Vercel.
- Server Components by default. Client Components only where required. Typed data files, reusable components, static rendering where suitable.
- No database, no auth, no backend, no unnecessary dependencies.
- Planned structure:
  ```
  src/app
  src/components/{layout,navigation,sections,projects,ui}
  src/data/{profile,projects,experience,skills}.ts
  src/lib
  public/images/projects
  public/resume
  tests/
  docs/
  ```
- Use this project to improve my TypeScript. **Explain important TypeScript and Next.js concepts** instead of only generating code.

## 7. Tools
- Claude Code (build), Figma (design system and prototype), Figma MCP (subject to my account permissions), Playwright (browser testing), GitHub, Vercel, Chrome.
- If an MCP is not available, fall back to manual Figma inspection or exports. Do not block.
- Keep the helper stack lean. Do not install many plugins at once.
- Useful extras already identified:
  - Skills: `code-review`, `simplify`, `security-review`, `frontend-design`, Design plugin (accessibility-review, design-critique, design-system, design-handoff, ux-copy).
  - Canva: only for OG/share image and mockups. Figma is the design source of truth.
  - Gmail and Drive: drafts and resume source only. Never send email without my approval.
- Idea to try: a custom "claims check" skill that verifies every statement against `docs/CONTENT_INVENTORY.md` and the repo, blocks ".NET" wording and confidential Hawes details, and rejects "tested" or "scored" claims with no evidence.

## 8. Phases
- **Phase 0, setup (2-3 h):** project folder, Node/npm/Claude Code checks, Figma account and integration, Playwright, GitHub repo `suhaib-portfolio`. Create `CLAUDE.md`, `PROJECT_STATE.md`, `docs/{PROJECT_BRIEF,CONTENT_INVENTORY,DESIGN_DECISIONS,ARCHITECTURE,TESTING,CHANGELOG}.md`. Design or taste skill files only after a direction is chosen.
- **Phase 1, content research (3-4 h):** inspect repos and demos, collect real screenshots, prepare the Hawes description, About text and resume PDF. Output a verified content inventory per project (features, tech, status, repo, demo, screenshots, missing info). Do not guess missing info.
- **Phase 2, design research (1 day):** 8-12 references, then four directions: Editorial Dark, Editorial Light, Technical/Interactive, Experimental/Modern (HEX palette, fonts, hierarchy, layout, hero, project presentation, navigation, motion, mobile). Do not implement. Present concepts and wait for my choice.
- **Phase 3, Figma (1-2 days):** one file "Suhaib Malam: Personal Portfolio" with pages 00 Foundations, 01 Design Explorations, 02 Desktop (1440px), 03 Responsive (768px, 390px), 04 Components, 05 Prototype. Use variables, Auto Layout, components, variants. I review every design decision.
- **Phase 4, architecture (3-5 h):** Next.js + TS + Tailwind foundation, layout, metadata, typed data, tokens, SEO base.
- **Phase 5, homepage (1-2 days):** nav, hero, intro, featured Recipe Tracker, selected projects, experience, skills, education, about, contact, footer. Compare browser screenshots with Figma.
- **Phase 6, case studies (1-2 days):** three project pages, all facts verified.
- **Phase 7, supporting sections (0.5-1 day):** about, experience, education, skills, contact, resume download. Keep JavaScript and React prominent.
- **Phase 8, motion (0.5-1 day):** hover states, subtle entrance animations, section transitions. Respect reduced motion. No heavy dependencies.
- **Phase 9, Playwright testing (1 day):** desktop 1440, tablet 768, mobile 390. Test navigation, project pages, external links, contact, resume download, mobile menu, images, keyboard navigation, console errors, broken links. Run Lighthouse. **Never claim scores or passing tests without actually running them.**
- **Phase 10, SEO and performance (0.5-1 day):** titles, meta descriptions, Open Graph, sitemap, robots, canonical URLs, alt text, image and font optimisation, semantic HTML, focus states, dependency and security review.
- **Phase 11, GitHub and deploy (0.5-1 day):** repo `suhaib-portfolio`, professional README (intro, screenshots, live URL, stack, features, architecture, Figma reference, install, dev and test commands, deployment), Vercel deploy and verification.
- **Phase 12, resume (0.5 day):** add the live portfolio URL. Draft entry, keeping only claims that are true after completion: "Personal Developer Portfolio | Next.js | TypeScript | Tailwind CSS | Figma | Playwright", with bullets on the Figma design system, the Next.js build, and Playwright verification plus Vercel deployment.

## 9. Working rules
- Work incrementally, **one phase per session**. For each task: explain it, explain the decision, implement a manageable part, explain important code, test it, review, commit.
- **Never:** build the whole app in one go, invent project info, add unnecessary dependencies, change unrelated files, ignore the approved Figma design, skip browser testing, claim tests passed without running them.
- Do not make all design decisions for me. Propose, explain, and let me choose.
- End every session by updating `PROJECT_STATE.md` (completed, outstanding issues, next actions) and leave the repo in a working state.
- Ship a lean live version early (homepage, three short project pages, resume download), then polish. Suggested order: Phases 0, 1, 2, 3 (lite), 4, 5, 6 (short), deploy, then 6 (full), 7, 8, 9, 10, 11, 12.
- Reports must be honest. If a step was skipped or a test failed, say so with the output.

## 10. Acceptance criteria
- **Design:** approved direction, complete Figma system, desktop and mobile designs, prototype.
- **Engineering:** Next.js + TypeScript build, projects presented accurately, responsive, working nav and contact.
- **Quality:** Playwright, responsive, accessibility, SEO and performance checks done.
- **Delivery:** public GitHub repo, README, Vercel production URL, working resume download, portfolio URL on resume.

---

## 11. Where to work and when to switch

I work in two places. Tell me clearly when it is time to switch, and prepare the handoff so I do not have to re-explain anything.

**Stage 1: Claude desktop app / cloud Claude Code (Phases 0 to 3)**
- Setup and project docs (Phase 0)
- Content research and the verified inventory (Phase 1)
- Design research, the four directions and the interactive preview pages (Phase 2)
- Figma design work (Phase 3)
- Why here: this work is mostly research, writing and design decisions. It does not need a local dev server, and it keeps working when my laptop is off.

**Switch point: before Phase 4**
- Switch only once both are true: I have chosen a design direction, and the Figma design is approved.
- Before the switch, make sure these exist in the `suhaib-portfolio` repo, so the new session starts with full context:
  - `CLAUDE.md` (this file, with section 12 updated)
  - `docs/PROJECT_BRIEF.md`
  - `docs/CONTENT_INVENTORY.md` and `docs/DESIGN_DECISIONS.md`
  - `PROJECT_STATE.md` saying exactly where we stopped and what happens next
  - everything committed and pushed to GitHub
- Then tell me: "Time to switch to the VS Code terminal", with the exact steps below.

**Stage 2: Claude Code in the VS Code terminal on my laptop (Phases 4 to 12)**
- Phase 4 (architecture) through Phase 12 (resume): the Next.js build, dev server, Playwright tests, Lighthouse, GitHub and Vercel deploy.
- Why here: the dev server, browser, files and deploy tooling all run on my machine, and it is faster for the edit, run, test loop.
- Steps to start:
  1. Open the `suhaib-portfolio` folder in VS Code.
  2. Open the integrated terminal and run `claude`. It reads this `CLAUDE.md` automatically.
  3. Sign in with the same Claude account so the claude.ai connectors (Figma, Vercel, Canva and others) are available. Check with `/mcp`.
  4. Reinstall any plugins I need in the terminal with `/plugin`, because local plugins are separate (Design, frontend-design, playwright).
  5. Say: "Read CLAUDE.md and PROJECT_STATE.md and continue."
- Optional, for phone access: run `claude --remote-control` (or `/remote-control` inside a session) and scan the QR code with the Claude app to review progress and give approvals from my phone. My laptop must stay on and online. Terminal-only commands like `/plugin` and `/resume` do not work from the phone.

**Cloud session is still useful later for:** design previews, code reviews and copy checks, when I do not need the dev server.

**Rules for the switch**
- Never switch mid-phase. Finish and commit the phase first.
- Do not assume the new session remembers the old conversation. It does not. The repo files are the memory.
- Update `PROJECT_STATE.md` before every switch and at the end of every session.

## 12. Current status (update in PROJECT_STATE.md as work progresses)
- Phases 0 to 3 are **done**. Phase 4 done. Phase 5 (homepage) built and tested, awaiting review. Work is now in Stage 2 (VS Code terminal).
- Decisions (Suhaib, 2026-11-28): Office Meeting project INCLUDED at lowest prominence; phone number SHOWN publicly; phase-by-phase workflow; design direction **Notebook** (docs/DESIGN_DECISIONS.md) approved.
- Figma (approved): https://www.figma.com/design/QLaL8kfpZbVnEnsI6yzoul . **Offline copy: `docs/figma/README.md` + `docs/figma/frames/` (exact colours, type sizes, measured layout). Use it when the Figma MCP is unavailable.** Starter plan = 3 pages, so pages are 00 Foundations + Components, 01 Desktop + Responsive, 02 Explorations + Prototype.
- Repo: https://github.com/SuhaibMalam/suhaib-portfolio (public). Verified content: docs/CONTENT_INVENTORY.md.
- Both projects are plain JavaScript (not TypeScript). Do not list TypeScript as a skill until this portfolio is built.
- Connectors: Figma connected but hit the Starter-plan MCP call limit on 2026-11-28 (fallback: approved Notebook preview, PNG exports). Vercel not connected (needed at Phase 11). Terminal plugins installed: frontend-design, figma, playwright, code-review, superpowers.
- **Next: Suhaib reviews Phase 5, then Phase 6 (short case studies) and deploy.** See PROJECT_STATE.md.

## 13. Open questions to ask me first (one short message)
1. Recipe Tracker repo and live demo link (status is already confirmed as completed, so do not ask about it).
2. Include the Office Meeting project or not? (Recommendation: not.)
3. Show my phone number publicly or not? (Recommendation: not.)
4. Build everything for me with checkpoints, or work phase by phase with my review? (Recommendation: phase by phase.)
5. Do I have Figma MCP access?

After I answer: start **Phase 0 only**, explain what you are doing, and stop for my review. Remind me of the switch point (section 11) at the end of Phase 3.

## 14. Reminders for me (Suhaib)
- Update the resume: Recipe Tracker is completed, and the headline must not say ".NET Core".
- Add the portfolio URL to the resume after launch (Phase 12).
