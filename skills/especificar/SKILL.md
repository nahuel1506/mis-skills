---
name: especificar
description: Convierte acuerdos en una spec verificable y autosuficiente cuando el usuario pide una especificación.
---

Redactá para una sesión nueva. Contrastá lo acordado con el código, glosario y ADR. Si cambió el rumbo, actualizá ejemplos, excepciones y criterios.

## Contenido adaptable

- **Objetivo y alcance.** Para quién, qué cambia, qué queda fuera y qué decide el usuario o quien implemente.
- **Aceptación.** Resultados observables, condiciones y excepciones. Si hay varias interpretaciones, incluí un caso que las distinga y su resultado acordado.
- **Diseño acordado.** Conservá el motivo de las decisiones tomadas y los supuestos que, si cambian, justificarían revisarlas. Dejá abiertas las decisiones delegadas a quien implemente. Distinguí métodos obligatorios de ejemplos y preferencias. Si la spec excluye otra solución válida, comprobá qué acuerdo lo justifica. Resumí las referencias inaccesibles sin exponer datos privados.
- **Verificación.** Dónde comprobar cada garantía. Usá el límite de prueba acordado o uno existente. Explicá y confirmá cualquier cambio de garantías.

Si un diagrama aclara una regla, usá un formato que se renderice en el destino. Aprovechá el diagrama acordado si sigue vigente. Conservá los criterios de aceptación por escrito. Reservá los diagramas en ASCII o sin renderizar para pedidos explícitos.

Si solo se pidió un borrador, marcá dudas y terminá en el medio indicado. Antes de cerrar la spec, resolvé las dudas que cambien la aceptación respetando quién decide.

Seguí el formato y destino pedidos o la convención local. En su defecto usá `.scratch/<feature-slug>/spec.md`. Antes de publicar externamente, confirmá destino y resumen salvo pedido de publicación directa. Distinguí las etiquetas de la spec de las de tickets `ready-for-agent`. Devolvé ruta o enlace.

## Coordinación

Elegí cómo organizar el trabajo según las necesidades del encargo. Usá subagentes cuando su aporte adicional justifique el costo, incluso en tareas delegadas. Al combinar skills, conservá la coordinación existente mientras siga siendo adecuada. Integrá y verificá los aportes.
