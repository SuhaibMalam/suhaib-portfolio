import { profile } from "@/data/profile";
import { projects } from "@/data/projects";

// Phase 4 placeholder: proves tokens, fonts and typed data are wired up.
// Replaced by the real homepage sections in Phase 5.
export default function Home() {
  return (
    <main className="ruled min-h-dvh px-6 py-16 md:px-12">
      <div className="mx-auto max-w-3xl">
        <h1 className="font-serif text-5xl leading-tight md:text-7xl">
          Hello, I&apos;m Suhaib. I make <span className="highlight">full-stack JavaScript</span> apps.
        </h1>
        <p className="mt-6 text-lg text-ink-muted">
          {profile.role}, {profile.location}
        </p>
        <p className="font-hand mt-4 -rotate-1 text-2xl text-pen">homepage coming in Phase 5</p>
        <ul className="mt-10 space-y-2">
          {projects.map((p) => (
            <li key={p.slug}>{p.title}</li>
          ))}
        </ul>
      </div>
    </main>
  );
}
