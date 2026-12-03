# Control Lotería

**https://freshkz.github.io/control-loteria/**

Cargás los números que jugaste (Loto 5 Plus o Telekino/Rekino) y la página te dice si ganaste
y cuánto, comparando con los **resultados oficiales**, que se actualizan solos.

## Cómo funciona
```
Sitios oficiales ──► robot (scraper/, GitHub Actions cada 3 h) ──► public/data/results.json
                                                                        │
Celular / PC ──► página (React) ── lee results.json + jugadas guardadas en el navegador
```
- **Loto 5 Plus**: Lotería de la Ciudad (`loto5.loteriadelaciudad.gob.ar`, datos de `includes/resultados-data.php`).
- **Telekino / Rekino**: `telekino.com.ar/Resultados` (números, premios, premios por Nº de cartón, caducidad).
- Las jugadas quedan en el navegador de cada dispositivo (no se suben a ningún lado).

## Desarrollo (PowerShell)
```powershell
npm install
npm run dev          # http://localhost:5173
npm run dev:celu     # accesible desde el celular en la misma Wi-Fi
npm test             # tests del motor de control
npm run results      # correr el robot a mano (Python 3.10+, sin dependencias)
cd scraper; python -m unittest discover -s tests -t .   # tests del robot
```
Publicar = `git push` a `main` (GitHub Actions compila y publica). El robot también puede
lanzarse a mano desde la pestaña **Actions → Resultados y publicación → Run workflow**.

## Estructura
```
src/
  config/        juegos (reglas, colores) y textos del sitio
  core/          motor de control (puro, con tests)
  services/      lectura de resultados (results.json)
  storage/       jugadas guardadas (localStorage, reemplazable por una API)
  hooks/ components/ features/   interfaz
  styles/        tema cómic (variables CSS) y componentes
scraper/
  lottery_scraper/sources/   un conector por juego (sumar juegos acá)
  tests/                     tests con páginas oficiales guardadas
public/data/results.json     resultados que publica el robot
```

## Sumar un juego
1. `scraper/lottery_scraper/sources/<juego>.py` con `fetch_draws(known)` y registrarlo en `__main__.py`.
2. Entrada en `src/config/games.js` (cantidad de números, rango, sorteos).

Ante cualquier diferencia, vale el extracto oficial. Jugá con responsabilidad · +18.
