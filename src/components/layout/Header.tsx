import { profile } from "@/data/profile";
import { MobileMenu } from "./MobileMenu";

export type NavItem = { href: string; label: string };

const nav: NavItem[] = [
  { href: "#work", label: "Work" },
  { href: "#experience", label: "Experience" },
  { href: "#about", label: "About" },
  { href: "#contact", label: "Contact" },
];

export function Header() {
  return (
    <header className="flex items-center justify-between gap-4 py-6 md:py-8">
      <a href="#top" className="font-serif text-[22px] text-ink no-underline hover:text-pen">
        {profile.name}
      </a>
      {/* Figma "NavLink": plain pen-blue links, underline on hover. */}
      <nav aria-label="Main" className="hidden md:block">
        <ul className="flex gap-7 text-[15px]">
          {nav.map((item) => (
            <li key={item.href}>
              <a href={item.href} className="no-underline hover:underline">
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
