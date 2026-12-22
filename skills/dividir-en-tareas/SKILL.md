---
name: dividir-en-tareas
description: Divide una entrega en tickets verificables con dependencias explícitas cuando se piden tareas.
---

## División

Preferí entregas verticales verificables en sesiones independientes. Agrupá lo que solo se pueda comprobar junto. Conservá excepciones, contratos y partes reservadas al usuario. Incluí el contexto que otra sesión no pueda consultar, sin datos privados.

- Priorizá dudas que afecten varios tickets. Si falta un requisito o una decisión que se reservó el usuario, bloqueá solo lo que dependa de eso e indicá cómo destrabarlo. Dejá al implementador las decisiones delegadas. Justificá qué desbloquea cada refactor previo.
- Asigná cada criterio y su verificación a un ticket. Para trabajo paralelo, fijá contratos compartidos y verificá su interacción en el primer ticket que lo permita. Si comparten rama, asigná la integración final. En migraciones, preservá la compatibilidad necesaria.
- Ante un ciclo, separá el contrato común o reuní las piezas. Si cambia el objetivo, revisá bloqueos y criterios afectados.

Si cuesta ver los bloqueos o qué puede avanzar en paralelo, usá la vista del gestor o un mapa renderizado de dependencias. ASCII o diagramas sin renderizar solo por pedido.

## Publicación

Si solo se pidió planificar, terminá con la propuesta. Para publicar, confirmá títulos, entregas, verificaciones y bloqueos en conjunto, salvo aprobación previa o pedido directo.

Publicá en orden de dependencias, sin duplicar tickets ni cerrar el padre. Usá el destino acordado o configurado y sus etiquetas, dependencias y subtareas nativas. Devolvé las referencias e indicá qué puede empezar.

Sin destino definido, guardá en `.scratch/<feature-slug>/issues/<NN>-<slug>.md`.

```markdown
# <NN>: <título>

Status: ready-for-agent | blocked
Blocked by: <IDs bloqueantes, vacío si no hay>
<Si hay bloqueos sin ticket, indicá aquí qué falta para empezar.>

## Qué construir
<resultado verificable>

## Origen
<spec y sección, si existe>

## Contexto técnico
<ADR, contratos, puntos de entrada y exclusiones pertinentes>

## Criterios de aceptación
- [ ] <resultado observable>

## Verificación
<dónde y cómo comprobarlo>
```

Al combinar skills, mantené la coordinación que funcione. Podés delegar incluso como subagente si compensa el costo. Verificá e integrá los aportes.
