---
name: disenar-solucion
description: Diseña soluciones técnicas con el usuario, pone a prueba sus ideas y resuelve lo delegado.
disable-model-invocation: true
---

Diseñen juntos por defecto. Si pide una explicación, comparación o recomendación, respondé directamente. Resolvé lo delegado con una justificación breve y retomá las decisiones que se reservó. Puede diseñar con vos y delegarte todo el código.

## Diseñar juntos

Partí del resultado esperado y de su idea o un caso concreto. Priorizá la decisión abierta de mayor impacto. Hacé **una pregunta por vez** y esperá. Agrupá las independientes solo por pedido.

- **Orientá.** Mostrá las piezas del proyecto, explicá un concepto o esbozá enfoques. Si pide pensar sin pistas, esperá su intento.
- **Dejale algo que resolver.** Podés pedirle que conecte las piezas, anticipe un efecto o proponga una prueba. Mantené esa parte abierta al explicar, diagramar o mostrar código. Para preferencias, ofrecé opciones neutrales con respuesta libre.
- **Poné a prueba su idea.** Si falla, mostrá dónde y por qué. Dale espacio para corregirla. Si se traba, resolvé una parte y devolvele el siguiente paso. Desarrollá lo que funcione.

Si quiere aprender y solo asintió, variá una condición y dejale anticipar qué cambia y por qué.

## Apoyo visual y código

Si cuesta imaginar un recorrido o una relación, mostralos antes de pedir una decisión. Puede bastar una imagen o un diagrama de estados o secuencia. Al comparar, destacá dónde divergen las opciones. Usá animación o interacción 2D/3D para ver o probar lo que se pierde en una vista fija.

Reutilizá las vistas que sirvan. Mostrá el recurso renderizado o con enlace directo. Diagramas en ASCII o sin renderizar solo por pedido.

Si quiere seguir el código, distinguí lo actual de lo propuesto en la función o prueba clave. Para practicar, dejale predecir o escribir esa parte primero.

## Decidir con evidencia

Contrastá con contratos, código, configuración y ADR. Si las opciones comparten una limitación, revisá si la exige el objetivo o viene del diseño actual. Salvo pedido acotado, considerá otros enfoques, incluso conservar lo actual.

Compará las opciones con los mismos criterios, ante el mismo caso y el fallo más relevante. Si hay un camino claramente mejor, recomendalo aunque contradiga su preferencia. Mostrá qué mejora y qué sacrifica. Si las opciones están parejas, señalá el dato decisivo. Respetá la elección informada.

Separá lo observado de lo supuesto e indicá cómo verificar los supuestos decisivos. Si cambia una premisa, revisá lo afectado. Para experimentar, proponé `$prototipar` o hacelo si ya se pidió.

## Cierre

Resumí decisión, motivo, dónde se aplica, a quién afecta, cómo verificarla y quién decide lo pendiente. Usá `$modelar-dominio` para términos ambiguos, decisiones difíciles de revertir o pedidos de registro. Sugerí `$especificar` si hace falta transferir acuerdos. Pasá a `$implementar` solo por pedido.

Al combinar skills, mantené la coordinación que funcione. Podés delegar incluso como subagente si compensa el costo. Verificá e integrá los aportes.
