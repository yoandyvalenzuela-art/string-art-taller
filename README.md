# Taller de String Art

App web para crear proyectos de **string art** (arte con hilo y clavos) a partir de una foto.
Funciona en el PC y en el móvil, y se puede instalar como una app normal.

![Icono](icon-192.png)

## Qué hace

- **Modo sencillo**: subes la foto y eliges forma y tamaño del marco. La app analiza la foto y elige sola los clavos, los hilos, uno o varios colores, el fondo, el brillo y el contraste, y genera el resultado. Después puedes cambiarlo todo en «Ajustes avanzados».
- **Resultado siempre a la vista**: tu foto ajustada y la vista previa en hilo se ven una al lado de la otra y se quedan fijas al bajar por los ajustes (se puede soltar con el botón 📌) y se actualiza sola al cambiar cualquier ajuste.
- **Convierte una foto** en un recorrido de hilo entre clavos, en un marco circular o cuadrado.
- **Brillo y contraste automáticos** al subir la foto (o con un botón): lleva las zonas más oscuras a negro y las más claras a blanco, y después puedes retocarlo a mano.
- **Un color o capas de color**: eliges tus colores de hilo (hasta 8) o los saca de la foto; cada color es una capa con su propia secuencia, en el orden en que hay que tejerlas.
- **Orden de capas automático**: simula cómo cada capa de hilo tapa a las anteriores, prueba todos los órdenes posibles y elige el que más se parece a la foto. Muestra el parecido aproximado y puedes cambiar el orden a mano con flechas.
- **Color de fondo** del tablero o lienzo (blanco, crudo, madera, gris, azul noche, negro o el que quieras), con aviso de contraste hilo/fondo y un botón que elige el fondo con más contraste. Hilo blanco sobre fondo negro también funciona.
- **Grosor del hilo en milímetros**, con el tipo de hilo equivalente (hilo de coser, perlé, mouliné, algodón…) y la **lista de compra**: metros de cada color para ese grosor. Si cambias el grosor, la app ajusta el número de hilos.
- **Amplio margen**: de 20 a 1000 clavos y de 50 a 30 000 hilos.
- **Plantilla de clavos en PDF a tamaño real**, con cada clavo numerado:
  - repartida en hojas A4 que se solapan 1 cm, con mapa de montaje, cruces de alineación y una regla de 5 cm para comprobar la escala;
  - o en una sola hoja grande para imprenta.
- **Secuencia de clavos** de cada capa (copiar, `.txt` o incluida en el PDF).
- **Modo paso a paso**: muestra «del clavo X al clavo Y» en grande, resalta el hilo actual, puede leer los números en voz alta y avanzar solo. Recuerda el paso en el que te quedaste.
- Calcula los **metros de hilo** necesarios.
- Funciona **sin conexión** una vez abierta la primera vez.

Todo se calcula en tu navegador: las fotos no se suben a ningún servidor.

## Publicarla gratis con GitHub Pages

1. Crea un repositorio nuevo en GitHub (por ejemplo `string-art-taller`).
2. Sube estos archivos, de una de estas dos formas:
   - **Desde la web:** en el repositorio vacío pulsa *uploading an existing file* y arrastra todos los archivos de esta carpeta.
   - **Con git:**
     ```bash
     cd string-art-taller
     git remote add origin https://github.com/TU_USUARIO/string-art-taller.git
     git branch -M main
     git push -u origin main
     ```
3. En el repositorio ve a **Settings → Pages** y en *Build and deployment → Source* elige **GitHub Actions**. Solo hay que hacerlo una vez.
4. Cada vez que subas cambios a `main`, GitHub compila la app y la publica solo. Puedes seguir el proceso en la pestaña **Actions** (tarda 1–2 minutos).
5. La app queda en `https://TU_USUARIO.github.io/string-art-taller/`.

Para volver a publicar sin cambiar nada: **Actions → Build y publicar en GitHub Pages → Run workflow**.

## Build

El build genera la carpeta `dist/`, que es lo que se publica:

- incluye la librería de PDF (jsPDF) dentro de la app, así no depende de internet para crear los PDF;
- pone una versión única en el service worker (el código del commit), para que los móviles con la app instalada reciban la actualización solos.

Para hacerlo en tu ordenador (necesitas [Node.js](https://nodejs.org) 18 o más reciente):

```bash
npm install
npm run build      # crea dist/
npm run preview    # build + servidor en http://localhost:8000
```

## Instalarla como app

- **Android (Chrome):** abre la dirección y pulsa *Instalar app* (o menú ⋮ → *Añadir a pantalla de inicio*).
- **iPhone (Safari):** botón Compartir → *Añadir a pantalla de inicio*.
- **PC (Chrome o Edge):** icono de instalar en la barra de direcciones.

## Probarla sin build

También puedes abrir `index.html` directamente: funciona igual, pero carga jsPDF desde internet.

## Archivos

| Archivo | Para qué sirve |
|---|---|
| `index.html` | Toda la app (interfaz, algoritmo y generación de PDF) |
| `manifest.webmanifest` | Datos para instalarla como app |
| `sw.js` | Service worker: funcionamiento sin conexión |
| `build.mjs`, `package.json` | Build: genera `dist/` |
| `.github/workflows/deploy.yml` | Compila y publica en GitHub Pages en cada cambio |
| `icon.svg`, `icon-192.png`, `icon-512.png` | Iconos |

## Cómo funciona el algoritmo

1. La foto se recorta en cuadrado, se pasa a escala de grises (400×400 px) y se ajustan contraste y brillo.
2. Se colocan los clavos alrededor del marco (el clavo 1 arriba o en la esquina superior izquierda, en el sentido de las agujas del reloj).
3. Desde el clavo actual se prueban todas las líneas posibles y se elige la que pasa por la zona más oscura que queda.
4. Se «aclara» la imagen a lo largo de esa línea (el hilo ya la cubre) y se repite desde el nuevo clavo.
5. En capas de color, cada píxel se reparte entre los colores de hilo según lo cerca que está su color de la mezcla fondo→hilo. Cada color recibe su propio mapa y un número de hilos proporcional a lo que aparece en la foto. Después, la app simula el resultado de cada orden posible de las capas (cada capa tapa en parte a las de debajo) y elige el que menos se diferencia de la foto. Con hasta 7 capas prueba todas las combinaciones; con 8 hace una búsqueda por intercambios.

El cálculo se hace en un Web Worker para que la interfaz no se congele.

## Ajustes recomendados

| Marco | Clavos | Hilos |
|---|---|---|
| 30 cm | 180–200 | 2000–2500 |
| 50 cm | 240–288 | 3000–4000 |
| 70 cm o más | 300–360 | 4000–6000 |

Con muchos clavos (más de 500) o muchos hilos el cálculo puede tardar un rato; la barra muestra el progreso.

Para retratos van mejor las fotos con fondo claro y liso, la cara bien iluminada y algo de contraste.

## Licencia

MIT. Mira el archivo `LICENSE`.
