---
name: mejorar-arquitectura
description: Prioriza mejoras estructurales del código con evidencia, beneficio, riesgo y verificación.
disable-model-invocation: true
---

## Localizá la fricción

En auditorías amplias, empezá por áreas con cambios frecuentes o difíciles de probar. Seguí una regla desde la entrada hasta su efecto. Distinguí decisiones repetidas de diferencias justificadas por el negocio. Contrastá con el glosario y los ADR.

Buscá complejidad dispersa, cambios que atraviesan muchos módulos y pruebas acopladas a detalles internos. ¿Qué trabajo desaparecería al cambiar el reparto de responsabilidades y qué carga volvería a los consumidores?

## Priorizá las propuestas

Mostrá el caso y los archivos que evidencian cada problema. Compará qué necesita entender y modificar cada consumidor si se conserva la estructura, se simplifica localmente o se adopta la propuesta. Usá un esquema si aclara la diferencia.

Si se permite replantear el sistema, diseñá desde los requisitos vigentes y evaluá aparte el costo de migrar. Indicá cómo verificar la transición y, si afecta a un ADR, qué evidencia justificaría revisarlo.

Recomendá conservar la estructura si el costo supera el beneficio. Para un informe visual aparte, consultá [HTML-REPORT.md](HTML-REPORT.md). Continuá con `$disenar-solucion` o `$implementar` solo por pedido.

## Coordinación

Usá subagentes cuando consideres que el beneficio para el encargo completo justifica el costo, incluso si tu propia tarea fue delegada. Elegí cómo coordinarlos, transmití las restricciones pertinentes e integrá y verificá sus aportes.
