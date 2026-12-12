# Guía práctica para `AGENTS.md` y `CLAUDE.md`

Parte específica de [escribir-para-agentes](SKILL.md) para instrucciones de repositorio. El agente puede cargar las instrucciones de la raíz en muchas tareas distintas. Reservá ese espacio para evitar errores reales y señalar dónde consultar los detalles.

## Qué entra en el `AGENTS.md` raíz

- **Precedencia y alcance:** reglas no negociables del repo (estética, aislamiento, ramas/commits) y qué prevalece frente a skills externas o globales.
- **Invariantes y fronteras no evidentes:** separación de capas, restricciones que no se ven a simple vista o excepciones deliberadas.
- **Punteros con disparador claro:** enlaces breves (`Cuándo abrirlo → ruta#ancla`) a glosario, ADR, guía de verificación, diseño visual o guías de área. En repos medianos o grandes, un **mapa/índice liviano de módulos y reglas** (como `architecture/README.md`) evita que cada sesión limpia re-escanee todo el repo desde cero.

## Qué conviene sacar del `AGENTS.md` raíz

- **Lo que el entorno ya dice:** estructura de carpetas completa, stack, comandos obvios de `package.json`/`.csproj` o detalles que cambian seguido.
- **Reglas de un solo subdirectorio:** movelas a un `AGENTS.md` anidado en esa carpeta (si el entorno lo soporta) o a un documento enlazado con disparador concreto.
- **Convenciones mecánicas repetibles:** pasalas a linter, compilador o test de arquitectura antes de explicarlas en prosa.
- **Procedimientos ya cubiertos por skills instaladas:** no dupliques en `AGENTS.md` guías largas de TDD, revisión o diagnóstico; dejá solo las guardias que deban valer incluso en chats sin skills (como política de commits o estilo).

## Lista rápida al auditar un `AGENTS.md` existente

1. **Integridad:** verificá que cada enlace relativo, ancla y comando exista y coincida con el código y la CI vigente.
2. **Sedimento:** eliminá parches viejos de incidentes aislados, instrucciones genéricas (*no-ops*) o reglas ya cubiertas por checks automáticos.
3. **Promoción a checks:** identificá invariantes escritas en prosa que convenga blindar con un test de arquitectura o linter.
4. **Cruce con skills:** comprobá que no contradiga ni repita innecesariamente las skills activas del proyecto.
