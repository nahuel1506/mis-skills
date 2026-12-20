# Instrucciones de repositorio

Reservá el `AGENTS.md` o `CLAUDE.md` de la raíz para lo transversal que el agente necesita antes de actuar.

- Límites de actuación, permisos, reglas de ramas o commits y precedencia de convenciones locales.
- Invariantes y excepciones difíciles de deducir del código, con su motivo.
- Enlaces concretos con su condición de consulta. En repos grandes, un índice breve de módulos puede ahorrar exploraciones repetidas.

Acercá las reglas de área al directorio afectado si el agente admite instrucciones anidadas. Dejá los procedimientos en sus skills y el detalle de arquitectura, diseño o verificación en la guía correspondiente.

Al auditar, identificá conflictos entre instrucciones globales, de raíz y locales. Señalá reglas obsoletas o ya cubiertas por la CI.
