import type { Metadata } from "next";
import { MapPin, Phone, ArrowUpRight } from "lucide-react";
import { PageIntro } from "@/components/PageIntro";
import { restaurant } from "@/data/restaurant";

export const metadata: Metadata = { title: "Contact et accès" };

export default function Contact() {
  return (
    <div className="inner-page">
      <PageIntro
        kicker="VENIR NOUS VOIR"
        title="Contact & accès"
        description="Retrouvez les coordonnées publiques et préparez votre venue au 25 rue Cazault, à Alençon."
      />
      <section className="contact-grid">
        <div className="contact-details">
          <div>
            <MapPin aria-hidden="true" />
            <p className="eyebrow">ADRESSE</p>
            <h3>{restaurant.address}</h3>
            <a className="under-link" href={restaurant.directionsUrl} target="_blank" rel="noreferrer">
              Obtenir l’itinéraire <ArrowUpRight size={16} />
            </a>
          </div>
          <div>
            <Phone aria-hidden="true" />
            <p className="eyebrow">TÉLÉPHONE</p>
            <h3><a href={`tel:${restaurant.phoneLink}`}>{restaurant.phone}</a></h3>
            <p className="muted">Coordonnée publique à confirmer directement auprès de l’établissement.</p>
          </div>
          <div>
            <p className="eyebrow">HORAIRES</p>
            <h3>Se renseigner avant de venir</h3>
            <p className="muted">
              Les horaires d’ouverture n’ont pas été confirmés par le restaurant.
              Appelez l’établissement pour connaître ses disponibilités.
            </p>
          </div>
        </div>
        <div className="map-frame">
          <iframe
            title="Carte — secteur de la rue Cazault à Alençon"
            src="https://www.google.com/maps?q=25%20rue%20Cazault%2C%2061000%20Alen%C3%A7on&output=embed"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
          <a href={restaurant.mapUrl} target="_blank" rel="noreferrer">
            Ouvrir la carte <ArrowUpRight size={14} />
          </a>
        </div>
      </section>
    </div>
  );
}
