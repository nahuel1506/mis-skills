# Probar una interfaz

Si importa el contexto real, usá la pantalla y componentes del proyecto, preservando autenticación y comportamiento habitual. Si alcanza una demo aislada, aprovechá el mecanismo de prototipos del repo.

Probá primero un recorrido representativo con densidad de datos y estados realistas. Simulá escrituras. Para comparar, mantené los datos y variá lo que puede cambiar la experiencia (orden, jerarquía o interacción). Conservá las capacidades relevantes o explicitá qué se pierde. Una sola versión basta para observar una interacción.

Para alternar variantes, seguí el patrón del repo o usá un selector con `?variant=A` y `?variant=B`. Preservá el foco al usar atajos. Verificá que la ruta y los controles experimentales queden fuera de producción.

Si el usuario combina variantes, identificá qué aspecto, interacción o regla eligió de cada una. Si elige una completa, conservá su nombre y motivo.
