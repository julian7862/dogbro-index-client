# React Frontend Dockerfile
FROM node:18-alpine

WORKDIR /app

# Copy package files
COPY package*.json ./

# Install dependencies
RUN npm install

# Copy source code
COPY public/ ./public/
COPY src/ ./src/

# Copy environment and config files
COPY .env* ./

# Expose port 3000
EXPOSE 3000

# Start development server
CMD ["npm", "start"]
