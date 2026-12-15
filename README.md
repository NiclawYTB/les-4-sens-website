# Les 4 sens — démonstration de site web

Site vitrine de démonstration non officiel pour le restaurant Les 4 sens, situé au 25 rue Cazault, 61000 Alençon.

> **Important :** cette proposition est indépendante. Le restaurant n'a pas nécessairement commandé, validé ou autorisé ce site. Ne pas le présenter comme son site officiel et ne pas le mettre en production sous son identité sans accord écrit.

## Stack technique

- Next.js App Router
- React 19 + TypeScript
- Tailwind CSS v4
- Lucide React
- ESLint

## Prérequis

- Node.js 22 (ou version LTS compatible)
- npm

## Installation

```bash
npm install
npm run dev
```

Ouvrir [http://localhost:3000](http://localhost:3000).

## Contrôles qualité

```bash
npm run typecheck
npm run lint
npm run build
```

Une GitHub Actions workflow exécute automatiquement ces contrôles lors des pushes et pull requests vers `main`.

## Pages

- `/` : accueil et présentation
- `/carte` : emplacement réservé à la carte officielle
- `/restaurant` : présentation provisoire
- `/contact` : coordonnées et accès
- `/reservation` : formulaire de préparation d'e-mail, sans confirmation ni stockage

## Données et médias

- Les coordonnées affichées proviennent de sources publiques et doivent être confirmées directement auprès de l'établissement.
- Les horaires et les plats ne sont pas inventés : les horaires restent à confirmer et la carte officielle n'est pas encore intégrée.
- Les images distantes Unsplash sont des visuels d'ambiance de démonstration. Elles ne représentent pas nécessairement le restaurant. Vérifier les droits et remplacer par des photos autorisées avant toute utilisation commerciale.
- Le formulaire de réservation ouvre le logiciel de messagerie de l'utilisateur. Il ne transmet rien au serveur, ne stocke aucune donnée et ne confirme jamais une réservation. L'adresse e-mail destinataire doit être vérifiée avant activation.

## Avant toute mise en ligne officielle

1. Obtenir l'accord écrit du restaurant pour utiliser son nom, son identité et ses contenus.
2. Confirmer l'adresse, le téléphone, l'e-mail et les horaires.
3. Récupérer la carte et les tarifs à jour.
4. Utiliser uniquement des photos et logos autorisés.
5. Valider le texte, les liens et le parcours de réservation avec le restaurant.
6. Ajouter les mentions légales et la politique de confidentialité adaptées au mode d'exploitation réel.
7. Réactiver l'indexation SEO uniquement après validation et autorisation.

Par défaut, les métadonnées demandent aux moteurs de recherche de ne pas indexer cette démonstration.
