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

## Contenu et vérification
- Adresse et téléphone : informations publiques recoupées dans des annuaires et pages publiques.
- Horaires : repris à titre provisoire d'annuaires publics ; à confirmer directement avant mise en ligne.
- Carte : aucun plat ni tarif n'est inventé. La page carte indique explicitement que la carte officielle reste à obtenir.
- Réservation : formulaire de demande non connecté. Il ouvre le logiciel de messagerie de l'utilisateur et ne confirme jamais une réservation.
- Photographies : visuels distants Unsplash utilisés comme images d'ambiance de démonstration, non présentés comme des photos de l'établissement.

## Avant mise en production
Obtenir l'accord écrit de l'établissement, ses photos autorisées, sa carte et ses tarifs actuels, ses horaires confirmés, ses conditions de réservation, ainsi que ses liens officiels. Remplacer les photos d'ambiance et vérifier les droits de chaque média.
