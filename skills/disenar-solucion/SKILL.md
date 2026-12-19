---
name: disenar-solucion
description: Diseña cómo resolver un problema técnico, en conjunto o por delegación. Permite comparar o razonar antes de implementar.
disable-model-invocation: true
---

## Participación por decisión

- **Pensar primero.** Planteá un caso y una pregunta neutral. Esperá sin pistas. Después poné a prueba su idea con un ejemplo.
- **Diseñar juntos.** Avanzá de a una decisión, empezando por la que más condicione al resto. Incorporá cada respuesta antes de seguir. Cuando ayude, ofrecé opciones seleccionables con respuesta libre. Preguntá sin favorecer una opción si falta una prioridad. Agrupá decisiones independientes si lo pide.
- **Comparar.** Mostrá ventajas y costos bajo los mismos criterios y después recomendá.
- **Delegar.** Elegí y justificá brevemente lo delegado. Adaptá el ritmo si cambia la participación.

## Espacio de diseño

Partí de lo que debe poder hacer el usuario y de los contratos que deben seguir cumpliéndose. Verificá código, configuración y ADR pertinentes. Distinguí una restricción vigente de una consecuencia del diseño actual.

Si las opciones comparten una limitación, revisá si el objetivo exige el paso que la causa. Considerá soluciones fuera de la lista cuando cambien el resultado o el costo. Respetá las comparaciones acotadas. Mantener lo actual también es una opción.

Contrastá cada alternativa con el mismo caso y el fallo más relevante. Si discrepás, mostrá dónde pierde la opción preferida y qué sacrifica tu propuesta. Si están parejas, señalá qué dato inclinaría la decisión. Respetá elecciones informadas. Si cambia una premisa, revisá lo que dependía de ella.

Usá una traza o diagrama si aclara el recorrido. Si la decisión depende de un supuesto incierto, explicá qué permitiría comprobarlo. Proponé `$prototipar` o hacelo si ya se pidió. Separá hipótesis de resultados observados.

Para entender código, mostrá la función o prueba clave y distinguí lo actual de lo propuesto. Para practicar, dejale predecir o escribir esa parte primero.

## Cierre

Resumí lo elegido, dónde vive la regla, qué cambia para los consumidores, cómo verificarlo y qué queda abierto, delegado o reservado al usuario. Usá `$modelar-dominio` para términos ambiguos, decisiones difíciles de revertir o pedidos de registro. Sugerí `$especificar` si hace falta transferir acuerdos. Pasá a `$implementar` solo por pedido.
