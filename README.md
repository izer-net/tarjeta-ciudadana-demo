# Tarjeta Ciudadana · portal divulgativo

Portal estático de la prueba de concepto desarrollada en colaboración entre la Universidad Francisco de Vitoria y el Ayuntamiento de San Esteban de Gormaz. Presenta grabaciones reales con datos e ilustraciones ficticios. No representa incidencias reales ni acredita una validación en producción.

**Portal publicado: [izer-net.github.io/tarjeta-ciudadana-demo](https://izer-net.github.io/tarjeta-ciudadana-demo/).** Repositorio público y GitHub Pages mediante Actions, con HTTPS obligatorio. La autorización institucional de los contenidos y logos y la publicación del historial auditado están confirmadas. Se conserva GitHub Free, sin contratar servicios ni cambiar de plan.

## Contenidos conservados

- Tres vídeos: presentación breve (74 s), ciclo de una incidencia (2:57) y escenario integral de siete avisos (7:30).
- Seis MP4: versiones limpias y con textos; seis archivos SRT/VTT, capítulos y guiones PDF/HTML.
- Reproductor con subtítulos ajustables, capítulos, vista ampliada y ventana de guion sincronizado.
- Seis capturas representativas, ficha divulgativa y descripción del proyecto.
- Diseño y escudo institucional reutilizados, sin rehacer la identidad visual.

Sin backend, bibliotecas remotas, publicidad, analítica ni cookies de seguimiento. Los vídeos se cargan al reproducir o elegir un capítulo. Los MP4 con textos solo se descargan a petición. No hay conexiones con la aplicación municipal. El alojamiento GitHub puede registrar datos técnicos de acceso conforme a su política de privacidad.

## Estructura

- `public/`: único contenido del artefacto de Pages; 54 recursos, aproximadamente 66,32 MiB.
- `public/difusion/`: QR PNG/SVG, tarjeta PDF de una página e imagen horizontal 4K para proyectar.
- `.github/workflows/pages.yml`: publicación exclusivamente manual desde `main`.
- `tools/verificar_publicacion.py`: selección explícita, huellas, rutas y enlaces; sin dependencias externas.
- `INVENTARIO_PUBLICACION.csv` y `SHA256_PUBLICACION.txt`: lista de recursos aprobados.
- [DESPLIEGUE.md](DESPLIEGUE.md): activación, comprobaciones, actualización y retirada.

El workflow y los documentos de mantenimiento quedan fuera del sitio web. El repositorio público permite consultar su historial auditado y esos documentos; los informes internos de revisión y las evidencias permanecen fuera de Git y de `public/`.

## Material de difusión

- [Tarjeta PDF con QR y enlace](https://izer-net.github.io/tarjeta-ciudadana-demo/difusion/FICHA_PORTAL_QR.pdf).
- [Imagen de cierre 16:9, 3840 × 2160](https://izer-net.github.io/tarjeta-ciudadana-demo/difusion/CIERRE_PRENSA_16x9_4K.png).
- [QR PNG](https://izer-net.github.io/tarjeta-ciudadana-demo/difusion/QR_TARJETA_CIUDADANA.png) y [QR SVG](https://izer-net.github.io/tarjeta-ciudadana-demo/difusion/QR_TARJETA_CIUDADANA.svg).

Los cuatro códigos se han decodificado con un lector independiente y apuntan a la URL HTTPS comprobada. La lámina mantiene la identidad del portal y el escudo existente; la colaboración se identifica con los nombres de ambas instituciones.

## Revisar sin publicar

Con Python 3.12 o posterior, desde la raíz:

```powershell
python tools/verificar_publicacion.py
python -m http.server 18764 --bind 127.0.0.1 --directory public
```

Abrir `http://127.0.0.1:18764/`; detener con Ctrl+C. También se puede abrir `public/index.html` directamente. La página 404 utiliza expresamente la base `/tarjeta-ciudadana-demo/` del alojamiento definitivo. La revisión de rutas para Pages debe hacerse montando esa base; el servidor básico anterior sirve para revisar contenido y diseño.

## Conservación y alcance

Se reutilizó una selección verificada de los materiales audiovisuales existentes. No se publica el ZIP completo ni se copia la carpeta de la demostración. La aplicación, sus mecanismos de acceso, datos y entregables originales permanecen separados.

Los cuatro MP4 de las dos primeras duraciones son idénticos al paquete de origen. Las dos versiones del vídeo integral se prepararon anteriormente para web en H.264 High, 1920×1080, 30 fps, sin audio y comienzo rápido, manteniendo tiempos y acciones. En esta adaptación a Pages no se ha recodificado ningún vídeo ni modificado el contenido divulgativo.

El portal conserva la política de contenido en etiquetas HTML: recursos del mismo origen y `connect-src 'none'`. Pages no interpreta archivos `_headers`; se ha retirado esa configuración del proveedor anterior. No se precisan servidor, contenedores, variables de entorno ni dependencias de la aplicación.

La comprobación remota utiliza acceso anónimo por HTTPS, navegadores de escritorio y emulación móvil. Se revisan vídeos, subtítulos, capítulos, descargas y ausencia de conexiones a otros orígenes. La emulación móvil no sustituye Safari en un iPhone físico ni una prueba desde la red de la rueda de prensa.

Este repositorio no concede una licencia nueva sobre los materiales institucionales.
