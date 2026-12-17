---
name: pruebas-primero
description: Aplica TDD cuando lo pide el usuario u otra skill. Cubre reglas nuevas y regresiones desde la interfaz del consumidor.
---

# Desarrollo guiado por pruebas (TDD)

Probá lo observable desde la interfaz que usan los consumidores. Derivá el resultado esperado del contrato, un ejemplo resuelto u otra fuente independiente del código que vas a probar.

## Elegí una señal que distinga el fallo

- Si el contrato promete un efecto persistente o externo, comprobalo desde un punto que permita detectar si la operación informó éxito sin producirlo. Por ejemplo, releé los datos desde otra sesión o verificá qué recibió el consumidor.
- Si varias rutas aplican la misma regla, contrastá sus efectos compartidos y sus excepciones deliberadas. Si comparten estado, probá una secuencia que cruce rutas y pueda romper la regla.
- Reutilizá el límite acordado, la política de verificación o un punto de prueba fiable. Consultá antes de introducir infraestructura nueva. Si elegir otro límite cambia las garantías acordadas, explicá la diferencia y confirmala. Para sustituir dependencias, consultá [mocking.md](mocking.md).

Si el pedido es **preservar comportamiento** al refactorizar, partí de pruebas que pasan y cubrí primero los casos relevantes sin protección. Compará antes y después con las mismas entradas. Un cambio mecánico o puramente visual sin lógica nueva admite la verificación específica del proyecto.

## Ciclo para cambios de comportamiento y correcciones

Para un bug o lógica delicada, avanzá un comportamiento por vez. En flujos claros, agrupá por criterio o recorrido.

1. **Rojo.** Reutilizá una prueba que ya reproduce el fallo o escribila primero. Ejecutala y comprobá que falle por el motivo esperado. Si pasa, distinguí si el comportamiento ya existe o si la prueba acepta también el resultado incorrecto.
2. **Verde.** Implementá lo necesario y volvé a probar. Mantené las garantías y las comprobaciones existentes salvo cambio de contrato acordado.
3. **Refactorización.** Simplificá localmente y repetí la verificación. Tratá aparte rediseños o cambios de contrato.
