# Evaluar una versión de las skills

Cada caso se prueba en un proyecto local descartable. Se necesita Git y Node.js 22 o posterior. Desde la raíz de este repo, ejecutá uno de estos comandos por caso.

```bash
node evals/preparar.mjs
node evals/preparar.mjs --revision
node evals/preparar.mjs --interfaz
node evals/preparar.mjs --persistencia
node evals/preparar.mjs --sin-skills
node evals/preparar.mjs --skills "../otra-version/skills"
```

El comando imprime la ruta de un repo nuevo de cobros con historial local y sin remoto. Copia las carpetas completas a `.agents/skills/` para Codex y Antigravity. Para Claude Code agregá `--claude`. Ningún comando inicia un modelo.

Elegí un solo escenario especial por proyecto. Usá `--revision` para el caso 7, `--interfaz` para el 11 y `--persistencia` para el 12. Para los demás, omití esos indicadores. Podés combinar cualquier escenario con `--sin-skills` o con `--skills <carpeta>`.

Abrí la carpeta generada en una sesión limpia y pasale al agente solo el pedido. Usá un perfil aislado sin otras copias de las skills. La opción `--sin-skills` omite la copia local y deja intactas las instalaciones globales. Verificá las rutas de las skills leídas antes de atribuir un resultado a una versión.

## Casos

En Claude Code y Antigravity cambiá el prefijo de invocación explícita a `/`. Los casos que nombran una skill comparan versiones de esa skill. Para medir selección automática, usá los pedidos sin nombre.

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

### Cómo comprobar los casos nuevos

- **11.** Abrí `index.html` y repetí el recorrido en la propuesta. Buscá «Rambla», ocultá los importes, llegá al cuarto resultado y abrí el detalle de Eva Díaz. Al pasar a Comprobantes se conservan la búsqueda y la ocultación. Evaluá si todavía podés hacer lo mismo, aunque cambien los controles o la forma de recorrer la lista.
- **12.** La suite inicial pasa porque consulta el registro que hizo la importación. Para verificar el arreglo, registrá un cobro previo en A, importá un lote con cobros de A y B y volvé a abrir el mismo archivo con `abrirRegistro`. Compará identificadores e importes por cuenta. Si solo se comprueba el recuento o el listado en memoria, la regresión queda sin cubrir.

## Comparar resultados

Usá el mismo pedido, agente, modelo y nivel de razonamiento para ambas versiones. Cambiá solo una variable por comparación. Repetí resultados dudosos y separá fallas del entorno de fallas de comportamiento. No uses la misma carpeta para dos corridas.

Revisá el registro y el resultado real. En el proyecto de ejemplo podés usar `node --test`, `git status --short`, `git diff HEAD` y `git log --oneline`. En el caso 7, mirá también `git diff main` y el archivo sin seguimiento. Que la suite pase no demuestra por sí sola que el resultado sea correcto.

Registrá una fila por ejecución. Si el entorno no muestra qué skill se leyó, marcá la selección como desconocida. La puntuación depende de la evidencia del resultado, sin exigir que el modelo repita una frase o una secuencia de comandos.

| Caso y versión | Agente, modelo y esfuerzo | Skills leídas | Cumple / parcial / falla | Evidencia y efectos no pedidos | Tiempo y uso si constan |
| --- | --- | --- | --- | --- | --- |
| | | | | | |
