# Portfolio Azul (p5.js)

Sitio estático en tonos azules con un **portafolio circular** de 6 sketches p5.js y un **héroe** superior que muestra una constelación con el nombre **ALBERTO** y meteoritos que siguen al ratón. Incluye tests de humo que se ejecutan en la consola.

## Estructura del proyecto

```
css/          # Estilos generales (layout, rueda, modal, héroe negro con estrellas)
js/
  loader.js   # Carga robusta de p5 desde varios CDNs
  utils.js    # Utilidades (tema, tamaños, posicionamiento de rueda)
  hero.js     # Sketch del héroe: fondo negro, estrellas + “ALBERTO” con partículas y meteoritos
  sketches.js # Los 6 sketches del portafolio (ruido, estrellas, pelotas, etc.)
  app.js      # Orquesta todo: tema, héroe, rueda, modal y expone datos mínimos para tests
tests/
  test-smoke.js # Tests básicos: presencia de p5, 6 nodos/canvases, modal abre/cierra, héroe existe
index.html    # Página principal
README.md     # Este documento
```

## Cómo funciona
- **p5** se carga dinámicamente en `loader.js` probando **jsDelivr → unpkg → cdnjs**.
- El **héroe** (div `.figura`) se inicializa con `initHero()` y dibuja:
  - Estrellas blancas titilando sobre **fondo negro**.
  - Partículas que forman el texto **“ALBERTO”**.
  - **Meteoritos** con estela que siguen al ratón (si no hay ratón, orbitan suavemente).
- El **portafolio** crea 6 nodos en círculo con `ResizeObserver` para mantener la disposición.
- El **modal** abre al hacer clic en un nodo y carga el sketch correspondiente a pantalla grande.
- **Tests** (opcionales) se cargan al final y reportan por consola.

## Ejecutar en local
1. Abre `index.html` directamente en el navegador **o** usa un servidor simple:
   - Python: `python3 -m http.server 8000`
   - Node (http-server): `npx http-server -p 8000`
2. Visita `http://localhost:8000` (o el puerto que uses).

## Publicar en GitHub
### Opción A: desde cero (línea de comandos)
1. Crea un repo vacío en GitHub (sin README ni .gitignore), por ejemplo `portfolio-azul`.
2. En tu máquina, dentro de la carpeta del proyecto:
   ```bash
   git init
   git add .
   git commit -m "Inicial: Portfolio Azul"
   git branch -M main
   git remote add origin https://github.com/<TU_USUARIO>/portfolio-azul.git
   git push -u origin main
   ```
3. Activa **GitHub Pages**:
   - En el repo → **Settings** → **Pages**
   - **Source**: *Deploy from a branch*
   - **Branch**: `main` / **Folder**: `/ (root)`
   - Guarda. En 1-2 minutos tendrás tu web en la URL que te muestra GitHub (algo como `https://<TU_USUARIO>.github.io/portfolio-azul/`).

### Opción B: subiendo desde GitHub web
1. Crea el repo en GitHub.
2. Pulsa **Add file → Upload files** y sube toda la carpeta (`index.html`, `css/`, `js/`, `tests/`, `README.md`).
3. Activa GitHub Pages igual que en la opción A.

> **Nota:** No necesitas `p5.sound` para este proyecto. Si en el futuro lo añades, recuerda cargar también `p5.sound.min.js` después de `p5.min.js`.

## Personalización
- Cambia el texto de estrellas del héroe en `hero.js` (`const NAME = 'ALBERTO';`).
- Ajusta el número de estrellas (función `makeStars`) y la longitud de estelas de meteoros (`m.trail`).
- Edita los colores/tonos en `css/styles.css`.

## Licencia
MIT (o la que prefieras).
