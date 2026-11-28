import type { Project } from "@/data/projects";
import { Figure } from "@/components/ui/Figure";
import { Note } from "@/components/ui/Note";

type ProjectFeatureProps = {
  project: Project;
  /** Put the screenshot on the right instead of the left. */
  flip?: boolean;
  priority?: boolean;
};

// Figma "Project info" next to a taped "Figure".
// Desktop (lg+): screenshot 560 / text 440 with a 72px gap, alternating sides.
// Tablet and mobile: one column, screenshot first.
export function ProjectFeature({ project, flip = false, priority }: ProjectFeatureProps) {
  const shot = project.screenshots[0];

  return (
    <article
      className={`grid max-w-268 items-start gap-8 lg:gap-x-18 ${flip ? "lg:grid-cols-[44fr_56fr]" : "lg:grid-cols-[56fr_44fr]"}`}
    >
      {shot && (
        <div className={flip ? "lg:order-2" : undefined}>
          <Figure
            shot={shot}
            tilt={flip ? 1 : -1.2}
            tapeAt={flip ? 12 : 36}
            tapeTilt={flip ? 4 : -3}
            priority={priority}
            sizes="(min-width: 1024px) 560px, 100vw"
          />
        </div>
      )}
      <div>
        <h3 className="font-serif text-[30px] leading-[1.08] md:text-4xl lg:text-[44px] lg:leading-[1.05]">
          {project.title}
        </h3>
        <p className="mt-4 text-lg leading-relaxed">{project.tagline}</p>
        {project.note && <Note className="mt-4">{project.note}</Note>}
        <p className="mt-5 text-sm leading-relaxed text-ink-muted">{project.stack.join(", ")}</p>
        <p className="mt-4">
          {project.demo && (
            <>
              <a href={project.demo}>Live demo</a>
              <span aria-hidden="true" className="text-pen">
                {" · "}
              </span>
            </>
          )}
          <a href={project.repo}>Source</a>
        </p>
        {project.demoNote && <p className="mt-2 text-sm text-ink-muted">{project.demoNote}</p>}
      </div>
    </article>
  );
}
