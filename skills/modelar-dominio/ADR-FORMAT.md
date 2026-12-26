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

Seguí la política de historial del proyecto. Si no existe, conservá la ruta, el ID y el motivo original. Al retirar o sustituir una decisión, marcá su estado, la fecha y el motivo del cambio. Enlazá el reemplazo si lo hay y mantené `updated` al día.
