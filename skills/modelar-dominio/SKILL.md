---
name: modelar-dominio
description: Resuelve ambigüedades de vocabulario del negocio y evalúa o registra glosarios y decisiones de arquitectura (ADR).
---

Seguí las convenciones del proyecto. Por defecto, buscá `GLOSSARY.md` en la raíz y ADR en `docs/adr/`. Si existe `GLOSSARY-MAP.md`, ubicá primero el contexto.

## Qué registrar

- **Glosario.** Solo conceptos del negocio con significado acordado. Si dos sentidos cambian una regla, mostrá el caso que los distingue. Separá comportamiento actual de intención. Preguntá si persiste la duda y usá el término acordado en adelante.
- **ADR.** Proponelo si hubo alternativas reales, revertir la elección sería costoso y el motivo se perdería al leer solo el código. Si cambió una premisa de un ADR vigente, señalá qué decisión conviene revisar. Conservá el acuerdo hasta que se reemplace.

## Cuándo escribir

Si solo se pidió evaluar o proponer, ofrecé un borrador sin editar. Si se encargó registrar acuerdos, guardá cada uno al resolverlo, salvo que se haya elegido guardar al cierre. No vuelvas a pedir permiso por lo ya acordado. Si falta decidir si se guarda, confirmalo antes de escribir.

Al registrar, seguí [GLOSSARY-FORMAT.md](GLOSSARY-FORMAT.md) o [ADR-FORMAT.md](ADR-FORMAT.md). Creá archivos o directorios solo con la primera entrada.
