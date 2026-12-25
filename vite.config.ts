import { cloudflare } from "@cloudflare/vite-plugin";
import tailwindcss from "@tailwindcss/vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import viteReact from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import tsConfigPaths from "vite-tsconfig-paths";

export default defineConfig(({ command }) => ({
  server: { port: 8080 },
  resolve: { dedupe: ["react", "react-dom", "@tanstack/react-query"] },
  plugins: [
    tailwindcss(),
    tsConfigPaths(),
    // Workers bundle is only needed for production builds.
    command === "build" && cloudflare({ viteEnvironment: { name: "ssr" } }),
    // src/server.ts wraps the default entry with the SSR error page.
    tanstackStart({ server: { entry: "server" } }),
    viteReact(),
  ],
}));
