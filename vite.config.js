// vite.config.js
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { VitePWA } from "vite-plugin-pwa";

export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: "autoUpdate",
      manifest: {
        name: "React CRUD PWA",
        short_name: "CRUD PWA",
        start_url: "/",
        display: "standalone",
        background_color: "#ffffff",
        theme_color: "#1976d2",
        icons: [
          {
            src: "/pwa-192.png",
            sizes: "192x192",
            type: "image/png",
          },
          {
            src: "/pwa-512.png",
            sizes: "512x512",
            type: "image/png",
          },
        ],
      },
    }),
  ],

  // ✅ dev server (npm run dev)
  server: {
    allowedHosts: "all",
  },

  // ✅ preview server (vite preview),
  // npm run build
  // vite preview --host
  // ngrok http 4173 --host-header=rewrite
  preview: {
    allowedHosts: "all",
  },

  // vercel
  // vercel --prod
});
