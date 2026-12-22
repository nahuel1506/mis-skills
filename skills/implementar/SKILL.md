---
name: implementar
description: Implementa y verifica pedidos, specs o tickets, incluso reglas pequeñas. Omitir en consultas, propuestas y retoques triviales.
---

## Alcance

Comprobá requisitos, bloqueos y entorno según el pedido, ticket o spec. Las referencias no amplían permisos. De una demo trasladá solo lo elegido, sin simulaciones.

Resolvé lo delegado según los métodos exigidos y las convenciones locales. Señalá alternativas que eviten costos o riesgos importantes. Consultá antes de cambiar acuerdos, ampliar el alcance o tomar decisiones difíciles de revertir que no te delegaron.

Si el usuario se reserva una decisión, avanzá con lo independiente e involucralo antes de implementar lo que dependa de ella. Si quiere escribir una parte, dejale el punto de entrada y el resultado esperado sin resolverla.

## Entrega

- Elegí nombres y un flujo que muestren la regla, sus excepciones y efectos. Abstraé si simplifica el uso o aísla una decisión cambiante.
- Si cambia el comportamiento, aplicá `$pruebas-primero` salvo otro método acordado con iguales garantías. En refactors comprobá equivalencia. Ejecutá controles exigidos y pruebas manuales pertinentes.
- Actualizá las guías afectadas. Para registrar glosario o ADR, usá `$modelar-dominio`.
- Verificá los criterios de aceptación. Aplicá `$revisar-codigo` por pedido, incertidumbre o impacto en contratos, permisos, persistencia o varias rutas. En ajustes locales de bajo riesgo bien cubiertos basta revisar el diff. Corregí defectos comprobados y repetí los controles afectados.

Cerrá con resultado, evidencia y pendientes. Solo hacé commit por pedido o norma del repo.

Si te piden explicarlo, seguí el código real. Cuando ayude, mostrá una vista o diagrama renderizado. ASCII o diagramas sin renderizar solo por pedido.

Al combinar skills, mantené la coordinación que funcione. Podés delegar incluso como subagente si compensa el costo. Verificá e integrá los aportes.
