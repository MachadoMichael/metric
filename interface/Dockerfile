FROM node:18-bullseye

RUN apt-get update \
    && apt-get install -y --no-install-recommends zsh \
    && rm -rf /var/lib/apt/lists/*

WORKDIR /app/interface

COPY interface/package*.json ./
RUN npm install

COPY scripts /app/scripts
COPY interface /app/interface

EXPOSE 5173

CMD ["/bin/zsh", "/app/scripts/run_frontend.sh"]
