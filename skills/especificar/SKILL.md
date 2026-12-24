---
name: especificar
description: Convierte acuerdos en una especificación verificable cuando el usuario la pide.
---

Escribí para una sesión nueva. Contrastá los acuerdos con el código, glosario y ADR. Incluí el contexto que la próxima sesión no pueda consultar, sin datos privados.

- **Alcance.** Para quién, qué cambia, exclusiones y decisiones reservadas al usuario.
- **Aceptación.** Resultados observables, condiciones y excepciones. Si hay ambigüedad, incluí un caso que distinga interpretaciones y su resultado acordado.
- **Diseño acordado (si aplica) y supuestos.** Incluí el motivo de cada decisión, qué cambio justificaría revisarla y los supuestos explícitos. Dejá abierto lo delegado a quien implemente. Los ejemplos y preferencias solo limitan las soluciones si así se acordó.
- **Verificación.** Dónde comprobar cada garantía dentro del límite de prueba acordado o existente. Explicá y confirmá cambios de garantías.

Cuando una vista visual o diagrama aclare una regla o flujo, usá un formato que se renderice en el destino (evitá ASCII salvo pedido). Reutilizá lo acordado si sigue vigente, manteniendo los criterios por escrito.

Si solo se pidió un borrador, marcá dudas y terminá ahí. Antes de cerrar, resolvé las que cambien la aceptación con quien corresponda. Si cambia el objetivo, revisá criterios y ejemplos afectados.

Usá el formato y destino pedidos o locales. En su defecto, `.scratch/<feature-slug>/spec.md`. Antes de publicar externamente, confirmá destino y resumen salvo pedido directo. Si el gestor usa etiquetas de listo para ejecutar (como `ready-for-agent`), no marques especificaciones padre que todavía deban dividirse en tickets. Devolvé ruta o enlace.

Si compensa el costo, podés delegar tareas o apoyo de otras skills a subagentes; verificá e integrá sus aportes.
