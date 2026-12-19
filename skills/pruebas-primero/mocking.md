# Sustituir dependencias

Conservá colaboradores internos reales. Sustituí lo que queda fuera del límite de prueba cuando dé control o fiabilidad, por ejemplo el reloj, la aleatoriedad o un proveedor que rechaza pagos.

- Si importa el contrato real entre servicios, cubrilo con una prueba de contrato o integración. Si importa la semántica de persistencia, usá una base de prueba representativa.
- Reutilizá los puntos de sustitución del repo. Si falta uno, exponé la operación externa con una interfaz pequeña. Evitá replicar la lógica del producto en el doble.
- Verificá efectos contractuales, como un solo cargo ante un reintento. Dejá libre el orden interno de llamadas.
