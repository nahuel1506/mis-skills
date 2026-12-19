---
name: especificar
description: Convierte acuerdos en una spec verificable y autosuficiente cuando el usuario pide una especificación.
---

Redactá para una sesión nueva. Reconstruí el acuerdo vigente y contrastá los hechos con código, glosario y ADR. Separá decisiones de alternativas descartadas. Aprobar el aspecto de una demo no implica aceptar su lógica.

## Contenido adaptable

- **Objetivo y alcance.** Para quién, qué cambia, qué queda fuera y qué se delega.
- **Aceptación.** Resultados observables, condiciones y excepciones. Ante interpretaciones distintas, incluí un caso que las distinga y su resultado acordado.
- **Diseño acordado.** Contratos, puntos de entrada y referencias pertinentes. Si una referencia es temporal o inaccesible, resumí la conclusión y sus límites sin exponer datos privados.
- **Verificación.** Dónde comprobar cada garantía. Reutilizá el límite acordado o uno existente. Explicá y confirmá cualquier cambio de garantías.

Resolvé dudas que afecten la aceptación antes de publicar. Seguí el formato y destino pedidos, las convenciones del proyecto o, por defecto, `.scratch/<feature-slug>/spec.md`. Para publicar externamente, confirmá destino y resumen salvo pedido explícito de publicación directa. Usá las etiquetas de referencia del proyecto, distinguiendo la spec de los tickets `ready-for-agent`. Devolvé ruta o enlace.
