---
name: pruebas-primero
description: Aplica TDD o escribe pruebas de regresión por pedido del usuario o de otra skill.
---

Probá desde el consumidor, con expectativas derivadas del contrato o de un ejemplo independiente. Incluí un caso cercano que deba seguir funcionando. Admití implementaciones equivalentes salvo método exigido.

Verificá efectos externos o persistentes en el receptor o con una lectura sin caché. Cruzá rutas que compartan estado. Respetá el límite de prueba acordado. Consultá antes de agregar infraestructura o cambiar garantías fuera del encargo. Para sustituir dependencias, seguí [mocking.md](mocking.md).

## Por comportamiento

1. **Rojo.** Antes del cambio, comprobá que la prueba falle por la razón prevista. Si pasa, distinguí si la regla ya se cumple o la prueba admite el error. Un fallo de entorno deja la regla sin verificar. Si solo pidieron la prueba, terminá acá.
2. **Verde.** Implementá y repetí la prueba sin debilitar el contrato.
3. **Refactorización.** Simplificá y repetí los controles afectados.

En refactors puros, partí de pruebas verdes y compará las mismas entradas antes y después. Para retoques visuales o mecánicos sin lógica nueva basta la verificación local.

Al combinar skills, mantené la coordinación que funcione. Podés delegar incluso como subagente si compensa el costo. Verificá e integrá los aportes.
