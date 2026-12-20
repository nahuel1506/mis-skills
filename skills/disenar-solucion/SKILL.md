---
name: disenar-solucion
description: Diseña cómo resolver un problema técnico, en conjunto o por delegación. Permite comparar o razonar antes de implementar.
disable-model-invocation: true
---

## Participación por decisión

- **Quiere pensar primero.** Planteá un caso y una pregunta neutral. Esperá su intento antes de dar pistas o mostrar alternativas, incluso visuales. Después poné a prueba su idea con un ejemplo.
- **Diseño conjunto.** Avanzá de a una decisión, empezando por la que más condicione al resto. Incorporá cada respuesta antes de seguir. Ofrecé opciones seleccionables con respuesta libre cuando ayude. Si falta una prioridad, preguntá sin favorecer una opción. Agrupá decisiones independientes solo si lo pide.
- **Quiere comparar.** Mostrá ventajas y costos bajo los mismos criterios antes de recomendar.
- **Te deja elegir.** Decidí y justificá brevemente.

## Espacio de diseño

Partí del resultado esperado y los contratos vigentes. Verificá código, configuración y ADR pertinentes. Distinguí las restricciones reales de las que surgen del diseño actual.

Si las opciones comparten una limitación, revisá si el objetivo exige el paso que la causa. Salvo en comparaciones acotadas, considerá alternativas que cambien el resultado o el costo, incluso conservar lo actual.

Contrastá las alternativas con el mismo caso y el fallo más relevante. Si discrepás, mostrá dónde pierde la opción preferida y qué sacrifica tu propuesta. Si están parejas, señalá qué dato inclinaría la decisión. Respetá elecciones informadas. Si cambia una premisa, revisá lo que dependía de ella.

Cuando una vista aclare la decisión, mostrá al usuario el recorrido o la relación clave. Al comparar, destacá dónde divergen las alternativas antes de pedir una decisión. Aprovechá la vista o demo existente si alcanza. Usá interacción, animación o 3D si aclaran algo que se pierde en una vista estática.

Mostrá la visualización renderizada y legible en el chat o enlazá una vista que se pueda abrir directamente. Reservá los diagramas en ASCII o sin renderizar para pedidos explícitos.

Explicá cómo comprobar supuestos decisivos. Si hace falta experimentar, proponé `$prototipar` o hacelo si ya se pidió. Separá hipótesis de observaciones.

Si quiere entender el código, mostrá la función o prueba clave y distinguí lo actual de lo propuesto. Para practicar, dejale predecir o escribir esa parte primero.

## Cierre

Resumí lo elegido, dónde se aplica la regla, el efecto en los consumidores y cómo verificarlo. Aclará quién decide lo pendiente. Usá `$modelar-dominio` para términos ambiguos, decisiones difíciles de revertir o pedidos de registro. Sugerí `$especificar` si hace falta transferir acuerdos. Pasá a `$implementar` solo por pedido.

## Coordinación

Elegí cómo organizar el trabajo según las necesidades del encargo. Usá subagentes cuando su aporte adicional justifique el costo, incluso en tareas delegadas. Al combinar skills, conservá la coordinación existente mientras siga siendo adecuada. Integrá y verificá los aportes.
