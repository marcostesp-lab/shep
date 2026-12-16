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
