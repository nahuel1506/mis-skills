---
name: modelar-dominio
description: Precisa el vocabulario del negocio (glosario) y registra decisiones deliberadas de arquitectura (ADR). Usar al acordar términos, registrar decisiones o cuando otra skill lo indique.
---

# Modelado del dominio

El código muestra el comportamiento actual. El glosario y los ADR explican la intención y los motivos.

- **Glosario (`GLOSSARY.md`):** fija el lenguaje compartido del negocio (qué es exactamente cada concepto del dominio y qué sinónimos evitar) para que código, interfaz, specs y agentes nombren igual las mismas cosas.
- **ADR (`docs/adr/`)** registra qué se eligió, por qué y qué se descartó. Conservá las decisiones vigentes salvo que el proyecto exija un historial inmutable.

Documentá lo que debería seguir siendo cierto tras cambiar la implementación. Cuando una regla se preste a dos interpretaciones, incluí un ejemplo que las distinga.

## Ubicación

Seguí las rutas declaradas en el proyecto. Si hay varios contextos, consultá `GLOSSARY-MAP.md`. Las rutas por defecto son `GLOSSARY.md` y `docs/adr/` en la raíz. Al registrar términos, consultá [GLOSSARY-FORMAT.md](GLOSSARY-FORMAT.md).

## Precisá términos y reglas

Contrastá el vocabulario con el glosario vigente. Aclará enseguida toda ambigüedad que cambie una regla o alcance usando casos concretos (y distinguí sentidos distintos entre contextos). Si una descripción contradice el código, distinguí qué pasa hoy de lo acordado. Preguntá cuál es el objetivo solo si sigue sin estar claro.

## Registrá lo acordado

Si el encargo es **solo evaluar o proponer**, indicá qué documentos se verían afectados, ofrecé el borrador si corresponde y terminá sin editar. Al registrar, respetá el momento acordado sin pedir una segunda confirmación.

- **Glosario:** actualizalo cuando un término de dominio y su significado estén acordados (creá el archivo solo al registrar el primero). No incluyas conceptos genéricos de programación.
- **ADR:** proponelo solo cuando la decisión esté tomada y cumpla **los tres criterios**:
  1. Cambiarla después tiene un costo relevante.
  2. Su motivo sería difícil de entender leyendo solo el código.
  3. Hubo una elección real entre alternativas.

Consultá los ADR vigentes del área. Para crear o editar uno, seguí [ADR-FORMAT.md](ADR-FORMAT.md), incluida la numeración histórica. Si el proyecto exige ADR inmutables, seguí su proceso de sustitución. En los demás casos aplicá estas reglas.

- **Si algo se borró o dejó de aplicar por completo:** eliminá el ADR obsoleto (y limpiá los enlaces que apuntaban a él) en vez de crear otro ADR contrario.
- **Si cambia una decisión dentro de un ADR vigente:** editá ese mismo ADR, actualizá su última fecha de modificación (`updated: YYYY-MM-DD`) y mové el enfoque anterior a *Opciones consideradas* indicando brevemente que se adoptó antes, cuándo se retiró (`YYYY-MM` o `YYYY-MM-DD`) y por qué, sin acumular ADRs `superseded` ni `deprecated`.
