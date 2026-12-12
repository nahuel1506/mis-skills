# Formato de los ADR

Seguí la convención del proyecto. Por defecto, guardá los ADR en `docs/adr/` con nombres como `0001-slug.md`.

Creá `docs/adr/` solo cuando haga falta registrar el primer ADR.

## Plantilla

```md
# {Título breve de la decisión}

{Entre una y tres oraciones: cuál es el contexto, qué decidimos y por qué.}
```

Eso es todo. Un ADR puede consistir en un solo párrafo. Lo valioso es registrar **qué** se decidió y **por qué**, no completar secciones innecesarias. Evitá rutas de archivos, nombres de clases/métodos o fragmentos de código que caduquen al refactorizar; expresá la decisión, sus límites y el motivo en términos de arquitectura y dominio.

## Secciones opcionales

Incluilas cuando aporten valor real (sin inflar el documento ni repetir detalles de código):

- **Última actualización** (`updated: YYYY-MM-DD` en el frontmatter): registrala al crear o editar un ADR vigente para ver rápido cuán reciente es la decisión.
- **Opciones consideradas**: resume los trade-offs de cada alternativa descartada; si un enfoque estuvo vigente y luego se retiró, distinguilo brevemente con fecha (p. ej. *«adoptada previamente, retirada en YYYY-MM por…»*) para dar orientación temporal en Git y evitar volver a proponerlo sin crear un ADR aparte.
- **Consecuencias**: cuando existan efectos posteriores que no sean evidentes.
- **Estado** (`proposed | accepted | deprecated | superseded by ADR-NNNN`): usalo solo si el proyecto exige historial inmutable de ADRs en su `AGENTS.md`.

## Numeración

Al crear un ADR numerado, sumale uno al mayor identificador usado en los archivos actuales y el historial disponible, incluidos los ADR eliminados. En Git podés consultar `git log --all --name-only --format= -- docs/adr/` adaptando la ruta al proyecto. Conservá el identificador al editar una decisión.

Los criterios para proponer, actualizar y retirar decisiones están en [Modelar dominio](SKILL.md#registrá-lo-acordado).

## Ejemplos de decisiones que pueden justificar un ADR

- **Estructura arquitectónica.** «Usamos un monorepositorio». «El modelo de escritura guarda eventos y el modelo de lectura se proyecta en Postgres».
- **Integración entre contextos.** «Pedidos y Facturación se comunican por eventos de dominio, no por HTTP síncrono».
- **Tecnologías difíciles de sustituir.** Base de datos, bus de mensajes, proveedor de autenticación o destino de despliegue. No toda biblioteca: solo lo que podría llevar meses reemplazar.
- **Límites y alcance.** «Los datos de clientes pertenecen al contexto Clientes; los demás solo los referencian por ID». Las prohibiciones explícitas son tan valiosas como lo permitido.
- **Desviaciones deliberadas de lo esperable.** «Usamos SQL manual en vez de un ORM por X». Sirven para evitar que otro desarrollador «corrija» algo que fue intencional.
- **Restricciones invisibles en el código.** «No podemos usar AWS por requisitos normativos». «Las respuestas deben tardar menos de 200 ms debido al contrato con el proveedor».
- **Alternativas descartadas por motivos poco evidentes.** Si se consideró GraphQL y se eligió REST por una razón sutil, registrala; de lo contrario alguien volverá a proponer GraphQL más adelante.
