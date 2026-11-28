import type { ComponentProps } from "react";

// Figma component "Note": a handwritten margin note in pen blue.
// `as` lets the same look be a <p> or a section heading (<h2>).
type NoteProps = ComponentProps<"p"> & { as?: "p" | "h2" };

export function Note({ as: Tag = "p", className = "", ...props }: NoteProps) {
  return <Tag className={`font-hand text-[26px] leading-tight font-semibold text-pen ${className}`} {...props} />;
}
