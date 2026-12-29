FROM node:22-alpine
WORKDIR /app
COPY package.json ./
RUN npm install --omit=dev
COPY servidor.mjs ./
ENV PORT=8787 DADES=/tmp/ranking.json
EXPOSE 8787
USER node
CMD ["node", "servidor.mjs"]
