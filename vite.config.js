import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

export default defineConfig({
  // Rutas relativas: funciona en https://<usuario>.github.io/control-loteria/ y en local.
  base: "./",
  plugins: [react()],
});
