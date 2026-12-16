# Tercera auditoría del prototipo «Señal» (fases 4, 5 y 6)

Fecha: 16-12-2026 · Modo solo lectura.
- Las pruebas del proyecto se ejecutaron sobre una copia (`audit/altcopy3/`).
- Mis scripts están en `audit/a3/scripts/`. Para leer el estado interno abrí la página con `?debug=1`; sin ese parámetro los ganchos de depuración no existen (comprobado).

## Trazabilidad

- La página publicada es **idéntica byte a byte** a la reconstruida desde `alt/build/` (ahora incluye `rules.js`). `head.html` está sincronizado con `style.css`.
- `alt/build_bak_fase4/index_before.html` es idéntica a la versión que reverifiqué.
- `dash.js` no ha cambiado. La entrada directa llega a los dashboards a través de `val()`/`gval()` en `logic.js`.

## 1. Estado de lo pendiente

| id | estado | evidencia |
|---|---|---|
| N1 precisión al cambiar de idioma | **Corregido** | ES `0,125` → EN muestra `0.125` (guardado 0,125); al añadir un 0 queda `0.1250`, guardado 0,125. |
| N2 filas operables con teclado | **Corregido** | Iniciativas y catálogo tienen un botón real dentro de la fila (`inip` y `catp` alcanzables con Tab); los paneles se abren, atrapan el foco y se cierran con Escape. |
| N3 foco en móvil | **Corregido** | Hoja de comentarios a 390 px: el foco entra, queda atrapado y vuelve a `csheet`. Menú lateral: el foco entra (Tab ×10 dentro) y Escape lo cierra. |
| N4 `.5`/`5.` | **Corregido** | `.5` y `,5` → 0,5; `1 234` se rechaza con mensaje que menciona los espacios. |
| N5 / B10 salidas de pruebas | **En parte** | Ya no se borran PNG ajenos (`os.remove` solo en `navshots.py`, sobre los recortes que crea). Pero `common.py`, `indep.py`, `unit_derive.py`, `cliptest.py`, `look.py` y `navshots.py` siguen escribiendo capturas en `alt/prototipo/shots/`. |
| M4 trimestres | **Corregido** (con nuevos hallazgos abajo) | Reglas sum/last/avg/report/any implementadas; recálculos en §3. |
| M8 foco | **Corregido** | Todos los diálogos, paneles y menús probados (19) cumplen. |
| M9 pruebas circulares | **En parte** | `indep.py` es independiente (1 sola referencia a ganchos: la comprobación de que no existen). `e2e.py`, `e2e_r6.py`, `common.py` y `unit_derive.py` siguen usando `__T`/`__dash`/`__demoFillAll`. |
| B8 funciones muertas | **Corregido, con un resto nuevo** | Las 5 eliminadas; queda `qRefHTML_old` sin referencias. |
| B9 SRI | No corregido (declarado) | — |

## 2. Hallazgos nuevos

| id | gravedad | área | descripción | reproducción | evidencia | estado | ámbito |
|---|---|---|---|---|---|---|---|
| T1 | Medio | Validación | El control de plausibilidad de flujos con regla «report» compara solo con T1–T3, aunque T4 esté validado y la propia referencia muestre el acumulado T1–T4. | c1, Lesiones (excepción «report»): la referencia dice «acumulado T1–T4 = 10». Anual 5 → aviso (5 < 6); anual 7 → **sin aviso**, aunque 7 < 10. | `rules.js:63-67` (`coh`, usa `r.cum3`); `t_rules.py`: `injuries 7 coh null` | Confirmado | Real |
| T2 | Medio | Validación de entrada directa | La brecha salarial por entrada directa no admite negativos («El valor no puede ser negativo»), pero la fórmula sí los produce (m=10, f=12 → −20 %). No se puede declarar directamente una brecha favorable a las mujeres. | Participada → Social → brecha → Entrada directa → `-3` | `t_dir.py`: `pay gap -3 -> El valor no puede ser negativo`; `logic.js` `check()` (errNeg y errPct `v<0`) | Confirmado | Real |
| T3 | Bajo | Estado engañoso | Al quitar una entrada directa después de «Marcar el desglose como no disponible», las fuentes siguen marcadas como no disponibles con el motivo heredado («Solo se dispone del total»). El total queda vacío y en borrador eso no bloquea el envío. | Total GEI → Entrada directa 50.000 → Marcar desglose no disponible → Quitar entrada directa | `t_seq.py` S1: `total None`, alcance 3 `na:true`, nar «Solo se dispone del total.»; aparece en «Marcados como no disponibles» | Confirmado (en estado Devuelto el reenvío sí se bloquea: `t_ret.py`) | Real: decidir si quitar la directa debe revertir los «no disponible» que ella creó |
| T4 | Bajo | Coherencia de textos | Con «T1–T3, sin T4», la referencia informativa sigue usando el T4 de la campaña oculta («acumulado T1–T4 = 87,3 M EUR», «último trimestre validado (T4) = 418 FTE») junto a «la instancia no pide T4». Los valores ya confirmados conservan el chip «Calculado · confirmado». | Sfira → Reglas → sin T4 → participada c1 → Ingresos / Plantilla | Salida de `t_rules.py` y de la comprobación final | Confirmado | Real (definir qué datos trimestrales existen sin T4) |
| T5 | Bajo | Confirmación implícita | Un prerrelleno pendiente queda «confirmado» sin pulsar Confirmar en dos casos: (a) al pulsar Enter en el campo, en la vista «Una a una»; (b) con «Rellenar con ejemplo», que lo registra en auditoría como «valores de ejemplo», no como confirmación. | (a) c1, Plantilla pendiente → foco → Enter. (b) botón «Rellenar con ejemplo». | `t_seq.py` S2: `orig qconf`; S4: `pend→qconf`, último registro «valores de ejemplo» | Confirmado | (a) Real: decidir; (b) Proto (ayuda de demo) |
| T6 | Bajo | Accesibilidad | Objetivos táctiles pequeños en lo nuevo: «Comentar» del bloque de resultado (18 px de alto) y la × para retirar una excepción (18×20 px) | 390 px | `t_newui.py`: `dcm:18`; botón `rexcdel` 18,3×20 | Confirmado | Real |
| T7 | Bajo | Pruebas | `indep.py` no sirve para comparar con versiones anteriores: contra la versión de fase 4 **se interrumpe** con una excepción (no existe `[data-a=pfall]`) y no informa de ningún resultado. Su control de plausibilidad prueba solo el borde T1–T3 que implementa el código (no detecta T1). | `python3 test/indep.py …/index_f4.html` | `altcopy3/test/out/indep_f4.log`: `TimeoutError … [data-a=pfall]` | Confirmado | Proto |

No hay hallazgos críticos ni altos.

## 3. Comprobado y correcto (con cifras)

**Fugas (gestora).**
- Puse centinelas en c1, en borrador, por cada vía:
  - dato normal: alcance 1 = 777.777;
  - entrada directa de un derivado: consumo total = 8.888.888 MWh;
  - prerrelleno confirmado: plantilla 418;
  - valor corregido: plantilla media 4.447;
  - prerrelleno pendiente: renovable 7.057;
  - texto libre: `ZZSENTINEL`.
- Recorrí todas las pantallas, los paneles de todas las celdas de c1, los 6 paneles de iniciativa, los diálogos de cierre parcial y los comentarios.
- Exportaciones: **150 archivos** (PNG, SVG, CSV, XLSX, PPTX de tarjeta y de pestaña, Datos, plan y campaña) más copiar tabla.
- Resultado: 0 apariciones en pantalla y en archivos. Hubo un único acierto, «4447», en el SVG de *emisiones al agua*: no se reproduce en tres generaciones con el mismo estado y ese gráfico no usa la plantilla media; lo considero una coordenada y lo descarto.
- Control positivo tras un cierre parcial:
  - directa 8.888.888 → «prov · direct»;
  - confirmado 418 → «qconf»;
  - corregido 4.447 → «qcorr»;
  - pendiente → sin valor (queda fuera).
- El panel de celda muestra «Origen del valor: Introducido directamente, sin desglose».

**Aislamiento de la participada.**
- 22 pantallas en ES y EN más el Excel de pestaña: sin otras empresas.
- La pestaña de reglas solo la tiene Sfira. La participada solo ve su propia regla, con su origen («excepción para esta participada»).

**Precedencia de la entrada directa** (total GEI de c1; alcance 1 + 2 = 5.891):
- Sin directa y con una fuente vacía → sin valor.
- Directa 50.000 con alcance 3 vacío → cuenta 50.000. El envío queda bloqueado hasta marcar el alcance 3 como «no disponible»; después el motivo se guarda.
- Directa 50.000 con cálculo exactamente 49.504,95 (diferencia del 1,000 %) → sin aviso.
- Cálculo 49.500,05 (1,0101 %) → aviso «difiere +1 %… no impide el envío».
- Quitar la directa → vuelve al cálculo.

**Derivados encadenados** (recalculados a mano):
- Intensidad desde un total directo: 50.000 / 87,3 M = 572,74 (la pantalla da lo mismo).
- c2 validado con total directo 46.000:
  - total 2026 = 46.000 + 5.598 + 2.883 = **54.481**, 3 de 6;
  - intensidad: c2 345,26 y total 232,77; mismas 3 en 2025: 222,29;
  - en el gráfico por alcances c2 no aparece (2 de 6, 8.481): el desglose no se inventa en pantalla, CSV ni PPTX (en PPTX, la serie de c2 se queda en 2025).

**Reglas de cierre** (c1, recalculadas desde el generador):
- sum: renovable 1.711 + 1.743 + 1.775 + 1.828 = **7.057**; ingresos 87.289.000.
- last: plantilla = T4 = **418**; renovable con regla de gestora «last» = **1.828**.
- avg: plantilla media (412 + 413 + 415 + 408) / 4 = **412**; renovable con excepción «avg» = **1.764,25**.
- report: lesiones (excepción de c1), sin prerrelleno.
- any: `[F,F,F,F]` → No, `[F,T,–,–]` → Sí, `[F,F,F,–]` → sin valor (solo por función; no hay sí/no trimestral, como declaran).
- Resolución en tres niveles: catálogo → gestora → excepción, comprobada; la excepción de c1 no afecta a c3.
- Sin T4: todo «report», los pendientes se retiran, la campaña T4 desaparece en los tres roles y reaparece intacta (c4 Q4 sigue Enviado); los confirmados se conservan.
- El cambio de regla con un prerrelleno pendiente lo recalcula. Los cambios quedan en auditoría.
- Borde del 1 % en un valor corregido: 416,12 (= +1,0 %) sin aviso; 416,13 con aviso.
- Plausibilidad: 5 < 6 avisa; 6 no.

**Estados:**
- Un pendiente no cuenta en el avance, bloquea el envío con su propio bloque y no entra en el cierre parcial.
- Volver al valor calculado convierte «qcorr» en «qconf».
- Validar con pendientes no es posible: solo se valida un envío enviado, y el envío está bloqueado. Además, `syncPF` no toca estados no editables.
- Devolver un derivado con entrada directa funciona.
- «Reiniciar» restaura reglas y estado.
- Una a una recorre 32 datos de entrada.

**Derivados nuevos** (a mano): proporción de producción no renovable de c5 = 5.048 / (5.048 + 2.439) = **67,42 %** (2025: 68,72 %); residuos totales c5 = 138,6 + 0. c3 sin producción → sin valor (0/0).

**Porcentajes directos:**
- `45` → 0,45; `45,5` → 0,455; `100` → 1.
- `101` → «Debe estar entre 0 y 100 %»; `-5` → error.

**Seguridad:**
- XSS en el motivo de «no disponible» del desglose y en el comentario de la directa: no se ejecuta. Estos textos no se exportan.
- El formulario de excepciones solo tiene listas desplegables (no hay texto libre).

**Idiomas:** cuestionario (Una a una y lista, 4 secciones, todo desplegado), envío, reglas, revisión y registro en ES y EN: sin claves crudas, `undefined` ni mezclas (solo los comentarios sembrados en español).

**Contraste y móvil:**
- Contraste ≥ 4,5:1 en los nuevos chips, bloques y avisos, en claro y oscuro.
- 390 px sin desplazamiento horizontal en reglas (tabla apilada 356/356), Una a una y entrada directa.

**Cifras de referencia:** idénticas: 255.392; 161.684; 139.384; 1.741; 9,91 %; 15,6/25,6/25,6 %; 437,49; 14,51 %; 50/66,7/83,3 %; 13,7/12,5/11,2 %; 8.481 frente a 8.645.

**Pruebas del proyecto:** `indep.py` **211/211** en la versión nueva; `unit_derive.py` 0 fallos.

## 4. Evaluación de `indep.py`

- **Independiente:** no usa ganchos de la página. Recalcula desde el generador portado y lee el DOM y los archivos.
- **Cubre bien lo nuevo:**
  - precedencia (3 casos);
  - total con directa y cobertura 3/6;
  - desglose no inventado en la exportación;
  - prerrelleno (no cuenta, bloquea, fuera del cierre parcial);
  - reglas (gestora, excepción, sin T4);
  - origen en exportación ES y EN;
  - barrido de fugas con centinela de entrada directa;
  - aislamiento en exportaciones.
- **No cubre:**
  - T1 (prueba el borde que implementa el código, no el de la especificación);
  - T2, T3, T4 y T5;
  - fugas con centinelas de prerrelleno confirmado o corregido (su barrido usa solo entrada directa);
  - «any» con datos.
- No es comparable con versiones anteriores, porque se interrumpe (T7).

## 5. No comprobado

- Las suites `e2e*.py`: no las ejecuté en esta pasada. Las leí y me centré en `indep.py` y `unit_derive.py`.
- Abrir los archivos en Office real.
- El pegado real de «Copiar imagen».
- La capacidad de descargas real, y las fuentes y CDN reales.
- Un lector de pantalla y dispositivo real.
- «any» con datos reales (no existen en la demo).

## 6. Opinión de diseño funcional (separada de los hallazgos verificados)

- **Un total directo mezclado con fuentes parciales.** Un total directo convive con fuentes parciales en los ratios encadenados. Si el total es directo y una fuente está pendiente o falta, «proporción no renovable» se calcula como fuente / total directo, mientras «proporción renovable» queda vacía. Es aritméticamente correcto, pero un analista verá dos proporciones que no suman 100 %. En la aplicación real conviene decidir si las proporciones derivadas de un total directo se publican o se marcan.
- **La regla vigente se resuelve en vivo** y recalcula los borradores pendientes cuando Sfira o la gestora la cambian. En servidor habrá que versionar la regla aplicada por envío; el prototipo guarda `pf.rule` en cada valor, pero no la regla con la que se validó el conjunto.
- **«Sin T4» es un interruptor global** que oculta una campaña con datos ya validados y que sigue alimentando referencias (T4). En la aplicación real debería ser una propiedad de la campaña o del ejercicio, no de la instancia, para no cambiar retroactivamente lo que ven los usuarios.
- **Dos acciones confirman sin que la confirmación sea evidente:** Enter en un prerrelleno y «Confirmar todos» desde el resumen. Para un usuario de una participada, que el valor quede confirmado así puede resultar inesperado. Conviene que la confirmación sea siempre visible y deliberada, y que la auditoría distinga «confirmado» de «confirmado en bloque».

## Veredicto

**Apta como prototipo de referencia para arrancar el desarrollo.**
- No quedan hallazgos críticos ni altos.
- Las fugas, la aritmética y los estados probados son correctos.
- Antes de usarla como especificación hay que resolver T1 (plausibilidad con T4) y T2 (brecha negativa en entrada directa), y decidir T3–T5.
- Lo declarado como no corregido (permisos en servidor, SRI) sigue siendo requisito de la aplicación real.
