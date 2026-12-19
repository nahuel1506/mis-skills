---
name: especificar
description: Convierte acuerdos en una spec verificable y autosuficiente cuando el usuario pide una especificación.
---

Redactá para una sesión nueva. Contrastá los acuerdos con el código, glosario y ADR. Si cambió el rumbo, revisá también ejemplos, excepciones y criterios derivados. Dejá fuera las condiciones que perdieron su motivo.

## Contenido adaptable

- **Objetivo y alcance.** Para quién, qué cambia, qué queda fuera, qué se delega y qué se reserva el usuario.
- **Aceptación.** Resultados observables, condiciones y excepciones. Ante interpretaciones distintas, incluí un caso que las distinga y su resultado acordado.
- **Diseño acordado.** Distinguí métodos obligatorios de ejemplos y preferencias. Si otra solución cumple el objetivo pero la spec la rechaza, comprobá qué acuerdo justifica excluirla. Resumí las referencias inaccesibles sin exponer datos privados.
- **Verificación.** Dónde comprobar cada garantía. Reutilizá el límite acordado o uno existente. Explicá y confirmá cualquier cambio de garantías.

Si solo se pidió un borrador, marcá dudas abiertas y terminá en el medio solicitado. Para una entrega definitiva, resolvé las que cambien la aceptación. Respetá formato y destino indicados o las convenciones del proyecto. En su defecto, usá `.scratch/<feature-slug>/spec.md`.

Antes de publicar externamente, confirmá destino y resumen salvo pedido explícito de publicación directa. Distinguí las etiquetas de una spec de las de tickets `ready-for-agent`. Devolvé ruta o enlace.
