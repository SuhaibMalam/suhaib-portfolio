import { profile } from "@/data/profile";
import { MobileMenu } from "./MobileMenu";

export type NavItem = { href: string; label: string };

const nav: NavItem[] = [
  { href: "#work", label: "Work" },
  { href: "#experience", label: "Experience" },
  { href: "#contact", label: "Contact" },
];

export function Header() {
  return (
    <header className="flex items-center justify-between gap-4 py-8">
      <a href="#top" className="font-serif text-[22px] text-ink no-underline hover:text-pen">
        {profile.name}
      </a>
      {/* Figma "Nav link (State)": pen blue by default, ink on hover. */}
      <nav aria-label="Main" className="hidden md:block">
        <ul className="flex gap-7 text-[15px]">
          {nav.map((item) => (
            <li key={item.href}>
              <a href={item.href} className="no-underline hover:text-ink">
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
      <MobileMenu items={nav} />
    </header>
  );
}
