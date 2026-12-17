---
name: disenar-solucion
description: Diseña cómo construir una solución técnica, en conjunto o por delegación. Expone alternativas, contratos, flujos y modos de fallo relevantes.
disable-model-invocation: true
---

# Diseñar cómo construirlo

## 1. Ajustá la conversación al pedido

- **Quiere razonar primero.** Planteá una pregunta neutral y esperá su respuesta antes de adelantar alternativas o una solución.
- **Quiere comparar o diseñar juntos.** Explicá qué se gana y qué se pierde con las alternativas viables. Después recomendá una en la misma respuesta.
- **Delega la elección.** Proponé directamente la opción que adoptarías y justificá por qué.

## 2. Contrastá con las restricciones reales

Inspeccioná los archivos, contratos, configuración y ADR afectados. En un proyecto nuevo, partí del caso de uso y separá requisitos de supuestos. Considerá mantener lo existente si es viable. Si las opciones están parejas, señalá qué evidencia o prioridad cambiaría la recomendación.

Desarrollá los aspectos que necesita quien va a implementar.

- **Componentes y límites.** Qué cambia, cómo encaja y qué complejidad oculta cada abstracción.
- **Contratos y datos.** Interfaces, rutas, esquemas, eventos, configuración o métricas relevantes. Mostrá ejemplos desde la perspectiva del consumidor cuando importe.
- **Flujo y fallos.** Recorrido completo, estados, dependencias, tiempos de espera, reintentos, idempotencia, concurrencia, seguridad y privacidad según el riesgo.

Para interacciones entre sistemas, transiciones, transformaciones o alternativas estructurales, incluí un diagrama o esquema compacto. Usá una vista interactiva si aclara el comportamiento. Omití el gráfico en ajustes lineales.

## 3. Resolvé y cerrá

Si una elección tiene una desventaja importante, mostrá un caso donde falla y qué alternativa la evita. Si el usuario ya aceptó esa consecuencia, respetá la decisión. Pedí su criterio solo en cuestiones abiertas que dependan de sus prioridades. Si falta evidencia, precisá qué podría resolver `$prototipar`.

En decisiones costosas de revertir o discusiones que cambiaron varias veces de rumbo, considerá una segunda opinión si el entorno lo permite y el beneficio compensa. Para una revisión independiente de solo lectura, compartí problema, restricciones y archivos sin anticipar tu conclusión.

Cuando esté resuelto, resumí componentes, contratos, verificación y detalles delegados. Aplicá `$modelar-dominio` para evaluar glosario y ADR. Si corresponde, proponé un borrador. Confirmá si se guarda solo cuando todavía no se haya decidido. Si el hilo acumuló mucha exploración, sugerí `$especificar` para continuar en una sesión limpia. Implementá solo si también se pidió.
