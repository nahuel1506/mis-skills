---
name: implementar
description: Implementa y verifica un pedido directo, una especificación o un ticket manteniendo coherencia arquitectónica e higiene de contexto.
disable-model-invocation: true
---

1. **Delimitá alcance y contexto.** Si el usuario referencia un ticket o spec, consultalo, indicá su título y verificá si tiene bloqueos pendientes. Leé solo el código, glosario y ADR necesarios para el alcance (buscá antes de abrir archivos enteros; si hace falta explorar muchas áreas del repo, delegá ese barrido a un subagente de solo lectura cuando el entorno lo permita). Resolvé los detalles locales con criterio propio; frená a consultar solo ante ambigüedades de alcance, contradicciones con un acuerdo/ADR vigente o decisiones difíciles de revertir (nueva dependencia/infraestructura o cambio incompatible de contrato o esquema).
2. **Implementá y verificá.** Mantené coherencia con los estándares, la arquitectura y los ADR del repo sin agregar abstracciones innecesarias (si detectás evidencia concreta para cambiar una convención estructural, proponelo con motivos y trade-offs). Cuando un cambio altere una regla o contrato documentado (ADR, guía de área, spec o tickets dependientes), actualizalo o proponé ajustarlo para evitar contradicciones en sesiones siguientes. Usá `pruebas-primero` para cambios de comportamiento (ajustando la granularidad al riesgo) y las comprobaciones del repo para cambios mecánicos o puramente visuales. Ejecutá las verificaciones exigidas sin suprimir checks ni debilitar garantías existentes salvo cambio acordado, y probá manualmente los flujos que lo requieran.
3. **Revisá y cerrá.** Aplicá `revisar-codigo` sobre el alcance de la tarea (cambios sin commit y archivos nuevos) y los criterios de aceptación. Corregí hallazgos verificados y repetí las comprobaciones afectadas. Al cerrar, indicá qué verificaste y qué quedó pendiente.

Creá un commit solo si el usuario lo pide o el flujo del repo lo establece. Si sigue otro ticket independiente, sugerí iniciar una sesión nueva o compactar antes de continuar.
