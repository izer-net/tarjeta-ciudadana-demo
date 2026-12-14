# GitHub Pages: publicación, actualización y retirada

## Condiciones

Se reutiliza exclusivamente `izer-net/tarjeta-ciudadana-demo`, ahora público por autorización expresa del titular. La autorización institucional de contenidos y logos está confirmada. Pages está activado mediante GitHub Actions y HTTPS obligatorio. Se mantiene GitHub Free; no se ha contratado alojamiento, dominio ni ningún otro servicio.

GitHub Pages y los runners estándar de Actions para repositorios públicos permiten esta solución sin contratar alojamiento adicional. El workflow utiliza Ubuntu estándar, no instala dependencias, no genera cachés y conserva su único artefacto durante un día. El portal ocupa aproximadamente 66,32 MiB, dentro del límite de 1 GiB de Pages. El tráfico está sujeto al límite flexible de 100 GB al mes. No se configura pago por exceso ni proveedores alternativos.

Fuentes oficiales: [disponibilidad de Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages), [workflows](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages), [facturación de Actions](https://docs.github.com/en/billing/concepts/product-billing/github-actions), [límites de Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits).

## Usar y compartir el portal

Abrir **[https://izer-net.github.io/tarjeta-ciudadana-demo/](https://izer-net.github.io/tarjeta-ciudadana-demo/)**. No requiere una cuenta de GitHub ni municipal. Elegir un vídeo y pulsar Reproducir; activar los subtítulos y usar los capítulos para saltar a una parte concreta. Los vídeos no tienen voz grabada. La sección de descargas conserva MP4, SRT/VTT y guiones PDF/HTML.

Material preparado para la rueda de prensa:

- [Tarjeta institucional con QR, PDF de una página](https://izer-net.github.io/tarjeta-ciudadana-demo/difusion/FICHA_PORTAL_QR.pdf).
- [Lámina de cierre 16:9, PNG de 3840 × 2160 píxeles](https://izer-net.github.io/tarjeta-ciudadana-demo/difusion/CIERRE_PRENSA_16x9_4K.png). Descargar y abrir a pantalla completa en el equipo de proyección; no requiere Internet para mostrarse. El público necesita conexión para abrir el portal.
- [QR PNG de alta resolución](https://izer-net.github.io/tarjeta-ciudadana-demo/difusion/QR_TARJETA_CIUDADANA.png) y [QR SVG vectorial](https://izer-net.github.io/tarjeta-ciudadana-demo/difusion/QR_TARJETA_CIUDADANA.svg).

Mantener el margen blanco del QR y su proporción al maquetar o imprimir. Los cuatro QR han pasado decodificación independiente. No hay acortadores, servicios externos de QR, identificadores de seguimiento ni URL provisional.

## Configuración de publicación

**Settings → Pages → Source: GitHub Actions**. Dominio predeterminado github.io, sin dominio personalizado, con HTTPS obligatorio. El workflow se ejecuta únicamente a petición desde main: no hay publicación automática por push, programaciones ni despliegues de pull requests.

El único artefacto es `public/`, verificado contra una lista y SHA-256 antes de empaquetar. README, instrucciones, inventarios, scripts y evidencias no se sirven desde Pages. Los documentos de mantenimiento versionados sí son visibles en el repositorio público; los informes internos permanecen fuera de Git. Las acciones oficiales se fijan por SHA, no usan credenciales propias y `configure-pages` no habilita Pages automáticamente.

## Comprobar la publicación

- HTTPS válido, sin sesión de GitHub, portada y 404 también en una ruta inexistente anidada.
- Reproducción remota de los tres vídeos, saltos de capítulos, subtítulos y ajuste de tamaño; variantes con textos descargables.
- MP4 con tipo `video/mp4` y solicitudes por rango; SRT/VTT y PDF accesibles.
- Ningún MP4 se solicita al abrir el portal ni al cambiar el selector sin reproducir.
- Ventana de guion sincronizado, vista ampliada y salida táctil.
- Escritorio y móvil, anchura de 320 px y orientaciones; complementar con un iPhone físico.
- Todos los enlaces, miniaturas, capturas y documentos; sin solicitudes a sistemas municipales ni terceros por parte del portal.
- Comprobar que `/README.md`, `/DESPLIEGUE.md`, `/SHA256_PUBLICACION.txt`, `/.github/workflows/pages.yml` y `/evidencias/` bajo la base del portal devuelven 404. Esto excluye el sitio web; en un repositorio público los archivos versionados de mantenimiento sí se consultan en GitHub.
- El acceso remoto se verifica por HTTPS sin sesión. Antes del acto, complementar con un móvil físico y la red de la sala. Los registros internos de comprobación se guardan fuera del contenido distribuido.

## Actualización sencilla

1. Trabajar solo en este repositorio. Sustituir los recursos públicos aprobados, conservando nombres si es posible.
2. Si se añade o elimina un recurso, revisar y modificar de forma explícita su entrada en `SHA256_PUBLICACION.txt`. La herramienta nunca incorpora automáticamente archivos nuevos.
3. Desde la raíz, ejecutar:

   ```powershell
   python tools/verificar_publicacion.py --inventario
   python tools/verificar_publicacion.py
   ```

4. Revisar los cambios, probar vídeos, capítulos, subtítulos, descargas y móvil. No incluir archivos de sesiones, credenciales ni documentos internos. Confirmar la autorización de los contenidos nuevos.
5. Hacer commit y push a `main`. Abrir **Actions → Publicar portal en GitHub Pages → Run workflow**, seleccionar `main` y confirmar la autorización. Comprobar el resultado y la web.
6. Para volver a una versión anterior, revertir el cambio en Git, verificar y publicar manualmente de nuevo. No forzar ni borrar el historial ni alterar la demostración local.

## Retirada sencilla

1. En **Actions → Publicar portal en GitHub Pages → … → Disable workflow**, deshabilitar futuras publicaciones. Cancelar una ejecución pendiente antes de continuar.
2. En **Settings → Pages**, junto a la dirección publicada, abrir **… → Unpublish site**. La retirada conserva el repositorio y su configuración. Para retirar también la configuración se puede eliminar el sitio Pages, sin borrar el repositorio.
3. Comprobar sin sesión y desde otra red que la URL ya no sirve el portal. Considerar el tiempo de caché.
4. Retirar los enlaces y QR de los canales propios. Las copias ya descargadas y los forks públicos no desaparecen al retirar Pages.
5. Si se quiere ocultar también el repositorio, tratarlo expresamente como una decisión adicional; retirar la web no cambia su visibilidad. No borrar los originales ni el entorno local.

[Procedimiento oficial de retirada](https://docs.github.com/en/pages/getting-started-with-github-pages/unpublishing-a-github-pages-site).
