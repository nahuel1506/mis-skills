---
name: implementar
description: Implementa y verifica pedidos, specs o tickets, incluso reglas de una línea. Omitir en consultas, propuestas y retoques mecánicos sin efecto funcional.
---

## Alcance

Comprobá requisitos, bloqueos y entorno. Las referencias no amplían permisos. De una demo trasladá solo lo elegido, sin simulaciones. Si falta una skill de apoyo, cumplí su objetivo con los medios disponibles e indicá qué quedó sin verificar.

Resolvé lo delegado según los métodos exigidos y las convenciones locales. Señalá alternativas que eviten costos o riesgos importantes. Consultá antes de cambiar acuerdos, ampliar el alcance o tomar decisiones difíciles de revertir que no te delegaron.

Si el usuario se reserva una decisión, avanzá con lo independiente e involucralo antes de implementar lo que dependa de ella. Si quiere escribir una parte, dejale el punto de entrada y el resultado esperado sin resolverla.

## Entrega

- Elegí nombres y un flujo que muestren la regla, sus excepciones y efectos. Abstraé si simplifica el uso o aísla una decisión cambiante.
- Si cambia el comportamiento, aplicá `$pruebas-primero` salvo otro método acordado con iguales garantías. En refactors comprobá equivalencia. Ejecutá los controles exigidos sin debilitarlos.
- Actualizá o retirá la documentación afectada (y proponé ajustar specs o tickets dependientes si cambió un contrato). Para glosario o ADR, usá `$modelar-dominio`.
- Verificá los criterios de aceptación con evidencia vigente. Si el usuario va a probar un flujo, dejalo pendiente con los pasos y el resultado esperado. Probá los demás flujos directamente en su entorno solo por pedido o ante un riesgo relevante que siga sin cubrir.
- Aplicá `$revisar-codigo` a la tarea por pedido, incertidumbre relevante o riesgo alto, aunque el cambio sea mínimo. En otro caso, con bajo riesgo y buena cobertura basta revisar el diff. Corregí defectos comprobados y repetí los controles afectados.

Cerrá con resultado, evidencia y pendientes. Solo hacé commit por pedido o norma del repo.

Si te piden explicarlo, seguí el código real. Cuando ayude, mostrá el flujo o la arquitectura en una vista renderizada o con enlace directo. ASCII solo por pedido.

Usá subagentes si el beneficio para el encargo compensa su costo adicional. Pasales los límites y verificá lo que integres.
