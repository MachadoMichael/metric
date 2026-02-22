FROM python:3.12-slim

RUN apt-get update \
    && apt-get install -y --no-install-recommends zsh curl \
    && rm -rf /var/lib/apt/lists/*

WORKDIR /app

COPY server/requirements.txt /app/server/requirements.txt
RUN python3 -m venv /app/server/.venv \
    && /app/server/.venv/bin/pip install --upgrade pip \
    && /app/server/.venv/bin/pip install --no-cache-dir -r /app/server/requirements.txt

COPY scripts /app/scripts
COPY server /app/server

EXPOSE 5555

CMD ["/bin/zsh", "/app/scripts/run_backend.sh"]
