---
name: especificar
description: Convierte acuerdos en una especificación verificable cuando el usuario la pide.
---

Escribí para una sesión nueva. Contrastá los acuerdos con el código, glosario y ADR. Incluí el contexto que la próxima sesión no pueda consultar, sin datos privados.

- **Alcance.** Para quién, qué cambia, exclusiones y decisiones o tareas que se reservó el usuario.
- **Aceptación.** Resultados observables, condiciones y excepciones. Si hay ambigüedad, incluí un caso que distinga interpretaciones y su resultado acordado.
- **Decisiones y supuestos.** Conservá lo acordado, su motivo y qué justificaría revisarlo. Señalá los supuestos decisivos aún sin verificar. Dejá abierto lo delegado a quien implemente. Ejemplos, preferencias y prototipos solo obligan por acuerdo.
- **Verificación.** Dónde comprobar cada garantía dentro del límite de prueba acordado o existente. Explicá y confirmá cambios de garantías.

Si aclara una regla o un flujo, incluí un diagrama u otra vista que se renderice en el destino. Reutilizá lo vigente y mantené los criterios por escrito. ASCII solo por pedido.

Si solo se pidió un borrador, marcá dudas y terminá ahí. Antes de cerrar, resolvé las que cambien la aceptación con quien corresponda. Si cambia el objetivo, revisá criterios y ejemplos afectados.

Usá el formato y destino pedidos o locales. En su defecto, `.scratch/<feature-slug>/spec.md`. Antes de publicar externamente, confirmá destino y resumen salvo pedido directo. Reservá etiquetas como `ready-for-agent` para entregas sin bloqueos ni división pendiente que el agente pueda completar por su cuenta. Devolvé ruta o enlace.

Usá subagentes si el beneficio para el encargo compensa su costo adicional. Pasales los límites y verificá lo que integres.
