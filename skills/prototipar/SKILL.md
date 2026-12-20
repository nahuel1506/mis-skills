---
name: prototipar
description: Prueba interacciones, lógica o variantes con experimentos descartables. Omitir en comparaciones teóricas y pedidos de solo implementación.
---

Si todavía se explora el objetivo, mostrá un recorrido que el usuario pueda cuestionar. Si ya hay una duda precisa, enfocá el experimento en distinguir alternativas. Ajustá la fidelidad a lo que se evalúa. Una secuencia puede aclarar el orden, pero para evaluar la interacción hace falta poder probarla.

- Para lógica puede bastar un script. Consultá [LOGIC.md](LOGIC.md) para explorar estados y [UI.md](UI.md) para probar una interfaz.
- Usá `.scratch/` o un directorio temporal. Trabajá con datos de prueba en memoria, con persistencia temporal si es parte de la pregunta. Si exige la aplicación real, seguí las convenciones del proyecto y habilitalo solo en desarrollo.

Probá el recorrido y explicá cómo repetirlo. Separá lo observado de lo simulado o pendiente. Si aparece una necesidad distinta, retomá la decisión desde ese hallazgo.

Si hubo una elección, resumí lo acordado de modo que se entienda sin abrir la demo. Incluí el motivo si lo conocés y un caso o fragmento si aporta precisión. Una preferencia visual no aprueba la lógica de negocio.

Identificá qué retirar del proyecto o dónde quedó la versión que pidió conservar. Solo por pedido incorporá cambios al producto, creá ramas o commits o actualizá tickets.
