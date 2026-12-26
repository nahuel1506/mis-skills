---
name: modelar-dominio
description: Aclara vocabulario de negocio y evalúa o registra glosarios y decisiones de arquitectura (ADR).
---

Seguí la convención local. Ubicá el contexto en `GLOSSARY-MAP.md` si existe. Por defecto usá `GLOSSARY.md` en la raíz y `docs/adr/`.

- [Glosario](GLOSSARY-FORMAT.md). Registrá o actualizá conceptos de negocio acordados. Si dos sentidos cambian una regla, mostrá el caso que los distingue. Distinguí lo que ocurre de lo que debería ocurrir. Preguntá si persiste la duda y usá el término acordado en adelante.
- [ADR](ADR-FORMAT.md). Proponelo si hubo alternativas reales, revertir la elección sería costoso y el motivo se perdería al leer solo el código. Si cambia una premisa, señalá qué decisión revisar. Sigue vigente hasta que se reemplace o retire.

Si solo se pidió aclarar un término, evaluar o proponer, respondé sin editar. Al registrar, guardá cada acuerdo al resolverlo salvo que el usuario prefiera guardar al cierre. Confirmá solo si falta autorización. Creá archivos con la primera entrada.

Usá subagentes si el beneficio para el encargo compensa su costo adicional. Pasales los límites y verificá lo que integres.
