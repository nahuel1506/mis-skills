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
- Si cambia el comportamiento, aplicá `$pruebas-primero` salvo otro método acordado con iguales garantías. En refactors comprobá equivalencia. Ejecutá controles exigidos —sin suprimir checks ni debilitar garantías salvo acuerdo— y pruebas manuales pertinentes.
- Actualizá o retirá la documentación afectada (y proponé ajustar specs o tickets dependientes si cambió un contrato). Para glosario o ADR, usá `$modelar-dominio`.
- Verificá los criterios de aceptación. Aplicá `$revisar-codigo` por pedido, incertidumbre o riesgo alto (seguridad/permisos, migraciones o cambios delicados de contrato, persistencia, concurrencia o varias rutas). En cambios rutinarios o locales de bajo riesgo bien cubiertos basta revisar el diff. Corregí defectos comprobados y repetí los controles afectados.

Cerrá con resultado, evidencia y pendientes. Solo hacé commit por pedido o norma del repo.

Si te piden explicarlo, seguí el código real. Cuando haga más claro un flujo o arquitectura, acompañalo con una vista visual o diagrama usando los recursos del entorno o un enlace directo; evitá ASCII salvo pedido.

Si compensa el costo, podés delegar tareas o apoyo de otras skills a subagentes; verificá e integrá sus aportes.
