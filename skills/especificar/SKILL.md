---
name: especificar
description: Convierte acuerdos en una spec verificable y autosuficiente cuando el usuario pide una especificación.
---

Redactá para una sesión nueva. Contrastá lo acordado con el código, glosario y ADR. Si cambió el rumbo, actualizá ejemplos, excepciones y criterios.

## Contenido adaptable

- **Objetivo y alcance.** Para quién, qué cambia, qué queda fuera y qué decide el usuario o quien implemente.
- **Aceptación.** Resultados observables, condiciones y excepciones. Si hay varias interpretaciones, incluí un caso que las distinga y su resultado acordado.
- **Diseño acordado.** Distinguí métodos obligatorios de ejemplos y preferencias. Si la spec excluye otra solución válida, comprobá qué acuerdo lo justifica. Resumí las referencias inaccesibles sin exponer datos privados.
- **Verificación.** Dónde comprobar cada garantía. Usá el límite de prueba acordado o uno existente. Explicá y confirmá cualquier cambio de garantías.

Si solo se pidió un borrador, marcá dudas y terminá en el medio indicado. Antes de cerrar la spec, resolvé las dudas que cambien la aceptación respetando quién decide.

Seguí el formato y destino pedidos o la convención local. En su defecto usá `.scratch/<feature-slug>/spec.md`. Antes de publicar externamente, confirmá destino y resumen salvo pedido de publicación directa. Distinguí las etiquetas de la spec de las de tickets `ready-for-agent`. Devolvé ruta o enlace.

## Coordinación

Usá subagentes cuando consideres que el beneficio para el encargo completo justifica el costo, incluso si tu propia tarea fue delegada. Elegí cómo coordinarlos, transmití las restricciones pertinentes e integrá y verificá sus aportes.
