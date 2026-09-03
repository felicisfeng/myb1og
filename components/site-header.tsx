import Link from "next/link";
import { ThemeToggle } from "@/components/theme-toggle";
import { siteConfig } from "@/lib/site";

const navItems = [
  { href: "/", label: "Home" },
  { href: "/archives", label: "Archives" },
  { href: "/tags", label: "Tags" },
  { href: "/projects", label: "Projects" },
  { href: "/friends", label: "Friends" },
  { href: "/about", label: "About" },
];

export function SiteHeader() {
  return (
    <header className="flex flex-col gap-8 sm:flex-row sm:items-center sm:justify-between">
      <Link
        href="/"
        className="w-fit text-base font-medium tracking-wide text-paper-ink transition-colors duration-300 ease-quiet hover:text-moss dark:text-night-ink dark:hover:text-night-soft"
      >
        {siteConfig.name}
      </Link>
      <div className="flex items-center gap-6">
        <nav aria-label="Primary navigation" className="flex flex-wrap gap-x-5 gap-y-3 text-sm text-paper-soft dark:text-night-soft">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="underline-offset-4 transition-colors duration-300 ease-quiet hover:text-paper-ink hover:underline dark:hover:text-night-ink"
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <ThemeToggle />
      </div>
    </header>
  );
}
