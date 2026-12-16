# Prototipo de referencia

`prototipo/index.html` es el prototipo navegable en su última versión, la que revisaron tres auditorías independientes. Es una página única, sin servidor y con datos ficticios. Se abre directamente en un navegador.

## Contenido

| Ruta | Qué es |
|---|---|
| `prototipo/index.html` | La página, lista para abrir |
| `prototipo/build/` | Fuentes: `head.html` y `style.css` (armazón y sistema visual), `logic.js` (catálogo, conversiones, validación, estados, datos de ejemplo), `rules.js` (reglas de cierre anual), `ui.js`, `qv.js` (cuestionario), `dash.js` (dashboards), `camp.js` (campañas), `plans.js` (planes de acción), `dl.js` y `ppt.js` (descargas), `extra.js` |
| `prototipo/build/assemble.py`, `cat.py`, `rebuild.sh` | Construcción de la página a partir de las fuentes y de los JSON de catálogo |
| `prototipo/test/` | Pruebas con Playwright |
| `prototipo/DIRECCION-VISUAL.md` | La idea de diseño y sus principios |

## Qué se reutiliza y qué no

Se reutiliza, adaptándolo, la lógica pura: análisis de números, conversión de unidades, validaciones, fórmulas, reglas de cierre anual, precedencia de la entrada directa y agregaciones. También el sistema visual (tokens de `style.css`) y las pruebas como criterios de aceptación.

No se reutiliza la arquitectura: estado en memoria, todos los datos en el navegador, permisos decididos en la interfaz y ganchos de depuración. Véase `CLAUDE.md`.

## Para ejecutar las pruebas

Las pruebas se escribieron en otro entorno y no funcionan sin adaptar:

1. Varias contienen rutas absolutas (`/tmp/claude-0/s/660445350046/scratchpad/...`). Hay que sustituirlas por rutas relativas al repositorio. Lo mismo en `build/cat.py` y `build/rebuild.sh`.
2. Sustituyen las dos librerías externas por copias locales. Hay que instalarlas (`npm install xlsx@0.18.5 pptxgenjs@3.12.0`) y apuntar las pruebas a esas copias.
3. Requieren Python con Playwright y Chromium, `python-pptx` y `openpyxl`.
4. Los ganchos de depuración solo existen si la página se abre con `?debug=1`.

Orden de interés: `indep.py` (con `indep_body.py`) es la suite independiente, que calcula los valores esperados por su cuenta: 228 comprobaciones sobre la última versión. `e2e.py`, `e2e_r5.py` y `e2e_r6.py` recorren el flujo completo en tres tamaños de pantalla. `c6.py` mide el contraste. `ppttest.py`, `pptverify.py` y `cliptest.py` cubren PowerPoint y portapapeles. `unit_derive.py` prueba la derivación desde trimestres. `snapshot.py` compara el texto visible de 78 vistas entre dos versiones.

Adaptar estas pruebas no es prioritario: lo es convertir sus comprobaciones en pruebas de la aplicación nueva.
