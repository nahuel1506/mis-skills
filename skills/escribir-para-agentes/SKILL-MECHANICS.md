# Descubrimiento e invocación de skills

Usá esta referencia al crear o cambiar una skill. Los criterios generales de escritura están en [la guía principal](SKILL.md).

## Elegí el modo según la intención

- **Automática.** Conviene cuando el pedido permite reconocer la tarea o cuando otra skill la necesita. Sigue disponible por nombre. Abrí la descripción con la acción y la situación que la distingue. Agregá exclusiones breves si hay confusiones reales con otra tarea.
- **Manual.** Conviene cuando la persona debe elegir explícitamente ese flujo. Describí el resultado en una línea. Si otra skill quiere pasar a esa etapa, sugerí la opción y dejá la decisión al usuario.

La disponibilidad de una skill, la lectura de sus instrucciones y el cumplimiento de su objetivo son cosas distintas. El contexto inicial y los límites de las descripciones dependen del agente, de su configuración y de las demás skills instaladas.

## Configuración por agente

| Agente | Ejemplo de uso explícito | Cómo limitar la activación automática |
| --- | --- | --- |
| [Codex](https://learn.chatgpt.com/docs/build-skills) | `$disenar-solucion` | `allow_implicit_invocation: false` dentro de `policy` en `agents/openai.yaml`. |
| [Claude Code](https://code.claude.com/docs/en/skills) | `/disenar-solucion` | `disable-model-invocation: true` en la cabecera de `SKILL.md`. |
| [Antigravity](https://antigravity.google/docs/skills/) | `/disenar-solucion` | La documentación describe selección por nombre y descripción. No especifica un control equivalente de uso exclusivamente manual. Verificá el comportamiento en la versión de destino. |

En esta colección, mantené el mismo modo en Codex y Claude Code. Para la selección automática omití los dos campos de control. En Codex las descripciones pueden acortarse y algunas entradas pueden quedar fuera de la lista inicial si se agota el presupuesto de contexto.

## Referencias y comprobación

Separá una skill si tiene un uso independiente o si otros flujos necesitan compartir su comportamiento. Conservá el detalle específico en referencias locales para que viaje con la instalación. Al mencionar otra skill de esta colección, usá su identificador entre acentos graves con el prefijo `$`, como `$revisar-codigo`. Documentá las dependencias al instalar por separado.

Probá en una sesión limpia un pedido representativo, otro parecido que deba seguir un flujo distinto y la invocación explícita. Verificá tanto la selección como el resultado. En una comparación entre versiones, mantené fijos el agente, el modelo y el caso, e instalá las carpetas completas, incluidas referencias y políticas.
