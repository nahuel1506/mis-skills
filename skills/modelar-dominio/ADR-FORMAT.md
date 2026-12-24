# Decisiones de arquitectura

Por defecto usá `docs/adr/0001-slug.md`. Numerá después del máximo actual e histórico, incluidos los eliminados. Adaptá la ruta en `git log --all --name-only --format= -- docs/adr/`.

```md
---
updated: YYYY-MM-DD
---
# {Decisión}

{Contexto, elección y motivo.}
```

Indicá límites, consecuencias y qué cambio de premisas justificaría revisar la decisión. En **Opciones consideradas** incluí descartes relevantes. Evitá detalles que caduquen al refactorizar.

- Historial mutable (por defecto). Al reemplazar una decisión, conservá el ID y actualizá `updated`. Anotá la elección anterior y la fecha y motivo del retiro en **Opciones consideradas**. Si dejó de aplicar por completo, eliminá el ADR obsoleto y limpiá sus enlaces.
- Historial inmutable (si el repo usa estados y sustitución local). Seguí los estados y el proceso de sustitución del proyecto.
