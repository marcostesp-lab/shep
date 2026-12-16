# Reverificación independiente de las correcciones del prototipo

Fecha: 16-12-2026 · Modo solo lectura: no he modificado ningún archivo de `alt/`.
- Las pruebas del proyecto las ejecuté sobre una copia propia (`audit/altcopy/`), porque varias siguen escribiendo y borrando PNG en `alt/prototipo/shots/`.
- Mis scripts están en `audit/re/scripts/`.

## Trazabilidad de la versión

- La página publicada corresponde exactamente a las fuentes. Reconstruí `index.html` desde `alt/build/` con la lógica de `rebuild.sh`/`assemble.py`/`cat.py` y es **idéntico byte a byte**; `head.html` está sincronizado con `style.css`.
- `alt/build_bak_fase1/index_before.html` es idéntico a la versión que audité originalmente.
- **Fase 2 (limpieza) frente a fase 1.** Comparé el texto visible de 78 pantallas, paneles y diálogos en ES y EN (`snapshot.py` sobre las dos versiones). Solo cambian 4 claves, todas por el registro sembrado, que ahora está traducido al inglés («recordatorio n.º» → «reminder #», «datos» → «data points», números con formato EN). No he visto ningún otro cambio de comportamiento.

## 1. Estado de cada hallazgo original

| id | estado | evidencia |
|---|---|---|
| C1 fuga en panel de iniciativa | **Corregido** | Gestora, c1 en borrador sin cierre parcial: «Último valor: 3.686 tCO2e (2025 · Validado)». Con 777.777 en borrador sigue mostrando 2025. Barrido completo con centinelas: 0 apariciones (ver §3). |
| A1 analizador de números | **Corregido** (con regresión asociada N1) | EN `41,250.5` → 41250,5; `41,250` → 41250. Se rechazan `0x10`, `1e3`, `1_000`, `Infinity`, `1,2,3` y `.5`. ES `1,234` → 1,234 y ES `1.234` → 1234. `<html lang>` cambia a `en`. |
| A2 caída a 0 y desde 0 | **Corregido** | 3.686 → 0: «Variación de −100 %… Añada un comentario» y el envío queda bloqueado (botón desactivado). Anterior 0 → 500: aviso «zero» («Cambio desde cero»). 0 → 0: sin aviso (`indep.py`). |
| A3 inválidos en el cierre parcial | **Corregido** | −300 t y `abc` quedan fuera del cierre parcial. La celda de Datos muestra «sin valor Prov.», el total de residuos 2026 pasa a 12.581,4 (4/6) sin el −300, y el .xlsx no contiene `NaN`, `-300` ni celdas de error. |
| M1 fórmulas en CSV | **Corregido** | `=HYPERLINK…`, `+…` y `@…` llevan apóstrofo delante en CSV y TSV (`dl.js:22` `safeTxt`); los números siguen siendo números; el .xlsx tiene 0 fórmulas. |
| M2 mensaje «1000 veces» | **Corregido** | ×150 → «unas 150 veces mayor»; ×1/100 → «unas 100 veces menor»; con ×1000 sugiere la unidad (`indep.py` OK). |
| M3 «mismas n» en todos los tipos | **Corregido** | Recalculé a mano un caso de cada tipo: Encuesta 2026 «mismas 3 en 2025: 100,0 %» (c2, c3, c4 = Sí). Brecha «mismas 3 en 2025: 11,0 %» (8,99 + 11,84 + 12,23 = 11,02 %). Infracciones «mismas 3 en 2025: 0». Descarbonización «No 1 · Sí 1 · Sí con consejo 1» (c3 no, c4 sí, c2 sí con consejo). |
| M4 naturaleza temporal y derivados | **Corregido en parte** | Recalculé a mano los trimestres de c3. Flujo de ingresos 15.360.000 + 15.640.000 + 15.920.000 + 14.832.000 = 61.752.000 (pantalla: «61,8 M EUR»). Saldo de plantilla = T4 = 656. Renovable 2.186 frente a 2.062 introducido, aviso «difiere −5,7 %». Con T4 no validado (c1, c4) no se deriva. La media solo es verificable con la función (`deriveAnnual('media',[1,2,3,4])` = 2,5; con 3 valores, null): ningún dato del catálogo usado en T4 tiene naturaleza «media». Lo que queda pendiente: es **solo una referencia de coherencia** en el cuestionario de la participada; el anual no se deriva ni se sustituye, y la «proporción renovable» figura como «flujo» en el catálogo. Los 4 derivados que faltaban ya tienen fórmula. |
| M5 permisos solo en interfaz | **No corregido (declarado)** | Se añade una nota veraz en «Alcance de esta versión». |
| M6 cierre parcial desde lo no guardado | **Corregido** | Escribí 4.000 sin confirmar el campo (sin `change`): la copia guardada sigue en 0 y el cierre parcial captura 0. El valor no se pierde: al volver al cuestionario el campo muestra 4.000 y sigue en memoria. |
| M7 texto «sin valores» de comentarios | **Corregido** | «Los comentarios los leen la participada, la gestora y Sfira. No incluya cifras sin validar.» |
| M8 foco en diálogos | **Corregido en parte** | Entran, atrapan, se cierran con Escape y devuelven el foco: envío, recorrido, alcance, avisos, nueva iniciativa, panel de celda, menú de descarga, filtros, cierre parcial, recordatorio, recordatorio a todas, cierre parcial a todas, panel de comentarios, reabrir, validar (15 de 15). **Sin gestión de foco:** la hoja de comentarios en móvil (390 px): el foco no entra, no queda atrapado y vuelve a BODY. El menú lateral en móvil no recibe el foco (Escape sí lo cierra). |
| M9 pruebas circulares | **Corregido en parte** | `indep.py` no llama a funciones de la página (lee el DOM y los archivos) y porta el generador de datos a Python. Lo verifiqué: **114/114 contra la versión nueva y 73/114 contra la original (41 fallos)**. Lo que sigue: `e2e.py`/`e2e_r6.py`/`common.py` aún usan `__dash`/`__T` (2–3 llamadas cada uno), `common.py:281` depende de `__demoFillAll`, `unit_derive.py` prueba la derivación mediante los ganchos, y el control de M3 en `indep.py` solo comprueba que haya etiqueta (`n >= 1`), no la cifra. |
| B1 borde ×1/2500 | **Corregido** | v = p/2500 → «unit»; ×100 y ×2500 inclusivos en los dos sentidos; ±20 % exacto sin aviso en 1.000 casos. |
| B2 conector del año parcial | **Corregido** | 0 `.pconn`. |
| B3 `lang` e idioma del registro | **Corregido** | `documentElement.lang` = `en`; registro sembrado traducido; `aria-label` del idioma traducido. |
| B4 texto perdido al cambiar de idioma | **Corregido** | El motivo de reapertura se conserva (`indep.py` B4 OK; `ui.js:389`). Ver N1 para los números. |
| B5 cifras del registro | **Corregido** | Campaña 29 y 5 datos; cierres parciales 27, 29 y 11, iguales a las instantáneas. |
| B6 copiar dependiente de descargas | **Corregido** | Sin capacidad de descargas, el menú muestra solo «Copiar imagen» y «Copiar tabla» visibles; las entradas de descarga están ocultas. Si no hay participadas seleccionadas, aparece un aviso. |
| B7 objetivos táctiles | **Corregido** | `.dpt` 28×28 px. |
| B8 mantenibilidad | **Corregido en parte** | r7/r8 integrados; claves de texto duplicadas: de 23 a 4, y esas 4 son falsos positivos (campos de datos `n`, `s`, `fy`, `ti`); `A.sec` ya no está duplicada. Siguen las funciones muertas (declarado). |
| B9 SRI y ganchos | **En parte** | Ganchos ausentes sin `?debug=1` (comprobado). Sin SRI (declarado). |
| B10 pruebas que escriben fuera | **Corregido en parte** | Las salidas de datos van a `test/out/`, pero `common.py`, `navshots.py`, `look.py`, `cliptest.py`, `indep.py` y `unit_derive.py` siguen haciendo capturas en `alt/prototipo/shots/`, y `e2e.py:6`, `e2e_r5.py:4` y `e2e_r6.py:4` **borran** `prototipo/shots/*.png`. |
| B11 «Alertas abiertas» | **No corregido (decisión declarada)** | — |

## 2. Regresiones y hallazgos nuevos

| id | gravedad | descripción | reproducción | evidencia |
|---|---|---|---|---|
| N1 | Medio (regresión del arreglo de idioma) | Al cambiar de idioma, el campo numérico vuelve a pintarse redondeado a 2 decimales. Si el usuario edita después, el valor guardado cambia sin aviso. | Participada, ES: emisiones al agua `0,125` → EN: el campo muestra `0.13` (guardado 0,125). Añadir un `0` y salir → se guarda **0,13**. | `ui.js:447-448` `rawShow` usa `toRaw()`, que hace `rnd(n,2)` (`logic.js:240`). `t_re1.py`: `ES 0,125 shown in EN: 0.13 stored 0.125` → `after appending 0 in EN: 0.130 stored 0.13` |
| N2 | Medio (preexistente, no lo detecté en la primera auditoría) | Las filas del catálogo (Sfira) y de iniciativas del plan (los tres roles) solo se abren con ratón: `<tr>` sin `tabindex` ni botón dentro. Con teclado no se puede abrir una iniciativa, salvo las que salen en «Próximos vencimientos». | Sfira → Planes → c1 → Tab ×80: no aparece ninguna `inip`. Lo mismo en Catálogo. | `t_focus2.py`: `tabIndex -1, sin button`. Acciones alcanzables por teclado en la página del plan: `[bell, dlplan, lang, nav, reset, role, scope, tour, INPUT, SELECT]` |
| N3 | Bajo | En móvil, la hoja de comentarios y el menú lateral no gestionan el foco (forma parte de M8, que sigue en parte) | 390 px → cuestionario → Comentarios → Tab | `t_focus.py`: `csheet in=False trapped=False focus_back=BODY` |
| N4 | Bajo | El analizador estricto rechaza `1 234` (espacio de miles, habitual al pegar), `.5` y `5.`. Se muestra el error de formato, así que no se pierde ningún dato, pero hay fricción. Además, en ES `1.5` queda como error y, si después se cambia a EN, sigue marcado como error hasta volver a editarlo, aunque en EN sea válido. | ES: escribir `1 234` | `t_parse.py`: `["1 234","NaN"]`, `[".5","NaN"]` |
| N5 | Bajo (afirmación incorrecta) | «Las pruebas escriben solo dentro de `alt/test/out`» no es cierto: ver B10 | — | `grep prototipo/shots alt/test/*.py` |

No encontré más regresiones:
- Ninguna clave de texto eliminada sigue en uso: 0 de las 71 de `_removed_keys.json` aparecen en las fuentes.
- Barrido de los tres roles, en ES y EN, por todas las vistas, las 4 pestañas con «Ver datos» y los diálogos de envío, revisión, recordatorio a todas, cierre parcial a todas y alcance: ningún `undefined`, `NaN`, `null`, `Infinity`, `{x}` ni clave en camelCase en pantalla; 0 cabeceras o etiquetas vacías.
- Sin errores de JavaScript en la consola.

## 3. Barridos de visibilidad

**Gestora** (`t_sweep.py`). Puse centinelas en c1, en borrador, confirmados y sin cierre parcial: 777.777 en alcance 1 y 3, 777777 en plantilla, 8.888.888 en renovable, `ZZSENTINEL` en el campo de texto y 777.777 en ingresos de T4.
- Recorrí, con las campañas A26 y T4:
  - inicio, cartera, campañas, datos (F1, F2 y los paneles de todas las celdas de c1), dashboards (4 pestañas, «Ver datos», selección de años, modo por participada);
  - planes (los paneles de las 6 iniciativas de c1), detalle de campaña, panel de comentarios, diálogos de cierre parcial y de cierre a todas, avisos, y vistas en EN.
- Exportaciones: **302 archivos** (PNG, SVG, CSV, XLSX, PPTX de tarjeta y de pestaña, exportación de Datos, plan y campaña) más «Copiar tabla».
- Resultado: **0 apariciones** en pantalla y en archivos.
- Control positivo: Sfira sí ve 777.777, y la gestora lo ve tras forzar un cierre parcial.
- La referencia trimestral y el aviso de coherencia solo aparecen en el cuestionario de la propia participada, y se calculan con T1–T3 y un T4 validado: no revelan nada a la gestora.

**Participada** (`t_part.py`): 22 pantallas en ES y EN más el Excel de pestaña: ningún nombre de otra participada ni de sus usuarios.

## 4. Cifras de referencia

Siguen exactamente igual:
- Emisiones totales 2025: 255.392. Fondo II: 161.684. Fondo I: 139.384. Plantilla 2024 del Fondo II: 1.741.
- Renovable 2023: 9,91 %. Consejo: 15,6 / 25,6 / 25,6 %. Intensidad 2025: 437,49. Rotación 2025: 14,51 %.
- Encuesta: 50 / 66,7 / 83,3 %. Brecha salarial: 13,7 / 12,5 / 11,2 %.
- Año parcial: 8.481 frente a 8.645 (−1,9 %).

## 5. Evaluación de `indep.py`

- **Independiente de verdad.** No usa ganchos de la página: todo lo lee del DOM y de los archivos descargados. El generador está portado a Python (es equivalente a mi `recalc.py`).
- **Discrimina.** Con 41 fallos contra la versión original detecta los hallazgos C1, A1, A2, A3, M1, M2, M3, M8, B3, B4 y B8.
- **Lo que no cubre:**
  - Las cifras de «mismas n» de sí/no, media, recuento y distribución (solo mira que haya etiqueta).
  - La derivación trimestral: solo `unit_derive.py`, que usa `__T`.
  - M6: cierre parcial desde lo guardado.
  - N1: precisión al cambiar de idioma.
  - N2: filas operables con teclado; tampoco la hoja de comentarios en móvil.
  - B2, B5, B7.
  - Aislamiento de la participada en exportaciones y PowerPoint.
  - Abrir los archivos en Office real.
- Las suites antiguas siguen dependiendo en parte de los ganchos.

## 6. Qué no pude comprobar

- Abrir los .xlsx y .pptx en Excel o PowerPoint reales: no hay Office.
- La lectura real de «Copiar imagen» desde el portapapeles; solo comprobé la copia de texto.
- La capacidad de descargas real de claude.ai, y las fuentes y CDN reales (bloqueadas; usé las copias locales).
- Un lector de pantalla y un dispositivo táctil reales.

## Veredicto

**Apta para publicarse como prototipo de referencia.**
- No queda abierto ningún hallazgo crítico ni alto: C1, A1, A2 y A3 están corregidos y verificados.
- Antes de usarla como especificación de la aplicación real conviene corregir N1 (redondeo a 2 decimales al cambiar de idioma) y N2 (filas de iniciativa y catálogo inaccesibles con teclado).
- Lo que queda abierto por decisión (M5, B9 sin SRI, B11) debe trasladarse a la aplicación real como requisito: permisos en servidor, integridad de dependencias y política sobre las alertas visibles para la gestora.
