import { freshUi } from "@fresh/ui/vite";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import { pwaManifest } from "./scripts/pwaManifest.js";

export default defineConfig({
  // Rutas relativas: permite publicar dist/ en cualquier subcarpeta (ej. GitHub Pages).
  base: "./",
  // freshUi(): sirve los sprites de Freshito en desarrollo (la ruta del design system tiene espacios).
  plugins: [
    react(),
    tailwindcss(),
    freshUi(),
    pwaManifest({ name: "Control Lotería", shortName: "Lotería", color: "#07060B" }),
  ],
  // Obligatorio: @fresh/ui se enlaza desde otra carpeta y sin esto React se empaqueta dos veces.
  resolve: { dedupe: ["react", "react-dom"] },
});
