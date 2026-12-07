# Sport Club Manager

Application web de communication et de gestion pour un club sportif : actualités, comptes utilisateurs et rôles. Projet full-stack réalisé en binôme pendant ma formation de développeuse web, avec les méthodes d'une équipe en entreprise (wireframes et modèle Merise, tickets, une branche par ticket, merge requests relues).

Le projet est en cours de développement. L'authentification est la partie la plus avancée : inscription, connexion, sessions avec access token et refresh token, renouvellement automatique côté front.

## Organisation du dépôt

| Dossier | Contenu | Technologies principales |
| --- | --- | --- |
| [`front/`](front/) | Interface web | React 19, TypeScript, Vite, React Router, TanStack Query, React Hook Form + Zod, Zustand, Tailwind CSS + daisyUI, Cypress |
| [`back/`](back/) | API REST | NestJS 11, TypeScript, Prisma 7, MySQL 8 (Docker), JWT, Argon2 |

Chaque dossier a son propre README avec l'installation, les variables d'environnement et les choix techniques.

## Origine du code

Le développement se fait sur le GitLab de la formation, dans deux dépôts séparés (front et back). Ce dépôt GitHub en est une copie publiée régulièrement depuis la branche `develop` : l'historique détaillé des commits et des merge requests est resté sur le GitLab.

## Équipe

Projet réalisé en binôme par **Elo** et **Thierry**.
