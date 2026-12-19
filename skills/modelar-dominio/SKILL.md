---
name: modelar-dominio
description: Aclara términos del negocio y evalúa o registra acuerdos en el glosario y decisiones arquitectónicas en ADR.
---

Usá las rutas y convenciones del proyecto. Por defecto, buscá `GLOSSARY.md` en la raíz y los ADR en `docs/adr/`. Si existe `GLOSSARY-MAP.md`, ubicá el contexto antes de elegir glosario.

## Qué registrar

- **Glosario.** Solo términos propios del negocio con significado acordado. Conservá el vocabulario vigente. Si dos interpretaciones cambian una regla, mostrá un caso que las distinga. Separá el comportamiento actual del deseado y preguntá solo si persiste la duda.
- **ADR.** Proponelo si hubo alternativas reales, revertir la decisión sería costoso y el motivo se perdería al leer solo el código. Contrastá con los ADR vigentes.

## Registrá lo acordado

Si solo se pidió evaluar o proponer, ofrecé un borrador sin editar. Si ya se acordó guardar, respetá el momento elegido sin reconfirmar. Si falta decidirlo, consultá antes de escribir.

Al registrar, seguí [GLOSSARY-FORMAT.md](GLOSSARY-FORMAT.md) o [ADR-FORMAT.md](ADR-FORMAT.md) según corresponda. Creá archivos o directorios solo al registrar la primera entrada.
