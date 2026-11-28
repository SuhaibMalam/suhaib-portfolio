"use client";

import { useEffect, useState } from "react";
import type { NavItem } from "./Header";

// The only Client Component on the page: it needs state (open/closed) and
// event handlers, which Server Components cannot have.
// Figma: a text "Menu" button at mobile width; the prototype opens a link list.
export function MobileMenu({ items }: { items: NavItem[] }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <div className="md:hidden">
      <button
        type="button"
        aria-expanded={open}
        aria-controls="mobile-menu"
        onClick={() => setOpen(!open)}
        className="-mr-3 min-h-11 px-3 text-[15px] text-pen hover:text-ink"
      >
        {open ? "Close" : "Menu"}
      </button>
      {open && (
        <nav id="mobile-menu" aria-label="Main" className="absolute inset-x-0 top-24 z-20 border-y border-line bg-card px-6 py-4">
          <ul className="flex flex-col">
            {items.map((item) => (
              <li key={item.href}>
                <a href={item.href} onClick={() => setOpen(false)} className="block py-3 text-lg no-underline">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </div>
  );
}
