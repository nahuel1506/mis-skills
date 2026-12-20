---
name: mejorar-arquitectura
description: Prioriza mejoras estructurales del código con evidencia, beneficio, riesgo y verificación.
disable-model-invocation: true
---

## Localizá la fricción

En auditorías amplias, empezá por áreas con cambios frecuentes o difíciles de probar. Seguí una regla desde la entrada hasta su efecto. Distinguí decisiones repetidas de diferencias justificadas por el negocio. Contrastá con el glosario y los ADR.

Buscá complejidad dispersa, cambios que atraviesan muchos módulos y pruebas acopladas a detalles internos. ¿Qué trabajo desaparecería al cambiar el reparto de responsabilidades y qué carga volvería a los consumidores?

## Priorizá las propuestas

Mostrá el caso y los archivos que evidencian cada problema. Compará qué necesita entender y modificar cada consumidor si se conserva la estructura, se simplifica localmente o se adopta la propuesta.

Si se pidió un informe visual, presentá la comparación ahí siguiendo [HTML-REPORT.md](HTML-REPORT.md). En los demás casos, si ayuda a ver qué responsabilidades cambian, ilustrá el mismo caso antes y después con un esquema renderizado en el chat o un enlace directo. Reservá los diagramas en ASCII o sin renderizar para pedidos explícitos.

Si se permite replantear el sistema, diseñá desde los requisitos vigentes y evaluá aparte el costo de migrar. Indicá cómo verificar la transición y, si afecta a un ADR, qué evidencia justificaría revisarlo.

Recomendá conservar la estructura si el costo supera el beneficio. Continuá con `$disenar-solucion` o `$implementar` solo por pedido.

## Coordinación

Elegí cómo organizar el trabajo según las necesidades del encargo. Usá subagentes cuando su aporte adicional justifique el costo, incluso en tareas delegadas. Al combinar skills, conservá la coordinación existente mientras siga siendo adecuada. Integrá y verificá los aportes.
