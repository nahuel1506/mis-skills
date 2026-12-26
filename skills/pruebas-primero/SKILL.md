---
name: pruebas-primero
description: Aplica TDD o escribe solo las pruebas que pida el usuario u otra skill, incluidas las de regresión.
---

Probá desde el consumidor, con expectativas derivadas del contrato o de un ejemplo independiente. Incluí un caso cercano que deba seguir funcionando. Admití implementaciones equivalentes salvo método exigido.

Verificá efectos externos o persistentes en el receptor o con una lectura sin caché. Cruzá rutas que compartan estado. Respetá el límite de prueba acordado. Consultá antes de agregar infraestructura o cambiar garantías fuera del encargo. Para sustituir dependencias, seguí [mocking.md](mocking.md).

## Por comportamiento

Ajustá el incremento al riesgo. Si solo te corresponden las pruebas de este comportamiento, entregalas sin tocar su implementación e informá el resultado o qué impidió ejecutarlas.

1. **Rojo.** Escribí la prueba antes del cambio. Un fallo de entorno deja la regla sin verificar.
   - Si existe el punto de entrada, comprobá que la prueba falle por el motivo previsto. Si pasa, distinguí si la regla ya se cumple o la prueba admite el error.
   - Si falta el punto de entrada, podés diferir la ejecución. En cuanto la prueba sea ejecutable, verificá que detecte una implementación incorrecta.
2. **Verde.** Implementá y repetí la prueba sin debilitar el contrato.
3. **Refactorización.** Simplificá y repetí los controles afectados.

En refactors puros, partí de pruebas verdes y compará las mismas entradas antes y después. En retoques visuales o mecánicos sin efecto funcional, verificá el resultado sin exigir TDD.

Usá subagentes si el beneficio para el encargo compensa su costo adicional. Pasales los límites y verificá lo que integres.
