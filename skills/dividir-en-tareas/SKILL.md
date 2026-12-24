---
name: dividir-en-tareas
description: Divide una entrega en tickets verificables con dependencias explícitas cuando se piden tareas.
---

## División

Preferí entregas verticales verificables en sesiones independientes. Ajustá el tamaño al riesgo, la revisión y el paralelismo real; agrupá lo que solo se pueda comprobar junto y no partas una entrega que conviene resolver y revisar junta. Conservá excepciones, contratos, supuestos y partes reservadas al usuario. Incluí el contexto que otra sesión no pueda consultar, sin datos privados.

- Priorizá dudas que afecten varios tickets. Si falta un requisito o una decisión que se reservó el usuario, bloqueá solo lo que dependa de eso e indicá cómo destrabarlo. Dejá al implementador las decisiones delegadas. Justificá qué desbloquea cada refactor previo.
- Asigná cada criterio y su verificación a un ticket. Para trabajo paralelo, fijá contratos compartidos y verificá su interacción en el primer ticket que lo permita. Si comparten rama, asigná la integración final. En migraciones, preservá la compatibilidad necesaria.
- Ante un ciclo, separá el contrato común o reuní las piezas. Si cambia el objetivo, revisá bloqueos y criterios afectados.

Cuando ayude a ver el orden, los bloqueos o qué puede avanzar en paralelo, mostrá un mapa visual de dependencias (usando la vista del gestor o los recursos visuales que soporte el entorno; evitá ASCII salvo pedido).

## Publicación

Si solo se pidió planificar, terminá con la propuesta. Para publicar, confirmá títulos, entregas, verificaciones y bloqueos en conjunto, salvo aprobación previa o pedido directo.

Cada ticket debe dejar claros qué construir, origen, contexto técnico pertinente (ADR, contratos, puntos de entrada y exclusiones), criterios observables, verificación y bloqueos. Publicá en orden de dependencias, sin duplicar tickets ni cerrar el padre. Usá el destino acordado o configurado y sus etiquetas, dependencias y subtareas nativas; sin destino definido, seguí [TICKET-FORMAT.md](TICKET-FORMAT.md). Devolvé las referencias e indicá qué puede empezar.

Si compensa el costo, podés delegar tareas o apoyo de otras skills a subagentes; verificá e integrá sus aportes.
