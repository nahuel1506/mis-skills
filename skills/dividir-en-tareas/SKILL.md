---
name: dividir-en-tareas
description: Divide una spec, plan o entrega en tickets verificables y autosuficientes con dependencias explícitas. Usar cuando el usuario pida dividir trabajo en tickets o tareas.
---

## 1. Diseñá la división

Partí de la conversación, la spec o el plan indicado. Consultá el código cuando aclare bloqueos o verificación.

- **Entregas verticales.** Cada ticket debe poder implementarse y verificarse en una sesión limpia, incluyendo las capas necesarias. Un solo ticket alcanza si las piezas solo se comprueban juntas.
- **Autosuficiencia.** Conservá criterios exactos, excepciones, contratos, puntos de entrada y referencias a la spec o ADR. Si el destinatario no puede abrir una referencia, incluí el acuerdo que necesita, respetando la confidencialidad. Comprobá que el conjunto cubra toda la spec.
- **Trabajo en paralelo.** Si varios tickets comparten un contrato, fijá qué pueden asumir entre sí y asigná la verificación conjunta al primero que pueda hacerla. Marcá un bloqueo solo si falta un resultado necesario para avanzar. Si una refactorización previa es imprescindible, explicá qué desbloquea.
- **Migraciones amplias:** cuando un cambio mecánico no quepa en recorridos completos, usá expandir → migrar por lotes → contraer, con un ticket final de integración si los lotes comparten rama.

## 2. Confirmá y publicá

Si falta aprobar la división, mostrá título, entrega, verificación y bloqueos de cada ticket y pedí aprobación del conjunto. Si ya se aprobó, publicá directamente. Si retomás una publicación parcial, comprobá qué se creó y completá lo pendiente sin duplicar tickets.

1. Respetá el destino acordado con el usuario o configurado en el proyecto. Por defecto, usá `.scratch/<feature-slug>/issues/<NN>-<slug>.md`.
2. Publicá en orden de dependencias usando bloqueos/subtareas nativas del gestor cuando existan y las etiquetas del proyecto (distinguiendo tickets desbloqueados de los bloqueados si el proyecto así lo usa). En local, usá:

```markdown
# <NN>: <título>

Status: ready-for-agent | blocked
Blocked by: <IDs bloqueantes, vacío si no hay>

## Qué construir
<resultado verificable>

## Origen
<spec y sección, cuando exista>

## Contexto técnico
<ADR, contratos, archivos/puntos de entrada y fuera de alcance relevantes; omitir si no aplica>

## Criterios de aceptación
- [ ] <resultado observable>

## Verificación
<límite o comprobación esperada>
```

3. Devolvé las referencias creadas e indicá qué tickets están desbloqueados para empezar primero. Conservá abierto el ticket padre.
