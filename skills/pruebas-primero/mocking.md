# Sustituir dependencias

Conservá colaboradores internos reales. Sustituí lo que queda fuera del límite de prueba cuando dé control o fiabilidad, por ejemplo para fijar la hora o reproducir un fallo externo.

- Si importa el contrato real entre servicios, cubrilo con una prueba de contrato o integración. Si importa la semántica de persistencia, usá una base de prueba representativa.
- Si la conclusión depende de un comportamiento simulado, contrastalo con una fuente independiente válida para la versión en uso, como el contrato o una traza real anonimizada. Si falta evidencia, indicá qué queda sin confirmar.
- Reutilizá los puntos de sustitución del repo. Antes de introducir una interfaz para simular algo, evaluá si una prueba de integración cubre mejor la garantía. Evitá replicar la lógica del producto en el doble.
- Verificá los efectos que exige el contrato. Por ejemplo, si una operación debe ser idempotente, comprobá que repetirla no duplique su efecto. Dejá libre el orden interno de llamadas.
