import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

const githubPagesBase = "/tes-bahan-blesscomn-versi-web/";

export default defineConfig({
  base: process.env.GITHUB_ACTIONS ? githubPagesBase : "/",
  plugins: [react()],
});
