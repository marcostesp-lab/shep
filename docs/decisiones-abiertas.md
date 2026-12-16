# Decisiones abiertas

Ninguna de estas cuestiones debe resolverse por cuenta propia durante el desarrollo. Cada una indica quién decide.

## Con el ingeniero revisor, antes de programar

| Cuestión | Punto de partida |
|---|---|
| Proveedor de nube y tipo de base de datos | Región de la Unión Europea. En principio, base de datos relacional, por las agregaciones y filtros de la rejilla y de los dashboards. El prototipo anterior del responsable del producto usa Firebase, lo que no obliga a nada. |
| Proveedor de identidad | Debe ofrecer cuenta de Microsoft, enlace de un solo uso al correo y segundo factor. |
| Segundo factor para usuarios de participada que entran con enlace al correo | Criterio provisional: no se exige uno adicional; el riesgo se acota con enlaces de un solo uso y corta validez y con sesiones que caducan. |
| Envío de correo (avisos de menciones, devoluciones y recordatorios) | Puede implantarse después del resto del módulo de comentarios. |
| Integridad de las librerías externas y ausencia de ganchos de depuración | Requisito de la aplicación real. |

## Del responsable del producto

| Cuestión | Estado |
|---|---|
| Datos que componen el cuestionario trimestral | Se define por cliente; no todos lo tendrán. [pendiente] |
| Listas de opciones de EDCI (descarbonización y ciberseguridad) | Deben transcribirse de la guía de EDCI de 2026; en el catálogo figuran descritas, no literales. [pendiente] |
| Secciones NACE de alto impacto climático | El catálogo recoge las secciones A a H y L; debe cotejarse con el texto del reglamento antes de cargarlas. [pendiente] |
| Diseño de las seis pantallas que el prototipo no incluye | Se diseñan y validan una a una en la fase 8. [pendiente] |
| Confirmación de valores calculados al avanzar de pregunta | Vigente: se confirman al continuar, con aviso y opción de deshacer. Alternativa: solo con el botón de confirmar. |
| Definiciones del catálogo | Son redacción propia resumida, no el texto literal de SFDR ni de EDCI; la versión inglesa no se ha cotejado frase a frase con el reglamento. Conviene una lectura antes de enseñarlo a un cliente. |

## Pendientes detectadas al preparar la fase 0

Lagunas de la especificación que no se han resuelto todavía y que deben decidirse antes de cerrar el esquema de datos o las reglas de permisos.

| Cuestión | Estado |
|---|---|
| Valor de la participada en los datos no agregables (34 del catálogo) cuando informa por unidad informante | Sin definir; enlaza con el informe por filial o ubicación, pendiente de diseño. [pendiente] |
| Dónde se fijan los trimestres solicitados (ejercicio o campaña) y si pueden variar por participada | Sin definir. [pendiente] |
| Hilos de comentarios para usuarios limitados a una unidad: los hilos son por dato y comunes a toda la participada | Para cumplir la decisión del 16 de diciembre, el hilo o el comentario debería referirse opcionalmente a una unidad informante. [pendiente] |
| Usuarios de gestora sin cuenta corporativa de Microsoft | La decisión del 16 de diciembre les cierra el enlace al correo; falta prever la alternativa. [pendiente] |
| Fechas de los trimestres de una participada con ejercicio no natural, y cambio de su mes de cierre | Sin definir. [pendiente] |
| Doble sentido de «aviso» (notificación a un usuario y advertencia de validación) y relación entre el campo de comentario del valor y el hilo del dato | Sin definir. [pendiente] |
| Gestión de unidades informantes, vinculaciones, invitaciones y periodos en la matriz de permisos | Se propone asignarla al administrador de Sfira, como el resto de la fila de usuarios y estructura. [pendiente de confirmar] |

## Decisiones tomadas

| Fecha | Cuestión | Decisión | Reflejo |
|---|---|---|---|
| 16-12-2026 | Clave del valor | Cada valor pertenece a un envío (dato, unidad informante y envío); varias campañas pueden cubrir el mismo periodo, y las vistas toman el envío validado más reciente | Especificación, modelo de datos |
| 16-12-2026 | Momento en que se fija la regla de cierre de un envío | En cada envío, y de nuevo al reenviar tras una devolución; el borrador sigue la regla vigente | Especificación, catálogo de datos |
| 16-12-2026 | Valores que ve la gestora durante una reapertura | Los validados anteriores, como provisionales, mediante instantánea tomada al reabrir, hasta la nueva validación o un cierre parcial posterior | Especificación, reglas de validación y de envío |
| 16-12-2026 | Alcance del usuario limitado a una unidad informante | Introduce y consulta solo su unidad y sus comentarios; no envía ni ve el consolidado, el avance global ni el plan de acción | Especificación, roles y criterios de aceptación |
| 16-12-2026 | Configuración de las reglas de cierre | Solo Sfira; la gestora no las modifica y la participada no ve sus excepciones | Especificación, matriz de permisos |
| 16-12-2026 | Visibilidad de los valores cargados en nombre de otro | Personal; cesa si otro usuario sustituye el valor | Especificación, roles |
| 16-12-2026 | Carga delegada | Sin activación previa; nadie modifica un envío enviado o validado sin devolverlo o reabrirlo | Especificación, roles y criterios de aceptación |
| 16-12-2026 | Datos derivados | Cálculo en el momento durante el borrador; se almacenan con cada cierre parcial y al validar | Especificación, catálogo de datos |
| 16-12-2026 | Alcance del usuario de gestora | Todas las participadas de la instancia | Especificación, roles |
| 16-12-2026 | Acceso de Sfira a las vistas de la gestora | Ve exactamente lo que ve la gestora | Especificación, roles |
| 16-12-2026 | Lectura de celdas de la matriz | Catálogo «No» se refiere a la pantalla del catálogo; «mediante configuración» implica que no hay operación de edición; las notas de Sfira son notas de avance | Especificación, matriz de permisos |
| 16-12-2026 | Segundo factor de Sfira y gestora | Solo cuenta corporativa de Microsoft, con el segundo factor que esta aporte; la comprobación se fija con el ingeniero | Especificación, autenticación |
| 16-12-2026 | Valores de la regla de cierre | Seis, como en la configuración (añade `any` y `formula`); se corrige la especificación | Especificación, catálogo de datos |
| 16-12-2026 | Dimensión `currency_rate` no definida | Se añade a `config/unidades.json` con unidad canónica EUR/hora; la hoja de catálogo debe recogerla en la próxima exportación | `config/unidades.json` |

## Divergencias conocidas entre el prototipo y la configuración

La configuración de `config/` procede de la hoja de catálogo, que es la fuente editable, y prevalece sobre el prototipo.

| Asunto | Configuración | Prototipo |
|---|---|---|
| Naturaleza de la remuneración bruta media por hora (hombres y mujeres) | Media | Flujo |
| Definición de residuos radiactivos y de producción de energía | Definición breve del catálogo | Añade "Indique 0 si la empresa no genera" o "si no produce", como ayuda al usuario |
| Trimestres solicitados | Propiedad de cada ejercicio o campaña (requisito) | Interruptor global de la instancia |
| Regla de cierre aplicada a un envío | Se conserva con el envío (requisito) | Se aplica en vivo |

## Fuera de alcance en la primera versión

Cálculo de indicadores de incidencias adversas a nivel de fondo; carga de documentos de evidencia; comparativas entre gestoras; calculadora de carbono (módulo posterior, que alimentará los datos de emisiones por alcance); integración con el sistema de identidad propio de una gestora; conexiones automáticas con otros sistemas; cuadros de mando configurables por el usuario.
