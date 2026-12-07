# Sport Club Manager : API (back)

API REST du projet **Sport Club Manager**, une application de communication et de gestion pour un club sportif (actualités, comptes utilisateurs, rôles). Le front est dans le dépôt `front` (React + Vite).

Le projet est en cours de développement : pour l'instant, l'authentification (inscription, connexion, refresh, déconnexion) est la partie complète. La gestion des utilisateurs (`/users`) est sécurisée ; le reste de l'application reste à développer.

## Technologies

- NestJS 11, TypeScript
- Prisma 7 avec MySQL 8 (lancé avec Docker), phpMyAdmin pour consulter la base
- JWT (HS256) pour l'authentification, mots de passe hachés avec Argon2
- class-validator pour la validation des données, `@nestjs/throttler` pour la limitation de débit

## Prérequis

- Node.js 22
- Docker (Docker Desktop sous Windows)

## Installation

Depuis le dossier `back` :

1. Installer les dépendances : `npm install`
2. Créer un fichier `.env` à la racine du dossier (voir le tableau ci-dessous).
3. Démarrer la base de données : `docker compose up -d`
4. Créer les tables et générer le client Prisma : `npm run prisma:update`
5. Lancer l'API en mode développement : `npm run start:dev`

L'API répond sur `http://localhost:3000` (ou le port défini par `PORT`). phpMyAdmin est disponible sur `http://localhost:8080`.

Le client Prisma généré n'est pas versionné dans Git : il faut relancer `npm run prisma:update` après un clone et après chaque modification de `prisma/schema.prisma`.

## Variables d'environnement

| Variable                 | Rôle                                                                                                                               | Exemple                                             |
| ------------------------ | ---------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------- |
| `DATABASE_URL`           | Chaîne de connexion à la base. L'utilisateur, le mot de passe et le nom de la base (`scm`) sont définis dans `docker-compose.yml`. | `mysql://utilisateur:motdepasse@localhost:3306/scm` |
| `PROD`                   | `true` en production : messages d'erreur neutres, cookie `Secure`, durées de token de production.                                  | `false`                                             |
| `ACCESS_SECRET`          | Clé de signature de l'access token.                                                                                                | chaîne aléatoire longue                             |
| `ACCESS_EXPIRE`          | Durée de vie de l'access token en production.                                                                                      | `5m`                                                |
| `ACCESS_EXPIRE_DEV`      | Durée de vie de l'access token en développement.                                                                                   | `1h`                                                |
| `REFRESH_SECRET`         | Clé de signature du refresh token (différente de la précédente).                                                                   | chaîne aléatoire longue                             |
| `REFRESH_EXPIRE`         | Durée de vie du refresh token.                                                                                                     | `15d`                                               |
| `REFRESH_COOKIE_MAX_AGE` | Durée du cookie du refresh token, **en millisecondes**. Doit correspondre à `REFRESH_EXPIRE`.                                      | `1296000000` (15 jours)                             |
| `FRONTEND_URL`           | Adresse du front, autorisée par CORS.                                                                                              | `http://localhost:5173`                             |
| `PORT`                   | Port de l'API (facultatif).                                                                                                        | `3000`                                              |

Les durées des tokens s'écrivent avec une unité (`10s`, `5m`, `1h`, `15d`), sans calcul. Pour générer une clé secrète :

```
node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"
```

## Authentification

| Route               | Rôle                                               | Réponse                      |
| ------------------- | -------------------------------------------------- | ---------------------------- |
| `POST /auth/signup` | Crée un compte et connecte l'utilisateur.          | 201, `{ user, accessToken }` |
| `POST /auth/signin` | Connecte l'utilisateur.                            | 200, `{ user, accessToken }` |
| `GET /auth/refresh` | Renvoie un nouvel access token à partir du cookie. | 200, `{ accessToken }`       |
| `POST /auth/logout` | Supprime le cookie du refresh token.               | 204                          |

`user` contient uniquement `firstName`, `email` et `role` (`FOLLOWER`, `PLAYER` ou `COACH`).

Codes d'erreur : 400 (données invalides), 401 (identifiants invalides ou token absent ou expiré), 409 (email déjà utilisé), 429 (trop de tentatives).

### Choix de sécurité

- **Deux tokens** : l'access token (court) est envoyé dans l'en-tête `Authorization: Bearer ...`. Le refresh token (long) est dans un cookie `httpOnly`, `SameSite=Strict`, limité au chemin `/auth/refresh`, donc invisible pour le JavaScript du front.
- **Mots de passe** : 8 caractères minimum avec minuscule, majuscule, chiffre et symbole à l'inscription, hachés avec Argon2. À la connexion, seule la présence d'un mot de passe est vérifiée.
- **Même réponse pour un email inconnu et un mauvais mot de passe** (401), pour ne pas révéler quels emails ont un compte.
- **Limitation de débit** : 100 requêtes par minute par adresse IP pour l'ensemble de l'API, 5 par minute sur `signup` et `signin`.
- **Date de naissance** : entre 15 et 120 ans.
- **Erreurs de base de données** : en production, le filtre Prisma ne renvoie qu'un message neutre. Les détails restent dans les logs du serveur.

## Utilisateurs

Toutes les routes `/users` demandent un access token valide.

| Route                  | Accès                                                                                                                  |
| ---------------------- | ---------------------------------------------------------------------------------------------------------------------- |
| `GET /users`           | Liste des utilisateurs.                                                                                                |
| `GET /users/myprofile` | Profil de l'utilisateur connecté.                                                                                      |
| `GET /users/:id`       | Profil d'un utilisateur.                                                                                               |
| `PATCH /users/:id`     | Modifier son propre compte, ou n'importe quel compte pour un coach. Le champ `role` n'est modifiable que par un coach. |
| `DELETE /users/:id`    | Supprimer son propre compte, ou n'importe quel compte pour un coach.                                                   |

- Les réponses ne contiennent jamais `password` ni `refreshToken` (omis au niveau du client Prisma).
- Le mot de passe ne peut pas être modifié par `PATCH /users/:id` : un champ inconnu est refusé (400).
- Un utilisateur connecté qui agit sur le compte d'un autre sans être coach reçoit une 403.

## Scripts

| Commande                                  | Rôle                                                         |
| ----------------------------------------- | ------------------------------------------------------------ |
| `npm run start:dev`                       | Lance l'API avec rechargement automatique.                   |
| `npm run build` puis `npm run start:prod` | Compile puis lance l'API.                                    |
| `npm run lint`                            | Vérifie le code avec ESLint (et corrige ce qui peut l'être). |
| `npm run prisma:update`                   | Applique les migrations et génère le client Prisma.          |
| `npm run test`                            | Lance les tests Jest.                                        |

## Limites connues et évolutions prévues

- Il est pour le moment impossible de révoquer un refreshToken. Reste à implémenter avec une nouvelle table en BDD pour stocker les refreshToken (une ligne par appareil possible) et une vérification à chaque appel au refresh.
- Derrière un reverse proxy (Docker, nginx), il faudra activer `trust proxy` pour que la limitation de débit se base sur la vraie adresse du visiteur.
- Connexion avec Google : étudiée, non implémentée (le problème principal est la date de naissance, que Google ne fournit pas).
