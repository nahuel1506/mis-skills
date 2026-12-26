---
name: mejorar-arquitectura
description: Prioriza mejoras estructurales por beneficio, costo, riesgo y evidencia.
disable-model-invocation: true
---

En auditorías amplias, priorizá áreas con cambios frecuentes o difíciles de probar. Seguí una regla desde la entrada hasta su efecto. Contrastá con glosario y ADR para distinguir duplicación de diferencias de negocio.

Localizá decisiones dispersas, cambios que atraviesen módulos y pruebas acopladas a detalles internos. Mostrá el caso y los archivos. Compará qué tendría que entender o cambiar cada consumidor al conservar la estructura, simplificar localmente o adoptar la propuesta.

Si aclara responsabilidades o acoplamientos, mostrá el mismo caso antes y después con una vista renderizada o un enlace directo. ASCII solo por pedido. Si pidieron un informe visual, hacé la comparación ahí según [HTML-REPORT.md](HTML-REPORT.md).

Si hay motivos para explorar un rediseño y el alcance lo permite, partí de los requisitos. Evaluá aparte el costo de migrar y cómo verificar la transición. Indicá qué evidencia justificaría revisar los ADR afectados. Recomendá conservar lo actual si el costo supera el beneficio.

Al auditar, limitá las ediciones al informe que te hayan pedido. Pasá a `$disenar-solucion` o `$implementar` solo por pedido.

Usá subagentes si el beneficio para el encargo compensa su costo adicional. Pasales los límites y verificá lo que integres.
