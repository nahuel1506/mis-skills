---
name: mejorar-arquitectura
description: Audita el código para proponer mejoras estructurales priorizadas con evidencia, beneficio, riesgo y verificación.
disable-model-invocation: true
---

# Mejorar la arquitectura del código

## 1. Delimitá y explorá sin saturar el contexto

Si el alcance abarca todo el repo, empezá por áreas con cambios frecuentes, fricción visible o dificultad para probar. Consultá el glosario y los ADR vigentes para entender qué decisiones son deliberadas. Si el análisis de varios módulos se puede dividir en lecturas independientes y el beneficio compensa la coordinación, podés delegarlas a subagentes de solo lectura cuando el entorno lo permita. Pedí hechos con referencias al código y priorizá las mejoras en el hilo principal.

Para localizar la fricción, seguí una regla concreta desde la entrada hasta su efecto observable. Si hay varios caminos, compará dónde toman la misma decisión y dónde difieren por motivos del negocio.

Buscá oportunidades reales donde una interfaz más clara oculte complejidad hoy dispersa en consumidores, donde cambiar una regla obligue a tocar varios módulos o donde probar exija acoplarse a detalles internos. Si una capa o módulo parece solo delegar, evaluá qué complejidad o acoplamiento reaparecería al quitarlo y si responde a una separación de responsabilidades deliberada del proyecto.

## 2. Priorizá candidatos con evidencia

Para cada candidato, incluí:

- **Evidencia:** qué regla, contrato o caso muestra el problema y en qué archivos comprobarlo.
- **Beneficio:** qué cambio concreto se simplifica, qué rendimiento mejora o qué garantía puede probarse. Si proponés una abstracción, mostrá qué tendrían que saber o modificar sus consumidores antes y después.
- **Costo y riesgo:** qué consumidores, contratos o datos migrar. Si un ADR respalda la estructura actual, evaluá su motivo y qué evidencia justifica revisarlo.
- **Verificación:** cómo comprobar que conserva comportamiento. Si consolida una frontera entre capas o módulos, considerá blindarla con un check determinista (linter o test de arquitectura) y limpiar documentación obsoleta.

Si la estructura actual se justifica o el costo supera el beneficio, explicalo explícitamente en lugar de forzar un refactor.

## 3. Presentá y cerrá

Entregá los hallazgos priorizados en el chat con referencias al código. Incluí una vista visual sobria (Mermaid o esquema compacto por defecto; UI interactiva inline si el entorno la soporta y aporta claridad real) para mostrar el **antes/después** o las dependencias en los hallazgos principales; omitila solo en ajustes triviales. Si el alcance o el uso del informe justifican un artefacto visual aparte, consultá [HTML-REPORT.md](HTML-REPORT.md).

La revisión termina con la recomendación. Para diseñar una mejora en detalle sugerí `$disenar-solucion`, o para ejecutarla sugerí `$implementar` (idealmente en una sesión limpia por bloque aprobado).
