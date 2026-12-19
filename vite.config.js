import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// "base" must match your GitHub repo name so the site works on GitHub Pages.
// Repo is sindhura-04/Portfolio  ->  base: "/Portfolio/"
export default defineConfig({ plugins: [react()], base: "/Portfolio/" });
