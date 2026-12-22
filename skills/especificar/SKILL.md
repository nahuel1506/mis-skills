---
name: especificar
description: Convierte acuerdos en una especificación verificable cuando el usuario la pide.
---

Escribí para una sesión nueva. Contrastá los acuerdos con el código, glosario y ADR. Incluí el contexto que la próxima sesión no pueda consultar, sin datos privados.

- **Alcance.** Para quién, qué cambia, exclusiones y decisiones reservadas al usuario.
- **Aceptación.** Resultados observables, condiciones y excepciones. Si hay ambigüedad, incluí un caso que distinga interpretaciones y su resultado acordado.
- **Diseño acordado.** Incluí el motivo de cada decisión y qué cambio justificaría revisarla. Dejá abierto lo delegado a quien implemente. Los ejemplos y preferencias solo limitan las soluciones si así se acordó.
- **Verificación.** Dónde comprobar cada garantía dentro del límite de prueba acordado o existente. Explicá y confirmá cambios de garantías.

Si un diagrama aclara la regla, usá uno que se renderice en el destino. Reutilizá el acordado si sigue vigente. Mantené los criterios por escrito. ASCII o diagramas sin renderizar solo por pedido.

Si solo se pidió un borrador, marcá dudas y terminá ahí. Antes de cerrar, resolvé las que cambien la aceptación con quien corresponda. Si cambia el objetivo, revisá criterios y ejemplos afectados.

Usá el formato y destino pedidos o locales. En su defecto, `.scratch/<feature-slug>/spec.md`. Antes de publicar externamente, confirmá destino y resumen salvo pedido directo. Reservá `ready-for-agent` para tickets. Devolvé ruta o enlace.

Al combinar skills, mantené la coordinación que funcione. Podés delegar incluso como subagente si compensa el costo. Verificá e integrá los aportes.
