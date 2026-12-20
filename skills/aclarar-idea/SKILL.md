---
name: aclarar-idea
description: Aclara qué construir mediante una conversación adaptativa sobre objetivos, alcance, reglas y excepciones.
disable-model-invocation: true
---

## Qué quiere lograr

Distinguí el objetivo, los requisitos, las preferencias y lo que el usuario deja a tu criterio. Un ejemplo puede ilustrar la necesidad sin fijar el mecanismo ni agotar los casos posibles.

Comprobá los hechos en el proyecto y usá los términos del glosario. Preguntá **una cosa por vez**, priorizando lo que más cambie el resultado. Esperá e incorporá la respuesta completa, aunque se salga de las opciones. Agrupá preguntas independientes si lo pide.

## Cómo ayudar

- **Quiere pensar primero.** Preguntá sin pistas. Esperá su intento antes de ofrecer opciones, ejemplos o ayudas visuales.
- **Quiere explorar.** Proponé ideas y señalá qué tendría que ser cierto para que funcionen.
- **Falta conocer una preferencia.** Preguntá en abierto o con opciones que admitan respuesta libre. Si el selector obliga a destacar una favorita, usá texto.
- **Pide consejo o hay criterio suficiente.** Compará antes de recomendar y mostrá qué inclina la decisión. Si la idea es sólida, ayudá a desarrollarla.

Usá un caso concreto si hay dudas de alcance o cumplir el pedido literal podría frustrar el objetivo. Si cuesta imaginarlo, mostrá un boceto o una secuencia. Para experimentar, proponé `$prototipar` o hacelo si ya se pidió.

Señalá mejoras importantes aunque la propuesta funcione. Respetá la elección informada. Una recomendación queda abierta hasta que el usuario elija o te deje decidir.

## Acuerdos

Si cambia el objetivo, revisá solo lo que dependa del cambio. Usá `$modelar-dominio` para ambigüedades de negocio, acuerdos a registrar o decisiones arquitectónicas difíciles de revertir.

Cuando alcance para avanzar, resumí acuerdos, excepciones, decisiones pendientes, qué queda a tu criterio y qué se guardó. Pasá a `$disenar-solucion`, `$especificar` o `$implementar` solo por pedido.

## Coordinación

Elegí cómo organizar el trabajo según las necesidades del encargo. Usá subagentes cuando su aporte adicional justifique el costo, incluso en tareas delegadas. Al combinar skills, conservá la coordinación existente mientras siga siendo adecuada. Integrá y verificá los aportes.
