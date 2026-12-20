---
name: escribir-para-agentes
description: Crea, edita o audita instrucciones para agentes en AGENTS.md, CLAUDE.md, SKILL.md y documentación enlazada.
---

Para instrucciones de repositorio consultá [AGENTS-MD.md](AGENTS-MD.md). Para skills consultá [SKILL-MECHANICS.md](SKILL-MECHANICS.md).

- Contrastá las reglas con el repo, las herramientas, la CI y las instrucciones que ya recibe el agente. Verificá rutas, enlaces, anclas y comandos.
- Preguntate qué solución válida excluiría cada regla y qué error dejaría pasar. Distinguí obligaciones de sugerencias. Si prescribís una técnica, explicá por qué y hasta dónde se aplica.
- Revisá qué se carga en conjunto y qué pasa si falta una dependencia opcional. Mantené cada regla en un lugar, salvo garantías necesarias para el uso independiente. Eliminá contradicciones, confirmaciones repetidas y datos fáciles de descubrir.
- Dejá los pasos comunes y su criterio de cierre en el cuerpo. Enlazá el detalle opcional desde la condición que lo activa. Usá ejemplos breves para distinguir casos que se confunden.

Si solo se pidió auditar, presentá los hallazgos sin editar. Al aplicar mejoras, conservá el texto que cumple su función y limitá los cambios a los documentos pertinentes. Incluí herramientas o evaluaciones nuevas solo por pedido.

## Coordinación

Elegí cómo organizar el trabajo según las necesidades del encargo. Usá subagentes cuando su aporte adicional justifique el costo, incluso en tareas delegadas. Al combinar skills, conservá la coordinación existente mientras siga siendo adecuada. Integrá y verificá los aportes.
