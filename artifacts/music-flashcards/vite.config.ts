import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import path from "path";
import runtimeErrorOverlay from "@replit/vite-plugin-runtime-error-modal";
import compression from "compression";
import type { IncomingMessage, ServerResponse } from "http";

const rawPort = process.env.PORT;

if (!rawPort) {
  throw new Error(
    "PORT environment variable is required but was not provided.",
  );
}

const port = Number(rawPort);

if (Number.isNaN(port) || port <= 0) {
  throw new Error(`Invalid PORT value: "${rawPort}"`);
}

const basePath = process.env.BASE_PATH;

if (!basePath) {
  throw new Error(
    "BASE_PATH environment variable is required but was not provided.",
  );
}

function wwwRedirectMiddleware(
  req: IncomingMessage,
  res: ServerResponse,
  next: () => void,
) {
  const host = req.headers.host ?? "";
  if (host.startsWith("www.")) {
    const proto =
      (req.headers["x-forwarded-proto"] as string | undefined) || "https";
    res.writeHead(301, { Location: `${proto}://${host.slice(4)}${req.url}` });
    res.end();
    return;
  }
  next();
}

const seoMiddlewarePlugin: Plugin = {
  name: "seo-middleware",
  configureServer(server) {
    server.middlewares.use(wwwRedirectMiddleware);
  },
  configurePreviewServer(server) {
    server.middlewares.use(compression() as Parameters<typeof server.middlewares.use>[0]);
    server.middlewares.use(wwwRedirectMiddleware);
  },
};

export default defineConfig({
  base: basePath,
  plugins: [
    react(),
    tailwindcss(),
    runtimeErrorOverlay(),
    seoMiddlewarePlugin,
    ...(process.env.NODE_ENV !== "production" &&
    process.env.REPL_ID !== undefined
      ? [
          await import("@replit/vite-plugin-cartographer").then((m) =>
            m.cartographer({
              root: path.resolve(import.meta.dirname, ".."),
            }),
          ),
          await import("@replit/vite-plugin-dev-banner").then((m) =>
            m.devBanner(),
          ),
        ]
      : []),
  ],
  resolve: {
    alias: {
      "@": path.resolve(import.meta.dirname, "src"),
      "@assets": path.resolve(import.meta.dirname, "..", "..", "attached_assets"),
    },
    dedupe: ["react", "react-dom"],
  },
  root: path.resolve(import.meta.dirname),
  build: {
    outDir: path.resolve(import.meta.dirname, "dist/public"),
    emptyOutDir: true,
  },
  server: {
    port,
    host: "0.0.0.0",
    allowedHosts: true,
    fs: {
      strict: true,
      deny: ["**/.*"],
    },
  },
  preview: {
    port,
    host: "0.0.0.0",
    allowedHosts: true,
  },
});
