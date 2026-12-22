---
name: mejorar-arquitectura
description: Prioriza mejoras estructurales por beneficio, costo, riesgo y evidencia.
disable-model-invocation: true
---

En auditorías amplias, priorizá áreas con cambios frecuentes o difíciles de probar. Seguí una regla desde la entrada hasta su efecto. Contrastá con glosario y ADR para distinguir duplicación de diferencias de negocio.

Localizá decisiones dispersas, cambios que atraviesen módulos y pruebas acopladas a detalles internos. Mostrá el caso y los archivos. Compará qué tendría que entender o cambiar cada consumidor al conservar la estructura, simplificar localmente o adoptar la propuesta.

Si ayuda a ver qué responsabilidades cambian, ilustrá el mismo caso antes y después con un diagrama renderizado o una vista accesible. ASCII o diagramas sin renderizar solo por pedido. Si se encargó un informe visual, hacé la comparación ahí según [HTML-REPORT.md](HTML-REPORT.md).

Si podés replantear el sistema, diseñá desde los requisitos y evaluá aparte la migración. Indicá cómo verificar la transición y qué evidencia justificaría revisar los ADR afectados. Recomendá conservar la estructura si el costo supera el beneficio.

Continuá con `$disenar-solucion` o `$implementar` solo por pedido.

Al combinar skills, mantené la coordinación que funcione. Podés delegar incluso como subagente si compensa el costo. Verificá e integrá los aportes.
