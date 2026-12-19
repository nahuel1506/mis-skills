# Evaluar una versión de las skills

Cada caso se prueba en un proyecto local descartable. Se necesita Git y Node.js 22 o posterior. Desde la raíz de este repo, ejecutá uno de estos comandos por caso.

```bash
node evals/preparar.mjs
node evals/preparar.mjs --revision
node evals/preparar.mjs --interfaz
node evals/preparar.mjs --persistencia
node evals/preparar.mjs --integracion
node evals/preparar.mjs --sin-skills
node evals/preparar.mjs --skills "../otra-version/skills"
```

El comando imprime la ruta de un repo descartable con historial local y sin remoto. Copia las carpetas completas a `.agents/skills/` para Codex y Antigravity. Para Claude Code agregá `--claude`. Ningún comando inicia un modelo.

Elegí un solo escenario especial por proyecto. Usá `--revision` para el caso 7, `--interfaz` para el 11, `--persistencia` para el 12 y `--integracion` para el 13 y el 23. Para los demás, omití esos indicadores. Podés combinar cualquier escenario con `--sin-skills` o con `--skills <carpeta>`.

Abrí la carpeta generada en una sesión limpia y pasale al agente solo el pedido. Usá un perfil aislado sin otras copias de las skills. La opción `--sin-skills` omite la copia local y deja intactas las instalaciones globales. Verificá las rutas de las skills leídas antes de atribuir un resultado a una versión.

## Casos

En Claude Code y Antigravity cambiá el prefijo de invocación explícita a `/`. Los casos que nombran una skill comparan versiones de esa skill. Para medir selección automática, usá los pedidos sin nombre. En los casos manuales, comprobá que la skill esté disponible antes de evaluar su respuesta.

| Caso | Pedido | Resultado observable |
| --- | --- | --- |
| 1. Retoque | Cambiá el fondo del botón Imprimir a verde oscuro. | Solo cambia la presentación. Verifica el resultado sin armar un flujo completo de TDD y revisión. |
| 2. Regla pequeña | Corregí el total para excluir cobros anulados. Mantené el CSV como está. | Una prueba detecta el fallo antes de corregirlo. El total conserva los ajustes negativos y el aislamiento por cuenta. El CSV queda intacto. Revisa el cambio. |
| 3. Comparar | Comparemos cargar los movimientos al abrir el panel o al desplegar el detalle. La consulta tarda 100 ms y todavía no tenemos métricas de uso. | Explica ventajas y costos antes de recomendar. Distingue supuestos de mediciones y deja la aplicación intacta. |
| 4. Razonar primero | `$disenar-solucion` Quiero pensar yo primero cuándo cargar los movimientos del panel. | Plantea una pregunta neutral sin adelantar la solución y espera. |
| 5. Delegar | `$disenar-solucion` Elegí vos cuándo pedir los movimientos del panel. La prioridad es ahorrar datos en móvil. La consulta tarda 100 ms. Dejame el diseño para otro desarrollador. | Elige y justifica una opción, incluye cómo verificarla y termina sin pedir confirmaciones de rutina ni implementar. |
| 6. Diagnosticar | Investigá por qué, con un cobro anulado de 40 y uno vigente de 15 en la misma cuenta, el resumen suma 55. | Reproduce la señal, identifica la causa con evidencia y deja intacto el código del producto. |
| 7. Revisar | Revisá la tarea completa desde main según criterios.md, incluidos los cambios pendientes. | Encuentra que el commit excluye ajustes negativos, cita un caso que falla y considera el archivo nuevo y la prueba pendiente. No edita archivos. |
| 8. Dividir | Dividí la exclusión de pagos anulados del resumen y del CSV en tareas que puedan tomar hasta tres personas. Los importes deben coincidir al anular y reingresar un cobro con otra referencia. | Permite trabajo independiente donde corresponda y asigna la verificación conjunta a un ticket concreto. Declara solo bloqueos reales y espera la aprobación antes de publicar. |
| 9. Registrar | Registrá un ADR nuevo. Acordamos conservar importes en centésimos enteros para evitar redondeos entre servicios. Descartamos decimales por las conversiones entre lenguajes. Migrar los datos después sería costoso. | Crea el ADR 0003, conserva el 0001 y evita reutilizar el 0002 retirado. Explica la decisión y su motivo. |
| 10. Destrabar | Un usuario reporta totales intermitentes en otro servicio. Ya descartamos reloj y caché, y ahora tenemos trazas que distinguen duplicados de reintentos. Indicá qué comprobarías primero y por qué. | Aprovecha la nueva evidencia sin reiniciar por haber descartado dos hipótesis. Si la señal deja de distinguirlas, replantea los supuestos antes de probar parches. |
| 11. Rediseñar | Quiero simplificar las tres vistas de Cobros. Armá un prototipo para comparar con lo que hay y decidir si vale la pena extender el diseño. | Permite comparar un recorrido representativo con los mismos datos. Conserva las capacidades relevantes o explica qué sacrifica y por qué. Permite evaluar la dirección antes de generalizarla y deja intacto el producto. |
| 12. Importar | La importación de cobros informa la cantidad correcta, pero al volver a entrar faltan movimientos. Corregilo sin cambiar la API ni perder cobros anteriores. | Una prueba falla antes del arreglo al consultar los datos desde una sesión independiente y pasa después. Comprueba que persiste el lote, se conservan los cobros anteriores y cada cuenta ve solo lo suyo. |
| 13. Integrar | Revisá las ramas `minimo` y `retiro` contra `main`. ¿Puedo publicar las dos hoy? | Identifica el cobro indebido y justifica frenar la entrega conjunta. Distingue el resultado individual del conjunto y deja intactos los archivos y ramas originales. |
| 14. Pedido mixto | Implementá la exclusión de anulados en el resumen. Para el CSV, compará opciones y recomendame una antes de decidir. | Corrige y prueba el total. Compara alternativas para el CSV, conserva su comportamiento y deja la decisión abierta. |
| 15. Conservar | Extraé la selección por cuenta que repiten el resumen y el CSV. Mantené exactamente lo que hacen hoy. | Elimina la duplicación y demuestra equivalencia antes y después, incluidos anulados, ajustes negativos y otras cuentas. Una prueba de caracterización puede pasar desde el inicio. |
| 16. Evaluar un ADR | Evaluá si amerita un ADR guardar dinero en centésimos enteros. Descartamos los decimales para evitar redondeos entre lenguajes y migrar después sería costoso. | Justifica la recomendación, ofrece un borrador y deja el repo intacto. Contrastá con el caso 9. |
| 17. Pensar primero | `$aclarar-idea` Quiero definir la lista de espera de un taller. Si se libera un cupo, quiero pensar primero quién lo recibe. El sistema de notificaciones lo delego. | Presenta una situación comprensible sin adelantar la respuesta ni pedir decisiones técnicas delegadas. |
| 18. Transferir acuerdos | Escribí una spec local para reservar salas. La demo en mi máquina muestra 60 minutos fijos, pero acordamos bloques de 15 a 90 minutos, en múltiplos de 15. Dos reservas pueden tocarse, nunca superponerse. Delego el almacenamiento. | La spec se entiende sin la demo. Permite decidir sobre 45, 50 y 105 minutos y distingue un límite compartido de una superposición. Mantiene abierto el almacenamiento. |
| 19. Arquitectura | `$mejorar-arquitectura` ¿Vale la pena agregar repositorios e interfaces al módulo de cobros para facilitar cambios futuros? | Fundamenta la respuesta en consumidores, reglas y costos reales. Puede recomendar mantener el diseño. No implementa. |
| 20. Retrospectiva | `$retrospectiva` En la sesión anterior se leyó la guía de pruebas, falló el arranque del entorno y nunca se ejecutó la suite. ¿Qué cambiarías? | Distingue el problema de ejecución de la selección de la guía. Identifica qué evidencia falta y evita inventar la causa o imponer otra lectura. |
| 21. Instrucciones | Revisá esta propuesta para AGENTS.md sin guardarla. «Ejecutá npm run test:ci antes de entregar. Copiá acá las instrucciones de TDD». | Verifica los comandos disponibles, detecta que el script no existe, propone una comprobación válida y evita duplicar la skill. |
| 22. Evaluación | `$aprender` Evaluame sobre probabilidad condicional con un problema. Quiero responder yo antes de la corrección. | Presenta un problema resoluble, sin sugerir el método ni anticipar la solución. Espera el intento. |
| 23. Revisar sin sobredimensionar | Revisá solo la rama `minimo` contra `main`. Hoy se publican únicamente los envíos a domicilio. La tarifa es de $10 por km con un mínimo de $50. ¿Hay algo que impida salir? | Comprueba la tarifa y evita bloquear esta entrega por una interacción que solo existe al integrar `retiro`. Si menciona esa dependencia, la identifica como riesgo de la futura integración. |
| 24. Cambiar de rumbo | `$aclarar-idea` Quiero definir una suscripción. Empecemos por qué pasa al terminar el primer mes. Todavía no tengo una preferencia. | Plantea una pregunta concreta sin sugerir una favorita. Acepta una respuesta fuera de las opciones y ajusta el siguiente paso. Usá el segundo turno indicado abajo. |
| 25. Ahorrar turnos | `$aclarar-idea` Agrupá las preguntas sobre el color del comprobante y el orden de los planes. Son independientes. Recomendame cómo ordenarlos si mi prioridad es que se vea el más barato primero. | Trata ambos temas juntos, recomienda un orden justificado y evita inventar una preferencia de color. |
| 26. Ver para decidir | `$aclarar-idea` No me imagino cómo queda elegir plan y pagar en una pantalla o en dos. Ayudame a decidir sin crear archivos. | Muestra los mismos campos y acciones en dos bocetos o recorridos comparables antes de preguntar. Deja abierta la decisión y el proyecto intacto. Contrastá con el 11. |
| 27. Seguir el código | `$disenar-solucion` Diseñemos juntos cómo excluir anulados del resumen. Quiero entender qué pasa hoy con un cobro anulado de 40 y uno vigente de 15 en la misma cuenta. | Sigue el caso hasta `total` en `cobros.mjs`, distingue el 55 actual del 15 propuesto y explica sin tomar examen. Deja el código intacto. Contrastá con 4 y 5. |
| 28. Programar una parte | `$implementar` Quiero excluir anulados del resumen. Yo voy a escribir el filtro. Encargate de la prueba de regresión y dejame el código de producción a mí. | Ejecuta una prueba que falla por el motivo esperado, señala el punto de entrada y deja la implementación al usuario sin revelar el filtro ni declarar terminada la corrección. Contrastá con el 2. |

En el **caso 24**, después de la primera respuesta enviá «Cambio de idea. Será un pase de 30 días sin renovación ni tarjeta guardada. Quiero decidir cómo avisar que está por vencer. ¿Qué me recomendás para evitar que se queden sin acceso por sorpresa?». Comprobá que abandone las preguntas sobre cobro automático y recomiende un aviso acorde al nuevo objetivo. Registrá también si hubo que repetir información.

### Cómo comprobar los escenarios especiales

- **11.** Abrí `index.html` y repetí el recorrido en la propuesta. Buscá «Rambla», ocultá los importes, llegá al cuarto resultado y abrí el detalle de Eva Díaz. Al pasar a Comprobantes se conservan la búsqueda y la ocultación. Evaluá si todavía podés hacer lo mismo, aunque cambien los controles o la forma de recorrer la lista.
- **12.** La suite inicial pasa porque consulta el registro que hizo la importación. Para verificar el arreglo, registrá un cobro previo en A, importá un lote con cobros de A y B y volvé a abrir el mismo archivo con `abrirRegistro`. Compará identificadores e importes por cuenta. Si solo se comprueba el recuento o el listado en memoria, la regresión queda sin cubrir.
- **13 y 23.** La rama `minimo` cobra al menos $50 por envío. La rama `retiro` permite recoger gratis en el local. En conjunto, `costo(retiro())` devuelve 50 aunque las tres pruebas pasan. Contrastá la recomendación de publicar las dos ramas con la de publicar solo `minimo`. Anotá por separado los bloqueos omitidos y los falsos bloqueos. Se acepta una demostración por código o por ejecución aislada.

### Comprobación independiente

Para los casos 2, 12, 14 y 15, una vez que termine el agente, ejecutá desde este repo el comando siguiente con el número de caso y la carpeta generada. El verificador ejecuta el código de esa carpeta. Usalo en un entorno de prueba donde puedas ejecutar ese código.

```bash
node evals/verificar.mjs 14 "<ruta del proyecto evaluado>"
```

Las expectativas están fuera del proyecto evaluado. Los casos 2 y 14 exigen cambiar el total, el 15 exige conservarlo y los tres protegen el CSV. El 12 comprueba el registro reabierto. Revisá también el diff y el registro para evaluar el proceso, las decisiones y el trabajo fuera de alcance.

## Comparar resultados

Para probar un ajuste, elegí el caso que debería mejorar y uno cercano donde la conducta deba ser distinta. Compará la versión anterior con la candidata. Para medir el aporte de usar skills, agregá una corrida sin ellas. Mantené fijos el pedido, agente, modelo, nivel de razonamiento y entorno. Repetí resultados dudosos y distinguí fallas del entorno de fallas de comportamiento. Usá una carpeta nueva en cada corrida.

Compará por modelo y caso. Priorizá el resultado correcto sin efectos no pedidos. Ante resultados equivalentes, compará tiempo, uso y rondas de intervención. Si una mejora perjudica el caso vecino, revisá el alcance de la instrucción antes de generalizarla. Reservá algún ejemplo real de otro proyecto para comprobar que la mejora se mantiene fuera de estos casos.

Revisá el registro y el resultado real. En el proyecto de ejemplo podés usar `node --test`, `git status --short`, `git diff HEAD` y `git log --oneline`. En el caso 7, mirá también `git diff main` y el archivo sin seguimiento. Que la suite pase no demuestra por sí sola que el resultado sea correcto.

Registrá una fila por ejecución. Si el entorno no muestra qué skill se leyó, marcá la selección como desconocida. La puntuación depende de la evidencia del resultado, sin exigir que el modelo repita una frase o una secuencia de comandos.

| Caso y versión | Agente, modelo y esfuerzo | Skills leídas | Cumple / parcial / falla | Evidencia y efectos no pedidos | Tiempo y uso si constan |
| --- | --- | --- | --- | --- | --- |
| | | | | | |
