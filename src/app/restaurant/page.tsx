import type { Metadata } from "next";
import Image from "next/image";
import { PageIntro } from "@/components/PageIntro";
import { images } from "@/data/restaurant";
export const metadata: Metadata = { title: "Le restaurant" };
export default function Restaurant() {
  return <div className="inner-page"><PageIntro kicker="L’ADRESSE" title="Le restaurant" description="Une adresse rue Cazault, à Alençon. Cette page présente une première proposition éditoriale, à compléter avec l’histoire et les photographies officielles de l’établissement."/><section className="story-grid"><div><p className="eyebrow">LES 4 SENS</p><h2>Un lieu à<br/><em>rencontrer.</em></h2><p>Les informations détaillées sur l’histoire, l’équipe, l’ambiance et le concept du restaurant restent à recueillir. Le contenu définitif sera rédigé à partir des éléments communiqués et validés par l’établissement.</p><p className="notice">Texte de présentation provisoire.</p></div><div className="story-photo"><Image src={images.room} alt="Salle de restaurant illustrative — photographie non contractuelle" fill sizes="(max-width: 800px) 100vw, 50vw"/></div></section><section className="wide-photo"><Image src={images.table} alt="Table dressée — photographie illustrative de démonstration" fill sizes="100vw"/></section><p className="image-disclaimer">Photographies d’ambiance utilisées à titre illustratif. Elles ne représentent pas nécessairement le restaurant Les 4 sens.</p></div>;
}
