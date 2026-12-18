# CI/CD M1 — Todo API

Première base de travail : API REST Express, tests Jest/Supertest, Dockerfile développement/production et workflow GitHub Actions de test et de construction.

## Installation

Node.js 22 recommandé. Exécuter `npm install` pour installer les dépendances et générer package-lock.json (à committer), puis `npm test` et `npm start`.

Routes : GET /health, GET /tasks, POST /tasks (JSON avec title). Les données sont en mémoire et disparaissent au redémarrage.

## Docker

`docker build --target development -t ci-cd-m1:dev .`

`docker run --rm -p 3000:3000 ci-cd-m1:dev`

## CI

Sur push main ou tag Git : checkout, npm ci, tests, puis construction de l'image adaptée. Le job build dépend de la réussite du job test.

## À faire

- Vérifier les tests et la construction sur GitHub Actions.
- Publier les images dans GHCR (tags dev et versions Git).
- Configurer le webhook Google Chat et les notifications succès/échec avec commit et diagnostic.
- Valider les scénarios positifs et négatifs.
- Bonus Kubernetes.

Cette base n'a pas encore été exécutée dans l'environnement de l'étudiant.
