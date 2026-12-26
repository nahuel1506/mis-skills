---
name: dividir-en-tareas
description: Divide una entrega en tickets verificables con dependencias explícitas cuando se piden tareas.
---

## División

Preferí entregas verticales verificables en sesiones independientes. Ajustá el tamaño al riesgo, la revisión y el paralelismo real. Agrupá lo que solo se pueda comprobar junto. Conservá contratos, excepciones, supuestos relevantes y lo que el usuario se reservó decidir o hacer.

- Priorizá dudas que afecten varios tickets. Bloqueá solo lo que dependa de un requisito o aporte pendiente. Indicá qué lo destraba y quién lo resuelve. Las decisiones delegadas a quien implemente no bloquean. Justificá qué habilita cada refactor previo.
- Asigná cada criterio y su verificación a un ticket. Para trabajo paralelo, fijá contratos compartidos y verificá su interacción en el primer ticket que lo permita. Si comparten rama, asigná la integración final. En migraciones, preservá la compatibilidad necesaria.
- Ante un ciclo, separá el contrato común o reuní las piezas. Si cambia el objetivo, revisá bloqueos y criterios afectados.

Si ayuda a ver el orden, los bloqueos o el paralelismo, mostrá la vista del gestor o un mapa de dependencias renderizado. ASCII solo por pedido.

## Publicación

Si solo se pidió planificar, terminá con la propuesta. Para publicar, confirmá títulos, entregas, verificaciones y bloqueos en conjunto, salvo aprobación previa o pedido directo.

Incluí en cada ticket qué entregar, origen, criterios observables, verificación, bloqueos y el contexto técnico que necesite otra sesión, sin datos privados. Reservá `ready-for-agent` o su equivalente para tickets sin bloqueos que el agente pueda completar por su cuenta.

Publicá en orden de dependencias sin duplicar tickets ni cerrar el padre. Usá el destino acordado o configurado y su formato, etiquetas y relaciones nativas. Sin destino definido, seguí [TICKET-FORMAT.md](TICKET-FORMAT.md). Devolvé las referencias e indicá qué puede empezar.

Usá subagentes si el beneficio para el encargo compensa su costo adicional. Pasales los límites y verificá lo que integres.
