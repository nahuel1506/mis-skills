---
name: dividir-en-tareas
description: Divide planes, specs o entregas en tickets verificables con dependencias explícitas cuando el usuario pide tareas o tickets.
---

## División

Dividí lo acordado en entregas verticales verificables en sesiones independientes. Si solo se comprueban juntas, alcanza un ticket. Conservá criterios, excepciones y contratos. Incluí los acuerdos indispensables de referencias inaccesibles sin exponer datos privados. Comprobá la cobertura de la spec.

- Para trabajo paralelo, fijá contratos compartidos y asigná la verificación conjunta al primer ticket que pueda hacerla. Bloqueá solo por resultados imprescindibles. Justificá qué desbloquea cada refactor previo.
- En migraciones mecánicas amplias, expandí, migrá por lotes y contraé. Si comparten rama, incluí un ticket de integración final.

## Publicación

Si falta aprobación, presentá título, entrega, verificación y bloqueos por ticket y pedila para el conjunto. Con la división aprobada, publicá en orden de dependencias sin duplicar tickets existentes.

Usá el destino acordado o configurado y las etiquetas, dependencias y subtareas nativas. Por defecto guardá en `.scratch/<feature-slug>/issues/<NN>-<slug>.md` con este formato local.

```markdown
# <NN>: <título>

Status: ready-for-agent | blocked
Blocked by: <IDs bloqueantes, vacío si no hay>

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
