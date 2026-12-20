---
name: dividir-en-tareas
description: Divide planes, specs o entregas en tickets verificables con dependencias explícitas cuando el usuario pide tareas o tickets.
---

## División

Preferí entregas verticales verificables en sesiones independientes. Si varias piezas solo se comprueban juntas, considerá un único ticket. Conservá criterios, excepciones, contratos y partes reservadas al usuario. Resumí las referencias inaccesibles sin exponer datos privados.

- Priorizá las dudas que puedan invalidar varias tareas. Si falta una decisión u otra condición imprescindible, bloqueá solo lo que dependa de ella e indicá qué permitiría empezar. Justificá qué desbloquea cada refactor previo.
- Para trabajo paralelo, fijá los contratos compartidos y asigná la verificación conjunta al primer ticket que pueda hacerla. En migraciones, preservá la compatibilidad necesaria. Si los lotes comparten rama, asigná también la integración final.
- Si cambió el objetivo, revisá los bloqueos y criterios afectados. Ante un ciclo, separá el contrato compartido o reuní las piezas interdependientes.

Comprobá que cada criterio tenga un responsable y una verificación, incluidos los efectos entre tickets.

Al presentar el plan, si ayuda a entender los bloqueos o el trabajo en paralelo, usá la vista del gestor o mostrá un mapa renderizado de las dependencias relevantes. Reservá los diagramas en ASCII o sin renderizar para pedidos explícitos.

## Publicación

Si solo se pidió planificar, terminá con la propuesta. Para publicar, pedí aprobación del conjunto mostrando títulos, entregas, verificaciones y bloqueos, salvo que ya esté aprobado o se haya pedido publicación directa. Publicá en orden de dependencias, sin duplicar tickets ni cerrar el padre.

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

Devolvé las referencias e indicá qué tickets pueden empezar.

## Coordinación

Elegí cómo organizar el trabajo según las necesidades del encargo. Usá subagentes cuando su aporte adicional justifique el costo, incluso en tareas delegadas. Al combinar skills, conservá la coordinación existente mientras siga siendo adecuada. Integrá y verificá los aportes.
