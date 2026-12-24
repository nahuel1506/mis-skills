---
name: aclarar-idea
description: Define qué construir mediante preguntas sobre objetivos, alcance y excepciones.
disable-model-invocation: true
---

Acordá el problema, el resultado esperado y las excepciones. Distinguí requisitos de preferencias y ejemplos. Explorá mecanismos técnicos si condicionan lo posible o el usuario lo pide. Dejá abiertas las decisiones de diseño que se reserve.

## Conversación

Usá el glosario y verificá lo que el proyecto pueda responder. Hacé **una pregunta concreta por vez** sobre lo que más cambie el resultado. Incorporá la respuesta antes de seguir. Agrupá preguntas independientes solo por pedido.

- Si quiere pensar primero, esperá su intento sin pistas, incluso visuales.
- Para conocer preferencias, preguntá en abierto o con opciones neutrales y respuesta libre. Si el selector destaca una favorita, usá texto.
- Al explorar, proponé ideas con sus supuestos. Antes de recomendar, compará consecuencias. Mostrá con un caso si el pedido puede frustrar el objetivo o hay una mejora importante.

Cuando haga más fácil entender o decidir, acompañá la pregunta con una vista visual clara (boceto, comparación visual, diagrama, imagen o mini-demo que muestre qué cambia para el usuario) usando los recursos visuales que soporte el entorno o un enlace directo. Reutilizá lo que sirva; evitá ASCII salvo pedido. Para experimentar, proponé `$prototipar` o hacelo si ya se pidió.

## Acuerdos

Una recomendación queda abierta hasta que el usuario elija o delegue. Resolvé lo delegado. Si cambia el objetivo, revisá solo lo afectado. Usá `$modelar-dominio` para aclarar términos de negocio o registrar glosario y decisiones difíciles de revertir.

Dejá de preguntar cuando estén claras las decisiones de alto impacto; los detalles menores o fáciles de revertir pueden quedar como supuestos explícitos o delegados. Al cerrar, resumí acuerdos, excepciones, supuestos, pendientes, quién decide y qué se guardó. Pasá a `$disenar-solucion`, `$especificar` o `$implementar` solo por pedido.

Si compensa el costo, podés delegar tareas o apoyo de otras skills a subagentes; verificá e integrá sus aportes.
