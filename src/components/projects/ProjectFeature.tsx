import type { Project } from "@/data/projects";
import { Figure } from "@/components/ui/Figure";
import { Note } from "@/components/ui/Note";

type ProjectFeatureProps = {
  project: Project;
  /** Put the screenshot on the right instead of the left. */
  flip?: boolean;
  priority?: boolean;
};

// Figma component "ProjectInfo" next to a taped "Figure". Rows alternate sides on desktop;
// on mobile the screenshot always comes first.
export function ProjectFeature({ project, flip = false, priority }: ProjectFeatureProps) {
  const shot = project.screenshots[0];

  return (
    <article
      className={`grid items-start gap-10 md:gap-14 ${flip ? "md:grid-cols-[2fr_3fr]" : "md:grid-cols-[3fr_2fr]"}`}
    >
      {shot && (
        <div className={flip ? "md:order-2" : undefined}>
          <Figure
            shot={shot}
            tilt={flip ? 1 : -1.2}
            tapeAt={flip ? 12 : 36}
            tapeTilt={flip ? 4 : -3}
            priority={priority}
            sizes="(min-width: 768px) 60vw, 100vw"
          />
        </div>
      )}
      <div>
        <h3 className="font-serif text-4xl leading-[1.05] md:text-[44px]">{project.title}</h3>
        <p className="mt-4 text-lg leading-relaxed">{project.tagline}</p>
        {project.note && <Note className="mt-3 max-w-75 -rotate-[1.5deg]">{project.note}</Note>}
        <p className="mt-5 text-sm leading-relaxed text-ink-muted">{project.stack.join(" · ")}</p>
        <p className="mt-4 flex flex-wrap gap-x-5 gap-y-2">
          {project.demo && <a href={project.demo}>Live demo</a>}
          <a href={project.repo}>Source on GitHub</a>
        </p>
        {project.demoNote && <p className="mt-2 text-sm text-ink-muted">{project.demoNote}</p>}
      </div>
    </article>
  );
}
