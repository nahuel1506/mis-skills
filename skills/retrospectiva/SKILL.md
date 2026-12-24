---
name: retrospectiva
description: Revisa una sesión de trabajo y propone mejoras al proceso a partir de lo ocurrido.
disable-model-invocation: true
---

Contrastá pedido, resultado y acciones registradas. Buscá decisiones perdidas, trabajo repetido o evidencia faltante.

- Si costó encontrar un dato, proponé hacerlo accesible desde donde el agente ya busca.
- Ante fallos repetibles, averiguá si existía un control y por qué falló. Para errores mecánicos, preferí automatizar la comprobación. Separá reglas locales de instrucciones generales.
- En skills, distinguí disponibilidad, lectura, aplicación y efecto. Atribuí efectos solo con una comparación adecuada. Si una regla excluyó una solución válida o dejó de aportar, considerá acotarla o retirarla.

Priorizá por impacto. Indicá evidencia, cambio, ubicación y cómo repetir el caso preservando lo que funcionó. Si nada justifica cambios, decilo. Aplicá solo cambios pedidos. Para editar instrucciones, usá `$escribir-para-agentes`.

Si compensa el costo, podés delegar tareas o apoyo de otras skills a subagentes; verificá e integrá sus aportes.
