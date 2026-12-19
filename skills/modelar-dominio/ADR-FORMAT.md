# Formato y mantenimiento de ADR

Seguí la convención local. Por defecto usá `docs/adr/0001-slug.md`. Para un ADR nuevo sumá uno al mayor número del directorio **y del historial disponible**, incluidos los eliminados. Adaptá la ruta en `git log --all --name-only --format= -- docs/adr/`.

```md
---
updated: YYYY-MM-DD
---
# {Decisión}

{Contexto, elección y motivo en una a tres oraciones.}
```

Expresá límites y consecuencias en términos de arquitectura o dominio. Si la elección depende de una premisa que puede cambiar, anotá qué justificaría revisarla. Evitá detalles que caduquen al refactorizar. Para descartes relevantes, incluí **Opciones consideradas**.

- Si el proyecto exige historial inmutable, respetá sus estados y proceso de sustitución.
- En los demás casos, al cambiar una decisión vigente conservá el identificador, actualizá `updated` y anotá la opción anterior, fecha de retiro y motivo en **Opciones consideradas**.
- Si la decisión entera dejó de aplicar y el historial es mutable, eliminá el ADR obsoleto y limpiá sus enlaces.
