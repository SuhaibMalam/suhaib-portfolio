// Source of truth: CLAUDE.md section 4, docs/CONTENT_INVENTORY.md section 4.
// Internship work, not a personal project. No confidential Hawes details.

export type Experience = {
  role: string;
  company: string;
  start: string;
  end: string;
  summary: string;
  points: string[];
  alsoUsed: string[];
};

export const experience: Experience[] = [
  {
    role: "React Native Developer Intern",
    company: "Differenz System",
    start: "Feb 2024",
    end: "Oct 2024",
    summary:
      "Eight months on a live mobile app with an Agile team: features, authentication flows, bug fixes, Redux Toolkit and third-party REST APIs.",
    /** Fuller list for the Phase 7 experience section. Not on the homepage (Figma shows the summary only). */
    points: [
      "Developed and maintained product features.",
      "Worked on user authentication flows, UI improvements and bug fixes.",
      "Managed state with Redux Toolkit, including asynchronous operations.",
      "Integrated third-party REST APIs and kept UI behaviour consistent across platforms.",
      "Took part in sprint planning and code reviews.",
    ],
    alsoUsed: ["React Navigation", "Localization", "Realm DB", "LottieView"],
  },
];

export type Education = {
  degree: string;
  institute: string;
  year: number;
  note?: string;
};

export const education: Education[] = [
  {
    degree: "M.Sc. Web & Mobile Technology",
    institute: "Shree Ramkrishna Institute of Computer Education & Applied Sciences",
    year: 2025,
    note: "CGPA 8.7",
  },
  {
    degree: "B.Sc. Computer Science",
    institute: "Shree Ramkrishna Institute of Computer Education & Applied Sciences",
    year: 2023,
  },
];
