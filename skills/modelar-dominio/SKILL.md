---
name: modelar-dominio
description: Resuelve ambigüedades de vocabulario del negocio y evalúa o registra glosarios y decisiones de arquitectura (ADR).
---

Seguí las convenciones del proyecto. Si existe `GLOSSARY-MAP.md`, ubicá primero el contexto. Por defecto buscá `GLOSSARY.md` en la raíz y ADR en `docs/adr/`.

## Qué registrar

- **Glosario.** Registrá solo conceptos del negocio con significado acordado. Si dos sentidos cambian una regla, mostrá el caso que los distingue. Separá comportamiento actual de intención. Preguntá si persiste la duda y usá el término acordado en adelante.
- **ADR.** Proponelo si hubo alternativas reales, revertir la elección sería costoso y el motivo se perdería al leer solo el código. Si cambia una premisa, señalá qué decisión conviene revisar. El acuerdo sigue vigente hasta que se reemplace.

## Cuándo escribir

Si solo se pidió evaluar o proponer, respondé sin editar. Si se encargó registrar acuerdos, guardá cada uno al resolverlo salvo que se haya elegido guardar al cierre. Confirmá antes de escribir solo si la autorización quedó pendiente.

Seguí [GLOSSARY-FORMAT.md](GLOSSARY-FORMAT.md) o [ADR-FORMAT.md](ADR-FORMAT.md). Creá archivos o directorios con la primera entrada.

## Coordinación

Elegí cómo organizar el trabajo según las necesidades del encargo. Usá subagentes cuando su aporte adicional justifique el costo, incluso en tareas delegadas. Al combinar skills, conservá la coordinación existente mientras siga siendo adecuada. Integrá y verificá los aportes.
