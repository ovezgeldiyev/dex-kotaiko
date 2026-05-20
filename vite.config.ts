import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";

export default defineConfig(({ mode }) => ({
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  plugins: [react()],
  base: mode === "production" ? "./" : "/", // Adjust base for production and development
  build: {
    outDir: 'dist/', // Ensure the build output goes to 'dist'
  },
}));