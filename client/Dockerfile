# Étape 1 : Build de l'application React
FROM node:18-alpine as build

WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .

# Définition de l'URL de l'API pour le build (Vercel ou Docker)
ARG REACT_APP_API_URL
ENV REACT_APP_API_URL=$REACT_APP_API_URL

RUN npm run build

# Étape 2 : Utilisation d'un serveur ultra-léger (Nginx) pour servir le front
FROM nginx:stable-alpine

# Copie du build React vers le dossier Nginx
COPY --from=build /app/build /usr/share/nginx/html

# Ajout d'une config Nginx pour gérer les routes du catalogue de React (Single Page App)
RUN echo "server { listen 80; location / { root /usr/share/nginx/html; index index.html index.htm; try_files \$uri \$uri/ /index.html; } }" > /etc/nginx/conf.d/default.conf

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
