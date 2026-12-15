"use client";

import { useState } from "react";
import { PageIntro } from "@/components/PageIntro";
import { restaurant } from "@/data/restaurant";

function getLocalDate() {
  const now = new Date();
  const local = new Date(now.getTime() - now.getTimezoneOffset() * 60_000);
  return local.toISOString().slice(0, 10);
}

export default function Reservation() {
  const [status, setStatus] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("12:00");
  const [guests, setGuests] = useState("2");
  const [message, setMessage] = useState("");

  function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!name.trim() || !email.trim() || !date) {
      setStatus("Merci de renseigner votre nom, votre e-mail et la date souhaitée.");
      return;
    }

    const subject = encodeURIComponent("Demande de réservation — Les 4 sens");
    const body = encodeURIComponent(
      `Nom : ${name}\nE-mail : ${email}\nDate souhaitée : ${date}\nHeure souhaitée : ${time}\nNombre de personnes : ${guests}\nPrécisions : ${message || "Aucune"}`,
    );
    window.location.href = `mailto:${restaurant.email}?subject=${subject}&body=${body}`;
    setStatus(
      "Votre application de messagerie devrait s’ouvrir avec votre demande préremplie. La réservation n’est pas confirmée : attendez une réponse du restaurant.",
    );
  }

  return (
    <div className="inner-page">
      <PageIntro
        kicker="À BIENTÔT ?"
        title="Demander une table"
        description="Transmettez vos souhaits au restaurant. Cette démonstration ne dispose pas d’un système de réservation connecté."
      />
      <section className="booking-layout">
        <form className="booking-form" onSubmit={submit}>
          <div className="form-row">
            <label>
              Nom et prénom
              <input value={name} onChange={(event) => setName(event.target.value)} required autoComplete="name" placeholder="Votre nom" />
            </label>
            <label>
              E-mail
              <input type="email" value={email} onChange={(event) => setEmail(event.target.value)} required autoComplete="email" placeholder="vous@exemple.fr" />
            </label>
          </div>
          <div className="form-row">
            <label>
              Date souhaitée
              <input type="date" value={date} onChange={(event) => setDate(event.target.value)} required min={getLocalDate()} />
            </label>
            <label>
              Heure souhaitée
              <select value={time} onChange={(event) => setTime(event.target.value)}>
                <option value="12:00">12:00</option>
                <option value="12:30">12:30</option>
                <option value="19:00">19:00</option>
                <option value="19:30">19:30</option>
                <option value="20:00">20:00</option>
                <option value="20:30">20:30</option>
              </select>
            </label>
          </div>
          <label>
            Nombre de personnes
            <select value={guests} onChange={(event) => setGuests(event.target.value)}>
              {Array.from({ length: 12 }, (_, index) => (
                <option key={index + 1} value={String(index + 1)}>
                  {index + 1} personne{index ? "s" : ""}
                </option>
              ))}
            </select>
          </label>
          <label>
            Précisions (facultatif)
            <textarea rows={4} value={message} onChange={(event) => setMessage(event.target.value)} placeholder="Une demande particulière…" />
          </label>
          <button className="button button-dark" type="submit">Préparer ma demande ↗</button>
          {status && <p className="form-status" role="status">{status}</p>}
          <p className="muted">
            Aucune donnée n’est enregistrée sur ce site. L’ouverture de votre
            messagerie dépend de votre appareil. Vérifiez l’adresse destinataire
            avant l’envoi.
          </p>
        </form>
        <aside className="booking-aside">
          <p className="eyebrow">À SAVOIR</p>
          <h2>Une demande,<br /><em>pas une confirmation.</em></h2>
          <p>
            Le formulaire prépare un e-mail à destination d’une adresse publique
            relevée dans un annuaire, qui reste à confirmer. Seul un retour du
            restaurant pourra confirmer votre réservation.
          </p>
          <a href={`tel:${restaurant.phoneLink}`} className="under-link">Appeler le restaurant ↗</a>
        </aside>
      </section>
    </div>
  );
}
