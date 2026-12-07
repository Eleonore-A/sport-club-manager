# Sport Club Manager : front

Interface web du projet **Sport Club Manager**, une application de communication et de gestion pour un club sportif (actualités, comptes utilisateurs, rôles). L'API est dans le dépôt `back` (NestJS + Prisma).

Le projet est en cours de développement : pour l'instant, les pages d'inscription et de connexion sont terminées, avec la gestion de la session (token, renouvellement automatique).

## Technologies

- React 19, TypeScript, Vite
- React Router pour la navigation
- React Hook Form et zod pour les formulaires et leur validation
- TanStack Query pour les appels à l'API, axios pour les requêtes HTTP
- Zustand pour l'état d'authentification
- Tailwind CSS et daisyUI pour le style
- Cypress pour les tests de bout en bout

## Prérequis

- Node.js 22
- Pour utiliser l'application avec de vraies données : l'API du dépôt `back` démarrée (voir son README). Les tests Cypress n'en ont pas besoin.

## Installation

Depuis le dossier `front` :

1. Installer les dépendances : `npm install`
2. Créer un fichier `.env` à la racine du dossier (voir la section suivante).
3. Lancer le serveur de développement : `npm run dev`

L'application est disponible sur `http://localhost:5173`. Cette adresse doit être celle déclarée dans la variable `FRONTEND_URL` du back, sinon le navigateur bloque les requêtes (CORS).

## Variables d'environnement

| Variable       | Rôle                                                | Exemple                 |
| -------------- | --------------------------------------------------- | ----------------------- |
| `VITE_API_URL` | Adresse de l'API (dépôt `back`), sans `/` à la fin. | `http://localhost:3000` |

Toute variable préfixée `VITE_` est incluse dans le code envoyé au navigateur : elle est visible de tous les visiteurs. N'y mets donc jamais de secret, seulement des adresses publiques.

## Scripts

| Commande           | Rôle                                                      |
| ------------------ | --------------------------------------------------------- |
| `npm run dev`      | Lance le serveur de développement.                        |
| `npm run build`    | Vérifie les types et construit la version de production.  |
| `npm run preview`  | Sert la version construite.                               |
| `npm run lint`     | Vérifie le code avec ESLint.                              |
| `npx cypress open` | Ouvre Cypress en mode interactif (le front doit tourner). |
| `npx cypress run`  | Lance tous les tests Cypress sans interface.              |

## Pages

| Adresse           | Page                                            |
| ----------------- | ----------------------------------------------- |
| `/`               | Accueil                                         |
| `/signin`         | Connexion                                       |
| `/signup`         | Inscription                                     |
| `/forgotpassword` | Mot de passe oublié (en cours de développement) |

## Structure du code

```
src/
  api/        appels HTTP à l'API (signup, signin)
  hooks/      hooks React Query (useSignup, useSignin)
  pages/      pages de l'application
  stores/     état global Zustand (utilisateur, access token)
  types/      types TypeScript partagés
  utils/      client axios et messages d'erreur
cypress/
  e2e/        tests de bout en bout (signin, signup)
  support/    fonctions partagées entre les tests
```

## Authentification

- **Formulaires** : la validation (champs obligatoires, email, mot de passe fort, date de naissance entre 15 et 120 ans) est faite avec zod avant l'envoi. Le back refait les mêmes vérifications.
- **Session** : après une inscription ou une connexion réussie, l'utilisateur (prénom, email, rôle) et l'access token sont enregistrés dans le store Zustand, conservé dans le `localStorage` sous la clé `auth-storage`. Le refresh token est dans un cookie `httpOnly` géré par le navigateur : le JavaScript n'y a pas accès.
- **Choix assumé** : l'access token est conservé dans le `localStorage` pour garder l'utilisateur connecté au rechargement de la page. Sa durée de vie est courte, et l'application ne contient pas de données critiques. L'alternative, ne rien persister et appeler le refresh à chaque chargement, est décrite dans `src/stores/auth.store.ts`.
- **Renouvellement automatique** : le client axios (`src/utils/axios-client.ts`) ajoute l'access token à chaque requête. Si l'API répond 401 (token expiré), il demande un nouvel access token au back avec le cookie, puis rejoue la requête. Si le renouvellement échoue, le store est vidé et l'utilisateur est redirigé vers `/signin`. Les routes `auth/` sont exclues de ce mécanisme, pour qu'un mauvais mot de passe ne déclenche pas de renouvellement.
- **Messages d'erreur** : `src/utils/auth-error-message.ts` transforme la réponse de l'API en message lisible (email déjà utilisé, identifiants incorrects, serveur injoignable, trop de tentatives...).

## Tests

Les tests Cypress couvrent les pages de connexion et d'inscription :

- affichage des champs et validation du formulaire (messages d'erreur de chaque champ) ;
- parcours réussi : le corps de la requête envoyée est vérifié, puis le contenu du store ;
- erreurs du serveur : email déjà utilisé, identifiants incorrects, serveur injoignable.

Les appels à l'API sont simulés avec `cy.intercept` : les tests ne dépendent ni du back ni de la base de données.

## Évolutions prévues

- Accueil avec actualités et likes, pages selon le rôle (abonné, joueur, coach).
- Bouton de déconnexion, qui appellera la route `POST /auth/logout` du back puis videra le store.
- Connexion avec Google : étudiée, non implémentée.
