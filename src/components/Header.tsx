"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

const links = [
  ["Accueil", "/"],
  ["La carte", "/carte"],
  ["Le restaurant", "/restaurant"],
  ["Contact", "/contact"],
] as const;

export function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    function closeOnEscape(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <header className="site-header">
      <Link href="/" className="brand" aria-label="Les 4 sens, accueil">
        <span className="brand-mark" aria-hidden="true">4</span>
        <span>LES 4 SENS<small>ALENÇON · RESTAURANT</small></span>
      </Link>
      <button
        className="mobile-menu"
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
        aria-expanded={open}
        aria-controls="primary-navigation"
      >
        {open ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
      </button>
      <nav
        id="primary-navigation"
        className={open ? "nav nav-open" : "nav"}
        aria-label="Navigation principale"
      >
        {links.map(([label, href]) => (
          <Link
            key={href}
            href={href}
            aria-current={pathname === href ? "page" : undefined}
          >
            {label}
          </Link>
        ))}
        <Link className="nav-cta" href="/reservation">
          Réserver une table <span aria-hidden="true">↗</span>
        </Link>
      </nav>
    </header>
  );
}
