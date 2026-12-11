FROM node:24-alpine

WORKDIR /app

COPY package.json package-lock.json ./
RUN npm ci

COPY . .

# NEXT_PUBLIC_* e resolvido em tempo de build pelo Next.js. O valor padrao
# atende o navegador em localhost; em outros ambientes, passe --build-arg.
ARG NEXT_PUBLIC_API_URL=http://localhost:8080
ENV NEXT_PUBLIC_API_URL=$NEXT_PUBLIC_API_URL
RUN npm run build

# O processo roda sem privilegios de root.
RUN addgroup -S app && adduser -S app -G app && chown -R app:app /app
USER app

EXPOSE 3000
ENV PORT=3000
CMD ["npm", "start"]
