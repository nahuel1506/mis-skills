# Descubrimiento e invocación

Elegí un nombre que identifique la tarea por sí solo. El contexto inicial puede omitir descripciones o entradas. Comprobá qué recibió el agente.

- **Automática.** Para tareas reconocibles o dependencias de otras skills. Indicá en la descripción cuándo usarla y agregá exclusiones solo ante confusiones reales.
- **Manual.** Para flujos que el usuario debe elegir. Si otra skill llega a ese paso, sugerilo y dejá la decisión al usuario.

| Agente | Invocación | Control manual |
| --- | --- | --- |
| [Codex](https://learn.chatgpt.com/docs/build-skills) | `$disenar-solucion` | `allow_implicit_invocation: false` dentro de `policy` en `agents/openai.yaml` |
| [Claude Code](https://code.claude.com/docs/en/skills) | `/disenar-solucion` | `disable-model-invocation: true` en la cabecera de `SKILL.md` |
| [Antigravity](https://antigravity.google/docs/skills/) | `/disenar-solucion` | Verificá la versión instalada antes de asumir que bloquea la selección automática. |

Mantené el mismo modo en Codex y Claude Code. Para activación automática omití ambos controles.

## Dependencias y evaluación

Separá una skill si tiene uso independiente o compartido. Distinguí cuándo se aplica dentro del pedido y cuándo solo se ofrece como paso siguiente. Guardá las referencias dentro de su carpeta. Mencioná otras skills de esta colección como `$revisar-codigo` y documentá qué instalar por separado.

Si se pidió medir el rendimiento, distinguí selección y resultado. Compará versiones en sesiones limpias bajo las mismas condiciones y verificá qué copia se leyó. Para medir el aporte de la skill, incluí un control sin ella.
