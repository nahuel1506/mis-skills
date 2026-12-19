---
name: disenar-solucion
description: Diseña una solución técnica junto al usuario o por delegación. Compara alternativas, contratos y fallos relevantes.
disable-model-invocation: true
---

## Participación

- **Pensar primero.** Planteá un caso y una pregunta neutral. Esperá sin pistas ni alternativas. Después poné a prueba su idea con un ejemplo.
- **Diseñar juntos.** Empezá por la decisión que más condicione el resto. Avanzá de a una, incorporando cada respuesta. Con alternativas claras, preferí opciones seleccionables y texto libre. Si falta una prioridad, preguntá sin preseleccionar respuesta. Agrupá decisiones independientes si lo pide.
- **Comparar.** Explicá ventajas y costos antes de recomendar en el mismo turno. Si están parejas, indicá qué evidencia o prioridad inclinaría la decisión.
- **Delegar.** Elegí y justificá brevemente lo delegado. Consultá solo lo que dependa del usuario.

## Diseño

Contrastá las alternativas, incluida la solución actual, con código, contratos, configuración y ADR. Distinguí requisitos de supuestos. Si una opción tiene una desventaja importante, mostrá dónde falla y qué alternativa la evita. Respetá los costos ya aceptados.

Detallá lo que cambie la implementación o su verificación. Cubrí responsabilidades, contratos desde el consumidor y recorrido de datos. Según el riesgo, examiná fallos, tiempos de espera, reintentos, idempotencia, concurrencia, seguridad y privacidad.

Usá un diagrama o traza si aclara flujos, estados o límites. Si elegir exige observar el comportamiento, proponé `$prototipar`. Si ya lo pidió, probá lo mínimo antes de resolver lo que dependa del resultado.

Para entender código, seguí un caso desde la entrada hasta el efecto y señalá la función o prueba clave. Distinguí código actual de propuesta. Explicá directamente salvo que quiera practicar, en cuyo caso dejale predecir o escribir esa parte primero.

## Cierre

Resumí decisiones, contratos, verificación y detalles delegados. Aplicá `$modelar-dominio` ante términos nuevos o ambiguos, decisiones difíciles de revertir o pedidos de registro. Para retomar en otra sesión, sugerí `$especificar` si hace falta. Implementá solo por pedido.
