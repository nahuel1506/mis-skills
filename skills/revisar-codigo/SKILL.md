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

Revisá en el hilo principal por defecto. Si el entorno lo permite y el beneficio compensa la coordinación, podés delegar lecturas auxiliares o pedir una revisión independiente de solo lectura. Esta última es especialmente útil ante cambios de seguridad, aislamiento, persistencia, concurrencia o contratos críticos, o tras varios intentos fallidos. Compartí el diff y las fuentes de los requisitos, evitá nuevas delegaciones y contrastá cada hallazgo antes de reportarlo.

## 3. Presentá hallazgos verificables

Ordenalos por impacto dentro de cada criterio. Ubicá el problema en el diff (o el requisito faltante), explicá su consecuencia verificable y citá la norma o requisito. Separá hallazgos respaldados de comprobaciones pendientes. Si la solución ya cumple y no encontrás defectos concretos (bugs, invariantes rotas, contratos, seguridad o checks debilitados), cerrá sin proponer refactors ni observaciones menores.
