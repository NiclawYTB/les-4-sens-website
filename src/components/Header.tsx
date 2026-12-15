"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X } from "lucide-react";

const links = [["Accueil", "/"], ["La carte", "/carte"], ["Le restaurant", "/restaurant"], ["Contact", "/contact"]];

export function Header() {
  const [open, setOpen] = useState(false);
  return <header className="site-header">
    <Link href="/" className="brand" aria-label="Les 4 sens, accueil" onClick={() => setOpen(false)}><span className="brand-mark">4</span><span>LES 4 SENS<small>ALENÇON · RESTAURANT</small></span></Link>
    <button className="mobile-menu" type="button" onClick={() => setOpen(!open)} aria-label={open ? "Fermer le menu" : "Ouvrir le menu"} aria-expanded={open} aria-controls="primary-navigation">{open ? <X size={22} aria-hidden="true"/> : <Menu size={22} aria-hidden="true"/>}</button>
    <nav id="primary-navigation" className={open ? "nav nav-open" : "nav"} aria-label="Navigation principale" onKeyDown={event => { if (event.key === "Escape") setOpen(false); }}>
      {links.map(([label, href]) => <Link key={href} href={href} onClick={() => setOpen(false)}>{label}</Link>)}
      <Link className="nav-cta" href="/reservation" onClick={() => setOpen(false)}>Réserver une table <span aria-hidden="true">↗</span></Link>
    </nav>
  </header>;
}
