FROM node:22-alpine
WORKDIR /usr/src/app
ENV NODE_ENV=production

# Install dependencies first so Docker can cache them
COPY package*.json ./
RUN npm ci --omit=dev

# Copy the rest of the code
COPY . .

USER node
EXPOSE 5000
CMD ["node", "server.js"]