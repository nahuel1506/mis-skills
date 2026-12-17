---
name: prototipar
description: Construye un experimento descartable para probar una interacción, observar lógica o comparar variantes en funcionamiento. Omitir en comparaciones teóricas.
---

# Prototipo

Si el pedido es comparar argumentos, explicá las alternativas sin construir una demo. Para un prototipo, definí la pregunta y qué observación permitiría responderla. Elegí el artefacto más simple que pueda producir esa evidencia. Un script o una simulación puede alcanzar para una duda técnica. Consultá [LOGIC.md](LOGIC.md) para explorar estados de forma interactiva y [UI.md](UI.md) si hace falta evaluar una interfaz o comparar alternativas visuales.

Hacé el experimento reconocible como descartable y fácil de ejecutar (por defecto en `.scratch/` o un directorio temporal si es aislado). Mostrá los datos de entrada, las acciones y los cambios de estado que importan para poder repetir la observación. Usá datos de prueba y estado en memoria por defecto. Si la persistencia es parte de la pregunta, usá un entorno temporal. Si hace falta el contexto de la aplicación real, seguí las convenciones del repo y habilitá el prototipo solo en desarrollo.

Al cerrar, indicá dónde quedó el artefacto, cómo ejecutar el caso y qué se observó. Separá las conclusiones respaldadas de lo que todavía queda por probar o decidir. Si modificaste archivos del proyecto, listá qué cambios descartables conviene revertir o limpiar antes de pasar a implementación. Si la decisión pasa a otra sesión, dejá el caso reproducible, el resultado y los límites de lo simulado. Si pidió conservar el artefacto, incluí una referencia recuperable. Pasá a producción, creá una rama o commit o actualizá un ticket cuando el usuario lo pida.
