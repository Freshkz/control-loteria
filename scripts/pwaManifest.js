// Plugin de Vite: genera manifest.webmanifest + íconos para "Agregar a pantalla de inicio".
// Los íconos se leen del Fresh Design System (no se copian al repo).
import fs from "node:fs";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const ICON_SIZES = [256, 512];

export function pwaManifest({ name, shortName, color }) {
  const files = {};
  for (const size of ICON_SIZES) {
    files[`icon-${size}.png`] = fs.readFileSync(require.resolve(`@fresh/ui/assets/mascot/face_${size}.png`));
  }
  files["manifest.webmanifest"] = JSON.stringify({
    name,
    short_name: shortName,
    start_url: "./",
    scope: "./",
    display: "standalone",
    background_color: color,
    theme_color: color,
    lang: "es",
    icons: ICON_SIZES.map((size) => ({ src: `icon-${size}.png`, sizes: `${size}x${size}`, type: "image/png" })),
  });

  return {
    name: "pwa-manifest",
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        const file = files[req.url?.replace(/^\//, "").split("?")[0]];
        if (!file) return next();
        res.setHeader("Content-Type", typeof file === "string" ? "application/manifest+json" : "image/png");
        res.end(file);
      });
    },
    generateBundle() {
      for (const [fileName, source] of Object.entries(files)) this.emitFile({ type: "asset", fileName, source });
    },
  };
}
