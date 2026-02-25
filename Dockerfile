# ÉTAPE 1 : Construction (Node.js)
FROM node:22.13.0-alpine as build
WORKDIR /usr/src/app

# Installation des dépendances
COPY package*.json ./
RUN npm ci

# Copie du code et build
COPY . .
RUN npm run build -- --configuration=production

# ... (étapes précédentes identiques)

# ÉTAPE 2 : Serveur de rendu (Nginx)
FROM nginx:alpine
# Mise à jour du chemin avec la casse exacte
COPY --from=build /usr/src/app/dist/TLS-custom/browser /usr/share/nginx/html

# Copie de la config Nginx
COPY nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]