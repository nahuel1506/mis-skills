---
name: especificar
description: Convierte acuerdos de una conversación en una especificación verificable y autosuficiente. Usar cuando el usuario pida bajar acuerdos a una spec o especificación.
---

1. **Sintetizá lo acordado.** Reconstruí la decisión vigente con sus condiciones, ejemplos, excepciones y alcance. Distinguí acuerdos, alternativas descartadas y detalles delegados. Usá el código, el glosario y los ADR para comprobar hechos. Un prototipo aprobado como referencia visual solo fija los comportamientos que también se acordaron.
2. **Definí cómo comprobarlo.** Si dos interpretaciones darían resultados distintos, incluí el caso que las distingue y el resultado acordado. Reutilizá los límites de prueba acordados o un punto de prueba existente. Si la elección cambia qué garantías se verifican, explicá las opciones y confirmala. Resolvé antes de publicar las dudas que cambien la aceptación.
3. **Redactá y publicá.** Respetá el formato y el destino solicitados. En su defecto, seguí las convenciones del proyecto o usá la plantilla base en `.scratch/<feature-slug>/spec.md`. Si el destino es un gestor externo (como GitHub Issues), confirmá brevemente el destino y resumen antes de publicar salvo pedido explícito de publicar directo. Respetá las etiquetas del proyecto (distinguiendo una spec de referencia de tickets `ready-for-agent`) y devolvé el enlace o la ruta.

## Plantilla adaptable

- **Problema y objetivo.** Qué se resuelve, para quién y qué cambia.
- **Comportamiento y criterios de aceptación.** Resultados observables y casos límite acordados.
- **Decisiones de diseño.** Contratos, datos, interfaces o decisiones acordadas, enlazando ADR, evidencia de prototipo y los archivos o puntos de entrada relevantes ya identificados.
- **Verificación.** Dónde se observa cada garantía y qué resultado comprobar.
- **Fuera de alcance y detalles delegados.** Qué queda fuera y qué decide el implementador.

Una **sesión nueva** debe poder ejecutar la spec. Si una referencia es local, temporal o inaccesible para el destinatario, resumí la conclusión y sus condiciones sin exponer datos privados. Conservá intención y contratos estables. Dejá los detalles internos al implementador.
