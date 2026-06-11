FROM oven/bun:1-slim
WORKDIR /app

COPY upstream-project/ .
RUN bun add @routstr/sdk@0.3.10 && bun install && bun run build && bun install -g . && bun install -g @routstr/cocod

ENV ROUTSTRD_DIR=/data
ENV COCOD_DIR=/data/.cocod

EXPOSE 8008
CMD ["bun", "dist/daemon/index.js"]
