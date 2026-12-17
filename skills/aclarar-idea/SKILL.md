---
name: aclarar-idea
description: Define QUÉ construir mediante una entrevista por rondas sobre alcance, reglas de negocio y casos límite, registrando glosario o ADR cuando corresponda.
disable-model-invocation: true
---

# Aclarar qué construir

## 1. Conducí la entrevista por rondas

Partí de lo que ya está acordado y lo que el usuario delegó. Armá un árbol de decisiones sobre alcance, reglas de negocio y casos límite. Cada ronda cubre las preguntas que ya se pueden responder. Reservá las que dependan de respuestas pendientes y recalculá qué falta con cada respuesta. Si cambia un acuerdo, retomá solo las decisiones afectadas. Si el usuario pide avanzar pregunta por pregunta, seguí ese ritmo.

Comprobá los hechos en el código o la documentación antes de preguntar. Si la investigación es amplia, podés delegar lecturas independientes cuando el entorno lo permita y ahorre trabajo. Si decidir requiere observar un comportamiento, explicá qué evidencia resolvería la duda y dejala abierta hasta tenerla.

## 2. Formulá preguntas fáciles de responder

Usá un caso concreto cuando la regla sea abstracta. Si la ronda es extensa, agrupala por tema con numeración única. Conservá las condiciones y excepciones que cambian la respuesta y usá el vocabulario del glosario del proyecto.

Recomendá por defecto e indicá el supuesto decisivo si lo hay. Si el usuario quiere pensar primero, omití la recomendación y las pistas hasta que responda.

```
❓ **P1 — <título del caso o decisión>**

<situación, si hace falta>

<pregunta directa y puntos que debe cubrir la respuesta>

➡️ **Mi recomendación:** <respuesta y motivo>
```

Si hay opciones, dales nombres cortos y explicá qué cambia para poder responder por letra o proponer otra. Si detectás una contradicción, un hueco de negocio o un costo desproporcionado de uso o implementación, mostrá la consecuencia concreta y una alternativa. Respetá la elección informada del usuario.

Usá un diagrama o esquema compacto para transiciones, relaciones del dominio, alternativas de negocio o un cierre con varias reglas conectadas. Preferí una vista interactiva si aporta claridad. Omitila en preguntas lineales.

## 3. Cerrá y evaluá glosario / ADR

Cuando se resuelvan las decisiones de producto o el usuario quiera cerrar, resumí los acuerdos con sus condiciones, excepciones y dudas abiertas, y distinguí lo delegado. Evitá volver a pedir aprobación de lo ya confirmado.

Aplicá `$modelar-dominio` para evaluar términos y ADR. Si corresponde, proponé un borrador y confirmá si se guarda, salvo que ya se haya acordado cuándo hacerlo. Distinguí qué quedó registrado y qué sigue en el chat. Pasá a `$disenar-solucion`, `$especificar` o `$implementar` solo si el usuario lo pidió.
