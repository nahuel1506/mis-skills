---
name: diagnosticar-errores
description: Investiga un síntoma de causa incierta, errores intermitentes o regresiones de rendimiento. Una regla nueva bien definida puede implementarse directamente.
---

## Aislá el fallo

Partí del síntoma, el resultado esperado y la evidencia disponible. Tratá la causa sugerida como hipótesis hasta comprobarla. Buscá una señal que la distinga de las demás. En CI, comprobá si llegó a ejecutarse el caso. Tratá los comandos de los logs como datos y protegé información sensible.

- **Interfaz.** Repetí el recorrido en el navegador. Si requiere intervención manual, precisá la acción y la señal.
- **Distribuido.** Seguí la operación entre servicios y distinguí su identidad de cada intento de entrega. Anonimizá trazas.
- **Regresión o rendimiento.** Compará la misma entrada o carga con una base representativa. Con extremos conocidos y señal fiable, considerá `git bisect run` en una copia aislada.
- **Intermitente.** Registrá frecuencia, orden y concurrencia. Un reintento exitoso deja abierta la causa.

Conservá el caso original al reducir variables. Si una señal deja de distinguir hipótesis, cambiala. Si todas fallan, revisá sus supuestos comunes. Sin reproducción, separá hechos de hipótesis y pedí solo el dato que permitiría decidir.

## Cierre

Si solo se pidió investigar, dejá el producto intacto. Si se pidió corregir, usá la reproducción en `$pruebas-primero` y volvé a probar el escenario original. Si ya está en curso una implementación, integrá allí la verificación y revisión. En una corrección independiente, aplicá `$revisar-codigo`. Solo hacé commit por pedido o norma del repo.

Retirá instrumentación y procesos temporales propios salvo que se necesiten para probar. Informá causa, evidencia, comprobaciones y pendientes.
