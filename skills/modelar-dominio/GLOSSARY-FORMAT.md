# Formato de `GLOSSARY.md`

```md
# {Contexto}

{Propósito del contexto.}

## Lenguaje

**{Término}** — {Definición breve en este contexto.}

_Evitar_ {sinónimos que puedan confundir, si los hay}.
```

Elegí un nombre por concepto dentro de cada contexto. Agrupá términos solo si hay categorías naturales.

Si hay varios contextos, enlazá cada glosario desde `GLOSSARY-MAP.md`. Indicá la responsabilidad de cada contexto y cómo se relaciona con los demás.

```md
- [Pedidos](./src/ordering/GLOSSARY.md) recibe pedidos.
- [Preparación](./src/fulfillment/GLOSSARY.md) organiza envíos.

Pedidos → Preparación mediante el evento `OrderPlaced`.
```
