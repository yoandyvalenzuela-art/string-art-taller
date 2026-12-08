# Taller de String Art

App web para crear proyectos de **string art** (arte con hilo y clavos) a partir de una foto.
Funciona en el PC y en el móvil, y se puede instalar como una app normal.

![Icono](icon-192.png)

## Qué hace

- **Convierte una foto** en un recorrido de hilo entre clavos, en un marco circular o cuadrado.
- **Plantilla de clavos en PDF a tamaño real**, con cada clavo numerado:
  - repartida en hojas A4 que se solapan 1 cm, con mapa de montaje, cruces de alineación y una regla de 5 cm para comprobar la escala;
  - o en una sola hoja grande para imprenta.
- **Secuencia de clavos** a seguir (copiar, `.txt` o incluida en el PDF).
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
3. En el repositorio ve a **Settings → Pages**. En *Build and deployment* elige **Deploy from a branch**, rama **main**, carpeta **/ (root)** y guarda.
4. En uno o dos minutos la app estará en `https://TU_USUARIO.github.io/string-art-taller/`.

## Instalarla como app

- **Android (Chrome):** abre la dirección y pulsa *Instalar app* (o menú ⋮ → *Añadir a pantalla de inicio*).
- **iPhone (Safari):** botón Compartir → *Añadir a pantalla de inicio*.
- **PC (Chrome o Edge):** icono de instalar en la barra de direcciones.

## Probarla en tu ordenador

Abre `index.html` directamente en el navegador, o mejor sirve la carpeta (el modo sin conexión necesita https o localhost):

```bash
python3 -m http.server 8000
# y abre http://localhost:8000
```

## Archivos

| Archivo | Para qué sirve |
|---|---|
| `index.html` | Toda la app (interfaz, algoritmo y generación de PDF) |
| `manifest.webmanifest` | Datos para instalarla como app |
| `sw.js` | Service worker: funcionamiento sin conexión |
| `icon.svg`, `icon-192.png`, `icon-512.png` | Iconos |

## Cómo funciona el algoritmo

1. La foto se recorta en cuadrado, se pasa a escala de grises (400×400 px) y se ajustan contraste y brillo.
2. Se colocan los clavos alrededor del marco (el clavo 1 arriba o en la esquina superior izquierda, en el sentido de las agujas del reloj).
3. Desde el clavo actual se prueban todas las líneas posibles y se elige la que pasa por la zona más oscura que queda.
4. Se «aclara» la imagen a lo largo de esa línea (el hilo ya la cubre) y se repite desde el nuevo clavo.

El cálculo se hace en un Web Worker para que la interfaz no se congele.

## Ajustes recomendados

| Marco | Clavos | Hilos |
|---|---|---|
| 30 cm | 180–200 | 2000–2500 |
| 50 cm | 240–288 | 3000–4000 |
| 70 cm o más | 300–360 | 4000–6000 |

Para retratos van mejor las fotos con fondo claro y liso, la cara bien iluminada y algo de contraste.

## Cambios con el service worker

Si modificas archivos, sube la versión en `sw.js` (`string-art-v1` → `string-art-v2`) para que los móviles que ya la tienen instalada descarguen la nueva.

## Licencia

MIT. Mira el archivo `LICENSE`.
