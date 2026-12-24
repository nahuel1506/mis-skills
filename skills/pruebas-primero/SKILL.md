---
name: pruebas-primero
description: Aplica TDD o escribe pruebas de regresión por pedido del usuario o de otra skill.
---

Probá desde el consumidor, con expectativas derivadas del contrato o de un ejemplo independiente. Incluí un caso cercano que deba seguir funcionando. Admití implementaciones equivalentes salvo método exigido.

Verificá efectos externos o persistentes en el receptor o con una lectura sin caché. Cruzá rutas que compartan estado. Respetá el límite de prueba acordado. Consultá antes de agregar infraestructura o cambiar garantías fuera del encargo. Para sustituir dependencias, seguí [mocking.md](mocking.md).

## Por comportamiento

Ajustá el tamaño de cada incremento al riesgo.

1. **Rojo.** En bugs, regresiones o cambios a comportamiento existente, comprobá antes que la prueba falle por la razón prevista (si pasa, distinguí si la regla ya se cumple o la prueba admite el error; un fallo de entorno deja la regla sin verificar; si solo pidieron la prueba, terminá acá). Al crear algo desde cero donde aún no exista el punto de entrada, podés evitar rondas vacías por errores de compilación o símbolo inexistente, siempre que verifiques que la prueba discrimina el comportamiento esperado.
2. **Verde.** Implementá y repetí la prueba sin debilitar el contrato.
3. **Refactorización.** Simplificá y repetí los controles afectados.

En refactors puros, partí de pruebas verdes y compará las mismas entradas antes y después. Para retoques visuales o mecánicos sin lógica nueva basta la verificación local.

Si compensa el costo, podés delegar tareas o apoyo de otras skills a subagentes; verificá e integrá sus aportes.
