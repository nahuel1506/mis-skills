# Formato de `GLOSSARY.md`

```md
# {Contexto}

{Propósito del contexto.}

## Lenguaje

**Factura**:
Solicitud de pago enviada al cliente después de la entrega.
_Evitar_: Cuenta, solicitud de cobro
```

Elegí un nombre por concepto. Definí qué es en una o dos oraciones y listá los sinónimos que podrían confundir. Agrupá términos solo si hay categorías naturales.

Para varios contextos, mantené en `GLOSSARY-MAP.md` los enlaces a cada glosario, su responsabilidad y sus relaciones (dirección de eventos, dependencias o tipos compartidos). Este ejemplo muestra un evento entre dos contextos.

```md
- [Pedidos](./src/ordering/GLOSSARY.md) recibe pedidos.
- [Preparación](./src/fulfillment/GLOSSARY.md) organiza envíos.

Pedidos → Preparación mediante el evento `OrderPlaced`.
```
