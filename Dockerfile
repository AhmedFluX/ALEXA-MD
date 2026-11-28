
FROM node:20

# 𝐀𝐋𝐄𝐗𝐀-𝐌𝐃 - Install required packages
RUN apt-get update && \
    apt-get install -y ffmpeg imagemagick webp && \
    rm -rf /var/lib/apt/lists/*

# Set working directory
WORKDIR /app

# Copy package.json and install dependencies
COPY package.json ./
RUN npm install && npm install -g pm2 qrcode-terminal

# Copy rest of the ALEXA-MD source code
COPY . .

# Expose application port
EXPOSE 5000

# Start ALEXA-MD
CMD ["npm", "start"]
 
