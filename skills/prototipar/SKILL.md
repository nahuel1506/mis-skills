---
name: prototipar
description: Prueba interacciones, lógica o variantes con experimentos descartables. Omitir en comparaciones teóricas y pedidos de solo implementación.
---

Si el objetivo sigue abierto, mostrá un recorrido que el usuario pueda cuestionar. Ajustá la fidelidad a la pregunta. Una secuencia puede aclarar el orden, pero para evaluar una interacción hace falta poder probarla.

Si el prototipo es visual, mostrá la propia demo o dejala lista para abrir. Usá animación o 3D si permiten apreciar mejor lo que se evalúa. Reservá los diagramas en ASCII o sin renderizar para pedidos explícitos.

- Para lógica puede bastar un script. Consultá [LOGIC.md](LOGIC.md) para explorar estados y [UI.md](UI.md) para probar una interfaz.
- Trabajá en `.scratch/` o un directorio temporal. Mantené los datos de prueba en memoria salvo que necesites evaluar la persistencia, en cuyo caso usá almacenamiento temporal. En la aplicación real, seguí sus convenciones y habilitá el prototipo solo en desarrollo.

Probá el recorrido y explicá cómo repetirlo. Separá lo observado de lo simulado y lo pendiente. Si surge otra necesidad, retomá la decisión desde ese hallazgo.

Si hubo una elección, resumí lo acordado de modo que se entienda sin abrir la demo. Incluí el motivo si lo conocés y un caso o fragmento si aporta precisión.

Indicá qué retirar o dónde quedó la versión que se pidió conservar. Solo por pedido incorporá cambios al producto, creá ramas o commits o actualizá tickets.

## Coordinación

Elegí cómo organizar el trabajo según las necesidades del encargo. Usá subagentes cuando su aporte adicional justifique el costo, incluso en tareas delegadas. Al combinar skills, conservá la coordinación existente mientras siga siendo adecuada. Integrá y verificá los aportes.
