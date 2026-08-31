import tailwindcss from "@tailwindcss/vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import viteReact from "@vitejs/plugin-react";
import { nitro } from "nitro/vite";
import { defineConfig, loadEnv } from "vite";
import tsConfigPaths from "vite-tsconfig-paths";

const localEnv = loadEnv(process.env.NODE_ENV ?? "development", process.cwd(), "");
for (const key of Object.keys(localEnv)) {
  if (process.env[key] === undefined) process.env[key] = localEnv[key];
}

export default defineConfig({
  plugins: [
    tailwindcss(),
    tsConfigPaths({ projects: ["./tsconfig.json"] }),
    tanstackStart({
      server: { entry: "server" },
    }),
    nitro(),
    viteReact(),
  ],
  ssr: {
    noExternal: ["@vercel/analytics"],
  },
});
