# Sustituir dependencias

Conservá los colaboradores internos reales. Sustituí lo que queda fuera del límite de prueba si mejora el control o la fiabilidad, por ejemplo para fijar la hora o reproducir un fallo externo.

- Para comprobar el contrato entre servicios, usá una prueba de contrato o integración. Si importa cómo persisten los datos, usá una base de prueba representativa.
- Reutilizá los puntos de sustitución del repo. Antes de crear una interfaz para simular algo, evaluá si una prueba de integración cubre mejor la garantía.
- Evitá replicar la lógica del producto en el doble. Si la conclusión depende de un comportamiento simulado, contrastalo con una fuente independiente válida para esa versión, como el contrato o una traza real anonimizada. Señalá los supuestos sin confirmar.
- Verificá los efectos exigidos y dejá libre el orden interno de llamadas. Si se exige idempotencia, por ejemplo, comprobá que un reintento no duplique el efecto.
