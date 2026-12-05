# Simple dev/test container for the Astro template.
# Intended for local Docker/Docker Compose usage (not an optimized production image).

FROM node:20-alpine

WORKDIR /app

# Install dependencies first for better layer caching.
COPY package.json package-lock.json* ./
RUN npm install

# Copy the rest of the project (source is also mounted by docker-compose for live edits).
COPY . .

EXPOSE 4321

# Bind to all interfaces so the dev server is reachable from the host.
CMD ["npm", "run", "dev", "--", "--host", "0.0.0.0", "--port", "4321"]
