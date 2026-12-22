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

Si ayuda a decidir, acompañá la pregunta con un boceto, imagen, diagrama o demo que muestre qué cambia para el usuario. Reutilizá lo que sirva. Mostralo renderizado o con enlace directo. Diagramas en ASCII o sin renderizar solo por pedido. Para experimentar, proponé `$prototipar` o hacelo si ya se pidió.

## Acuerdos

Una recomendación queda abierta hasta que el usuario elija o delegue. Resolvé lo delegado. Si cambia el objetivo, revisá solo lo afectado. Usá `$modelar-dominio` para ambigüedades de negocio, acuerdos a registrar o decisiones difíciles de revertir.

Cuando alcance para avanzar, resumí acuerdos, excepciones, pendientes, quién decide y qué se guardó. Pasá a `$disenar-solucion`, `$especificar` o `$implementar` solo por pedido.

Al combinar skills, mantené la coordinación que funcione. Podés delegar incluso como subagente si compensa el costo. Verificá e integrá los aportes.
