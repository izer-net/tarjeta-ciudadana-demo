# GitHub Pages: publicación, actualización y retirada

## Condiciones

Se reutiliza exclusivamente `izer-net/tarjeta-ciudadana-demo`. La autorización institucional de contenidos y logos está confirmada. El titular ha confirmado GitHub Free, que permite Pages desde repositorios públicos. **Falta autorizar expresamente que este repositorio y todo su historial sean públicos.** No cambiar de plan ni contratar servicios.

GitHub Pages y los runners estándar de Actions para repositorios públicos permiten esta solución sin contratar alojamiento adicional. El workflow utiliza Ubuntu estándar, no instala dependencias, no genera cachés y conserva su único artefacto durante un día. El portal ocupa aproximadamente 65,13 MiB, dentro del límite de 1 GiB de Pages. El tráfico está sujeto al límite flexible de 100 GB al mes. No se configura pago por exceso ni proveedores alternativos.

Fuentes oficiales: [disponibilidad de Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages), [workflows](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages), [facturación de Actions](https://docs.github.com/en/billing/concepts/product-billing/github-actions), [límites de Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits).

## Primera publicación

1. Revisar la selección de `public/` y todo el historial antes de autorizar la visibilidad pública. No incluir informes de revisión, evidencias, configuraciones de la aplicación, credenciales, datos privados ni el ZIP de trabajo. Los documentos de mantenimiento de la raíz y el historial también se verán en GitHub si el repositorio se hace público.
2. Obtener autorización explícita para cambiar la visibilidad. En **Settings → General → Danger Zone → Change repository visibility**, seleccionar público exclusivamente para este repositorio. No tocar el repositorio de la aplicación.
3. En **Settings → Pages → Build and deployment → Source**, elegir **GitHub Actions**. Confirmar que no hay dominio personalizado ni publicación desde la raíz de una rama. Mantener HTTPS obligatorio cuando esté disponible.
4. En **Actions → Publicar portal en GitHub Pages → Run workflow**, seleccionar `main` y marcar la confirmación institucional. Un push por sí solo no publica nada. No ejecutar desde una rama distinta: el job la rechaza.
5. Esperar al resultado verde y abrir la URL devuelta por el paso de despliegue. El artefacto contiene exclusivamente `public/`, verificado contra una lista y SHA-256 antes de empaquetar. Ningún README, informe, script o configuración de mantenimiento entra en la web.
6. Registrar la URL y el commit reales. La dirección prevista, todavía no publicada, es `https://izer-net.github.io/tarjeta-ciudadana-demo/`; comprobar el valor devuelto por Pages, posibles redirecciones y el acceso anónimo antes de distribuirlo.
7. Solo con la URL real comprobada, generar el QR PNG/SVG y la ficha PDF de una página, comprobar que el QR decodifica esa dirección y probarlo desde un móvil.

No hay despliegue automático al subir cambios, programaciones, despliegues de pull requests, secretos propios ni autenticación municipal. Las acciones oficiales se fijan por SHA. `configure-pages` no habilita Pages automáticamente. La confirmación del formulario recuerda la revisión editorial; no sustituye la autorización institucional.

## Comprobar la publicación

- HTTPS válido, sin sesión de GitHub, portada y 404 también en una ruta inexistente anidada.
- Reproducción remota de los tres vídeos, saltos de capítulos, subtítulos y ajuste de tamaño; variantes con textos descargables.
- MP4 con tipo `video/mp4` y solicitudes por rango; SRT/VTT y PDF accesibles.
- Ningún MP4 se solicita al abrir el portal ni al cambiar el selector sin reproducir.
- Ventana de guion sincronizado, vista ampliada y salida táctil.
- Escritorio y móvil, anchura de 320 px y orientaciones; complementar con un iPhone físico.
- Todos los enlaces, miniaturas, capturas y documentos; sin solicitudes a sistemas municipales ni terceros por parte del portal.
- Comprobar que `/README.md`, `/DESPLIEGUE.md`, `/SHA256_PUBLICACION.txt`, `/.github/workflows/pages.yml` y `/evidencias/` bajo la base del portal devuelven 404. Esto excluye el sitio web; en un repositorio público los archivos versionados de mantenimiento sí se consultan en GitHub.
- Probar desde una red externa antes de entregar el enlace y QR. Los registros internos de comprobación se guardan fuera del contenido distribuido.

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
