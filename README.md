# 🦈 BREECE SHARK - CRM Collaboratif

Bienvenue dans le **Breece Shark CRM**, un outil de gestion de contacts puissant, collaboratif et prêt pour le déploiement moderne. Ce projet a été conçu pour permettre à une équipe de partager une base de données de contacts unique, tout en sécurisant l'accès via Google Auth et une authentification classique.

## 🚀 Fonctionnalités Clés
- **🤝 Mode Collaboratif** : Tous les utilisateurs connectés partagent la même liste de contacts.
- **🔐 Double Authentification** : Connexion classique (Email/MDP) ou connexion ultra-rapide avec **Google Auth**.
- **📊 Statistiques Intégrées** : Visualisation dynamique de la base de contacts (KPIs, graphiques Recharts).
- **🐳 Dockerisé** : Launch pack complet pour un déploiement local identique sur n'importe quel OS.
- **☁️ Cloud Ready** : Configuré pour un déploiement continu sur **Vercel**.

---

## 🛠️ Installation & Lancement Local (Docker)

Le projet est entièrement conteneurisé. Pour le lancer sur votre machine :

1. **Pré-requis** : Avoir [Docker Desktop](https://www.docker.com/products/docker-desktop/) lancé.
2. **Lancement** :
   ```bash
   docker compose up --build
   ```
3. **Accès** : 
   - Frontend : [http://localhost:3000](http://localhost:3000)
   - Backend : [http://localhost:5000](http://localhost:5000)

---

## 🌐 Déploiement Cloud (Vercel)

L'application est déployée en direct.
👉 **Lien du site** : [A REMPLIR PAR L'UTILISATEUR]

---

## ⚙️ Configuration (Variables d'environnement)

Pour que l'application fonctionne, les variables suivantes doivent être configurées (dans le fichier `.env` ou sur le dashboard Vercel) :

- `DB_user_mdp` : URL de connexion MongoDB Atlas.
- `TOKEN_SECRET` : Phrase secrète pour les tokens JWT.
- `GOOGLE_CLIENT_ID` : Identifiant client OAuth 2.0 de Google.
- `REACT_APP_API_URL` : URL de l'API (ex: `http://localhost:5000/` en local ou `/` en production).

---

## 👨‍💻 Technologies utilisées
- **Frontend** : ReactJS, Recharts, SCSS.
- **Backend** : NodeJS, ExpressJS.
- **Base de données** : MongoDB Atlas.
- **Infrastructure** : Docker, Docker Compose, Vercel.

---
*Réalisé dans le cadre du projet MP_CRMdeBREECE.*
