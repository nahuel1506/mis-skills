---
name: pruebas-primero
description: Aplica TDD o escribe pruebas de regresión por pedido del usuario o de otra skill.
---

## Qué probar

Derivá la expectativa del contrato o de un ejemplo independiente. Desde la interfaz del consumidor, contrastá el fallo con un caso cercano que deba seguir funcionando. Aceptá implementaciones equivalentes salvo que el método sea un requisito.

- Para efectos persistentes o externos, verificá desde el receptor o con una lectura independiente de la caché. Cruzá rutas que compartan estado.
- Usá el límite de prueba acordado. Consultá antes de agregar infraestructura o cambiar garantías. Para sustituir dependencias, consultá [mocking.md](mocking.md).

## Ciclo por comportamiento

1. **Rojo.** Reutilizá la reproducción o escribí y ejecutá la prueba antes del arreglo. Confirmá el motivo del fallo. Si pasa, distinguí si la regla ya se cumple o si la prueba admite el error. Un fallo de entorno deja la regla sin verificar. Si solo se pidió la prueba, terminá acá.
2. **Verde.** Hacé el cambio y repetí la prueba sin debilitar el contrato.
3. **Refactorización.** Simplificá y repetí los controles afectados.

Si solo refactorizás, compará las mismas entradas antes y después partiendo de pruebas verdes. Para retoques visuales o mecánicos sin lógica nueva alcanza la verificación local. Informá solo resultados observados.
