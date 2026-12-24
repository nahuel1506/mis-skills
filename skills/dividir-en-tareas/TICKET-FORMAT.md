# Formato local de tickets

Guardá cada ticket en `.scratch/<feature-slug>/issues/<NN>-<slug>.md`.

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
