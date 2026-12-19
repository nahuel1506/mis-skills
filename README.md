# Mis skills

Colección de skills en español para agentes de programación (Codex, Claude, Antigravity/Gemini y compatibles con `SKILL.md`).

## Instalar y actualizar

Desde la raíz del proyecto, elegí una de estas opciones con [Skills CLI](https://github.com/vercel-labs/skills/blob/main/docs/commands.md#skills-add). En PowerShell podés usar `npx.cmd` si `npx` está bloqueado.

```bash
# Elegir en el menú
npx skills add nahuel1506/mis-skills

# Instalar las 14
npx skills add nahuel1506/mis-skills --skill "*" -y

# Instalar solo el núcleo de ejecución
npx skills add nahuel1506/mis-skills --skill implementar pruebas-primero revisar-codigo -y
```

Actualizá las instaladas en el proyecto con `npx skills update --project --source nahuel1506/mis-skills`. Para usarlas en todos tus proyectos, agregá `-g` al instalar y cambiá `--project` por `--global` al actualizar. Si querés elegir agentes, agregá por ejemplo `-a codex -a antigravity` al instalar.

Cada skill vive en `skills/<nombre>/` con sus referencias y configuración. Si las tenías agrupadas por categoría, revisá cualquier cambio local y conservá una sola copia por nombre al reinstalar. Si ya las tenías por nombre, conservan el mismo identificador.

## Cómo combinarlas

Usá `$implementar` en Codex o `/implementar` en Claude Code y Antigravity. Dentro de la colección, el prefijo `$` identifica otra skill. Podés pedir la tarea en lenguaje natural si admite activación automática.

El catálogo refleja la configuración de Codex y Claude Code. Las **5 manuales** se eligen explícitamente. Las **9 automáticas** también admiten invocación manual. Antigravity documenta ambos modos de uso, pero no garantiza el mismo bloqueo de activación automática. Consultá [cómo funciona cada agente](./skills/escribir-para-agentes/SKILL-MECHANICS.md).

```mermaid
flowchart LR
    A["$aclarar-idea"] --> B["$disenar-solucion"]
    A -. "diseño delegado" .-> D["$implementar"]
    B <--> P["$prototipar"]
    A <--> P
    B --> D
    B -. "si hace falta" .-> C["$especificar"]
    C --> D
    C -.-> T["$dividir-en-tareas"] --> D
    D -. "cambio de comportamiento" .-> E["$pruebas-primero"]
    D --> F["$revisar-codigo"]
```

### Cómo elegir flujo y tipo de modelo

Podés entrar en cualquier paso y terminar ahí. También podés combinar distintos niveles de autonomía en un pedido. Por ejemplo, «Implementá el resumen. Para el CSV, compará alternativas y esperá mi decisión».

Al aclarar una idea o diseñar juntos, avanzás de a una pregunta. Podés decir «agrupá las independientes», «quiero pensar primero» o «recomendame vos» en cualquier momento.

- **Ver antes de decidir.** «No me imagino el alta de una suscripción. Mostrame un boceto del paso de pago». Si necesitás probarlo, pedí un prototipo de ese paso y retomá la decisión.
- **Seguir el código.** «Implementalo y seguí un cobro desde la entrada hasta el total». Para practicar, «dejame escribir el filtro a mí y encargate de las pruebas». Si delegás todo, alcanza con pedir la implementación.

| Situación | Flujo posible |
| --- | --- |
| Retoque trivial o consulta | Pedilo directamente. |
| Cambio definido | `$implementar` |
| Querés definir el producto y delegar la solución | `$aclarar-idea` → `$implementar` |
| Querés participar en el diseño | `$disenar-solucion`, con `$prototipar` si necesitás observar una alternativa |
| Entrega grande | `$aclarar-idea` → `$disenar-solucion` → `$especificar` → `$dividir-en-tareas` → `$implementar` por ticket |
| Investigar un fallo o evaluar mejoras | `$diagnosticar-errores` para un síntoma, `$mejorar-arquitectura` para la estructura o `$retrospectiva` para el proceso |

Para tareas claras con comprobaciones fiables, empezá con un modelo equilibrado. Priorizá más capacidad de razonamiento si hay incertidumbre, consecuencias costosas o pocas formas de detectar errores. Una línea de permisos puede merecer más atención que una migración mecánica de muchos archivos.

Conservá el hilo mientras el contexto ayude. Si acumulaste alternativas descartadas o vas a cambiar de modelo, una especificación o un ticket autosuficiente permite retomar en una sesión limpia. Delegá solo si la lectura en paralelo o una segunda opinión justifican el costo de coordinación. Elegí la capacidad según la dificultad de cada encargo.

## Catálogo

### Ingeniería

| Skill | Para qué sirve | Invocación |
| --- | --- | --- |
| [$aclarar-idea](./skills/aclarar-idea/SKILL.md) | Definir **qué** construir con preguntas que se adaptan a tus respuestas y registrar glosario o ADR si aplica. | Manual |
| [$disenar-solucion](./skills/disenar-solucion/SKILL.md) | Decidir **cómo** construir con criterio firme sobre código real, contratos y modos de fallo. | Manual |
| [$prototipar](./skills/prototipar/SKILL.md) | Resolver una duda con un experimento descartable y ejecutable. | Auto |
| [$especificar](./skills/especificar/SKILL.md) | Bajar acuerdos a una spec verificable y autosuficiente. | Auto |
| [$dividir-en-tareas](./skills/dividir-en-tareas/SKILL.md) | Dividir una entrega en tickets acotados para sesiones limpias. | Auto |
| [$implementar](./skills/implementar/SKILL.md) | Construir y verificar un pedido, spec o ticket cuidando arquitectura y contexto. | Auto |
| [$pruebas-primero](./skills/pruebas-primero/SKILL.md) | Desarrollar o corregir con ciclos proporcionales rojo, verde y refactorización. | Auto |
| [$revisar-codigo](./skills/revisar-codigo/SKILL.md) | Auditar cambios, una rama o un PR contra normas, ADR y requisitos. | Auto |
| [$diagnosticar-errores](./skills/diagnosticar-errores/SKILL.md) | Aislar la causa de un fallo o regresión con evidencia reproducible. | Auto |
| [$mejorar-arquitectura](./skills/mejorar-arquitectura/SKILL.md) | Auditar el código para priorizar mejoras estructurales con evidencia. | Manual |
| [$retrospectiva](./skills/retrospectiva/SKILL.md) | Proponer mejoras al flujo a partir de problemas observados en una sesión. | Manual |

### Referencias y aprendizaje

| Skill | Categoría | Invocación | Para qué sirve |
| --- | --- | --- | --- |
| [$modelar-dominio](./skills/modelar-dominio/SKILL.md) | Referencia | Auto | Fijar vocabulario del negocio (`GLOSSARY.md`) y norte de decisiones (`docs/adr/`). |
| [$escribir-para-agentes](./skills/escribir-para-agentes/SKILL.md) | Referencia | Auto | Crear o auditar `AGENTS.md`, `CLAUDE.md` o skills efectivas sin ruido. |
| [$aprender](./skills/aprender/SKILL.md) | Aprendizaje | Manual | Pedir una explicación visual, practicar con ayuda gradual o rendir un examen sin pistas. |

<details>
<summary>Dependencias al instalar por nombre</summary>

| Si instalás… | Incluí también… |
| --- | --- |
| `aclarar-idea` o `disenar-solucion` | `modelar-dominio` para evaluar o registrar términos y ADR. `prototipar` si querés probar una alternativa. |
| `implementar` | `pruebas-primero` y `revisar-codigo`. Sumá `modelar-dominio` para cambios de glosario o ADR. |
| `diagnosticar-errores` | `pruebas-primero` y `revisar-codigo` si aplicás y revisás la corrección |

</details>

## Convenciones por repositorio

En el `AGENTS.md` de cada proyecto conviene declarar solo lo no evidente: separación de capas, comandos de verificación, componentes reutilizables y enlace a `DESIGN.md` si existe. Usá `$escribir-para-agentes` cuando quieras crearlo o auditarlo contra el código y la CI reales.

## Validar la colección

Solo para mantener este repo, usá Node.js 22 o posterior. La instalación de las skills sigue siendo independiente.

```bash
npm ci --ignore-scripts
npm test
```

En PowerShell podés usar `npm.cmd`. Para repetir solo la validación de la colección, ejecutá `npm run validate`. La CI verifica las pruebas del validador, la configuración, el catálogo, las referencias entre skills y que los enlaces locales de cada skill viajen con ella. El validador de esta colección admite los campos de Claude Code que el validador genérico de Codex marca como desconocidos.

Para comparar versiones o modelos, elegí dos [casos de comportamiento](./evals/README.md) con pedidos parecidos que deban resolverse de forma distinta. Algunos incluyen comprobaciones independientes del código entregado. La CI prueba los escenarios y el validador sin llamar a modelos.
