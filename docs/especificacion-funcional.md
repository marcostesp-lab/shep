# Plataforma de recogida de datos ESG de Sfira: especificación funcional

Versión exportada el 16 de diciembre de 2026 (revisión 39 del documento de trabajo).

## Objeto y alcance de la primera versión

La plataforma es el canal por el que las participadas de una gestora cliente de Sfira comunican sus datos ESG anuales, que Sfira valida antes de ponerlos a disposición de la gestora. Se presta como parte del servicio de Sfira, y cada gestora dispone de una instancia propia con su marca.

La primera versión cubre cuestionarios periódicos, con el ejercicio anual como referencia principal y la posibilidad de campañas trimestrales. Como contenido de referencia se toman los datos de empresa que subyacen a los 14 indicadores obligatorios de principales incidencias adversas aplicables a las inversiones en empresas participadas (cuadro 1 del anexo I del Reglamento Delegado (UE) 2022/1288): emisiones por alcance, consumo de energía por fuente, residuos peligrosos, brecha salarial o composición del consejo, entre otros. La plataforma recoge esos datos de cada participada y no calcula los indicadores regulatorios a nivel de fondo.

El catálogo incorpora además las métricas de empresa de EDCI, conforme a su guía de 2026. Quedan fuera sus variables de identificación del fondo y de la gestora, y el factor de atribución.

Cada valor se almacena con su código, su unidad, su periodo y su unidad informante, de forma que pueda representarse en tablas, gráficas y cuadros de mando sin transformación previa. El cuestionario se define como configuración, de modo que pueda sustituirse o ampliarse por cliente y por periodo sin modificar el código de la aplicación.

El volumen previsto para el primer año es de una a tres gestoras. La plataforma no limita el número de participadas por gestora ni el de usuarios por participada.

La interfaz está disponible en español y en inglés, y cada dato del catálogo lleva su nombre y su definición en ambos idiomas.

La primera versión incluye todos los módulos descritos en este documento: cuestionario con comentarios, validación, cierre parcial, campañas, rejilla de datos y exportación, paneles de dashboards de la gestora y de la participada, y planes de acción. La calculadora de carbono y el cálculo de indicadores a nivel de fondo quedan para fases posteriores.

## Roles y permisos

La instancia de cada gestora tiene cuatro roles. Una participada solo accede a sus propios datos, y la gestora accede a los datos validados por Sfira, al avance de cada participada y a los cortes provisionales que se describen en el flujo del dato.

| Rol                    | Qué ve                                                                                                                                     | Qué edita                                                      | Qué aprueba                                                  |
|------------------------|--------------------------------------------------------------------------------------------------------------------------------------------|----------------------------------------------------------------|--------------------------------------------------------------|
| Administrador de Sfira | Todo el contenido de la instancia                                                                                                          | Usuarios, fondos, participadas, participaciones y cuestionario | Lo mismo que el consultor                                    |
| Consultor de Sfira     | Los datos de todas las participadas, en cualquier estado                                                                                   | Datos de cualquier participada, cuando carga en su nombre      | Valida o devuelve los envíos; puede forzar un cierre parcial |
| Usuario de gestora     | Datos validados de sus participadas, valores provisionales de los cierres parciales, vista por fondo y avance en tiempo real de cada envío | Datos de una participada, cuando carga en su nombre            | Nada; puede forzar un cierre parcial                         |
| Usuario de participada | Los datos de las participadas a las que está vinculado, de todos los periodos                                                              | El borrador de esas participadas, hasta el envío final         | Nada                                                         |

La vía principal de carga es la propia participada. La carga delegada por la gestora o por Sfira sigue el mismo flujo de validación, y el registro conserva quién introdujo cada dato. Quien carga en nombre de una participada ve los valores que ha introducido aunque no estén validados. Esa visibilidad es personal: no se extiende a otros usuarios de su organización y cesa respecto de un valor cuando otro usuario lo sustituye. La carga delegada no requiere activación previa: quien tenga permiso de carga introduce valores mientras el envío esté en borrador o devuelto. Nadie, tampoco Sfira, modifica un envío enviado o validado sin devolverlo o reabrirlo antes.

Los usuarios de gestora acceden a todas las participadas de la instancia; la primera versión no los limita por fondo. Cuando Sfira consulta las vistas de la gestora, ve exactamente lo que vería un usuario de gestora.

Un usuario de participada puede estar vinculado a varias participadas, y accede a cada una por separado. Dentro de cada una ve, por defecto, todas sus unidades informantes, y Sfira puede limitar su acceso a una filial o ubicación concreta al darlo de alta. Un usuario así limitado introduce y consulta solo los valores de su unidad y los comentarios sobre ella; no envía el cuestionario ni accede al valor consolidado de la participada, a su avance global ni a su plan de acción. En ningún caso accede a datos de participadas a las que no esté vinculado ni a la vista por fondo. Los permisos se aplican en el servidor, no en la interfaz, y cada regla tiene su prueba automática.

### Permisos por módulo

La tabla siguiente desarrolla los permisos por módulo. Las celdas que dependen de una cuestión abierta recogen el criterio provisional que se indica al final del documento.

| Módulo y acción                                        | Administrador de Sfira                        | Consultor de Sfira                            | Usuario de gestora                                   | Usuario de participada                                                 |
|--------------------------------------------------------|-----------------------------------------------|-----------------------------------------------|------------------------------------------------------|------------------------------------------------------------------------|
| Cuestionario: introducir y editar valores              | Sí, en nombre de una participada              | Sí, en nombre de una participada              | Sí, en nombre de una participada                     | Sí, en sus participadas, mientras el envío esté en borrador o devuelto |
| Cuestionario: enviar                                   | Sí, cuando carga en nombre de una participada | Sí, cuando carga en nombre de una participada | Sí, cuando carga en nombre de una participada        | Sí                                                                     |
| Envíos: ver valores sin validar                        | Sí                                            | Sí                                            | Solo los de un cierre parcial y los que haya cargado | Solo los propios                                                       |
| Envíos: ver avance                                     | Sí                                            | Sí                                            | Sí, de todas sus participadas                        | Solo el propio                                                         |
| Envíos: validar, devolver y reabrir                    | Sí                                            | Sí                                            | No                                                   | No                                                                     |
| Cierre parcial: forzar                                 | Sí                                            | Sí                                            | Sí                                                   | No                                                                     |
| Comentarios: leer, escribir, mencionar y resolver      | Sí                                            | Sí                                            | Sí, en los hilos de sus participadas                 | Sí, en los hilos de sus participadas                                   |
| Campañas: crear y configurar                           | Sí                                            | Sí                                            | No                                                   | No                                                                     |
| Campañas: seguimiento y descarga del estado            | Sí                                            | Sí                                            | Sí                                                   | No                                                                     |
| Campañas: enviar recordatorios                         | Sí                                            | Sí                                            | Sí                                                   | No                                                                     |
| Rejilla de datos y exportación                         | Sí                                            | Sí                                            | Sí: validados y provisionales                        | Solo sus propios datos e histórico                                     |
| Dashboards                                             | Sí, los de la gestora                         | Sí, los de la gestora                         | Sí, por fondos y participadas                        | Solo el propio, sin comparativas                                       |
| Planes de acción: crear y editar iniciativas y avances | No                                            | No                                            | No                                                   | Sí, en sus participadas                                                |
| Planes de acción: consultar y descargar                | Sí; puede añadir notas                        | Sí; puede añadir notas                        | Sí, solo lectura, por participada y por fondo        | Sí, el propio                                                          |
| Catálogo y cuestionario: consultar                     | Sí                                            | Sí                                            | No                                                   | No                                                                     |
| Catálogo y cuestionario: modificar                     | Sí, mediante configuración                    | No                                            | No                                                   | No                                                                     |
| Usuarios, fondos, participadas y participaciones       | Sí                                            | No                                            | No                                                   | No                                                                     |
| Reglas de cierre anual: configurar                     | Sí                                            | Sí                                            | No                                                   | No                                                                     |
| Registro de auditoría                                  | Sí                                            | Sí                                            | No                                                   | No                                                                     |

Algunas celdas se interpretan del modo siguiente. La negativa de consulta del catálogo y del cuestionario a la gestora y a la participada se refiere a la pantalla del catálogo, con sus fórmulas y correspondencias; ambas ven el nombre y la definición de los datos que consultan o informan. La modificación del catálogo «mediante configuración» significa que no existe pantalla ni operación de servidor para editarlo. Las notas que Sfira puede añadir a un plan de acción son notas de avance, con autor y fecha.

## Modelo de datos

El modelo separa tres planos: la estructura de la cartera y de cada participada, el catálogo de datos y los valores comunicados en cada periodo. Cada valor se guarda como un registro único por dato, unidad informante y envío, del que se obtienen la campaña y el periodo, que es la forma que permite explotarlo en tablas y gráficas y compararlo entre participadas y entre periodos.

| Entidad               | Qué representa                                                                                                                         | Relaciones principales                                                       |
|-----------------------|----------------------------------------------------------------------------------------------------------------------------------------|------------------------------------------------------------------------------|
| Gestora               | El cliente de la instancia                                                                                                             | Una por instancia                                                            |
| Fondo                 | Cada vehículo de la gestora                                                                                                            | Pertenece a la gestora                                                       |
| Participada           | Cada empresa en cartera                                                                                                                | Puede estar en varios fondos; es la raíz de su árbol de unidades informantes |
| Unidad informante     | La participada en su conjunto, o cada una de sus filiales y ubicaciones                                                                | Forma un árbol bajo la participada; cada nodo es de tipo filial o ubicación  |
| Participación         | La presencia de una participada en un fondo durante un periodo                                                                         | Une participada, fondo y periodo                                             |
| Periodo               | Un año o un trimestre, con fechas de inicio y fin                                                                                      | Cada trimestre pertenece a un año                                            |
| Dato                  | La definición de cada dato del catálogo, identificada por su código                                                                    | Descrito en la sección siguiente                                             |
| Marco                 | Cada referencia normativa o sectorial a la que sirve el catálogo                                                                       | Independiente de los datos                                                   |
| Correspondencia       | Qué dato satisface qué requisito de qué marco                                                                                          | Une dato y marco                                                             |
| Cuestionario          | Una selección versionada de datos del catálogo                                                                                         | Agrupa datos                                                                 |
| Campaña               | La solicitud de un cuestionario para un periodo, con fechas de apertura y cierre                                                       | Une cuestionario y periodo                                                   |
| Valor                 | El valor de un dato para una unidad informante en un envío, con unidad, comentario, marca de estimación o motivo de no disponibilidad   | Une dato, unidad informante y envío; el periodo es el de la campaña del envío |
| Envío                 | El conjunto de valores de una participada en una campaña y su estado                                                                   | Uno por participada y campaña                                                |
| Usuario               | Una persona con acceso, su rol y su organización                                                                                       | Vinculado a Sfira, a la gestora o a una participada                          |
| Registro de auditoría | Cada alta, cambio, envío, validación y acceso relevante, con autor y fecha                                                             | Referencia a la entidad afectada                                             |

Cada participada informa una sola vez por campaña, con independencia del número de fondos en los que esté presente. Varias campañas pueden referirse al mismo periodo; en ese caso, las vistas y exportaciones toman, para cada participada, dato y periodo, el valor del envío validado más reciente. Puede hacerlo de forma consolidada o por unidad informante; en el segundo caso, el valor de la participada se obtiene aplicando la regla de agregación de cada dato.

El periodo anual se identifica por el año. Una participada cuyo ejercicio fiscal no coincide con el año natural informa según su propio ejercicio, que se asigna al año en que termina: un ejercicio de septiembre de 2025 a agosto de 2026 es su año 2026. La plataforma no recalcula ni ajusta esos datos, y solo anota el mes de cierre de cada participada a título informativo.

Las filiales de una participada se agregan al 100 %. La unidad informante dispone de un campo de porcentaje de participación, con valor 100 por defecto, que la primera versión no utiliza en ningún cálculo.

### Entidades de seguimiento, comentarios y planes de acción

Los módulos de cierre parcial, comentarios, campañas y planes de acción añaden las entidades siguientes.

| Entidad                       | Qué representa                                                                                                                     | Relaciones principales                                                                 |
|-------------------------------|------------------------------------------------------------------------------------------------------------------------------------|----------------------------------------------------------------------------------------|
| Vinculación                   | El acceso de un usuario a una participada, con restricción opcional a una unidad informante                                        | Une usuario y participada; un usuario puede tener varias                               |
| Instantánea de cierre parcial | Copia de los valores de un envío en un momento dado, con autor y fecha                                                             | Pertenece a un envío; la última vigente es la que ve la gestora hasta la validación    |
| Recordatorio                  | El aviso enviado a una participada para que complete su envío, con autor y fecha                                                   | Pertenece a un envío                                                                   |
| Hilo de comentarios           | La conversación sobre un dato de un envío, o la general del envío, con estado abierto o resuelto                                   | Pertenece a un envío y, en su caso, a un dato                                          |
| Comentario                    | Un mensaje de un hilo, con autor, fecha y personas mencionadas                                                                     | Pertenece a un hilo; referencia a los usuarios mencionados                             |
| Aviso                         | La notificación a un usuario por una mención, una devolución o un recordatorio, con marca de leído                                 | Pertenece a un usuario; referencia al hilo o al envío de origen                        |
| Iniciativa                    | Cada acción del plan de una participada: título, descripción, pilar, responsable, fechas, prioridad, estado y porcentaje de avance | Pertenece a una participada; enlace opcional a un dato del catálogo con valor objetivo |
| Nota de avance                | Un apunte fechado sobre una iniciativa, con autor                                                                                  | Pertenece a una iniciativa                                                             |

El plan de acción de una participada es el conjunto de sus iniciativas y no depende de ninguna campaña. El responsable de una iniciativa se registra como nombre y cargo, sin que tenga que ser usuario de la plataforma.

## Catálogo de datos y códigos

Cada dato del catálogo tiene un código único e inmutable, y todas las relaciones entre datos, cuestionarios, marcos y cálculos se expresan mediante esos códigos.

El código nombra el dato por lo que mide, con una estructura jerárquica de ámbito, tema y detalle, por ejemplo env-ghg-scope1 o fin-revenue. La pertenencia a un marco no forma parte del código, sino que se registra como correspondencia. Así, el mismo dato de emisiones de alcance 1 sirve a la vez al indicador 1 de incidencias adversas de SFDR y a cualquier otro marco que lo requiera, sin duplicarse.

Cuando dos marcos piden magnitudes de definición distinta, cada una es un dato con su propio código, como env-ghg-scope2-location y env-ghg-scope2-market. Cuando la definición coincide, comparten código, y la correspondencia registra todos los marcos y formularios que lo requieren.

| Atributo del dato   | Contenido                                                                                                                              |
|---------------------|----------------------------------------------------------------------------------------------------------------------------------------|
| Código              | Único, inmutable y no reutilizable; un cambio de definición da lugar a un código nuevo                                                 |
| Nombre y definición | Enunciado y criterio de medición                                                                                                       |
| Marco de origen     | El marco del que se ha tomado la definición                                                                                            |
| Tipo y unidad       | Numérico, sí o no, opción o texto; unidad canónica en la que se almacena                                                               |
| Naturaleza temporal | Flujo, que se acumula durante el periodo (emisiones, ingresos), o saldo, que se mide en una fecha (plantilla, composición del consejo) |
| Regla de agregación | Cómo se combina entre unidades informantes: suma, media ponderada o no agregable                                                       |
| Origen del valor    | Introducido por el usuario o derivado de otros datos                                                                                   |
| Fórmula             | Solo en los derivados: operación sobre otros códigos                                                                                   |
| Validaciones        | Rangos plausibles y variación admisible entre periodos                                                                                 |

Los datos derivados no se introducen, sino que se calculan a partir de otros códigos. La intensidad de carbono, por ejemplo, resulta de dividir la suma de env-ghg-scope1 y env-ghg-scope2 entre fin-revenue. El cálculo se efectúa sobre los valores del mismo envío y de la misma unidad informante, y queda sin valor cuando falta alguno de sus componentes. Durante el borrador se calcula en el momento, como referencia para quien carga; los valores derivados se almacenan con la instantánea de cada cierre parcial y al validar el envío, de modo que la gestora solo ve derivados almacenados.

Un dato derivado puede admitir entrada directa, para el caso en que la participada conoce el resultado pero no sus componentes, como unas emisiones totales sin desglose por alcance. La entrada directa prevalece sobre el cálculo y queda registrada como tal. Los componentes que falten se marcan como no disponibles, con su motivo, y no se estiman ni se reparten a partir del total. Si existen todos los componentes y el valor introducido difiere más de un 1 % del calculado, se genera un aviso de coherencia que exige comentario. Las vistas que requieren el desglose tratan a esa participada como sin dato en los componentes.

La naturaleza temporal determina la relación entre trimestres y año: en los flujos, el valor anual es la suma de los cuatro trimestres; en los saldos, es el valor al cierre. Una campaña trimestral puede solicitar solo un subconjunto del catálogo.

Existe una tercera naturaleza, la media del periodo, para magnitudes como la plantilla media o la remuneración media por hora, que no se acumulan entre trimestres ni se toman al cierre. Una fórmula puede referirse además al valor de un código en el periodo anterior, como requiere la variación de plantilla entre dos cierres.

La relación entre los trimestres y el dato anual no es fija, sino que depende de una regla de cierre anual configurable, porque varía entre gestoras, participadas y datos. La regla admite seis valores: suma de los cuatro trimestres; valor del último trimestre; media de los cuatro trimestres; para los datos de sí o no, afirmativo si lo fue en algún trimestre validado; información nueva del dato anual, sin que los trimestres lo determinen; y, para los datos derivados, cálculo por fórmula a partir de los valores anuales de sus fuentes. Los valores admitidos para cada tipo de dato figuran en la configuración de reglas. Se resuelve en tres niveles, de los que prevalece el más específico: el valor por defecto del catálogo según la naturaleza temporal del dato, la configuración de la instancia por dato y la excepción por participada y dato. Cuando la gestora no solicita el cuarto trimestre y pasa del tercero al cierre anual, el dato anual se informa siempre de nuevo.

Con una regla de suma, último trimestre o media, y validados los trimestres que la regla requiere, el campo anual se presenta relleno con el valor resultante, señalado como calculado desde trimestres. La participada lo confirma o lo corrige; mientras no lo confirme, no cuenta como cumplimentado, no entra en un cierre parcial e impide el envío. Si el valor corregido difiere más de un 1 % del calculado, se genera un aviso de coherencia que exige comentario. Cuando el dato anual se informa de nuevo, el campo no se rellena y los trimestres disponibles se muestran solo como referencia; en los flujos, un valor anual inferior al acumulado de los trimestres informados genera un aviso. El origen del valor queda registrado en todos los casos. Las reglas de la instancia y las excepciones por participada las configura Sfira; la gestora no las modifica y la participada no consulta sus excepciones.

En la aplicación real, los trimestres que se solicitan son una propiedad de cada ejercicio o campaña y no de la instancia en su conjunto, de modo que un cambio no altere lo que se muestra de ejercicios ya cerrados. Cada envío conserva además la regla de cierre que se le aplicó. Mientras está en borrador, el envío sigue la regla vigente; la regla queda fijada en el envío cada vez que se envía, y de nuevo si se devuelve y se reenvía. La modificación posterior de una regla no recalcula los envíos enviados ni validados. El control de plausibilidad de un dato que se informa de nuevo compara con el acumulado de todos los trimestres validados del ejercicio. La confirmación de un valor calculado al avanzar de pregunta se comunica al usuario y puede deshacerse.

El catálogo y el cuestionario se modifican mediante configuración gestionada por Sfira, sin pantalla de edición. Los ingresos constituyen un único dato, que sirve tanto a la cifra neta de negocios como a los ingresos brutos de EDCI. La energía admite en la entrada kWh, MWh, GWh, GJ y TJ. El dato de pruebas de ciberseguridad es de selección múltiple, como en EDCI. El dato de sector de alto impacto climático ofrece las secciones A a H y L de la NACE, a cotejar con el texto del reglamento antes de su carga. En inglés se emplean los términos FTE turnover para las bajas de plantilla y per revenue en las intensidades.

## Unidades y conversiones

Cada dato numérico pertenece a una dimensión (energía, masa, emisiones, moneda, recuento o proporción) y se almacena en una única unidad canónica, que es la que usan las fórmulas, las agregaciones y las gráficas.

La conversión se produce en tres momentos:

1.  **En la entrada.** El usuario elige la unidad entre las admitidas para la dimensión del dato, por ejemplo kWh, MWh o GWh. La plataforma convierte a la unidad canónica y conserva también el valor y la unidad tal como se introdujeron.

2.  **En el cálculo.** Las fórmulas operan siempre sobre valores canónicos, y cualquier cambio de escala figura de forma explícita en la fórmula.

3.  **En la salida.** Cada correspondencia con un marco indica la unidad que ese marco exige, y la exportación convierte a ella: kWh para EDCI y GWh para el indicador 6 de incidencias adversas, a partir del mismo dato en MWh.

Los factores de conversión entre unidades de una misma dimensión son fijos y residen en una tabla versionada. La plataforma no convierte entre dimensiones: pasar de litros de combustible a energía o a emisiones exige factores de emisión y pertenece al cálculo de la huella de carbono, que queda fuera de alcance.

Las proporciones se almacenan como fracción entre 0 y 1 y se muestran como porcentaje.

La moneda canónica es el euro. Un importe en otra divisa se guarda con su divisa y su importe originales y se convierte con el tipo de cambio de referencia del Banco Central Europeo: el tipo medio del periodo para los flujos, como los ingresos, y el tipo de cierre para los saldos. El tipo aplicado y su fecha quedan registrados junto al valor.

La validación de variación entre periodos actúa como control de errores de unidad: una variación próxima a un factor de 1.000 genera un aviso específico.

## Flujo del dato y estados

Un envío pasa por cuatro estados, y sus valores solo son definitivos para la gestora cuando Sfira los valida. Antes de ese momento, la gestora ve el avance y, si se fuerza un cierre parcial, valores provisionales.

| Estado   | Quién actúa                              | Qué puede ocurrir                                                                             | Qué ve la gestora                                                              |
|----------|------------------------------------------|-----------------------------------------------------------------------------------------------|--------------------------------------------------------------------------------|
| Borrador | Participada, o quien cargue en su nombre | Introduce y guarda datos; al enviar se ejecutan las validaciones automáticas                  | Avance en tiempo real; valores solo tras un cierre parcial, como provisionales |
| Enviado  | Consultor de Sfira                       | El envío queda bloqueado para edición; Sfira lo valida o lo devuelve con comentarios por dato | Avance; valores del último cierre parcial, si lo hubo                          |
| Devuelto | Participada, o quien cargue en su nombre | Corrige los datos señalados y vuelve a enviar                                                 | Avance; valores del último cierre parcial, si lo hubo                          |
| Validado | Consultor de Sfira                       | El envío es definitivo; solo Sfira puede reabrirlo, con motivo registrado                     | Valores definitivos                                                            |

Las validaciones automáticas comprueban formato y unidad, rangos plausibles y variación respecto al ejercicio anterior. Un aviso de variación no impide el envío, pero exige un comentario. La reapertura de un envío validado conserva la versión anterior en el registro de auditoría.

### Reglas de validación y de envío

Las reglas siguientes están confirmadas.

- Un dato vacío impide el envío, salvo que se marque como no disponible con indicación del motivo.

- Una variación superior al 20 % respecto al periodo anterior genera un aviso, que no impide el envío pero exige comentario.

- Una variación de entre 100 y 2.500 veces respecto al periodo anterior genera el aviso específico de posible error de unidad, con el mismo tratamiento.

- Al validar un envío, los datos que Sfira no haya devuelto se consideran aceptados.

- Un envío reabierto pasa al estado devuelto con todos sus datos editables. Al reabrir se toma una instantánea de los valores validados, que la gestora ve como provisionales hasta la nueva validación o hasta un cierre parcial posterior, que la sustituye.

- El cierre parcial puede forzarse sobre un envío en borrador, enviado o devuelto.

El paso de un valor distinto de cero a cero, o de cero a un valor distinto de cero, genera también aviso y exige comentario. Los números se interpretan según el idioma de la interfaz (coma decimal en español, punto decimal en inglés), se rechazan los formatos ambiguos y el campo muestra siempre la lectura resultante. El cierre parcial excluye los valores que no superan la validación de formato y rango, e informa de cuántos ha excluido. En las exportaciones a CSV y en la copia de tablas, las celdas de texto que podrían interpretarse como fórmula se neutralizan.

La gestora ve en tiempo real el avance de cada participada, expresado como proporción de datos cumplimentados, sin acceder a los valores.

Sfira o la gestora pueden forzar un cierre parcial, que toma una instantánea de los valores introducidos hasta ese momento y la pone a disposición de la gestora en sus tablas y gráficas. Esos valores figuran señalados como provisionales, no han pasado la validación de Sfira y se sustituyen por los definitivos cuando el envío se valida. El cierre parcial no bloquea el borrador: la participada sigue editando hasta el envío final. Cada cierre parcial queda en el registro de auditoría.

## Cuestionario y comentarios

La pantalla del cuestionario se organiza en tres franjas: la navegación por secciones, las preguntas y un panel de comentarios. Las preguntas se presentan por defecto de una en una, con avance mediante un botón de continuar que guarda el borrador, y el usuario puede cambiar a una vista de lista con todas las preguntas de la sección.

La vista de pregunta a pregunta recorre solo los datos que se introducen. Cada dato derivado se muestra como resultado calculado dentro de la última pregunta de la que depende, y figura además como fila propia en la vista de lista, en el resumen previo al envío y en la revisión de Sfira. Cada dato se guarda al salir del campo, y el cierre parcial toma únicamente lo guardado.

Cada dato tiene un hilo de comentarios y el cuestionario tiene además un hilo general. Pueden comentar los usuarios de la participada, la gestora y Sfira, y mencionarse entre sí; la persona mencionada recibe un aviso. Un hilo puede marcarse como resuelto y reabrirse. El comentario con el que Sfira devuelve un dato se incorpora al hilo de ese dato. Los comentarios y las menciones quedan en el registro de auditoría.

Los hilos son comunes a la participada, la gestora y Sfira. Las menciones, las devoluciones y los recordatorios generan un aviso en la plataforma y, además, un correo electrónico, cuya implantación puede seguir a la del resto del módulo.

## Vista por fondo

Los datos validados de cada participada se reutilizan en todos los fondos en los que está presente, sin que la participada informe más de una vez.

La primera versión no calcula los indicadores de incidencias adversas a nivel de fondo. Ese cálculo requiere datos de atribución de cada participación (valor de la inversión y valor de empresa de la participada), que aporta la gestora, y se incorporará en una fase posterior.

La gestora dispone, por fondo, de los datos validados de sus participadas en tabla y en gráficas predefinidas (evolución temporal de un dato y comparación entre participadas), así como de su exportación a Excel. Los valores procedentes de un cierre parcial aparecen en esas mismas vistas y en la exportación, señalados como provisionales: en pantalla, con una marca visible junto a cada valor; en Excel, con una columna de estado y la fecha del cierre parcial.

La gestora dispone además de un panel de dashboards con cuatro pestañas (ESG, ambiental, social y gobernanza), que muestra la evolución anual de los datos más relevantes de cada tema. Cada gráfico puede filtrarse por fondos, participadas y años, mediante un filtro general de la pestaña y un filtro propio de cada tarjeta. Una participada presente en varios fondos seleccionados se cuenta una sola vez.

Al combinar varias participadas, las magnitudes sumables se muestran como total; las proporciones se recalculan a partir de la suma de sus componentes, salvo la brecha salarial, que se presenta por participada y con su media simple. Los datos de sí o no se expresan como porcentaje de participadas que responden afirmativamente. Cada gráfico indica cuántas participadas tienen dato en cada año. Los totales no se ponderan por la participación del fondo y no equivalen a los indicadores de incidencias adversas del fondo.

Un año en el que no han informado todas las participadas seleccionadas se presenta como parcial: no se une a la línea de tendencia, se rotula con el número de participadas que informan y se acompaña del valor del año anterior de esas mismas participadas, que es la única comparación válida. El año en curso puede excluirse de gráficos, tablas y descargas.

Cada gráfico puede descargarse como imagen (PNG o SVG) y su tabla subyacente como CSV o Excel. El archivo incorpora los filtros aplicados, la forma de cálculo, la cobertura por año y la marca de provisional. Cada pestaña puede descargarse además como un único libro de Excel.

La participada dispone de un panel equivalente, limitado a sus propios datos y filtrable por años. No accede a datos de otras participadas ni a comparativas de cartera. El valor del periodo en curso procede de su propio envío y se rotula con su estado.

## Campañas

La gestora controla desde una sección de campañas el avance de cada cuestionario enviado a sus participadas. Cada campaña muestra, por participada, el estado del envío, el porcentaje completado, los avisos abiertos, la última actividad, los recordatorios enviados y el último cierre parcial, siempre sin valores. Desde ahí puede enviar recordatorios y forzar cierres parciales, de forma individual o en bloque, y descargar el estado de la campaña. Las campañas las lanza Sfira.

## Planes de acción

Cada participada mantiene un plan de acción formado por iniciativas. Cada iniciativa recoge título, descripción, pilar ESG, responsable, fecha de inicio, fecha límite, prioridad, estado y porcentaje de avance, y puede enlazarse a un dato del catálogo con un valor objetivo. Los avances se documentan mediante notas fechadas, sin archivos adjuntos. El retraso no es un estado seleccionable: se deduce de la fecha límite.

El avance medio del plan excluye las iniciativas canceladas, y una iniciativa pasa a completada al registrar un avance del 100 %.

La participada consulta y descarga el estado agregado de su plan. La gestora y Sfira ven los planes de sus participadas en modo de solo lectura, por participada y agregados por fondo, y Sfira puede añadir notas. Todos los cambios quedan en el registro de auditoría.

## Pantallas por rol

La relación siguiente recoge las secciones validadas en el prototipo navegable (versión 0.6).

| Rol         | Sección          | Contenido                                                                                                        |
|-------------|------------------|------------------------------------------------------------------------------------------------------------------|
| Participada | Inicio           | Cifras clave del envío en curso, tareas pendientes y actividad reciente                                          |
| Participada | Cuestionarios    | Cuestionario en tres franjas: secciones, pregunta o lista, y comentarios; revisión y envío                       |
| Participada | Dashboards       | Evolución anual de sus propios datos, con descarga de gráficos y tablas                                          |
| Participada | Plan de acción   | Lista de iniciativas, detalle con notas de avance, resumen agregado y descarga                                   |
| Participada | Histórico        | Valores de periodos anteriores                                                                                   |
| Gestora     | Inicio           | Cifras clave de la cartera, campañas abiertas y actividad reciente                                               |
| Gestora     | Cartera          | Directorio de fondos y participadas                                                                              |
| Gestora     | Campañas         | Lista de campañas y detalle por participada: estado, avance, avisos, recordatorios, cierre parcial y comentarios |
| Gestora     | Datos            | Rejilla de valores por participada y dato, con filtros por fondo, tema y marco y detalle de cada valor           |
| Gestora     | Dashboards       | Cuatro pestañas (ESG, ambiental, social y gobernanza), con filtros y descargas                                   |
| Gestora     | Planes de acción | Consulta por participada y agregada por fondo                                                                    |
| Gestora     | Exportaciones    | Descarga de datos a Excel, con columna de estado                                                                 |
| Sfira       | Inicio           | Envíos pendientes de revisión y actividad reciente                                                               |
| Sfira       | Revisión         | Revisión dato a dato de cada envío, con devolución, validación y comentarios                                     |
| Sfira       | Catálogo         | Consulta de datos, fórmulas y correspondencias                                                                   |
| Sfira       | Auditoría        | Registro de acciones, con autor y fecha                                                                          |
| Sfira       | Planes de acción | Consulta de los planes de las participadas, con notas                                                            |

El prototipo no incluye las pantallas siguientes, que la primera versión necesita y que están pendientes de diseño:

- Inicio de sesión y aceptación de la invitación.

- Administración de Sfira: usuarios e invitaciones, fondos, participadas, unidades informantes y participaciones.

- Creación y configuración de campañas: cuestionario, periodo, participadas destinatarias y fechas.

- Carga en nombre de una participada por parte de la gestora o de Sfira.

- Informe por filial o ubicación, con su agregación al nivel de la participada.

- Acceso de Sfira a las vistas de la gestora (rejilla de datos y dashboards).

## Criterios de aceptación

Cada criterio se comprueba con una prueba automática. Los de permisos se ejecutan contra el servidor, no contra la interfaz.

**Permisos**

- Un usuario de participada no obtiene del servidor valores, comentarios ni iniciativas de una participada a la que no esté vinculado, tampoco mediante peticiones directas.

- Un usuario limitado a una unidad informante no accede a las demás unidades de su participada, al valor consolidado ni a su plan de acción, y no puede enviar el cuestionario.

- Un usuario de gestora no obtiene valores de un envío sin validar, salvo los de la instantánea de un cierre parcial y los que él mismo haya cargado.

- Un usuario sin invitación no accede a ninguna pantalla ni dato.

**Flujo del dato**

- Un envío en estado enviado o validado rechaza cualquier modificación, también de quien carga en nombre de la participada y de Sfira.

- Cada cambio de estado, cierre parcial, validación y reapertura genera una entrada en el registro de auditoría, con autor y fecha.

- Tras la validación de un envío, ninguna vista ni exportación de la gestora muestra valores provisionales de ese envío.

- La reapertura conserva en el registro la versión validada anterior.

**Datos y cálculo**

- Un valor introducido en una unidad admitida se almacena en la unidad canónica y conserva el valor y la unidad originales.

- Un dato derivado queda sin valor cuando falta alguno de sus componentes.

- El valor anual de un flujo coincide con la suma de sus trimestres, y el de un saldo, con el valor al cierre.

- La exportación a un marco entrega cada dato en la unidad que indica su correspondencia.

**Dashboards y exportación**

- Una participada presente en varios fondos seleccionados se cuenta una sola vez.

- Las proporciones agregadas se recalculan a partir de la suma de sus componentes.

- Un año sin datos de todas las participadas seleccionadas se presenta como parcial, con su cobertura y la comparación con las mismas participadas del año anterior.

- Las cifras de los archivos CSV y Excel coinciden con las de la tabla en pantalla, y los archivos conservan la marca de provisional y la de año parcial.

**Comentarios, campañas y planes de acción**

- Una mención genera un aviso para la persona mencionada y para nadie más.

- El detalle de una campaña no muestra a la gestora ningún valor de los envíos.

- El retraso de una iniciativa se deduce de su fecha límite y de su estado, sin intervención del usuario.

- Los agregados de un plan coinciden con el recuento de sus iniciativas por estado.

**Idiomas**

- Todas las pantallas, el catálogo y las exportaciones están disponibles en español y en inglés.

## Arquitectura

Cada gestora dispone de una instancia separada, con su propio proyecto en la nube, su base de datos, su dominio y su marca, de modo que los datos de dos clientes no comparten almacenamiento ni usuarios.

Todas las instancias se despliegan desde un único código. Lo que varía por cliente (marca, dominio, cuestionario, fondos) reside en configuración, y el alta de una nueva gestora consiste en un despliegue automatizado más esa configuración. Ninguna instancia recibe cambios de código propios.

Existen dos entornos: uno de desarrollo, con datos ficticios, y el de producción de cada cliente. Los datos reales no salen de producción. Las bases de datos se alojan en una región de la Unión Europea, que se fija al crear cada instancia.

La elección del proveedor de nube y del tipo de base de datos se adopta con el ingeniero revisor antes de iniciar el desarrollo. El volumen de agregaciones, filtros cruzados y series temporales que exigen la rejilla de datos y los dashboards hace preferible, en principio, una base de datos relacional. El desarrollo se inicia sobre cuentas provisionales, con datos ficticios, y la producción se crea sobre las cuentas de empresa de Sfira.

## Autenticación y seguridad

El acceso es exclusivamente por invitación: solo entran las direcciones de correo dadas de alta por Sfira, cada una con su rol y su organización.

- **Inicio de sesión.** Cuenta corporativa de Microsoft como vía principal y enlace de un solo uso al correo como alternativa. La plataforma no almacena contraseñas.

- **Segundo factor.** Obligatorio para los usuarios de Sfira y de la gestora, que entran solo con su cuenta corporativa de Microsoft y no pueden usar el enlace al correo; el segundo factor lo aporta su cuenta, y la forma en que la plataforma comprueba que se ha empleado se fija con el ingeniero revisor. Los usuarios de participada que entran con su cuenta de Microsoft heredan el que imponga su empresa. A los que entran con enlace al correo no se les exige uno adicional, y el riesgo se acota con enlaces de un solo uso y corta validez y con sesiones que caducan.

- **Permisos.** Reglas aplicadas en el servidor, con pruebas automáticas que se ejecutan antes de cada despliegue.

- **Trazabilidad.** Registro de auditoría de altas, cambios, envíos, cierres parciales, validaciones y reaperturas.

- **Copias de seguridad.** Diarias, con una restauración de prueba antes de la primera campaña y después una vez al año.

- **Minimización.** Solo datos agregados de cada participada; ningún dato de empleados concretos, salvo el nombre y el cargo de los responsables de las iniciativas del plan de acción, y ningún archivo adjunto.

- **Fin del contrato.** Exportación completa para la gestora y borrado de la instancia.

Antes de admitir datos reales se requieren dos revisiones externas: la de un ingeniero independiente sobre la arquitectura y las reglas de permisos, y una prueba de intrusión sobre la aplicación desplegada.

## Fuera de alcance en la primera versión

- Cálculo de los indicadores de incidencias adversas a nivel de fondo.

- Carga de documentos de evidencia.

- Comparativas entre gestoras o entre carteras de distintos clientes.

- Calculadora de carbono: prevista como módulo posterior, que alimentará los datos de emisiones por alcance; hasta entonces la participada comunica sus emisiones ya calculadas.

- Integración con el sistema de identidad propio de una gestora (SAML u OIDC).

- Conexiones automáticas con otros sistemas de la gestora o de las participadas.

- Cuadros de mando configurables por el usuario; la primera versión ofrece solo vistas predefinidas.

## Cuestiones abiertas

- [ ] Datos que componen el cuestionario trimestral, que se definirá por cliente, dado que no todos lo tendrán. \[pendiente\]

- [ ] Listas de opciones de EDCI (descarbonización y ciberseguridad), que deben transcribirse de su guía. \[pendiente\]

- [ ] Confirmación, en la revisión del ingeniero, del criterio de segundo factor para las participadas.

- [ ] Proveedor de nube y tipo de base de datos, con el ingeniero revisor.

- [ ] Comprobación de integridad de las librerías externas y retirada de los ganchos de depuración en la aplicación real.

- [ ] Diseño de las pantallas no incluidas en el prototipo.
