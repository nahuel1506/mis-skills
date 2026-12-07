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

Invocá una skill por su nombre según tu entorno (`$nombre` en Codex, `/nombre` en Claude/compatibles). Las **5 skills Manuales** se eligen expresamente (`$aclarar-idea`, `$disenar-solucion`, `$mejorar-arquitectura`, `$retrospectiva`, `$aprender`). Las **9 Auto** pueden activarse según el pedido y también admiten invocación manual.

```mermaid
flowchart LR
    A["QUÉ: $aclarar-idea"] --> B["CÓMO: $disenar-solucion"]
    A -. "si delegás el cómo" .-> D["$implementar (pruebas-primero + revisar-codigo)"]
    B <--> P["Validar: $prototipar"]
    B --> C["$especificar / $dividir-en-tareas"]
    C -. "sesión limpia por ticket" .-> D
```

### Cómo elegir flujo y tipo de modelo

Podés entrar en cualquier paso según lo que necesites. Elegí el modelo según la dificultad y el riesgo de la tarea. Al cambiar de modelo o de nivel de razonamiento, tené en cuenta el contexto que se puede reutilizar y el costo de corregir errores.

| Situación | Flujo sugerido | Tipo de modelo recomendado |
| --- | --- | --- |
| **Cambio simple, exploratorio o creativo** | **Sin invocar skill** *(solo `AGENTS.md` + las `Auto` si aplican)* | Un solo modelo **equilibrado** o **potente** según el caso, dejando al modelo trabajar sin ceremonia extra. |
| **Pedido claro y acotado** | Directo a `$implementar` | Un solo modelo **equilibrado** (o **potente** si toca lógica delicada/arquitectura) de principio a fin, sin cambiar a mitad de camino. |
| **Querés definir bien el qué y delegar el cómo** | `$aclarar-idea` → `$implementar` *(pasando por `$especificar` si las rondas fueron largas)* | **Máximo razonamiento** para aclarar el qué y **potente** para implementar (como delegás el diseño técnico, no conviene bajar a un modelo débil). Si las rondas fueron breves, implementá en el mismo hilo para aprovechar el caché; si se extendieron, bajá a spec y abrí sesión limpia. |
| **Idea clara, falta definir el cómo** | `$disenar-solucion` → `$implementar` | **Máximo razonamiento** para diseñar. Si el cambio es chico, implementalo en el mismo hilo con ese modelo (aprovechás contexto y caché). Si el hilo creció mucho, abrí sesión limpia para implementar. |
| **Idea verde o entrega grande** | `$aclarar-idea` → `$disenar-solucion` → `$especificar` / `$dividir-en-tareas` → `$implementar` | **Máximo razonamiento** para aclarar, diseñar y dividir. Después, **una sesión limpia por ticket**, eligiendo modelo según la dificultad real de ese ticket (rápido/equilibrado para cambios mecánicos o directos; potente para lógica compleja, concurrencia o arquitectura). |
| **Bug difícil o auditoría** | `$diagnosticar-errores` / `$mejorar-arquitectura` | **Máximo razonamiento** en el hilo principal, delegando barridos amplios a subagentes de solo lectura (con menor razonamiento o perfil más rápido si el entorno lo ofrece). |

> Las skills no exigen modo Orchestrator ni nombres fijos de modelo: cuando tu entorno permite elegir perfil para subagentes, usá **menor razonamiento o un perfil más rápido** en barridos de lectura y reservá **capacidad equivalente** para segunda opinión o revisiones críticas.

## Catálogo

### Ingeniería

| Skill | Para qué sirve | Invocación |
| --- | --- | --- |
| [$aclarar-idea](./skills/aclarar-idea/SKILL.md) | Definir **qué** construir por rondas y registrar glosario o ADR si aplica. | Manual |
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
| `aclarar-idea` o `disenar-solucion` | `modelar-dominio` si registrás glosario o ADR |
| `implementar` | `pruebas-primero` y `revisar-codigo` (y `modelar-dominio` si registrás ADR) |
| `diagnosticar-errores` | `pruebas-primero` y `revisar-codigo` si aplicás y revisás la corrección |

</details>

## Convenciones por repositorio

En el `AGENTS.md` de cada proyecto conviene declarar solo lo no evidente: separación de capas, comandos de verificación, componentes reutilizables y enlace a `DESIGN.md` si existe. Usá `$escribir-para-agentes` cuando quieras crearlo o auditarlo contra el código y la CI reales.

## Validar la colección

Antes de publicar cambios en este repositorio:

```bash
node scripts/validate-skills.mjs
```
