import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowUpRight, MapPin, Phone, Clock3 } from "lucide-react";
import { images, restaurant } from "@/data/restaurant";

export default function Home() {
  return (
    <>
      <section className="hero">
        <Image
          src={images.hero}
          alt="Ambiance de restaurant — photographie illustrative de démonstration"
          fill
          priority
          sizes="100vw"
          className="hero-image"
        />
        <div className="hero-shade" />
        <div className="hero-content">
          <p className="eyebrow light">RESTAURANT · ALENÇON</p>
          <h1>Le plaisir<br /><em>des sens.</em></h1>
          <p className="hero-copy">Une adresse à découvrir au cœur d’Alençon.</p>
          <div className="hero-actions">
            <Link href="/reservation" className="button button-light">
              Demander une réservation <ArrowUpRight size={17} />
            </Link>
            <Link href="/restaurant" className="text-link light-link">
              Découvrir le lieu <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </div>
        <div className="hero-bottom">
          <span>25 RUE CAZAULT · ALENÇON</span>
          <span>UNE TABLE À PARTAGER <ArrowDown size={14} /></span>
        </div>
      </section>

      <section className="intro-section section-wrap">
        <div className="section-label"><span>01</span><span>BIENVENUE</span></div>
        <div className="intro-grid">
          <p className="eyebrow">LES 4 SENS · ALENÇON</p>
          <div>
            <h2>Un moment<br /><em>à savourer.</em></h2>
            <p className="lead">
              Installé rue Cazault, Les 4 sens vous accueille à Alençon.
              Cette démonstration met en scène une expérience simple :
              trouver l’adresse, découvrir l’établissement et préparer sa venue.
            </p>
            <Link className="under-link" href="/restaurant">
              Le restaurant en détail <ArrowUpRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      <section className="feature-section">
        <div className="feature-image">
          <Image
            src={images.dish}
            alt="Assiette culinaire illustrative, photo de démonstration"
            fill
            sizes="(max-width: 800px) 100vw, 50vw"
          />
        </div>
        <div className="feature-copy">
          <p className="eyebrow">LA CARTE</p>
          <h2>La cuisine<br /><em>au fil des envies.</em></h2>
          <p>
            La carte et les tarifs officiels ne sont pas encore disponibles
            pour cette démonstration. Ils seront intégrés dès réception des
            informations validées par le restaurant.
          </p>
          <Link href="/carte" className="button button-dark">
            Voir la carte <ArrowUpRight size={16} />
          </Link>
        </div>
      </section>

      <section className="visit-section section-wrap">
        <div className="section-label"><span>02</span><span>PRÉPARER SA VISITE</span></div>
        <div className="visit-grid">
          <div>
            <p className="eyebrow">NOUS TROUVER</p>
            <h2>À bientôt<br /><em>à Alençon.</em></h2>
            <p className="lead small-lead">{restaurant.address}</p>
            <Link className="under-link" href="/contact">
              Toutes les informations pratiques <ArrowUpRight size={16} />
            </Link>
          </div>
          <div className="info-list">
            <div>
              <MapPin aria-hidden="true" />
              <div><b>Adresse</b><span>{restaurant.address}</span></div>
            </div>
            <div>
              <Phone aria-hidden="true" />
              <div><b>Téléphone</b><a href={`tel:${restaurant.phoneLink}`}>{restaurant.phone}</a></div>
            </div>
            <div>
              <Clock3 aria-hidden="true" />
              <div>
                <b>Horaires</b>
                <span>À confirmer directement auprès du restaurant.</span>
                <small>Les horaires ne sont pas publiés dans cette démonstration.</small>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="closing-cta">
        <p className="eyebrow light">LES 4 SENS · ALENÇON</p>
        <h2>Votre prochaine<br /><em>escapade gourmande.</em></h2>
        <Link href="/reservation" className="button button-light">
          Faire une demande <ArrowUpRight size={16} />
        </Link>
      </section>
    </>
  );
}
