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

Mantené el mismo modo en Codex y Claude Code. Para la selección automática omití los dos campos de control.

Desde [Codex CLI 0.176.0](https://learn.chatgpt.com/docs/build-skills), la lista inicial muestra por defecto nombres y rutas. Verificá qué ve cada agente antes de ajustar una descripción. Elegí nombres que identifiquen la tarea sin contexto y mantené los límites importantes en el cuerpo de la skill. Si se agota el presupuesto, pueden quedar entradas afuera.

## Referencias y comprobación

Separá una skill si tiene un uso independiente o si otros flujos necesitan compartir su comportamiento. Conservá el detalle específico en referencias locales para que viaje con la instalación. Al mencionar otra skill de esta colección, usá su identificador entre acentos graves con el prefijo `$`, como `$revisar-codigo`. Documentá las dependencias al instalar por separado.

Probá en sesiones limpias un pedido representativo, otro parecido que requiera una conducta distinta y la invocación explícita. Verificá tanto la selección como el resultado. Compará con la versión anterior para medir el cambio y sin la skill para medir su aporte. Mantené fijos el pedido, el entorno, el agente, el modelo y el esfuerzo. Instalá carpetas completas con referencias y políticas.
