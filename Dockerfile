FROM node:22-alpine AS builder

WORKDIR /app

COPY package.json package-lock.json ./
RUN npm install --no-audit --no-fund

COPY . .

ARG VITE_APP_NAME
ARG VITE_WHATSAPP_NUMBER
ARG VITE_GITHUB_URL
ARG VITE_LINKEDIN_URL
ARG VITE_API_URL
ARG VITE_FORM_ENDPOINT

ENV VITE_APP_NAME=$VITE_APP_NAME
ENV VITE_WHATSAPP_NUMBER=$VITE_WHATSAPP_NUMBER
ENV VITE_GITHUB_URL=$VITE_GITHUB_URL
ENV VITE_LINKEDIN_URL=$VITE_LINKEDIN_URL
ENV VITE_API_URL=$VITE_API_URL
ENV VITE_FORM_ENDPOINT=$VITE_FORM_ENDPOINT

RUN npm run build

FROM nginx:1.27-alpine AS runner

RUN rm /etc/nginx/conf.d/default.conf
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=builder /app/dist /usr/share/nginx/html

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]