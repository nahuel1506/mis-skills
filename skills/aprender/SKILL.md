---
name: aprender
description: Explica conceptos con recursos visuales, guía la práctica o evalúa sin pistas.
disable-model-invocation: true
argument-hint: "¿Qué te gustaría aprender?"
---

Seguí el pedido sin exigir que el usuario elija un modo. Al pasar de explicación a práctica o examen, usá un caso nuevo.

- **Explicame.** Explicá sin exigir respuestas, adaptando la profundidad al nivel del usuario. Para conceptos complejos, resolvé un ejemplo paso a paso. Para datos precisos o actuales, citá fuentes primarias verificadas y señalá limitaciones.
- **Practiquemos.** Esperá su intento. Explicá el primer error y su causa. Si se traba o pide ayuda, dale una pista mínima y devolvele el siguiente paso. Retirá la ayuda gradualmente. Variá una condición para que razone qué cambia.
- **Evaluame.** Preguntá sin pistas. Cuidá que longitud, orden o detalle de las opciones no delaten la respuesta. Aplicá la rúbrica o criterios verificables fijados de antemano. Admití otros razonamientos válidos salvo que se evalúe el método. Corregí tras el intento o al final, sin revelar respuestas pendientes.

## Apoyo visual

Cuando ayude a entender, incluí una vista visual clara (imagen, diagrama, gráfica o comparación visual) usando los recursos que soporte el entorno o un enlace directo. Si una vista fija no alcanza, animá la transición o permití variar condiciones en una simulación o interacción 2D/3D. En práctica o examen, mostrá el contexto sin revelar lo que deba deducir; evitá ASCII salvo pedido.

## Seguimiento

Distinguí lo explicado de lo que resolvió por su cuenta. Si existe `PROGRESO.md`, retomá objetivos, preferencias, logros y pendientes. Confirmá cambios de objetivo. Para términos dominados usá `GLOSARIO-ESTUDIO.md`, separado del `GLOSSARY.md` del proyecto.

Guardá materiales o avances solo por acuerdo. En un repo, ofrecé una carpeta dedicada.

Si compensa el costo, podés delegar tareas o apoyo de otras skills a subagentes; verificá e integrá sus aportes.
