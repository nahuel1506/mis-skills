---
name: disenar-solucion
description: Diseña en profundidad CÓMO construir una solución técnica sobre el código real, comparando alternativas, contratos, flujos y modos de fallo.
disable-model-invocation: true
---

# Diseñar cómo construirlo

1. **Anclá en el código real.** Inspeccioná los archivos, contratos, configuración y ADR reales que se verán afectados antes de proponer (no diseñes en abstracto).

2. **Aterrizá el diseño técnico (evitá quedarte en titulares).** Cubrí con precisión concreta los aspectos que importan para esta tarea:
   - **Componentes y límites:** qué módulos, servicios, endpoints o infraestructura se crean o modifican y cómo encajan en la arquitectura vigente. Evaluá si cada abstracción oculta complejidad real o solo delega.
   - **Contratos, datos y configuración:** interfaces, rutas, payloads, esquemas, nombres de métricas/eventos o variables de entorno relevantes (mostrá ejemplos desde la perspectiva del consumidor cuando importe).
   - **Flujo y modos de fallo:** recorrido de extremo a extremo, estados clave, timeouts, idempotencia, concurrencia, seguridad/privacidad y cómo se comporta el sistema si falla una dependencia.
   - **Recomendación técnica.** Si el usuario quiere razonar primero, planteá una pregunta neutral y esperá su respuesta. Si pide comparar o diseñar juntos, explicá qué se gana y qué se pierde con las alternativas viables y después recomendá una en la misma respuesta. Si te delega la elección, proponé directamente la solución que adoptarías para este repo y justificá por qué. Considerá mantener lo existente cuando sea viable y pedí una decisión solo si depende de las prioridades del usuario. Si la decisión es difícil de revertir o la discusión cambió varias veces de rumbo, considerá una segunda opinión independiente cuando el entorno lo permita y el beneficio justifique el costo. Para una revisión de solo lectura, compartí el problema, las restricciones y los archivos relevantes, sin anticipar tu conclusión.
   - **Ayuda visual para el usuario:** incluí una vista visual sobria (Mermaid o esquema compacto por defecto; UI interactiva inline si el entorno la soporta y aporta claridad real) siempre que el diseño involucre **interacción entre varias piezas/sistemas**, **estados con transiciones o fallos**, **transformación de datos paso a paso** o **contraste entre alternativas estructurales**. Omitila solo en ajustes lineales o puntuales.

3. **Iterá con franqueza y cerrá con criterio.** Si una alternativa elegida tiene una desventaja importante, mostrá el escenario donde falla y qué opción la resuelve. Si el usuario elige asumir ese riesgo, confirmá que entiende la consecuencia. Planteá las decisiones pendientes que requieran su criterio. Si falta evidencia, precisá qué podría resolver `$prototipar`. Cuando el diseño esté resuelto, cerralo directamente.
   - Resumí el diseño concreto (componentes, contratos, verificación y qué queda delegado al implementador).
   - **Evaluá proactivamente glosario y ADR:** aplicá `$modelar-dominio` para comprobar si surgieron términos nuevos de dominio o decisiones que ameriten crear, actualizar o eliminar un ADR existente. Si corresponde, proponé el borrador breve para confirmar si se guarda ahora (no esperes a que el usuario lo pida).
   - Si el hilo acumuló mucha exploración, sugerí bajar lo acordado a una spec (`$especificar`) y ejecutar la implementación en una sesión limpia.
