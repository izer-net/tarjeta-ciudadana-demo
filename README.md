# Tarjeta Ciudadana · portal divulgativo

Portal estático de la prueba de concepto desarrollada en colaboración entre la Universidad Francisco de Vitoria y el Ayuntamiento de San Esteban de Gormaz. Presenta grabaciones reales con datos e ilustraciones ficticios. No representa incidencias reales ni acredita una validación en producción.

**Estado: repositorio privado; publicación pública pendiente de confirmación institucional expresa.** No hay despliegue, dominio público ni conexión con el sistema municipal. No conectar el repositorio a un alojamiento con despliegue automático antes de esa confirmación.

## Qué incluye

- Portada responsive, con identidad visual reutilizada de los materiales institucionales existentes.
- Tres vídeos: presentación breve (74 s), ciclo de una incidencia (2:57) y escenario integral de siete avisos (7:30).
- Selector, subtítulos explicativos integrados en JavaScript, capítulos, tamaño de texto y vista ampliada.
- Versiones MP4 limpias y con textos, subtítulos SRT/VTT y guiones PDF/HTML.
- Ventana complementaria de guion sincronizado y modo exposición.
- Seis capturas representativas, ficha divulgativa de una página y descripción del proyecto.

Sin backend, dependencias de ejecución, bibliotecas remotas, publicidad, analítica ni cookies de seguimiento. Los vídeos no se solicitan al entrar ni al cambiar el selector: se cargan al reproducir o seleccionar un capítulo. Los MP4 con textos solo se descargan a petición.

## Estructura

- `public/`: único directorio que debe servirse en Internet.
- `public/index.html`: portada y reproductor.
- `public/assets/`: estilos, lógica del portal, línea temporal pública y miniaturas ligeras.
- `public/respaldo/`: archivos audiovisuales y capturas públicas seleccionadas.
- `public/_headers`: cabeceras estáticas para Railway Websites.
- `Staticfile`: raíz pública `public`, sin fallback de rutas inexistentes.
- `INVENTARIO_PUBLICACION.csv` y `SHA256_PUBLICACION.txt`: tamaño y huella de cada recurso del sitio.
- `DESPLIEGUE.md`: publicación, costes, comprobaciones y retirada.

## Vista previa local

Desde la raíz del repositorio, con Python ya instalado:

```powershell
python -m http.server 18764 --bind 127.0.0.1 --directory public
```

Abrir `http://127.0.0.1:18764/`. Detener con Ctrl+C. Este servidor es solo para revisión local. El alojamiento definitivo debe servir archivos estáticos desde su CDN, sin ese proceso.

También se puede abrir `public/index.html` desde el disco para revisar el diseño. Para comprobar reproducción, descargas y ventanas complementarias con el mismo origen, preferir la vista HTTP local.

## Origen y conservación

Se utilizó exclusivamente una lista permitida de recursos de `MATERIAL_PRENSA_PARA_COMPARTIR.zip`, verificando sus SHA-256. No se publica el ZIP completo ni se copia la carpeta de la demostración. La aplicación, sus mecanismos de acceso, sus datos y sus entregables originales permanecen separados.

Los cuatro MP4 de las dos primeras duraciones son idénticos a los del paquete auditado. Las dos versiones del vídeo integral se han comprimido de nuevo únicamente para la web: H.264 High, 1920×1080, 30 fps, sin audio, CRF 25, preset slow y comienzo rápido. Ocupan aproximadamente 13,26 MiB y 12,77 MiB, por debajo del límite estático de Railway de 25 MiB por archivo. No cambian tiempos, acciones ni subtítulos. Los maestros originales se conservan fuera de este repositorio.

Las miniaturas se derivan de las imágenes públicas existentes. El escudo conserva su proporción; no se ha creado ni sustituido identidad institucional. Los HTML y PDF de los guiones se han adaptado al contexto del portal. Este repositorio no concede una licencia nueva sobre los materiales: su difusión requiere la autorización de sus titulares.

## Pruebas y alcance

La revisión del portal comprende navegación, reproducción de las tres duraciones, subtítulos y capítulos, PDF, enlaces locales, vista ampliada, acceso táctil y ausencia de cargas automáticas de vídeo. Las pruebas de emulación móvil y de motor WebKit no sustituyen una prueba en un iPhone físico con Safari. HTTPS, reproducción remota y conexión externa se verificarán después de autorizar y realizar el despliegue.

El inventario permite revisar los recursos exactos antes de publicar. No incluir archivos ajenos a esa selección ni configurar variables de entorno de la aplicación municipal.

## Alojamiento previsto

Railway Websites, tipo **Static site**, raíz de salida **public**, sin comando de inicio y con cero contenedores de ejecución. La documentación actual declara gratuitos los sitios estáticos y su tráfico. La disponibilidad, el plan y los límites del espacio de trabajo concreto deben confirmarse con una sesión autorizada antes de desplegar; no se contratará ni ampliará un plan sin autorización.

No se han creado proyectos Railway ni modificado proyectos existentes. Las instrucciones detalladas y la alternativa GitHub Pages están en [DESPLIEGUE.md](DESPLIEGUE.md).
