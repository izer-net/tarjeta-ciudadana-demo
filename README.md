# Tarjeta Ciudadana · portal divulgativo

Portal estático de la prueba de concepto desarrollada en colaboración entre la Universidad Francisco de Vitoria y el Ayuntamiento de San Esteban de Gormaz. Presenta grabaciones reales con datos e ilustraciones ficticios. No representa incidencias reales ni acredita una validación en producción.

La autorización institucional de los contenidos y logos está confirmada. La cuenta utiliza GitHub Free: Pages requiere un repositorio público. **El repositorio permanece privado y Pages desactivado hasta autorizar expresamente el cambio de visibilidad.**

## Contenidos conservados

- Tres vídeos: presentación breve (74 s), ciclo de una incidencia (2:57) y escenario integral de siete avisos (7:30).
- Seis MP4: versiones limpias y con textos; seis archivos SRT/VTT, capítulos y guiones PDF/HTML.
- Reproductor con subtítulos ajustables, capítulos, vista ampliada y ventana de guion sincronizado.
- Seis capturas representativas, ficha divulgativa y descripción del proyecto.
- Diseño y escudo institucional reutilizados, sin rehacer la identidad visual.

Sin backend, bibliotecas remotas, publicidad, analítica ni cookies de seguimiento. Los vídeos se cargan al reproducir o elegir un capítulo. Los MP4 con textos solo se descargan a petición. No hay conexiones con la aplicación municipal. El alojamiento GitHub puede registrar datos técnicos de acceso conforme a su política de privacidad.

## Estructura

- `public/`: único contenido del artefacto de Pages; 50 recursos, aproximadamente 65,13 MiB.
- `.github/workflows/pages.yml`: publicación exclusivamente manual desde `main`.
- `tools/verificar_publicacion.py`: selección explícita, huellas, rutas y enlaces; sin dependencias externas.
- `INVENTARIO_PUBLICACION.csv` y `SHA256_PUBLICACION.txt`: lista de recursos aprobados.
- [DESPLIEGUE.md](DESPLIEGUE.md): activación, comprobaciones, actualización y retirada.

El workflow y los documentos de mantenimiento quedan fuera del sitio web. Si se autoriza hacer público el repositorio, también será consultable su historial; la exclusión del artefacto web no oculta los archivos de Git.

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

Las pruebas locales no acreditan HTTPS ni reproducción remota. Esas comprobaciones y la generación del QR definitivo y su ficha PDF se completarán tras publicar una revisión autorizada. La emulación móvil no sustituye Safari en un iPhone físico.

Este repositorio no concede una licencia nueva sobre los materiales institucionales.
