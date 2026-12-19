---
name: escribir-para-agentes
description: Crea, edita o audita instrucciones para agentes en AGENTS.md, CLAUDE.md, SKILL.md y documentación enlazada.
---

Para instrucciones de repositorio consultá [AGENTS-MD.md](AGENTS-MD.md). Para skills consultá [SKILL-MECHANICS.md](SKILL-MECHANICS.md).

## Criterios de edición

- Contrastá cada regla con el repo, las herramientas, la CI y las instrucciones que ya recibe el agente. Verificá rutas, enlaces, anclas y comandos.
- Identificá qué error observable evita y qué solución válida podría excluir. Conservá intención y límites. Prescribí una secuencia solo si el orden importa. Preferí controles automáticos para reglas mecánicas.
- Revisá qué se carga en conjunto. Dejá cada regla en un lugar, salvo garantías necesarias en ejecuciones independientes. Eliminá contradicciones, confirmaciones repetidas y datos fáciles de descubrir.
- Incluí los pasos comunes y su criterio de cierre en el cuerpo. Enlazá el detalle opcional desde la condición que lo activa. Usá ejemplos breves solo si distinguen casos que se confunden.

En una auditoría, justificá los cambios mínimos necesarios. Si el texto ya cumple su función, conservalo.
