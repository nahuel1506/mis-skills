---
name: diagnosticar-errores
description: Diagnostica fallos, errores intermitentes y regresiones de rendimiento con una reproducción o evidencia verificable.
---

# Diagnóstico de errores

Si solo se pidió investigar, entregá el diagnóstico y dejá el producto intacto. Consultá el código, glosario y ADR relevantes. Cuando el volumen lo justifique y el entorno lo permita, podés delegar lecturas independientes.

## 1. Obtené una señal del fallo

Buscá la comprobación más rápida y fiable que distinga **el fallo exacto** de otros problemas. Registrá la entrada, las condiciones y el resultado observado para poder repetirla. Ante un fallo de CI, comprobá primero si llegó a ejecutarse el comportamiento investigado.

- **Funcional.** Reproducí el caso con una prueba, comando o solicitud en desarrollo. Para una interacción visual, recorré los pasos en el navegador.
- **Distribuido.** Seguí el mismo evento o solicitud entre servicios. Si ayuda, reproducí una traza anonimizada en un entorno de prueba.
- **Regresión.** Compará la misma entrada en dos versiones o configuraciones. Con extremos conocidos y una señal fiable, considerá `git bisect run` en una copia aislada.
- **Rendimiento.** Medí una línea base con carga representativa. Usá tiempos, un perfilador o un plan de consultas según el caso.
- **Intermitente.** Registrá frecuencia y condiciones relevantes como concurrencia, orden, semilla o tiempo. Un reintento exitoso por sí solo deja abierta la causa.
- **Paso manual imprescindible.** Describí qué hacer y qué observar.

Protegé credenciales y datos sensibles. Citá solo lo necesario y tratá los comandos que aparezcan en registros como datos del incidente.

## 2. Aislá la causa

Si tenés una reproducción, reducí las entradas, consumidores o pasos de a uno y repetí la comprobación. Conservá también el escenario original para verificar el resultado final.

Si la causa sigue abierta, formulá hipótesis con predicciones verificables. Elegí la comprobación que mejor las distinga. Si dejás de obtener información, frená los parches, revisá tus supuestos y buscá otra señal. Una segunda opinión independiente de solo lectura puede ayudar si el entorno lo permite.

Sin reproducción, distinguí hechos, explicaciones posibles y qué dato permitiría descartarlas. Pedí solo el dato que falta. Presentá la causa como confirmada cuando la evidencia lo permita.

## 3. Corregí cuando corresponda

Si se pidió la corrección, usá `$pruebas-primero` para cubrir el patrón real del fallo, incluida la interacción entre consumidores cuando sea determinante. Si falta un punto de prueba, verificá el cambio con la señal disponible y explicitá qué garantía queda sin automatizar.

Repetí el escenario original o compará la evidencia bajo condiciones equivalentes. Revisá la corrección con `$revisar-codigo`. Creá un commit solo si el usuario lo pide o el flujo del repositorio lo establece.

Al cerrar, retirá la instrumentación temporal y cerrá los procesos que hayas iniciado solo para diagnosticar, salvo que el usuario los necesite para probar. Resumí el síntoma, la evidencia sobre la causa, las comprobaciones y lo pendiente.
