# Plan de desarrollo

El orden responde a un criterio: la seguridad y el modelo de datos se construyen antes que las funciones, y la revisión externa entra cuando corregir todavía es barato. Cada fase tiene un criterio de salida; no se inicia la siguiente sin cumplirlo.

Las duraciones son estimaciones de trabajo a tiempo parcial y deben contrastarse con el ingeniero revisor. [pendiente: calendario con fechas]

## Fase 0. Decisiones previas y propuesta de arquitectura

No se escribe código de aplicación en esta fase.

1. Propuesta de arquitectura, en un documento breve, para someter al ingeniero revisor. Debe cubrir: proveedor de nube y región; base de datos; proveedor de identidad; modelo de aislamiento por instancia; forma de desplegar N instancias desde un código; entornos; copias de seguridad y restauración; registro de auditoría; envío de correo; gestión de secretos; coste mensual estimado por instancia.
2. La propuesta debe razonar la elección de base de datos. La especificación considera preferible, en principio, una base relacional, por el volumen de agregaciones, filtros cruzados y series temporales de la rejilla y de los dashboards.
3. Esquema de datos inicial a partir del modelo de la especificación, con las entidades de seguimiento, comentarios y planes de acción, y con dos requisitos nacidos de la auditoría: los trimestres solicitados son propiedad de cada ejercicio o campaña, y cada envío conserva la regla de cierre que se le aplicó.
4. Matriz de permisos traducida a reglas de servidor, una por celda de la tabla "Permisos por módulo".
5. Repositorio y cuentas. El desarrollo arranca sobre cuentas provisionales, con datos ficticios. La producción se crea más adelante sobre las cuentas de empresa de Sfira.

**Salida:** propuesta revisada y aceptada por el ingeniero; decisiones registradas en `docs/decisiones-abiertas.md`.

## Fase 1. Esqueleto seguro

Sin pantallas de negocio.

- Entornos de desarrollo y de producción separados, con despliegue automatizado.
- Acceso por invitación: cuenta de Microsoft como vía principal y enlace de un solo uso al correo como alternativa. Segundo factor obligatorio para Sfira y gestora.
- Roles y vinculaciones: administrador de Sfira, consultor de Sfira, usuario de gestora, usuario de participada (con restricción opcional a una unidad informante; una persona puede estar vinculada a varias participadas).
- Reglas de permisos en el servidor, con su batería de pruebas, que se ejecuta antes de cada despliegue.
- Registro de auditoría.
- Copias de seguridad diarias y una restauración de prueba documentada.
- Alertas de errores, de accesos anómalos y de gasto.

**Salida:** la batería de permisos cubre todas las celdas de la matriz y pasa; un usuario sin invitación no accede a nada; restauración probada.

## Fase 2. Revisión del ingeniero

Revisión independiente de la arquitectura desplegada y de las reglas de permisos. Se corrige lo que señale antes de construir encima.

**Salida:** informe del ingeniero sin hallazgos graves abiertos.

## Fase 3. Catálogo, unidades y motor de cálculo

- Carga del catálogo, las correspondencias, las unidades y las reglas desde `config/`.
- Estructura de cartera: gestora, fondos, participadas, unidades informantes (con porcentaje de participación, valor 100 por defecto, sin uso en cálculos), participaciones y periodos (ejercicio etiquetado por el año en que termina).
- Motor puro, sin dependencia de la interfaz, con pruebas de valores esperados independientes:
  - análisis de números según el idioma y rechazo de formatos ambiguos;
  - conversión de unidades en la entrada, en el cálculo y en la salida por marco; moneda con tipo del Banco Central Europeo;
  - validaciones de formato y rango, variación entre periodos, aviso de unidad, tratamiento de ceros;
  - datos derivados por fórmula y entrada directa con su precedencia;
  - reglas de cierre anual y su resolución en tres niveles;
  - agregaciones de los dashboards.

**Salida:** el motor reproduce las cifras de referencia del prototipo y todos los casos de borde documentados.

## Fase 4. Cuestionario y flujo del dato

- Cuestionario en tres franjas, vista de pregunta a pregunta y de lista, guardado al salir del campo.
- Estados del envío, validaciones al enviar, resumen previo.
- Revisión de Sfira: aceptar, devolver, validar, reabrir.
- Cierre parcial y visibilidad de la gestora: avance siempre, valores solo validados o provisionales de un cierre parcial.
- Prerrelleno desde trimestres con confirmación explícita.

**Salida:** criterios de aceptación de "Flujo del dato" y de "Permisos" de la especificación.

## Fase 5. Campañas, rejilla de datos y exportación

- Creación y configuración de campañas por Sfira; seguimiento, recordatorios y cierre parcial individual o en bloque.
- Rejilla de datos de la gestora, con filtros y detalle de cada valor.
- Exportación a Excel y CSV, con estado, tipo de dato y origen del valor, y neutralización de fórmulas.

## Fase 6. Dashboards y descargas

- Paneles de la gestora (cuatro pestañas) y de la participada.
- Filtros general y por tarjeta; cobertura por año; año parcial con comparación entre las mismas participadas.
- Descarga de cada gráfico como imagen, de su tabla, y como gráfico nativo de PowerPoint; descarga de pestaña.

## Fase 7. Comentarios, avisos y planes de acción

- Hilos por dato y general, menciones, resolución.
- Avisos en la plataforma y por correo electrónico.
- Planes de acción: iniciativas, notas de avance, agregados, lectura para gestora y Sfira.

## Fase 8. Administración y pantallas pendientes de diseño

Las seis pantallas que el prototipo no incluye: inicio de sesión e invitación; administración de Sfira; creación de campañas; carga en nombre de una participada; informe por filial o ubicación con su agregación; acceso de Sfira a las vistas de la gestora. Cada una se diseña y se valida con el responsable del producto antes de construirla.

## Fase 9. Piloto interno, prueba de intrusión y cierre

- Piloto con datos ficticios: el equipo hace de gestora y de participadas e intenta romperlo.
- Prueba de intrusión externa sobre la aplicación desplegada, y corrección de sus hallazgos.
- Documentación para el cliente: medidas de seguridad, contrato de encargo de tratamiento, subencargados.

**Salida:** informe de intrusión sin hallazgos graves abiertos. Solo entonces se admiten datos reales, y solo si existe la sociedad, el contrato de encargo firmado y el seguro.

## Lo que no depende del código

Condicionan el calendario tanto como el desarrollo: cuentas y dominio de empresa de Sfira; localización del ingeniero revisor; contratación de la prueba de intrusión; revisión jurídica de protección de datos (la plataforma guarda nombre y cargo de responsables de iniciativas y comentarios en texto libre); seguro de ciberriesgo.
