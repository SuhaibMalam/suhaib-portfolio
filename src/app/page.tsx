import { Header } from "@/components/layout/Header";
import { ProjectFeature } from "@/components/projects/ProjectFeature";
import { Note } from "@/components/ui/Note";
import { education, experience } from "@/data/experience";
import { profile } from "@/data/profile";
import { projects } from "@/data/projects";
import { skills } from "@/data/skills";

// Server Component: rendered to static HTML at build time. Sections appear once,
// so they live here; only repeated pieces are components.
export default function Home() {
  const [featured, ...rest] = projects.filter((p) => p.prominence !== "past");
  const past = projects.filter((p) => p.prominence === "past");

  return (
    <div id="top" className="relative mx-auto max-w-280 px-6 md:px-12">
      <Header />

      <main id="main">
        {/* Hero */}
        <section className="max-w-215 pt-12 pb-6 md:pt-18">
          <h1 className="font-serif text-[44px] leading-[1.05] tracking-[-0.01em] text-balance sm:text-6xl md:text-[84px] md:leading-[1.02]">
            Hello, I&apos;m Suhaib. I make <span className="highlight">full-stack JavaScript</span> apps.
          </h1>
          <p className="mt-7 max-w-160 text-lg leading-relaxed text-pretty md:text-[21px]">
            I&apos;m based in Surat, India. React and Next.js on the front, Node.js behind. This is a page of notes on
            the projects I&apos;m proudest of.
          </p>
        </section>

        {/* Work */}
        <section id="work" aria-labelledby="work-title" className="scroll-mt-6 pt-18 md:pt-24">
          <Note as="h2" id="work-title" className="mb-10">
            selected work
          </Note>
          <div className="space-y-24">
            <ProjectFeature project={featured} priority />
            {rest.map((p, i) => (
              <ProjectFeature key={p.slug} project={p} flip={i % 2 === 0} />
            ))}
          </div>

          {past.map((p) => (
            <div key={p.slug} className="mt-20 max-w-190 border-t border-line pt-6">
              <p className="text-sm text-ink-muted">Earlier project</p>
              <h3 className="mt-1 font-serif text-2xl">{p.title}</h3>
              <p className="mt-2 leading-relaxed">{p.tagline}</p>
              <p className="mt-2 text-sm text-ink-muted">
                {p.stack.join(" · ")} · <a href={p.repo}>Source on GitHub</a>
              </p>
            </div>
          ))}
        </section>

        {/* Experience (Figma "ExperienceCard") */}
        <section
          id="experience"
          aria-labelledby="experience-title"
          className="mt-24 max-w-190 scroll-mt-6 bg-card px-6 py-7 shadow-[0_0_0_1px_var(--color-line)] md:px-8"
        >
          <Note as="h2" id="experience-title">
            before these
          </Note>
          {experience.map((job) => (
            <div key={job.company}>
              <h3 className="mt-1 font-serif text-[26px] leading-tight md:text-3xl">
                {job.role}, {job.company}
              </h3>
              <p className="mt-1 text-sm text-ink-muted">
                {job.start} to {job.end}
              </p>
              <p className="mt-4 text-[17px] leading-relaxed">{job.summary}</p>
              <ul className="mt-3 list-disc space-y-1 pl-5 leading-relaxed marker:text-pen">
                {job.points.map((pt) => (
                  <li key={pt}>{pt}</li>
                ))}
              </ul>
              <p className="mt-4 text-sm text-ink-muted">Also used: {job.alsoUsed.join(", ")}</p>
            </div>
          ))}
        </section>

        {/* Skills */}
        <section aria-labelledby="skills-title" className="mt-24">
          <Note as="h2" id="skills-title">
            what I work with
          </Note>
          <dl className="mt-6 grid gap-x-12 gap-y-6 sm:grid-cols-2">
            {skills.map((group) => (
              <div key={group.label}>
                <dt className="font-serif text-xl">{group.label}</dt>
                <dd className="mt-1 leading-relaxed">{group.items.join(", ")}</dd>
              </div>
            ))}
          </dl>
        </section>

        {/* Education */}
        <section aria-labelledby="education-title" className="mt-24">
          <Note as="h2" id="education-title">
            where I studied
          </Note>
          <ul className="mt-6 space-y-4">
            {education.map((ed) => (
              <li key={ed.degree}>
                <p className="font-serif text-xl">
                  {ed.degree}, {ed.year}
                  {ed.note && <span className="font-sans text-base text-ink-muted"> · {ed.note}</span>}
                </p>
                <p className="text-ink-muted">{ed.institute}</p>
              </li>
            ))}
          </ul>
        </section>

        {/* About */}
        <section id="about" aria-labelledby="about-title" className="mt-24 max-w-190 scroll-mt-6">
          <Note as="h2" id="about-title">
            a bit about me
          </Note>
          <p className="mt-4 text-lg leading-relaxed">
            I&apos;m a full-stack JavaScript developer in Surat, India. I build web apps with React, Next.js and
            Node.js, and I shipped mobile features in React Native during an eight-month internship. My two recent
            projects are both deployed, with real authentication and relational databases, and the library app adds
            role-based access for three kinds of user. I care about clean, maintainable code and interfaces people can
            actually use.
          </p>
        </section>

        {/* Contact */}
        <section id="contact" aria-labelledby="contact-title" className="mt-24 max-w-190 scroll-mt-6">
          <h2 id="contact-title" className="font-serif text-[34px] leading-[1.1] text-balance md:text-[42px]">
            If you&apos;re hiring for React, Next.js or Node.js, say hello.
          </h2>
          <ul className="mt-5 space-y-1 text-lg leading-loose md:text-[19px]">
            <li>
              <a href={`mailto:${profile.email}`}>{profile.email}</a>
            </li>
            <li>
              <a href={`tel:${profile.phone.replace(/\s/g, "")}`}>{profile.phone}</a>
            </li>
            <li className="flex gap-5">
              <a href={profile.github}>GitHub</a>
              <a href={profile.linkedin}>LinkedIn</a>
            </li>
          </ul>
        </section>
      </main>

      <footer className="mt-24 border-t border-line py-8 text-sm text-ink-muted">
        <p>
          © {new Date().getFullYear()} {profile.name}. Designed in Figma, built with Next.js and TypeScript.
        </p>
      </footer>
    </div>
  );
}
