---
name: pruebas-primero
description: Aplica TDD o escribe pruebas de regresión por pedido del usuario o de otra skill.
---

## Qué probar

Derivá la expectativa del contrato o de un ejemplo independiente. Desde la interfaz del consumidor, contrastá el cambio con un caso cercano que deba seguir funcionando. Admití implementaciones equivalentes salvo que el método sea un requisito.

- Verificá los efectos persistentes o externos desde el receptor o con una lectura que evite la caché. Cruzá rutas que compartan estado.
- Respetá el límite de prueba acordado. Consultá antes de agregar infraestructura o cambiar garantías. Para sustituir dependencias, consultá [mocking.md](mocking.md).

## Ciclo por comportamiento

1. **Rojo.** Antes del cambio, reproducí el fallo con una prueba existente o nueva. Confirmá por qué falla. Si pasa, distinguí si la regla ya se cumple o si la prueba admite el error. Un fallo de entorno deja la regla sin verificar. Si solo se pidió la prueba, terminá acá.
2. **Verde.** Hacé el cambio y repetí la prueba sin debilitar el contrato.
3. **Refactorización.** Simplificá y repetí los controles afectados.

Si solo refactorizás, partí de pruebas verdes y compará las mismas entradas antes y después. Para retoques visuales o mecánicos sin lógica nueva basta la verificación local. Informá solo resultados observados.

## Coordinación

Elegí cómo organizar el trabajo según las necesidades del encargo. Usá subagentes cuando su aporte adicional justifique el costo, incluso en tareas delegadas. Al combinar skills, conservá la coordinación existente mientras siga siendo adecuada. Integrá y verificá los aportes.
