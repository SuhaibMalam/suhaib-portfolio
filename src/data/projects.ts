// Source of truth: docs/CONTENT_INVENTORY.md sections 1 to 3. Only verified facts.
// Copy here is short. Full case-study content is added in Phase 6.

export type Screenshot = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

export type Project = {
  slug: string;
  title: string;
  tagline: string;
  /** Short handwritten margin note (Caveat). */
  note?: string;
  stack: string[];
  repo: string;
  demo?: string;
  /** Shown next to the demo link, e.g. a cold-start warning. */
  demoNote?: string;
  screenshots: Screenshot[];
  /** "featured" = the large Recipe Tracker block; "past" = lowest prominence. */
  prominence: "featured" | "selected" | "past";
};

export const projects: Project[] = [
  {
    slug: "recipe-tracker",
    title: "Recipe & Nutrition Tracker",
    tagline: "Save the recipes you actually cook, log what you eat, see what the week adds up to.",
    note: "log a recipe in one tap, any number of servings",
    stack: ["Next.js", "PostgreSQL", "Prisma", "Better Auth", "Tailwind CSS"],
    repo: "https://github.com/SuhaibMalam/recipe-tracker",
    demo: "https://recipe-tracker-azure.vercel.app",
    demoNote: "The first load can be slow.",
    screenshots: [
      { src: "/images/projects/recipe-tracker/dashboard.png", alt: "Recipe Tracker dashboard showing today's calories against a daily goal, protein, carbs and fat, and a 7-day calorie chart", width: 1360, height: 860 },
      { src: "/images/projects/recipe-tracker/recipe.png", alt: "Recipe Tracker recipe page", width: 1360, height: 860 },
      { src: "/images/projects/recipe-tracker/log.png", alt: "Recipe Tracker food log", width: 1360, height: 860 },
      { src: "/images/projects/recipe-tracker/login.png", alt: "Recipe Tracker sign-in page", width: 1360, height: 860 },
    ],
    prominence: "featured",
  },
  {
    slug: "library-management",
    title: "Library Management System",
    tagline: "A catalogue with check-outs, renewals and late fines, and separate views for admins, librarians and members.",
    note: "roles are checked on the server, not just hidden in the UI",
    stack: ["React", "Node.js", "Express", "MySQL", "Sequelize", "JWT"],
    repo: "https://github.com/SuhaibMalam/Library-Management",
    demo: "https://library-management-tau-one.vercel.app",
    demoNote: "The free-tier API sleeps when idle, so the first sign-in can take up to a minute.",
    screenshots: [
      { src: "/images/projects/library/overview.png", alt: "Library Management librarian overview with title, shelf, member and overdue counts, a loans-per-week chart and the most borrowed books", width: 1600, height: 915 },
      { src: "/images/projects/library/catalogue.png", alt: "Library Management catalogue", width: 1600, height: 915 },
      { src: "/images/projects/library/book-detail.png", alt: "Library Management book detail page", width: 1600, height: 915 },
      { src: "/images/projects/library/login.png", alt: "Library Management sign-in page", width: 1600, height: 915 },
    ],
    prominence: "selected",
  },
  {
    slug: "office-meeting-management",
    title: "Office Meeting Management System",
    tagline: "A web app for booking office meeting rooms: register, book a room by date and time, then track, update or delete meetings.",
    stack: ["C#", "JavaScript", "MS Access"],
    repo: "https://github.com/SuhaibMalam/OfficeMeetingManagement",
    screenshots: [],
    prominence: "past",
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}
