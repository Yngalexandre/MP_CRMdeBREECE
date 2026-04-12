# Utilisation d'une image Node.js version durable
FROM node:18-alpine

# Dossier de travail dans le conteneur
WORKDIR /app

# Copie des fichiers de dépendances
COPY package*.json ./

# Installation des dépendances (sans les outils de dev si possible)
RUN npm install --production

# Copie du reste du code source (sauf ce qui est dans .dockerignore)
COPY . .

# Exposition du port (celui défini dans ton .env, souvent 5000)
EXPOSE 5000

# Commande pour lancer le serveur
CMD ["node", "server.js"]
