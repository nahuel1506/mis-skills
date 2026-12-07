---
name: revisar-codigo
description: Revisa cambios de una tarea, el árbol de trabajo, una rama o un PR contra las normas del repositorio y sus requisitos de origen.
---

## 1. Fijá el alcance

- **Tarea en curso:** cambios de la tarea (con o sin commit y archivos nuevos), excluyendo cambios ajenos aunque compartan archivo.
- **Árbol sin commit:** inspeccioná lo preparado y lo sin preparar por separado si hay ambos estados.
- **Rama o PR:** compará el destino con su base (o ancestro común del PR).

Preguntá solo si una ambigüedad cambia qué entra en la revisión.

## 2. Evaluá dos criterios

- **Normas:** contrastá el diff contra los estándares, ADR vigentes y código vecino del proyecto. Señalá defectos, riesgos (invariantes entre rutas que comparten estado y guardias faltantes en puntos de entrada), pruebas debilitadas o checks suprimidos, abstracciones innecesarias, desvíos silenciosos de arquitectura o documentación afectada que quedó desactualizada. Si un linter/check fiable ya cubre estilo, priorizá su resultado.
- **Especificación:** contrastá contra la spec, ticket o criterios acordados (buscá el origen vinculado si no se indicó). Señalá requisitos omitidos, implementaciones parciales/incorrectas o cambios fuera de alcance. Si falta la fuente, revisá normas e indicá qué quedó sin verificar.

Cuando interactúen varias reglas o casos límite, buscá un contraejemplo que se desprenda del contrato y pueda escapar a las pruebas existentes. Si hay una implementación de referencia fiable y comparable, usala para contrastar el comportamiento cuando sea viable.

Revisá en el hilo principal por defecto para aprovechar el contexto y la caché caliente (en cambios extensos podés usar subagentes de solo lectura —con menor razonamiento o un perfil más rápido que ofrezca el entorno— para lecturas auxiliares). Delegá la revisión completa a un subagente independiente **de solo lectura y capacidad equivalente** sobre el diff y las fuentes concretas (sin volver a delegar), cuando el entorno lo permita, solo si el valor de unos ojos independientes compensa perder la caché —por ejemplo, si el diff toca seguridad/aislamiento, persistencia/migraciones, concurrencia o contratos críticos, o si este hilo pasó por varios intentos fallidos o depuración larga—. Contrastá cada hallazgo devuelto contra el diff antes de reportarlo.

## 3. Presentá hallazgos verificables

Ordenalos por impacto dentro de cada criterio. Ubicá el problema en el diff (o el requisito faltante), explicá su consecuencia verificable y citá la norma o requisito. Separá hallazgos respaldados de comprobaciones pendientes. Si la solución ya cumple y no encontrás defectos concretos (bugs, invariantes rotas, contratos, seguridad o checks debilitados), cerrá sin proponer refactors ni observaciones menores.
