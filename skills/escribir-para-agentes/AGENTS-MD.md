# Instrucciones de repositorio

Reservá la raíz de `AGENTS.md` o `CLAUDE.md` para lo transversal que el agente necesita antes de actuar.

- Límites de actuación, permisos, reglas de ramas o commits y precedencia de convenciones locales.
- Invariantes y excepciones difíciles de deducir del código, con el motivo que las justifica. Diferenciá obligaciones del proyecto de soluciones habituales que se pueden reemplazar.
- Enlaces concretos con su condición de consulta. En repos grandes, un índice breve de módulos puede ahorrar exploraciones repetidas.

Acercá las reglas de área al directorio afectado si el agente admite instrucciones anidadas. Dejá procedimientos en sus skills y detalles de arquitectura, diseño o verificación en la guía correspondiente.

Al auditar, corregí referencias rotas y retirá instrucciones obsoletas o ya cubiertas por la CI. Comprobá conflictos entre el contexto global, la raíz y las instrucciones locales.
