# CAMÍN · Edición para programadores

Cinco amigos, tres etapas y un viaje por Asturias hasta Cuadonga. Esta edición permite estudiar cómo se dibujan las escenas, cambiar los diálogos y diseñar nuevas pruebas con JavaScript y Canvas.

**[Descargar el código](https://github.com/manuasturias/CAMIN-OpenSource/archive/refs/heads/main.zip)** · [Jugar a la versión oficial](https://camin-videojuego.pages.dev/) · [Descargas para jugadores](https://github.com/manuasturias/CAMIN-Descargas)

> **Uso no comercial con atribución.** Puedes modificar y compartir la obra bajo las [condiciones de uso](LICENSE.txt). Aunque el repositorio se llama CAMIN-OpenSource, la restricción comercial significa que esta licencia no es de código abierto según la definición de la OSI.

## Arranque local

Descarga y descomprime el ZIP o crea tu propia copia con **Fork**. Abre una terminal en la carpeta que contiene `index.html`. Con Python 3 instalado, ejecuta en macOS o Linux

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

En Windows puedes usar `py -m http.server 8000 --bind 127.0.0.1`. Abre [el juego local](http://127.0.0.1:8000/) en el navegador. Detén el servidor con Ctrl+C. No hay dependencias de producción ni paso de compilación.

## Primer cambio

Busca la frase «Agua de Breceña» en `brecena.js`, sustituye la línea de Pilo y guarda. Para verla sin recorrer toda la aventura, abre la consola de desarrollo del juego local y ejecuta `brecenaShower()` después de entrar en una partida. Recarga para salir de la prueba sin guardar.

| Para modificar | Empieza por |
| --- | --- |
| Portada, dibujo y bucle de juego | `index.html` |
| Conversaciones y escenas | `scenes.js`, `aviles.js`, `brecena.js` |
| Aspecto de Breceña y Llames | `brecena-art.js`, `llames-art.js` |
| Pruebas y galería | `minigame-gallery.js`, `poem-fourteen.js`, `llames-night.js` |
| Efectos de sonido y música | `sound.js`, `soundtrack.js`, `synth.js` |
| Exportación e importación de partidas | `save-transfer.js` |

Los scripts comparten funciones globales. Conserva su orden en `index.html`. Para ejecutar las seis pruebas desde la raíz con Node.js 20 o posterior, usa `node pruebas.cjs` o lanza una individual con `node test-save-transfer.cjs`.

## Edición pública RC 1.0

Esta edición incorpora las mejoras de RC 1.0 (versión 453): correcciones de progreso y puzles, controles táctiles, música de escenarios y desenlace. Usa fichas de cálculo en MariñoQuiz, versos de ejemplo en Miyares y gráficos SVG en lugar de las fotos, la página del libro y otras ilustraciones. El coche y las pistas usan una matrícula de ejemplo. El historial privado, la configuración del alojamiento y los materiales originales sustituidos quedan fuera del repositorio. Usa partidas de prueba independientes de las oficiales.

## Compartir una adaptación

Conserva [LICENSE.txt](LICENSE.txt), describe tus cambios y muestra «Basado en CAMÍN, de Becerrín Producciones · Versión no oficial» junto al enlace a este repositorio. Solicita permiso antes de cualquier uso comercial. Para proponer una mejora, abre una *pull request* desde tu copia e indica cómo probarla. Este proyecto está separado de la web oficial.

Creación y dirección del juego original · Manuel J. Mariño · Becerrín Producciones
