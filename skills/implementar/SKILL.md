---
name: implementar
description: Implementa y verifica pedidos, specs o tickets. Incluye reglas pequeñas. Omitir en consultas, propuestas y retoques triviales.
---

## Alcance

Consultá el ticket o la spec si existen. Verificá los bloqueos y prerrequisitos en el entorno de trabajo. Las referencias no amplían permisos. De una demo trasladá solo lo elegido, sin simulaciones.

Respetá los métodos exigidos y resolvé con autonomía lo delegado. Señalá alternativas que eviten costos o riesgos importantes. Consultá antes de cambiar acuerdos, ampliar el alcance o tomar una decisión pendiente difícil de revertir.

Si el usuario se reserva una decisión, involucralo antes de implementar lo que dependa de ella. Avanzá con lo independiente. Si se reserva escribir una parte, dejale el punto de entrada y el resultado esperado sin resolverla.

## Entrega

- Seguí las convenciones locales y reutilizá lo que encaje. Elegí nombres y un flujo que hagan visibles la regla, sus excepciones y sus efectos. Extraé abstracciones cuando simplifiquen el uso o aíslen una decisión que cambia.
- Al cambiar comportamiento, aplicá `$pruebas-primero` salvo que se haya acordado otro método que preserve las garantías. En refactors comprobá equivalencia. Ejecutá los controles exigidos y las pruebas manuales pertinentes.
- Actualizá las guías afectadas. Para registrar glosario o ADR, usá `$modelar-dominio`.
- Contrastá la entrega con los criterios. Aplicá `$revisar-codigo` por pedido, incertidumbre o impacto en contratos, persistencia, permisos o varias rutas. En los demás casos, una revisión del diff basta para ajustes locales de bajo riesgo bien cubiertos. Corregí defectos comprobados y repetí los controles afectados.

Cerrá con resultado, evidencia y pendientes. Solo hacé commit por pedido o norma del repo.

Si tenés a cargo la explicación que pidió el usuario, usá código real y, cuando aclare el recorrido, una vista existente o un diagrama renderizado. Reservá los diagramas en ASCII o sin renderizar para pedidos explícitos.

## Coordinación

Elegí cómo organizar el trabajo según las necesidades del encargo. Usá subagentes cuando su aporte adicional justifique el costo, incluso en tareas delegadas. Al combinar skills, conservá la coordinación existente mientras siga siendo adecuada. Integrá y verificá los aportes.
