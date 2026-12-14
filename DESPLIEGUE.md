# Publicación, actualización y retirada

## Estado y aprobación

El portal está preparado para revisión. **No se ha hecho público.** El usuario solicitó confirmar expresamente los contenidos y los logos antes de cualquier publicación. Esa confirmación debe preceder a la conexión de una fuente que active despliegues automáticos.

El repositorio independiente es `izer-net/tarjeta-ciudadana-demo` y debe permanecer privado. No reutilizar ni modificar repositorios o proyectos de BRIDGE FIELD LAB o de la aplicación Tarjeta Ciudadana.

## Railway Websites: opción prevista

Condiciones consultadas el 14 de diciembre de 2026:

- Los sitios estáticos se sirven desde CDN, sin contenedores de ejecución; el tráfico y las solicitudes estáticas son gratuitos según la documentación oficial.
- Límite por archivo: 25 MiB. Límite de una publicación sin comprimir: 1 GiB. Los archivos preparados cumplen ambos límites.
- No se necesita servidor, base de datos, volumen, bucket ni servicio dinámico.
- El plan Free tiene límites de proyectos y servicios. La sesión local disponible no autorizó la consulta de la cuenta; no se ha confirmado su plan ni la capacidad de crear otro proyecto independiente.
- No se han contratado servicios ni cambiado planes. No crear un servicio de contenedor como alternativa automática.

Fuentes oficiales:

- [Railway Websites y sus límites](https://docs.railway.com/websites).
- [Railway Free](https://docs.railway.com/pricing/free-plan).
- [Detección de archivos estáticos por Railpack](https://railpack.com/languages/staticfile).

### Solo después de la confirmación institucional

1. Conectar Railway mediante una sesión autorizada y verificar el plan y los límites del espacio de trabajo. Si exige pagar para mantener un proyecto independiente, detenerse y plantear una alternativa estática.
2. Autorizar a la integración de GitHub únicamente el repositorio privado `izer-net/tarjeta-ciudadana-demo`.
3. Crear un proyecto independiente `tarjeta-ciudadana-demo`. Elegir **Website**, nunca un servicio persistente de contenedor.
4. Seleccionar el repositorio y la revisión aprobada. Configurar **Website type: Static site**, **Output directory: public**, sin comando de inicio. El `Staticfile` identifica esa misma raíz. No añadir Dockerfile, servidor web, variables del producto ni dependencias de ejecución.
5. Antes de activar la publicación, comprobar que el resumen muestra alojamiento estático y cero contenedores. Si esa opción no aparece en la cuenta, no desplegar en otro tipo de servicio.
6. Desplegar la revisión autorizada. Registrar el proyecto, servicio, revisión y URL reales. Comprobar el tipo estático y que solo `public/` resulta accesible; ni README ni inventarios de mantenimiento deben quedar en la raíz web.

No se incluye un script de despliegue automático para evitar que una ejecución de revisión haga público el portal.

### Verificación remota tras el despliegue

- HTTPS válido, sin contenido mixto, portada y página 404 correctas.
- Reproducción de las tres duraciones desde una conexión externa; probar especialmente el vídeo integral y los saltos de capítulo.
- Respuestas de vídeo con tipo `video/mp4`, cabeceras de caché y soporte de solicitudes por rango; SRT/VTT y PDF descargables.
- Ningún MP4 solicitado al abrir la portada ni al cambiar el selector sin reproducir.
- Subtítulos, ajuste de texto, pantalla completa o vista ampliada con subtítulos, salida táctil y orientación horizontal/vertical.
- Safari en un iPhone real y Edge/Chromium en los equipos de uso. La emulación no verifica las políticas del dispositivo físico.
- Enlaces, imágenes, guiones y PDF. Ausencia de peticiones a sistemas municipales, analítica o recursos remotos de terceros.
- Comprobación desde fuera de la red habitual y del portátil de desarrollo. Registrar tiempos y volumen de carga inicial.

Con la URL definitiva verificada, generar QR SVG y PNG de alta resolución y una tarjeta PDF de una página. No crear QR con una dirección supuesta o provisional.

## Alternativa: GitHub Pages

Solo se valorará si Railway Websites no puede utilizarse con las condiciones autorizadas. GitHub Pages desde un repositorio privado requiere GitHub Pro, Team o Enterprise; GitHub Free lo ofrece para repositorios públicos. No hacer público el repositorio ni contratar un plan para habilitarlo sin autorización.

Si el plan existente permite Pages privado, preparar una publicación manual del directorio `public/` mediante GitHub Actions y mantenerla deshabilitada hasta la confirmación. Revisar antes sus cuotas y posibles costes. No hay un workflow activo en este repositorio.

Referencias: [disponibilidad de Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site), [límites de Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits) y [archivos grandes en GitHub](https://docs.github.com/en/repositories/working-with-files/managing-large-files/about-large-files-on-github).

## Actualizar el portal

1. Conservar la revisión publicada y trabajar en una rama del repositorio independiente.
2. Sustituir solo recursos públicos aprobados. No copiar una carpeta completa de trabajo. Comprobar tiempos, nombres, enlaces y que cada archivo sigue por debajo de 25 MiB.
3. Regenerar inventario y SHA-256; revisar archivos y todo el historial que se vaya a subir. No incorporar el ZIP original, sesiones, credenciales ni documentos internos.
4. Probar localmente la carga diferida, los tres vídeos, los textos y la vista móvil. Revisar con los titulares cualquier cambio de contenido o identidad institucional.
5. Tras aprobar el cambio, publicar la revisión concreta y verificarla remotamente. Si el autodespliegue está habilitado, un push puede publicar: desactivarlo antes de preparar cambios todavía no autorizados.
6. Si hay un error, volver a la revisión aprobada mediante el historial de despliegues y comprobar la URL. No modificar la demostración local para corregir el portal.

## Retirar la publicación

Identificar exclusivamente el proyecto y Website registrados para este portal. Desactivar su publicación o retirar ese Website y sus dominios, sin tocar otros servicios. Confirmar desde una conexión externa que la URL ya no entrega los materiales y revisar la invalidación de caché de CDN. Deshabilitar también los autodespliegues para evitar una republicación por push.

Conservar el repositorio privado y los originales locales si solo se pretende retirar la web. Revisar por separado los enlaces y QR ya distribuidos: las copias descargadas por terceros no se retiran al desactivar el sitio.
