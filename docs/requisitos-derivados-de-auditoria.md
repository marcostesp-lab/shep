# Requisitos derivados de las auditorías del prototipo

El prototipo pasó tres auditorías independientes. Los informes completos, con pasos de reproducción, están en `docs/auditorias/`. Este documento recoge lo que cada fallo enseña para la aplicación real, de modo que sirva de lista de comprobación al implementar cada módulo. Cada punto debe tener al menos una prueba automática.

## Visibilidad y permisos

1. **Una sola función decide qué valor ve cada rol.** El fallo más grave del prototipo fue un panel (el detalle de una iniciativa del plan de acción) que leía el borrador directamente y enseñaba a la gestora un valor sin validar. En la aplicación, ningún componente lee valores de un envío sin pasar por la regla de visibilidad, y esa regla vive en el servidor.
2. **La gestora no recibe valores sin validar**, salvo los de la instantánea de un cierre parcial, siempre marcados como provisionales, y los que ella misma haya cargado en nombre de una participada.
3. **Barrido de fugas como prueba permanente.** Se introduce un valor centinela inconfundible en un borrador por cada vía de entrada (dato normal, entrada directa de un derivado, prerrelleno confirmado, prerrelleno corregido, prerrelleno pendiente, texto libre) y se comprueba que no aparece en ninguna respuesta del servidor a la gestora: pantallas, paneles, diálogos, avisos, auditoría y todas las exportaciones. Se añade un control positivo: tras un cierre parcial, sí aparece.
4. **Aislamiento de la participada**, también en exportaciones, avisos, actividad reciente y configuración de reglas (las excepciones de otras empresas no son visibles).
5. **Los recuentos también informan.** El número de avisos abiertos de un envío se muestra a la gestora, sin valores; es una decisión consciente y la especificación la permite. Cualquier otro agregado derivado de valores no validados requiere decisión expresa.
6. **Los comentarios son texto libre** y los leen los tres roles. No se puede impedir que alguien escriba una cifra; la interfaz lo advierte a quien escribe.

## Entrada de datos

7. **Números según el idioma, de forma estricta.** En español, coma decimal y punto de miles; en inglés, al revés. Se rechazan, sin guardar, el hexadecimal, la notación científica, los espacios internos, el texto y los separadores incoherentes. Se aceptan ".5" y "5.". El campo muestra siempre la lectura resultante.
8. **Repintar nunca cambia lo guardado.** El campo muestra el valor guardado con toda su precisión en el idioma activo, sin redondear. Antes de cambiar de idioma se cierra el campo en edición, para que se interprete en el idioma en que se tecleó. Un valor con error conserva el texto tal como se escribió.
9. **Ceros.** Pasar de un valor distinto de cero a cero, o de cero a otro valor, genera aviso y exige comentario. De cero a cero no avisa. Sin dato anterior no hay aviso de variación.
10. **Bordes inclusivos y simétricos** en las bandas de aviso, con tolerancia de coma flotante: 20 % exacto no avisa; ×100 y ×2.500, y sus inversos, sí entran en la banda de error de unidad.
11. **El aviso de unidad cita la relación real** y, si coincide con un factor de conversión de la dimensión, sugiere la unidad probable.
12. **Guardado al salir del campo**, con indicador visible. Un cierre parcial toma solo lo guardado.
13. **El primer clic tras escribir no puede perderse.** La actualización en vivo de un bloque no debe reconstruirlo si su contenido no ha cambiado.

## Cierre parcial, validación y estados

14. **El cierre parcial excluye lo que no pasa la validación** de formato y rango, y dice cuántos valores ha excluido. Ningún "NaN", "Infinity", "undefined" o "null" llega a pantalla ni a ningún formato exportado.
15. **Un prerrelleno pendiente de confirmar no es un dato**: no cuenta en el avance, no entra en un cierre parcial, impide el envío y no permite validar.
16. **La confirmación al avanzar es visible y se puede deshacer.** Ninguna acción de conveniencia (rellenar con ejemplos, pulsar Intro) confirma en silencio.
17. **Envío con derivados sin valor:** el resumen lo dice de forma explícita y pide confirmación, igual en borrador que en devuelto.
18. **Quitar una entrada directa** devuelve a pendientes las fuentes que se marcaron como no disponibles en el mismo paso, y respeta las que el usuario marcó a mano.

## Cálculo

19. **Las proporciones agregadas se recalculan desde la suma de sus componentes**, nunca como media de porcentajes. La brecha salarial es la excepción: media simple, rotulada como tal.
20. **Una participada presente en varios fondos seleccionados se cuenta una vez.**
21. **Un total sin desglose no se reparte.** La participada cuenta en el total y figura sin dato en los gráficos que requieren el desglose; la cobertura lo refleja en ambos.
22. **Año parcial:** rotulado, sin unir a la tendencia, con la comparación entre las mismas participadas del año anterior, en todos los tipos de gráfico (suma, ratio, sí o no, media, recuento, distribución) y en todos los formatos.
23. **Referencia y control salen de la misma función.** El control de plausibilidad de un dato que se informa de nuevo compara con el acumulado de todos los trimestres validados y utilizables, la misma cifra que se muestra junto al campo.
24. **El rango de la entrada directa es el de la fórmula.** La brecha salarial admite valores negativos.
25. **Ninguna cifra en pantalla procede de una campaña oculta o no solicitada.**

## Exportación

26. **Neutralización de fórmulas** en CSV y en la copia de tablas: toda celda de texto que empiece por `=`, `+`, `-`, `@`, tabulador o retorno de carro lleva un apóstrofo delante. Las celdas numéricas se emiten como número.
27. **Mismas cifras en todos los formatos** que en la tabla en pantalla, con filtros aplicados, forma de cálculo, cobertura y marcas de provisional y de año parcial. En un gráfico nativo de PowerPoint no hay rayado: la advertencia textual es obligatoria.
28. **Dos columnas distintas:** tipo de dato (introducido o derivado, según el catálogo) y origen del valor (introducido; calculado por fórmula; calculado desde trimestres y confirmado; calculado desde trimestres y corregido; introducido directamente, sin desglose).

## Accesibilidad

29. Toda fila que abre algo lleva un botón real en su primera celda.
30. Diálogos, paneles laterales, hojas en móvil y menús emergentes: el foco entra al abrir, queda atrapado, Escape cierra y el foco vuelve al control que abrió.
31. Objetivos táctiles de al menos 24 × 24 px; contraste AA en claro y en oscuro; sin desplazamiento horizontal a 390 px, tampoco dentro de las tablas.

## Diseño funcional para una aplicación con servidor

32. **Los trimestres solicitados son propiedad de cada ejercicio o campaña**, no un ajuste global de la instancia: un cambio no puede alterar lo que se ve de ejercicios cerrados.
33. **Cada envío conserva la regla de cierre que se le aplicó.** Cambiar una regla no recalcula envíos validados.
34. **Un total directo con desglose parcial** puede dar proporciones que no suman 100 % entre sí. Se muestra tal cual; no se corrige ni se estima.
35. **Integridad de las librerías externas** y ausencia de ganchos de depuración en producción.

## Pruebas

36. **Valor esperado independiente.** Las primeras pruebas del prototipo obtenían el valor esperado del propio código y no detectaron la fuga más grave. La suite `referencia/prototipo/test/indep.py` es el modelo a seguir: lee lo que se muestra y lo que se descarga, y lo compara con valores calculados aparte.
37. **Cada prueba nueva debe fallar contra la versión anterior al arreglo.** Una prueba que nunca ha fallado no demuestra nada.
38. **La prueba comprueba la especificación, no el código.** Una prueba de plausibilidad que verificaba el borde que implementaba el código dejó pasar un fallo.
39. **Una comprobación que no encuentra su elemento falla e informa**, sin interrumpir el resto de la batería.

## Cifras de referencia

Calculadas de forma independiente en las tres auditorías sobre los datos de ejemplo del prototipo. El motor de cálculo de la aplicación debe reproducirlas con esos mismos datos.

| Magnitud | Valor |
|---|---|
| Emisiones totales de 2025, las seis participadas | 255.392 tCO2e |
| Emisiones totales de 2025, Fondo II | 161.684 tCO2e |
| Emisiones totales de 2025, Fondo I | 139.384 tCO2e |
| Emisiones totales de 2025, ambos fondos (una participada común) | 255.392 tCO2e, no 301.068 |
| Plantilla de 2024, Fondo II | 1.741 FTE |
| Proporción de energía renovable de 2023 | 9,91 % (la media de porcentajes daría 25,9 %) |
| Mujeres en el órgano de administración, 2023 a 2025 | 15,6 %, 25,6 % y 25,6 % |
| Intensidad de emisiones de 2025 | 437,49 tCO2e/M EUR |
| Tasa de rotación | 14,51 % |
| Encuesta periódica a empleados, 2023 a 2025 | 50 %, 66,7 % y 83,3 % |
| Brecha salarial, media simple, 2023 a 2025 | 13,7 %, 12,5 % y 11,2 % |
| Emisiones de 2026 con 2 de 6 participadas | 8.481 tCO2e, frente a 8.645 de esas dos en 2025 (−1,9 %) |
