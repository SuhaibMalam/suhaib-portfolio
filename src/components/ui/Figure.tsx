import Image from "next/image";
import type { CSSProperties } from "react";
import type { Screenshot } from "@/data/projects";

type FigureProps = {
  shot: Screenshot;
  /** Rotation in degrees, like a print stuck in slightly crooked. Desktop only (Figma). */
  tilt?: number;
  /** Horizontal position of the tape strip, as a % of the width. */
  tapeAt?: number;
  tapeTilt?: number;
  /** Load eagerly: only for the first screenshot on the page. */
  priority?: boolean;
  /** Passed to next/image so it picks the right file size. */
  sizes: string;
};

// Figma components "Figure (Tilt)" + "Tape": a screenshot taped into the notebook.
export function Figure({ shot, tilt = 0, tapeAt = 36, tapeTilt = -3, priority, sizes }: FigureProps) {
  return (
    <div className="relative">
      <span
        aria-hidden="true"
        className="absolute -top-3.5 z-10 h-7.5 w-27.5 bg-tape"
        style={{ left: `${tapeAt}%`, rotate: `${tapeTilt}deg` }}
      />
      <Image
        src={shot.src}
        alt={shot.alt}
        width={shot.width}
        height={shot.height}
        sizes={sizes}
        priority={priority}
        className="block h-auto w-full bg-white shadow-print lg:rotate-(--tilt)"
        style={{ "--tilt": `${tilt}deg` } as CSSProperties}
      />
    </div>
  );
}
