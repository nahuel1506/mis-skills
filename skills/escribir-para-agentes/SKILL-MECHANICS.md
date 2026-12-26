# Descubrimiento e invocación

Usá nombres que identifiquen la tarea aun si se omite la descripción. Verificá qué recibió el agente.

- **Automática.** Describí la tarea o el apoyo que presta. Agregá exclusiones solo ante confusiones reales.
- **Manual.** El usuario elige el paso. Otras skills pueden sugerirlo.

| Agente | Invocación | Control manual |
| --- | --- | --- |
| [Codex](https://learn.chatgpt.com/docs/build-skills) | `$disenar-solucion` | `allow_implicit_invocation: false` dentro de `policy` en `agents/openai.yaml` |
| [Claude Code](https://code.claude.com/docs/en/skills) | `/disenar-solucion` | `disable-model-invocation: true` en la cabecera de `SKILL.md` |
| [Antigravity](https://antigravity.google/docs/skills/) | `/disenar-solucion` | [En plugins](https://antigravity.google/docs/build-plugins/) se documenta `disable-model-invocation: true`. En instalaciones por carpeta, verificá si el cliente lo respeta. `disable-slash-command: true` desactiva la invocación por `/` y conserva la automática. |

Mantené el mismo modo en Codex y Claude Code. Para activación automática omití ambos controles.

Separá skills con uso propio o compartido. Mantené las referencias locales en su carpeta. Para otras skills usá el prefijo `$`, documentá qué instalar y distinguí apoyos del pedido actual de continuaciones opcionales.

Si se pide medir impacto, compará sesiones limpias en condiciones equivalentes con y sin la skill. Distinguí selección de resultado y verificá qué copia se leyó.
