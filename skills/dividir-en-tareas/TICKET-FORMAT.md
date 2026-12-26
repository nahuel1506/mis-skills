# Formato local de tickets

Guardá cada ticket en `.scratch/<feature-slug>/issues/<NN>-<slug>.md`. Si la tarea es exclusiva del usuario y puede empezar, omití `Status`.

```markdown
# <NN>: <título>

Status: ready-for-agent | blocked
Blocked by: <IDs bloqueantes, vacío si no hay>
<Para bloqueos sin ticket, indicá qué falta y quién lo resuelve.>

## Qué construir
<resultado verificable>

## Origen
<spec y sección, si existe>

## Contexto técnico
<ADR, contratos, puntos de entrada y exclusiones pertinentes. Si aplica, supuestos sin verificar y decisiones o tareas reservadas con su responsable.>

## Criterios de aceptación
- [ ] <resultado observable>

## Verificación
<dónde y cómo comprobarlo>
```
