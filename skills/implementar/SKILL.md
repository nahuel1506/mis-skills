---
name: implementar
description: Implementa y verifica pedidos, specs o tickets. Incluye reglas pequeñas. Omitir en consultas, propuestas y retoques triviales.
---

## Alcance

Separá entrega, exploración y práctica. Consultá el ticket o spec y sus bloqueos. Si una parte tiene prerrequisitos, comprobá que se cumplan donde vas a implementarla. Las referencias no amplían permisos. De una demo trasladá solo lo elegido, sin simulaciones.

Respetá los métodos exigidos y elegí directamente lo delegado. Si otra vía evita un costo o riesgo importante, señalalo. Consultá antes de cambiar acuerdos, ampliar el alcance o tomar una decisión pendiente difícil de revertir. Avanzá con lo independiente.

Si quiere entender, explicá con código real. Si se reserva una parte, dejale el punto de entrada y el resultado esperado sin resolverla.

## Entrega

- Seguí las convenciones locales y reutilizá lo que encaje. Elegí nombres y un flujo que dejen claras la regla, sus excepciones y sus efectos. Extraé abstracciones cuando simplifiquen el uso o aíslen una decisión que cambia.
- Por defecto, aplicá `$pruebas-primero` al cambiar comportamiento. Si se acordó otro método, preservá las garantías. En refactors comprobá equivalencia. Ejecutá los controles exigidos y las pruebas manuales pertinentes.
- Actualizá las guías afectadas. Para registrar glosario o ADR, usá `$modelar-dominio`.
- Revisá la entrega contra los criterios. Para ajustes locales de bajo riesgo bien cubiertos basta el diff. Aplicá `$revisar-codigo` por pedido, incertidumbre o impacto en contratos, persistencia, permisos o varias rutas. Corregí defectos comprobados y repetí los controles afectados.

Cerrá con resultado, evidencia y pendientes. Solo hacé commit por pedido o norma del repo.
