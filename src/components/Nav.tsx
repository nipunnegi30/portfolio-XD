"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { nav, site } from "@/content/site";
import { Icon } from "./Icon";
import { ThemeToggle } from "./ThemeToggle";
import s from "./Nav.module.css";

export function Nav() {
  const path = usePathname();
  const isActive = (href: string) => (href === "/" ? path === "/" : path.startsWith(href));
  const initials = site.fullName.split(" ").map((w) => w[0]).join("").slice(0, 2);
  return (
    <header className={s.bar}>
      <Link href="/" className={s.logo} aria-label={`${site.fullName}, home`}>{initials}</Link>
      <nav aria-label="Main" className={s.nav}>
        {nav.map((n) => (
          <Link key={n.href} href={n.href} className={s.item} aria-current={isActive(n.href) ? "page" : undefined}>
            <Icon name={n.icon} size={16} />
            <span>{n.label}</span>
          </Link>
        ))}
      </nav>
      <ThemeToggle />
    </header>
  );
}
