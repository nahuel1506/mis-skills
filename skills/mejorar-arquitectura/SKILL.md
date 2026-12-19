---
name: mejorar-arquitectura
description: Prioriza mejoras estructurales del código con evidencia, beneficio, riesgo y verificación.
disable-model-invocation: true
---

## Localizá la fricción

En auditorías amplias, empezá por áreas con cambios frecuentes o difíciles de probar. Seguí una regla desde la entrada hasta su efecto. Compará qué decisiones se repiten y cuáles difieren por motivos del negocio. Contrastá con glosario y ADR.

Buscá complejidad dispersa entre consumidores, cambios que atraviesan muchos módulos y pruebas acopladas a detalles internos. Antes de eliminar una capa que parece delegar, identificá qué responsabilidad o acoplamiento reaparecería.

## Priorizá las propuestas

Para cada candidato, indicá qué caso y archivos muestran el problema, qué cambio se simplifica, qué habría que migrar y cómo verificar equivalencia. Si proponés una abstracción, compará qué debe conocer cada consumidor antes y después. Si contradice un ADR, justificá por qué cambió la decisión. Considerá controles automáticos para límites entre capas.

Mostrá dependencias o antes y después con un esquema compacto, salvo ajustes triviales. Para un informe visual aparte, consultá [HTML-REPORT.md](HTML-REPORT.md).

Terminá con una recomendación, incluso si conviene conservar la estructura. Sugerí `$disenar-solucion` o `$implementar` solo si hay una mejora que valga la pena continuar.
