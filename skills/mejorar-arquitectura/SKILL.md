---
name: mejorar-arquitectura
description: Prioriza mejoras estructurales del código con evidencia, beneficio, riesgo y verificación.
disable-model-invocation: true
---

## Localizá la fricción

En auditorías amplias, empezá por áreas con cambios frecuentes o difíciles de probar. Seguí una regla desde la entrada hasta su efecto. Compará qué decisiones se repiten y cuáles difieren por motivos del negocio. Contrastá con glosario y ADR.

Buscá complejidad dispersa, cambios que atraviesan muchos módulos y pruebas acopladas a detalles internos. Preguntate qué trabajo podría desaparecer si cambiara el reparto de responsabilidades y qué carga volvería a los consumidores.

## Priorizá las propuestas

Mostrá qué caso y archivos evidencian el problema. Compará qué necesita entender y modificar cada consumidor antes y después. Si se permite replantear el sistema, diseñá desde los requisitos vigentes y después evaluá por separado el costo de migrar. Indicá cómo verificar la transición y qué evidencia justificaría revisar un ADR.

Compará con dejar el código como está o simplificarlo localmente. Si un esquema aclara el cambio de responsabilidades, mostrá el antes y el después. Para un informe visual aparte, consultá [HTML-REPORT.md](HTML-REPORT.md).

Si el costo supera el beneficio, recomendá conservar la estructura. Una auditoría termina con la recomendación. Continuá con `$disenar-solucion` o `$implementar` solo si se pidió ese paso.
