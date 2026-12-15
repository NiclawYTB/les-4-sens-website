import type { Metadata } from "next";
import { PageIntro } from "@/components/PageIntro";
export const metadata: Metadata = { title: "La carte" };
export default function Carte() {
  return <div className="inner-page"><PageIntro kicker="À TABLE" title="La carte" description="Découvrez prochainement la sélection proposée par Les 4 sens."/><section className="menu-placeholder"><span className="menu-number">01 — LA CARTE</span><h2>Le menu officiel<br/><em>reste à découvrir.</em></h2><p>Aucun plat, ingrédient ou tarif n’est inventé dans cette démonstration. La carte sera ajoutée ici après validation par le restaurant.</p><p className="notice">Contenu provisoire — carte et prix à fournir par l’établissement.</p></section></div>;
}
