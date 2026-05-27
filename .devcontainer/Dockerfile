FROM node:24-bookworm-slim

RUN apt-get update && apt-get install -y --no-install-recommends \
    ca-certificates \
    procps \
    curl \
    git \
    less \
    vim \
    && rm -rf /var/lib/apt/lists/*

# Create a non-root user
RUN useradd -m dev \
    && mkdir -p /home/dev/app \
    && chown -R dev:dev /home/dev

# Set working directory
WORKDIR /home/dev/app

RUN npm config set update-notifier false \
    && npm config set fund false

# Switch to non-root user
USER dev