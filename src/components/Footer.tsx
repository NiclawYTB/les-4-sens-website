import Link from "next/link";
import { MapPin, Phone, ArrowUpRight } from "lucide-react";
import { restaurant } from "@/data/restaurant";

export function Footer() {
  return <footer className="footer"><div className="footer-top">
    <div><p className="eyebrow">UNE ADRESSE À ALENÇON</p><h2>Les 4 sens<span>.</span></h2><p className="footer-note">Une table, un moment, les sens en éveil.</p></div>
    <div className="footer-links"><Link href="/carte">La carte</Link><Link href="/restaurant">Le restaurant</Link><Link href="/contact">Contact</Link><Link href="/reservation">Réservation</Link></div>
    <div className="footer-contact"><a href={`tel:${restaurant.phoneLink}`}><Phone size={16}/>{restaurant.phone}</a><a href={restaurant.directionsUrl} target="_blank" rel="noreferrer"><MapPin size={16}/>Alençon, France <ArrowUpRight size={14}/></a></div>
  </div><div className="footer-bottom"><span>© {new Date().getFullYear()} — Démonstration indépendante, non officielle.</span><span>Projet de présentation · Les informations sont à confirmer.</span></div></footer>;
}
