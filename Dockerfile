FROM node:22-bookworm-slim

RUN apt-get update && \
    apt-get install -y --no-install-recommends ffmpeg imagemagick webp python3 make g++ && \
    rm -rf /var/lib/apt/lists/*

WORKDIR /app
COPY package.json ./
RUN npm install --omit=dev && npm install -g pm2
COPY . .
RUN npm run check
EXPOSE 8000
CMD ["npm", "start"]
