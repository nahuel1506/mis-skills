---
name: escribir-para-agentes
description: Crea, edita o audita instrucciones para agentes (AGENTS.md, CLAUDE.md, SKILL.md o docs enlazados) sin ruido ni deriva. Usar al redactar o revisar esos archivos.
---

# Escribir y auditar instrucciones para agentes

Usá esta guía para redactar o depurar `AGENTS.md`, `CLAUDE.md`, skills o documentación enlazada para agentes.

- Si trabajás sobre un `AGENTS.md`, `CLAUDE.md` o documentación de repositorio, consultá [AGENTS-MD.md](AGENTS-MD.md).
- Si trabajás sobre una skill, consultá [SKILL-MECHANICS.md](SKILL-MECHANICS.md).

## 1. Cómo auditar o redactar

1. **Anclá en el repo real.** Inspeccioná código, scripts (`package.json`, `.csproj`, CI), linters, tests, ADR y skills ya instaladas antes de escribir o borrar reglas. Comprobá que cada ruta, ancla y comando mencionado exista y coincida con la realidad.
2. **Evaluá efectos e interacciones.** Revisá contradicciones, solapamientos entre documentos/skills, sobre-confirmación o reglas demasiado rígidas que frenen decisiones locales válidas.
3. **Exigí una diferencia observable.** Para cada ajuste identificá qué error debería evitar y qué solución válida podría excluir. Si hay varios caminos correctos, describí el resultado y el motivo. Reservá los pasos fijos para dependencias reales y automatizá reglas mecánicas cuando sea viable.
4. **Proponé cambios mínimos con motivo.** En auditorías, señalá qué falla o sobra y qué cambia con el ajuste; si un documento ya es sobrio y efectivo, decilo sin reescribir por cumplir.

## 2. Principios de redacción

### Referencias de contexto y presupuestos

Una **referencia de contexto** nombra material externo e indica cuándo consultarlo (`description` de una skill o puntero en `AGENTS.md`). Si falla la activación, comprobá qué nombre, ruta y descripción recibió el agente. Si la abrió y omitió un paso, revisá la instrucción o el enlace que debía seguir.

- **Carga de contexto.** El contenido del `AGENTS.md` raíz y los metadatos de las skills pueden ocupar contexto desde el inicio. Comprobá qué incluye realmente el agente y qué carga bajo demanda.
- **Carga cognitiva:** esfuerzo humano para recordar qué existe y cuándo invocarlo. Reservala para puntos donde importa el control humano.

### Divulgación progresiva y criterios de cierre

Ubicá cada contenido según cuándo se necesita: **paso en el archivo** (toda ejecución), **referencia en el archivo** (consulta inmediata) o **referencia diferida** (archivo separado por rama). Evitá la **expansión desmedida** (documentos largos donde la atención se diluye) y aplicá **agrupación contextual** (definición, reglas y advertencias de un concepto juntas, sin dispersarlas).

Cada paso necesita un **criterio de finalización** con **claridad** (condición observable que evite cerrar prematuramente) y **exigencia** calibrada al rigor buscado. Dividí un documento por secuencia solo cuando ver pasos posteriores tiente al agente a apurar el actual y exista un límite real de contexto (subagente o sesión nueva).

### Palabras guía, positivo y depuración

- **Palabras guía y redacción en positivo:** comprimí explicaciones repetidas en conceptos precisos conocidos por el modelo (*rojo*, *límite de prueba*, *localidad*). Indicá la conducta deseada en positivo; reservá prohibiciones para guardias estrictas acompañadas de la alternativa correcta.
- **Fuente única de verdad:** mantené cada regla en un solo lugar (salvo guardias necesarias en skills que corren en sesiones independientes).
- **El entorno es fuente de verdad:** no dupliques lo que el agente descubre directo en el repo; documentá convenciones no escritas, invariantes, motivos y límites que el código solo no revela.
- **Checks deterministas antes que prosa:** preferí linters, tipos o tests de arquitectura para reglas mecánicas y reservá el texto para intención y criterio.
- **Ejemplos mínimos y cero sedimento:** preferí plantillas compactas sobre ejemplos largos (que generan sesgo de anclaje) y eliminá capas obsoletas o instrucciones sin efecto (*no-ops*).
