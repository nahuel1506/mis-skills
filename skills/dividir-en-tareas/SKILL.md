---
name: dividir-en-tareas
description: Divide planes, specs o entregas en tickets verificables con dependencias explícitas cuando el usuario pide tareas o tickets.
---

## División

Partí de los acuerdos vigentes. Preferí entregas verticales verificables en sesiones independientes. Si solo se comprueban juntas, alcanza un ticket. Conservá criterios, excepciones, contratos y partes reservadas al usuario. Resumí las referencias inaccesibles sin exponer datos privados.

- Para trabajo paralelo, fijá contratos compartidos y asigná la verificación conjunta al primer ticket que pueda hacerla. Justificá qué desbloquea cada refactor previo.
- Priorizá las dudas que puedan invalidar varias tareas. Si falta una decisión u otra condición imprescindible, bloqueá solo lo que dependa de ella e indicá qué permitiría empezar. Si cambió el objetivo, revisá los bloqueos y criterios afectados antes de reutilizar el plan.
- En migraciones amplias, elegí cortes que preserven la compatibilidad necesaria. Si los lotes comparten rama, asigná la integración final.

Comprobá que cada criterio tenga un responsable y una verificación, incluidos los efectos entre tickets. Si hay bloqueos circulares, separá el contrato compartido o reuní las piezas que se necesitan mutuamente.

## Publicación

Si solo se pidió planificar, terminá con la propuesta. Si falta aprobación, presentá títulos, entregas, verificaciones y bloqueos y pedila para el conjunto. Con aprobación o pedido explícito de publicación directa, publicá en orden de dependencias sin duplicar tickets ya creados.

Usá el destino acordado o configurado y las etiquetas, dependencias y subtareas nativas. Por defecto guardá en `.scratch/<feature-slug>/issues/<NN>-<slug>.md` con este formato local.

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

Devolvé las referencias, indicá qué tickets pueden empezar y dejá abierto el padre.
