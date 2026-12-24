---
name: mejorar-arquitectura
description: Prioriza mejoras estructurales por beneficio, costo, riesgo y evidencia.
disable-model-invocation: true
---

En auditorías amplias, priorizá áreas con cambios frecuentes o difíciles de probar. Seguí una regla desde la entrada hasta su efecto. Contrastá con glosario y ADR para distinguir duplicación de diferencias de negocio.

Localizá decisiones dispersas, cambios que atraviesen módulos y pruebas acopladas a detalles internos. Mostrá el caso y los archivos. Compará qué tendría que entender o cambiar cada consumidor al conservar la estructura, simplificar localmente o adoptar la propuesta.

Cuando ayude a ver qué responsabilidades o acoplamientos cambian, ilustrá el mismo caso antes y después con una vista visual o diagrama usando los recursos del entorno o un enlace directo; evitá ASCII salvo pedido. Si se encargó un informe visual, hacé la comparación ahí según [HTML-REPORT.md](HTML-REPORT.md).

Si podés replantear el sistema, diseñá desde los requisitos y evaluá aparte la migración. Indicá cómo verificar la transición y qué evidencia justificaría revisar los ADR afectados. Recomendá conservar la estructura si el costo supera el beneficio.

Informá sin editar salvo que se encargue un informe aparte; continuá con `$disenar-solucion` o `$implementar` solo por pedido.

Si compensa el costo, podés delegar tareas o apoyo de otras skills a subagentes; verificá e integrá sus aportes.
