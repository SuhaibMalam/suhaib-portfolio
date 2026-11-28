// Source of truth: CLAUDE.md section 4. No .NET. No TypeScript until this portfolio ships.

export type SkillGroup = {
  label: string;
  items: string[];
};

export const skills: SkillGroup[] = [
  {
    label: "Frontend",
    items: [
      "React.js",
      "JavaScript (ES6+)",
      "HTML5",
      "CSS3",
      "React Native",
      "Redux Toolkit",
      "Redux Thunk/Saga",
      "Bootstrap",
      "Tailwind CSS",
    ],
  },
  {
    label: "Backend",
    items: ["Node.js", "Express.js", "REST API development", "JWT authentication", "Bcrypt", "Sequelize ORM", "Prisma"],
  },
  { label: "Databases", items: ["MySQL", "PostgreSQL", "MongoDB", "SQLite"] },
  { label: "Tools and platforms", items: ["Git", "GitHub", "Vercel", "Render"] },
];
