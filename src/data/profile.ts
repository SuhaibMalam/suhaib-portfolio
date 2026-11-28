// Source of truth: CLAUDE.md section 3 and docs/CONTENT_INVENTORY.md section 6.

export type Profile = {
  name: string;
  role: string;
  location: string;
  email: string;
  phone: string;
  github: string;
  linkedin: string;
  summary: string;
};

export const profile: Profile = {
  name: "Suhaib Malam",
  role: "Full-Stack JavaScript Developer",
  location: "Surat, Gujarat, India",
  email: "suhaibmalam2026@gmail.com",
  phone: "+91 9998875762", // shown publicly: owner decision 2026-11-28
  github: "https://github.com/SuhaibMalam",
  linkedin: "https://linkedin.com/in/suhaib-malam",
  summary:
    "Full-Stack JavaScript Developer with hands-on experience in React.js, React Native and Node.js. Built web applications with REST APIs, authentication, role-based access control and relational databases.",
};
