# Plataforma de recogida de datos ESG de Sfira

Paquete de arranque del desarrollo. Contiene la especificación, la configuración del catálogo, las reglas de trabajo y el prototipo de referencia. No contiene todavía código de aplicación.

## Contenido

| Ruta | Para qué |
|---|---|
| `CLAUDE.md` | Reglas de trabajo. Claude Code las lee al abrir el repositorio. |
| `docs/especificacion-funcional.md` | Qué hace la plataforma. Fuente de verdad. |
| `docs/plan-de-desarrollo.md` | Fases y criterios de salida. |
| `docs/requisitos-derivados-de-auditoria.md` | Lo aprendido en tres auditorías del prototipo, como lista de comprobación, y las cifras de referencia. |
| `docs/decisiones-abiertas.md` | Lo que falta por decidir, y las divergencias conocidas entre prototipo y configuración. |
| `docs/auditorias/` | Los tres informes de auditoría. |
| `config/` | Catálogo (57 datos, en español e inglés), correspondencias con SFDR y EDCI (68), unidades y reglas. |
| `referencia/` | El prototipo navegable, sus fuentes y sus pruebas. |

## Cómo empezar

1. Crear un repositorio nuevo, en una cuenta que no sea personal ni de un empleador, y subir este contenido tal cual.
2. Abrirlo con Claude Code.
3. Primer encargo sugerido:

> Lee `CLAUDE.md`, la especificación y el plan. No escribas código todavía. Prepara la propuesta de arquitectura de la fase 0 para la revisión del ingeniero: compara dos o tres opciones de nube, base de datos y proveedor de identidad frente a los requisitos de la especificación, recomienda una y razona por qué, e incluye el esquema de datos inicial y la matriz de permisos traducida a reglas de servidor. Señala todo lo que necesites que yo decida.

## Advertencias

- Todos los datos del prototipo son ficticios.
- No se admiten datos reales de ningún cliente hasta completar la fase 9 del plan.
- La hoja de catálogo en Claude es la fuente editable del catálogo; `config/catalogo.json` es su exportación a fecha de 16 de diciembre de 2026. Si se edita la hoja, hay que regenerar el archivo.
