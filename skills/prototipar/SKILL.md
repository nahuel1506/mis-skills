---
name: prototipar
description: Prueba interacciones, lógica o variantes con experimentos descartables. Omitir en comparaciones teóricas.
---

Definí qué observación resolvería la duda y construí el experimento mínimo para obtenerla.

- Para lógica puede bastar un script. Consultá [LOGIC.md](LOGIC.md) si conviene explorar estados de forma interactiva y [UI.md](UI.md) para probar una interfaz.
- Aislá el experimento en `.scratch/` o un directorio temporal. Usá datos de prueba en memoria, con persistencia temporal si es parte de la pregunta. Si necesita la aplicación real, seguí sus convenciones y habilitalo solo en desarrollo.

Mostrá cómo abrirlo y repetir el caso con sus entradas, acciones y resultados. Distinguí lo observado de lo simulado y lo pendiente de decidir. Si tocaste el proyecto, identificá qué retirar. Si debe conservarse, dejá una referencia recuperable. Pasá a producción, creá rama o commit o actualizá tickets solo por pedido.
