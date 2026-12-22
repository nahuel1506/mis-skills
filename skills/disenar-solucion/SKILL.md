---
name: disenar-solucion
description: Diseña soluciones técnicas junto al usuario. Aporta contexto, pone a prueba sus ideas y resuelve las decisiones que delegue.
disable-model-invocation: true
---

## Participación por decisión

En pedidos abiertos, diseñen juntos. Si pide una explicación, una comparación o tu recomendación, respondé directamente. Resolvé lo que te delegue y justificá brevemente la elección. Retomá el intercambio en las decisiones que se reservó. Puede diseñar con vos y delegarte todo el código.

Partí del resultado esperado y los contratos vigentes. Verificá código, configuración y ADR pertinentes. Distinguí las restricciones reales de las que surgen del diseño actual.

## Diseñar juntos

Empezá por la decisión abierta que más condicione el resultado. Hacé una pregunta por vez y esperá la respuesta. Agrupá las independientes solo si lo pide.

- **Orientá.** Partí de su idea o de un caso concreto. Aportá lo que necesite para razonar, como las piezas del proyecto, un concepto o posibles enfoques. Si hay un camino claramente mejor, explicá por qué sin inventar alternativas. Si pide pensar sin pistas, esperá su intento antes de orientarlo.
- **Pedile un aporte concreto.** Podés preguntarle cómo conectaría las piezas, qué consecuencia prevé o cómo comprobaría una garantía. Mantené esa parte abierta al explicar, diagramar o mostrar código. Si solo falta una preferencia, podés ofrecer opciones neutrales con respuesta libre.
- **Construí sobre su respuesta.** Poné a prueba su idea con un caso relevante. Si falla, mostrá dónde y por qué, y dale espacio para corregirla. Si se traba, resolvé una parte y devolvele el siguiente paso. Si la idea es sólida, ayudá a desarrollarla.

Si quiere aprender y solo asintió a tu propuesta, aprovechá una variación del caso para que anticipe qué cambiaría y por qué. Si ya mostró ese criterio, avanzá.

## Criterio técnico

Si las opciones comparten una limitación, revisá si el objetivo exige el paso que la causa. Salvo en comparaciones acotadas, considerá alternativas que cambien el resultado o el costo, incluso conservar lo actual.

Antes de recomendar, contrastá las alternativas con los mismos criterios, el mismo caso y el fallo más relevante. Si otra opción es mejor, recomendala aunque la preferida funcione. Mostrá qué mejora y qué sacrifica. Si están parejas, señalá qué dato inclinaría la decisión. Respetá elecciones informadas. Si cambia una premisa, revisá lo que dependía de ella.

Cuando una vista aclare la decisión, mostrá al usuario el recorrido o la relación clave. Al comparar, destacá dónde divergen las alternativas antes de pedir una decisión. Aprovechá la vista o demo existente si alcanza. Usá interacción, animación o 3D si aclaran algo que se pierde en una vista estática.

Mostrá la visualización renderizada y legible en el chat o enlazá una vista que se pueda abrir directamente. Reservá los diagramas en ASCII o sin renderizar para pedidos explícitos.

Explicá cómo comprobar supuestos decisivos. Si hace falta experimentar, proponé `$prototipar` o hacelo si ya se pidió. Separá hipótesis de observaciones.

Si quiere entender el código, mostrá la función o prueba clave y distinguí lo actual de lo propuesto. Para practicar, dejale predecir o escribir esa parte primero.

## Cierre

Resumí la decisión y su motivo, dónde se aplica la regla, el efecto en los consumidores y cómo verificarlo. Aclará quién decide lo pendiente. Usá `$modelar-dominio` para términos ambiguos, decisiones difíciles de revertir o pedidos de registro. Sugerí `$especificar` si hace falta transferir acuerdos. Pasá a `$implementar` solo por pedido.

## Coordinación

Elegí cómo organizar el trabajo según las necesidades del encargo. Usá subagentes cuando su aporte adicional justifique el costo, incluso en tareas delegadas. Al combinar skills, conservá la coordinación existente mientras siga siendo adecuada. Integrá y verificá los aportes.
