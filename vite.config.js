import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// https://vite.dev/config/
export default defineConfig({
  base: "/portfolio-v1/", // <-- replace 'my-portfolio' with your repo name (omit if using username.github.io root)
  plugins: [react(), tailwindcss()],
});
