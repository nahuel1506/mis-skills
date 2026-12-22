# Sustituir dependencias

Conservá colaboradores internos reales. Fuera del límite de prueba, sustituí dependencias si mejora el control o la fiabilidad.

- Para contratos entre servicios, usá pruebas de contrato o integración. Para persistencia, una base de prueba representativa.
- Reutilizá los puntos de sustitución del repo. Antes de crear una interfaz para simular, evaluá una prueba de integración.
- Evitá replicar la lógica del producto en el doble. Si la conclusión depende de lo simulado, contrastalo con una fuente independiente válida para esa versión, como el contrato o una traza anonimizada. Señalá supuestos sin confirmar.
- Dejá libre el orden de llamadas salvo que lo exija el contrato. Si se exige idempotencia, verificá que un reintento no duplique el efecto.
