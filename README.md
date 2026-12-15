# Les 4 sens — démonstration de site web

Site vitrine de démonstration non officiel pour le restaurant Les 4 sens, 25 rue Cazault, 61000 Alençon.

> Ce projet est une proposition commerciale indépendante. Il ne constitue pas un site commandé, validé ou exploité par le restaurant.

## Stack
- Next.js App Router
- React + TypeScript
- Tailwind CSS v4
- Lucide React
- ESLint

## Installation

```bash
npm install
npm run dev
```

Ouvrir http://localhost:3000.

## Vérifications

```bash
npm run typecheck
npm run lint
npm run build
```

## Recherche et fiabilité du contenu

Le rapport de recherche, les URL sources, le niveau de fiabilité, les contradictions et les éléments à confirmer sont documentés dans [docs/RESEARCH.md](docs/RESEARCH.md).

- Adresse et téléphone : informations publiques recoupées dans des annuaires et guides locaux.
- Horaires : repris à titre indicatif de plusieurs annuaires ; ils doivent être confirmés directement.
- Cuisine : française et européenne selon la fiche Tripadvisor attribuée à l'établissement.
- Carte : aucun plat ni tarif n'est présenté comme actuel ; les cartes tierces trouvées ne sont pas suffisamment fiables pour publication.
- Réservation : formulaire de demande non connecté. Il prépare un e-mail et ne confirme jamais une réservation.
- Photographies : visuels d'ambiance utilisés à titre illustratif, non présentés comme des photos de l'établissement.

## Statut SEO et mise en production

Le site conserve volontairement `noindex` tant que cette démonstration indépendante n'a pas été validée par l'établissement. Aucun sitemap public ni données structurées Restaurant ne sont générés à ce stade : le domaine définitif, les informations commerciales et l'autorisation du restaurant restent à confirmer.

## Avant mise en production

Obtenir l'accord écrit de l'établissement, ses photos autorisées, sa carte et ses tarifs actuels, ses horaires confirmés, ses conditions de réservation, ainsi que ses liens officiels. Remplacer les photos d'ambiance et vérifier les droits de chaque média.
