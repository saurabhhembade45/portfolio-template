import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwind from "@tailwindcss/vite";
export default defineConfig({
  base: process.env.BASE_PATH || "/",
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          motion: ["motion/react"],
          scroll: ["gsap", "gsap/ScrollTrigger", "lenis"],
        },
      },
    },
  },
  plugins: [react(), tailwind()],
});
