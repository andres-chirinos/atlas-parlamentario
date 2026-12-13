# Cámaras y créditos del Atlas

## 13 de diciembre de 2026, 14:03, hora de Bolivia

«Ver Senado» y «Ver Diputados» permiten cambiar de cámara en el mismo lugar de la página. Cada botón actualiza el filtro de Cámara, el directorio y la dirección de la vista. La ficha se cierra al cambiar a una cámara distinta. El año, la legislatura y los demás filtros se conservan.

Con «Ambas cámaras» se consulta el directorio conjunto. La vista comienza en Diputados y se adapta al abrir desde el directorio una ficha del Senado o al obtener resultados exclusivamente del Senado. El HTML inicial mantiene ambos planos disponibles sin JavaScript. La autoría en el pie usa el nombre consignado en Sugerencias, David Duran Ibañez.

El desplegable junto al cambio de cámara consulta `public/data/directivas.json` y `public/data/comisiones.json`. Solo muestra registros de la cámara, año y período parlamentario seleccionados. Puede mostrar la directiva, las comisiones o ambas según las fuentes disponibles. Las fechas anuales de la directiva se muestran sin atribuir un día de elección.

### Comisiones documentadas en las fichas

Desde `Página web`, ejecutar `node scripts/comisiones.mjs` para regenerar la parte identificada como `fichas-alp-septiembre-2026`. El proceso conserva los registros de otras fuentes. La captura del 16 de septiembre de 2026 UTC corresponde a la gestión 2025–2026. Solo se muestra en el año 2026. La fecha de captura indica cuándo se consultó el portal.

De 240 fichas de Diputados, 221 tienen una comisión consignada. Las fichas identifican 12 comisiones con sus respectivas presidencias. Las otras 19 fichas y las 70 del Senado carecen de ese dato. Las personas se agrupan por comisión con su condición, cargo y comité cuando se encuentran disponibles. Los enlaces remiten al perfil de cada persona y pueden cambiar con el tiempo. Las fichas originales en `public/data/fichas` conservan la captura.

### Comprobaciones

Pasaron la validación de sintaxis y la generación de los nueve casos de HTML de cámara para las nóminas de 1980, 2014 y 2025, con 130 escaños en Diputados y 27 o 36 en el Senado. La prueba de navegador de la revisión general comprueba el cambio de cámara, las fichas, el desplegable de comisiones, el retorno al filtro conjunto y la autoría. Los resultados de esa ejecución se documentan en la verificación general.
