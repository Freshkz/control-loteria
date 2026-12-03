# Control Lotería

Controla tus cartones de **Loto 5 Plus** y **Telekino / Rekino** contra los números del sorteo.
Cargás los cartones una sola vez; en cada sorteo cargás los números que salieron y la app marca
los aciertos y avisa si hay premio.

## Requisitos
- Node.js 20 o superior.
- El repo hermano `../Fresh Design System` (identidad visual).

## Instalar y usar (PowerShell)
```powershell
cd "C:\Proyectos\Control Loteria"
npm install
npm run dev        # abrir http://localhost:5173
npm run dev:celu   # igual, pero accesible desde el celular en la misma red Wi-Fi
npm test           # tests del comparador
npm run build      # versión para publicar (carpeta dist/)
```

No necesita `.env`: por ahora no hay claves ni servicios externos.

## Publicar (GitHub Pages)
Está en **https://freshkz.github.io/control-loteria/**. Para subir cambios:
```powershell
npm run deploy     # compila y publica dist/ en la rama gh-pages
```
Se compila en esta PC (no con GitHub Actions) porque `@fresh/ui` vive en la carpeta hermana.

En el celular: abrir el link → menú del navegador → **Agregar a pantalla de inicio**.

## Estructura
```
src/
  config/games.js     reglas de cada juego (rango, cantidad, aciertos que cobran) — sumar juegos acá
  core/               lógica pura: comparador y utilidades de números (con tests)
  storage/storage.js  dónde se guardan los datos (hoy: el navegador)
  hooks/              estado de la app conectado al storage
  components/         piezas reutilizables (grilla de números, fichas)
  features/           pantallas por tema: cartones, resultados, control
tests/                tests de node:test
```

## Importante
- Los datos se guardan **en el navegador de cada dispositivo** (si cargás en la PC, no aparecen en el celular).
- Rekino con 14 aciertos se marca como "posible premio": cobra solo si nadie acertó 15.
- La app ayuda a controlar; el premio oficial lo confirma la lotería o la agencia.
