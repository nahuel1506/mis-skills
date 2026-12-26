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

Cada skill vive en `skills/<nombre>/` con sus referencias y configuración. Si combinás una instalación global con otra por proyecto, verificá cuál se leyó al comparar versiones. [Codex puede mostrar ambas](https://learn.chatgpt.com/docs/build-skills). [Antigravity](https://antigravity.google/docs/skills/) distingue las rutas globales y las del proyecto.

## Cómo combinarlas

Usá `$implementar` en Codex o `/implementar` en Claude Code y Antigravity. Dentro de la colección, el prefijo `$` identifica otra skill. Podés pedir la tarea en lenguaje natural si admite activación automática.

En Codex y Claude Code, las **5 manuales** se eligen explícitamente. Las **9 automáticas** también se pueden invocar a mano. En Antigravity, el control manual está documentado para plugins. Si instalás las skills por carpeta, comprobá cómo las activa tu versión. Consultá [cómo funciona cada agente](./skills/escribir-para-agentes/SKILL-MECHANICS.md).

Los recorridos son opcionales. Entrá donde lo necesites y combiná niveles de autonomía en el mismo pedido. Por ejemplo, «Implementá el resumen. Para el CSV, compará alternativas y esperá mi decisión».

```mermaid
flowchart LR
    A["$aclarar-idea"] --> B["$disenar-solucion"]
    A -. "diseño delegado" .-> D["$implementar"]
    B <--> P["$prototipar"]
    A <--> P
    B --> D
    A -.-> C["$especificar"]
    B -.-> C
    C --> D
    C -.-> T["$dividir-en-tareas"] --> D
    D -. "cambia comportamiento" .-> E["$pruebas-primero"]
    D -. "por pedido, duda o riesgo" .-> F["$revisar-codigo"]
    I["$diagnosticar-errores"] -. "si se pide corregir" .-> E
    I -. "al corregir, por pedido, duda o riesgo" .-> F
```

### Cómo elegir flujo y tipo de modelo

Al aclarar una idea o diseñar juntos, avanzás de a una pregunta. Podés pedir «agrupá las independientes» o «recomendame vos» en cualquier momento.

- **Diseñar juntos.** Con `$disenar-solucion`, el agente te orienta con un caso, las piezas del proyecto o posibles enfoques. Vos proponés cómo resolver una parte y juntos ponen a prueba la idea. Podés decir «esta decisión tomala vos», «quiero pensarlo sin pistas» o «diseñemos el cobro y después implementalo vos».
- **Ver antes de decidir.** «No me imagino el alta de una suscripción. Mostrame un boceto del paso de pago». Si necesitás probarlo, pedí un prototipo de ese paso y retomá la decisión.
- **Seguir el código.** «Implementalo y seguí un cobro desde la entrada hasta el total». Para practicar, «dejame escribir el filtro a mí y encargate de las pruebas». Si delegás todo, alcanza con pedir la implementación.
- **Revisar.** Al implementar o corregir, el agente aplica `$revisar-codigo` si lo pedís, hay dudas relevantes o el riesgo es alto. Una sola línea que pueda duplicar un cobro justifica esa revisión. Para cambios de bajo riesgo bien cubiertos suele bastar revisar el diff.

| Situación | Flujo posible |
| --- | --- |
| Retoque trivial o consulta | Pedilo directamente. |
| Cambio definido | `$implementar` |
| Querés definir el producto y delegar la solución | `$aclarar-idea` → `$implementar` |
| Querés participar en el diseño | `$disenar-solucion`, con `$prototipar` si necesitás observar una alternativa |
| Entrega grande | `$aclarar-idea` → `$disenar-solucion` → `$especificar` → `$dividir-en-tareas` → `$implementar` por ticket |
| Investigar un fallo o evaluar mejoras | `$diagnosticar-errores` para un síntoma, `$mejorar-arquitectura` para la estructura o `$retrospectiva` para el proceso |

Para tareas claras con comprobaciones fiables, empezá con un modelo equilibrado. Priorizá más capacidad de razonamiento si hay incertidumbre, consecuencias costosas o pocas formas de detectar errores. Una línea de permisos puede merecer más atención que una migración mecánica de muchos archivos.

Conservá el hilo mientras el contexto ayude. Si acumulaste alternativas descartadas o vas a cambiar de modelo, retomá con una especificación o un ticket que distinga qué acordaste, qué falta verificar y qué querés decidir o hacer vos.

Un mismo agente puede usar varias skills. Tanto el agente principal como sus subagentes pueden delegar si el entorno lo permite y el beneficio para el encargo completo compensa el costo adicional. Podés pedir que trabaje un solo agente.

## Catálogo

### Ingeniería

| Skill | Para qué sirve | Invocación |
| --- | --- | --- |
| [$aclarar-idea](./skills/aclarar-idea/SKILL.md) | Definir **qué** construir con preguntas que se adaptan a tus respuestas y registrar glosario o ADR si aplica. | Manual |
| [$disenar-solucion](./skills/disenar-solucion/SKILL.md) | Decidir **cómo** construir, contrastar ideas con el proyecto y delegar las partes que elijas. | Manual |
| [$prototipar](./skills/prototipar/SKILL.md) | Resolver una duda con un experimento descartable, desde una vista estática hasta una prueba técnica. | Auto |
| [$especificar](./skills/especificar/SKILL.md) | Bajar acuerdos a una spec verificable y autosuficiente. | Auto |
| [$dividir-en-tareas](./skills/dividir-en-tareas/SKILL.md) | Dividir una entrega en tickets acotados para sesiones limpias. | Auto |
| [$implementar](./skills/implementar/SKILL.md) | Construir y verificar un pedido, spec o ticket cuidando arquitectura y contexto. | Auto |
| [$pruebas-primero](./skills/pruebas-primero/SKILL.md) | Desarrollar con TDD o entregar únicamente las pruebas solicitadas. | Auto |
| [$revisar-codigo](./skills/revisar-codigo/SKILL.md) | Auditar cambios, una rama o un PR contra normas, ADR y requisitos. | Auto |
| [$diagnosticar-errores](./skills/diagnosticar-errores/SKILL.md) | Aislar la causa de un fallo o regresión con evidencia reproducible. | Auto |
| [$mejorar-arquitectura](./skills/mejorar-arquitectura/SKILL.md) | Auditar el código para priorizar mejoras estructurales con evidencia. | Manual |
| [$retrospectiva](./skills/retrospectiva/SKILL.md) | Proponer mejoras al flujo a partir de problemas observados en una sesión. | Manual |

### Referencias y aprendizaje

| Skill | Categoría | Invocación | Para qué sirve |
| --- | --- | --- | --- |
| [$modelar-dominio](./skills/modelar-dominio/SKILL.md) | Referencia | Auto | Aclarar términos, mantener `GLOSSARY.md` y registrar decisiones de arquitectura en `docs/adr/`. Guarda cada acuerdo al resolverlo salvo que pidas guardar al cierre. |
| [$escribir-para-agentes](./skills/escribir-para-agentes/SKILL.md) | Referencia | Auto | Crear o auditar `AGENTS.md`, `CLAUDE.md` o skills efectivas sin ruido. |
| [$aprender](./skills/aprender/SKILL.md) | Aprendizaje | Manual | Pedir una explicación visual, practicar con ayuda gradual o rendir un examen sin pistas. |

<details>
<summary>Qué instalar junto con cada skill</summary>

Cada fila muestra las referencias directas de una skill. El apoyo depende de la tarea. La última columna ofrece continuaciones opcionales. Mencionar una skill no instala su carpeta ni garantiza que el agente la abra.

| Si instalás… | Apoyo automático según el caso | A pedido o como paso sugerido |
| --- | --- | --- |
| `aclarar-idea` | `modelar-dominio` para términos, glosario o ADR | `prototipar`, `disenar-solucion`, `especificar`, `implementar` |
| `disenar-solucion` | `modelar-dominio` para términos y ADR | `prototipar`, `especificar`, `implementar` |
| `implementar` | `pruebas-primero` si cambia el comportamiento, `revisar-codigo` por pedido, incertidumbre relevante o riesgo alto, `modelar-dominio` para registros | — |
| `diagnosticar-errores` | `pruebas-primero` al corregir y `revisar-codigo` según riesgo, incertidumbre o pedido, sin duplicar la revisión en curso | — |
| `mejorar-arquitectura` | — | `disenar-solucion`, `implementar` |
| `retrospectiva` | `escribir-para-agentes` si también encargás editar instrucciones | — |

</details>

## Convenciones por repositorio

En `AGENTS.md` indicá las particularidades que cuesta deducir del código. Por ejemplo, qué clave identifica una operación entre servicios, dónde se verifica un contrato o qué guía de diseño usan las pantallas. Para frontend, podés enlazar `DESIGN.md` y elegir una guía de interfaz instalada según la tarea. Usá `$escribir-para-agentes` para contrastar las instrucciones con el repo y la CI.

## Validar la estructura

GitHub Actions comprueba los nombres y las carpetas de las skills, las cabeceras YAML, los modos de invocación, el catálogo, las referencias entre skills y los enlaces locales. La validación se ejecuta en cada pull request y al publicar en `main`.

Para repetirla desde la raíz del repositorio, usá Node.js 22 o posterior. En PowerShell podés reemplazar `npm` por `npm.cmd`.

```bash
npm ci --prefix .github --ignore-scripts
node .github/validate-skills.mjs
```
