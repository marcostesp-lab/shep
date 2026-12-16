# Plataforma de recogida de datos ESG de Sfira

Instrucciones de trabajo para Claude Code en este repositorio. Léelas enteras antes de proponer o escribir nada.

## Qué es

Una plataforma por la que las participadas de una gestora de capital riesgo comunican sus datos ESG, Sfira los valida y la gestora los consulta. Se presta como parte del servicio de consultoría de Sfira. Cada gestora tiene su propia instancia, aislada y con su marca.

El comportamiento esperado está definido en `docs/especificacion-funcional.md`. Ese documento manda sobre cualquier otra fuente, incluido el prototipo y lo que se improvise en una sesión. Si algo no está en la especificación, se pregunta antes de decidir; si una decisión cambia el comportamiento, se actualiza la especificación en el mismo cambio.

## Dónde está cada cosa

| Ruta | Contenido | Uso |
|---|---|---|
| `docs/especificacion-funcional.md` | Especificación funcional | Fuente de verdad del comportamiento |
| `docs/plan-de-desarrollo.md` | Fases, orden y criterios de salida | Qué se hace ahora y qué no |
| `docs/requisitos-derivados-de-auditoria.md` | Fallos encontrados en el prototipo y requisitos que dejan | Lista de comprobación al implementar cada módulo |
| `docs/decisiones-abiertas.md` | Lo que falta por decidir y quién lo decide | No resolver por cuenta propia |
| `docs/auditorias/` | Los tres informes de auditoría del prototipo | Detalle y pasos de reproducción |
| `config/catalogo.json` | Los 57 datos del catálogo, en español e inglés | Configuración; no se codifica en la aplicación |
| `config/correspondencias.json` | Qué dato satisface qué requisito de SFDR y de EDCI, y en qué unidad | Configuración |
| `config/unidades.json` | Dimensiones, unidades y factores de conversión | Configuración |
| `config/reglas.json` | Umbrales de validación y reglas de cierre anual | Configuración |
| `referencia/prototipo/` | Prototipo navegable, sus fuentes y sus pruebas | Referencia de comportamiento y de diseño; no es la base del código |

## Estado

No hay código de aplicación todavía. La elección de proveedor de nube, base de datos y marco de desarrollo no está tomada: se decide con un ingeniero revisor externo antes de programar (fase 0 del plan). Hasta entonces, la primera tarea es preparar una propuesta de arquitectura para esa revisión, no empezar a construir.

## Reglas que no admiten excepción

1. **Los permisos se aplican en el servidor.** Ningún dato que un usuario no pueda ver sale del servidor hacia su navegador. Ocultar algo en la interfaz no es un control de acceso. Cada regla de la matriz de permisos de la especificación tiene una prueba automática que se ejecuta contra el servidor, no contra la interfaz.
2. **Ningún cambio en permisos, visibilidad o estados se integra sin sus pruebas en verde.** Si una prueba de permisos falla, se detiene el trabajo y se avisa.
3. **Nunca hay datos reales fuera de producción.** Desarrollo y pruebas usan datos ficticios. No se copian bases de datos de producción, no se pegan datos de clientes en el código, en las pruebas ni en una conversación.
4. **Una instancia por gestora, un solo código.** Lo que cambia por cliente (marca, dominio, cuestionario, fondos, reglas) es configuración. Ninguna instancia recibe código propio.
5. **Región de la Unión Europea** para alojamiento y base de datos.
6. **Sin contraseñas propias.** Acceso solo por invitación, con proveedor de identidad gestionado. No se implementa autenticación a mano.
7. **Secretos fuera del repositorio.** Ninguna clave, token o credencial se escribe en un archivo versionado.
8. **Diseño y código propios.** No se reproducen pantallas, disposiciones, textos ni código de productos de terceros. Las referencias del sector sirven solo para convenciones generales.
9. **El catálogo, las correspondencias, las unidades y las reglas son configuración.** No se escriben códigos de dato, fórmulas ni umbrales dentro de la lógica de la aplicación.
10. **Todo cambio relevante deja rastro.** Altas, cambios de valor, envíos, cierres parciales, validaciones, reaperturas, cambios de regla y de permisos se registran con autor y fecha.

## Cómo usar el prototipo

`referencia/prototipo/index.html` es una página única, sin servidor, con datos ficticios. Tres auditorías independientes lo dan por apto como referencia de comportamiento. Sirve para:

- ver cómo debe comportarse cada pantalla y cada flujo;
- tomar la dirección visual (`DIRECCION-VISUAL.md` y los tokens de `build/style.css`);
- reutilizar la lógica pura ya probada, adaptándola: análisis de números por idioma, conversión de unidades, validaciones y umbrales, fórmulas de derivados, reglas de cierre anual, agregaciones de dashboards, precedencia de la entrada directa;
- convertir sus pruebas en criterios de aceptación, sobre todo `test/indep.py`, que recalcula los valores esperados por su cuenta.

No sirve como arquitectura. En concreto, no se trasladan a la aplicación:

- el estado en memoria del navegador ni la idea de enviar todos los datos al cliente;
- los permisos decididos en la interfaz;
- los ganchos de depuración (`?debug=1`);
- la carga de librerías externas sin comprobación de integridad;
- el interruptor global "sin T4": en la aplicación, los trimestres que se piden son propiedad de cada ejercicio o campaña;
- la aplicación en vivo de las reglas de cierre sobre envíos existentes: cada envío conserva la regla que se le aplicó.

Las pruebas del prototipo tienen rutas absolutas del entorno donde se escribieron y dependen de copias locales de dos librerías. Hay que adaptarlas antes de ejecutarlas; está descrito en `referencia/README.md`.

## Forma de trabajar

- **Incrementos pequeños.** Cada cambio hace una cosa, lleva sus pruebas y deja la batería en verde. Nada de cambios que mezclen refactorización y funcionalidad.
- **Primero la prueba de lo que no debe pasar.** En todo lo que toque visibilidad, la prueba de que un rol no puede ver o hacer algo se escribe antes que la función.
- **Valores esperados independientes.** Una prueba no obtiene el valor esperado llamando al código que comprueba. Se calcula a mano o con un cálculo aparte. Las cifras de referencia del prototipo están en `docs/requisitos-derivados-de-auditoria.md`.
- **Probar los bordes.** Umbrales en su valor exacto, ceros, vacíos, negativos, valores no numéricos, cambio de idioma a mitad de una edición.
- **Dos idiomas desde el principio.** Español e inglés, sin cadenas incrustadas en el código. Los números y las fechas se formatean según el idioma; los números se guardan siempre como número.
- **Accesibilidad como requisito.** Todo control es operable con teclado, tiene nombre accesible y foco visible; los diálogos y paneles gestionan el foco; contraste AA; objetivos táctiles de al menos 24 px; sin desplazamiento horizontal a 390 px.
- **Marca blanca.** Todo el tema visual en variables; cambiar de marca es cambiar valores.
- **Listas y tablas, no tableros.** En pantallas de gestión se usan listas; lo tabular lleva columnas fijas y alineadas.

## Cuándo parar y preguntar

- Antes de elegir o cambiar una pieza de infraestructura, un proveedor o una dependencia relevante.
- Cuando la especificación no cubre un caso o dos partes de ella se contradicen.
- Cuando algo figura en `docs/decisiones-abiertas.md`.
- Antes de cualquier acción que no se pueda deshacer: borrar datos, migraciones destructivas, cambios en producción.
- Cuando una prueba de permisos o de visibilidad falla y la causa no es evidente.

## Definición de terminado

Un cambio está terminado cuando cumple su criterio de aceptación de la especificación, sus pruebas pasan (incluidas las de permisos si toca datos), funciona en español y en inglés, en móvil y en escritorio, es accesible con teclado, deja rastro de auditoría donde corresponde y la especificación sigue describiendo lo que el código hace.

## Qué no hacer

- No empezar por las pantallas. El orden es el del plan: seguridad y modelo de datos antes que funciones.
- No dar por buena una decisión técnica sin la revisión del ingeniero cuando el plan la exige.
- No ampliar el alcance: la calculadora de carbono, el cálculo de indicadores a nivel de fondo, la carga de documentos, la integración con sistemas de identidad propios y los cuadros de mando configurables están fuera de la primera versión.
- No estimar ni repartir datos que el usuario no ha dado: un total sin desglose no se reparte entre sus componentes.
