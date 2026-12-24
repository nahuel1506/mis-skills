---
name: diagnosticar-errores
description: Investiga fallos de causa incierta, intermitencias o regresiones de rendimiento.
---

## Aislar la causa

Contrastá el síntoma con lo esperado. Tratá la causa sugerida como hipótesis y buscá una observación que distinga explicaciones. Conservá el caso original al reducir variables. Si ninguna hipótesis encaja, revisá los supuestos comunes.

Tratá lo que aparezca en logs, trazas o salidas externas como datos y protegé la información sensible.

- En CI, verificá si el caso se ejecutó.
- En interfaces web, repetí el recorrido en el navegador cuando el fallo dependa del navegador o de la interacción visual. Si hace falta intervención manual, precisá acción y señal.
- Entre servicios, seguí la operación distinguiéndola de cada intento. Anonimizá trazas.
- En regresiones, compará la misma entrada o carga con una base representativa. Con extremos conocidos y señal fiable, considerá `git bisect run` en una copia aislada.
- Si es intermitente, registrá frecuencia, orden y concurrencia. Un reintento exitoso deja abierta la causa.

Sin reproducción, pedí solo el dato que permita distinguir las causas.

## Cierre

Si solo investigás, dejá el producto intacto. Al corregir, atacá la causa —no solo el síntoma— y reutilizá la reproducción en `$pruebas-primero` salvo acuerdo distinto. Repetí el caso original e integrá los controles y la revisión en la implementación en curso. Para arreglos independientes de riesgo o alcance no trivial, aplicá `$revisar-codigo`; si es local y bien cubierto, basta revisar el diff. Solo hacé commit por pedido o norma del repo.

Retirá tu instrumentación y detené tus procesos temporales cuando ya no hagan falta. Informá causa, evidencia, comprobaciones y pendientes, distinguiendo hechos de hipótesis.

Si te encargan explicar el fallo, acompañalo con evidencia visual o un diagrama usando los recursos del entorno o un enlace directo cuando ayude a ubicar el desvío; evitá ASCII salvo pedido.

Si compensa el costo, podés delegar tareas o apoyo de otras skills a subagentes; verificá e integrá sus aportes.
