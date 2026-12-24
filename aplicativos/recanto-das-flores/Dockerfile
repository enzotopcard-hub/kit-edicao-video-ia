FROM python:3.13-alpine AS tela
WORKDIR /app
COPY assets assets
COPY iphone iphone
RUN python iphone/montar.py
FROM node:22-alpine
WORKDIR /app
COPY servidor/package.json servidor/package-lock.json ./
RUN npm ci --omit=dev --no-audit --no-fund
COPY servidor/servidor.js ./
COPY --from=tela /app/saida-iphone publico
COPY servidor/android.html assets/inicio.json publico/
COPY recanto-das-flores.apk publico/recanto.apk
USER node
EXPOSE 3000
CMD ["node","servidor.js"]
