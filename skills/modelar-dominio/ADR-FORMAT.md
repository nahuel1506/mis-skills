# Formato y mantenimiento de ADR

Por defecto usá `docs/adr/0001-slug.md`. Asigná el número siguiente al mayor entre los ADR actuales y los del historial disponible, incluidos los eliminados. Adaptá la ruta en `git log --all --name-only --format= -- docs/adr/`.

```md
---
updated: YYYY-MM-DD
---
# {Decisión}

{Contexto, elección y motivo.}
```

Expresá límites y consecuencias en términos de arquitectura o dominio. Evitá detalles que caduquen al refactorizar. Si la elección depende de una premisa que puede cambiar, indicá qué justificaría revisarla. Incluí los descartes relevantes en **Opciones consideradas**.

- Si el historial es inmutable, respetá los estados y el proceso de sustitución del proyecto.
- En un historial mutable, al reemplazar una decisión conservá el identificador, actualizá `updated` y anotá la opción anterior, su fecha de retiro y el motivo en **Opciones consideradas**. Si dejó de aplicar por completo, eliminá el ADR obsoleto y limpiá sus enlaces.
