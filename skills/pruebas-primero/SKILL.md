---
name: pruebas-primero
description: Aplica TDD desde la interfaz del consumidor cuando lo pide el usuario u otra skill.
---

## Qué probar

Usá la interfaz del consumidor y derivá el resultado esperado del contrato o un ejemplo independiente de la implementación.

- Para efectos externos o persistentes, comprobá lo recibido o releé desde otra sesión. Un resultado exitoso puede ocultar una escritura perdida.
- Contrastá reglas y excepciones entre rutas. Si comparten estado, probá una secuencia que las cruce.
- Reutilizá el límite de prueba acordado o uno fiable del repo. Consultá antes de agregar infraestructura o cambiar garantías. Para sustituir dependencias, consultá [mocking.md](mocking.md).

## Ciclo

Para fallos o lógica delicada, avanzá un comportamiento por vez. En flujos claros podés agrupar por recorrido. Si solo se pidió la prueba, limitate al primer paso.

1. **Rojo.** Reutilizá la prueba que reproduce el fallo o escribila antes de cambiar el código. Verificá que falle por el motivo esperado. Si pasa, comprobá si el comportamiento ya existe o la prueba admite el error.
2. **Verde.** Implementá lo necesario y volvé a probar sin debilitar garantías.
3. **Refactorización.** Simplificá y repetí las pruebas.

Si solo refactorizás, cubrí primero los casos desprotegidos con pruebas que pasen. Compará las mismas entradas antes y después. Para retoques mecánicos o visuales sin lógica nueva alcanza la verificación del proyecto.
