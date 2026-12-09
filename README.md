# Bitácora GDScript · Chats 0–3

Sitio estático hecho con **HTML, CSS y JavaScript vanilla**. Está preparado para publicarse directamente con GitHub Pages: no necesita Node.js, npm, pnpm, dependencias, compilación ni servidor propio.

## Ver la web en tu ordenador

1. Descarga y descomprime el ZIP.
2. Abre `index.html` en tu navegador.

## Publicar en GitHub Pages

1. Crea un repositorio en GitHub. Si quieres que la web sea accesible públicamente, el repositorio debe tener la visibilidad adecuada para tu plan.
2. Sube **el contenido de esta carpeta directamente a la raíz del repositorio**. `index.html` debe quedar en el primer nivel, no dentro de otra subcarpeta.
3. En GitHub, abre **Settings → Pages**.
4. En **Build and deployment**, selecciona **Deploy from a branch**.
5. En **Branch**, elige `main` (o la rama principal que estés usando) y la carpeta `/(root)`.
6. Pulsa **Save**. GitHub Pages publicará el sitio y mostrará la URL cuando termine el despliegue.
7. Cada vez que subas cambios a esa rama, GitHub Pages volverá a publicar la web automáticamente.

No hace falta crear un workflow de GitHub Actions ni configurar un comando de build. GitHub sirve directamente los archivos estáticos de la raíz.

## Estructura

```text
/
├── index.html              # Página de entrada obligatoria
├── styles.css              # Estilos
├── app.js                  # Navegación, filtros y renderizado
├── data.js                 # Conversaciones y datos que lee la web
├── historial_original.md   # Markdown fuente de los chats 0–3
├── .nojekyll               # Evita el procesamiento Jekyll
├── .gitignore              # Excluye archivos locales innecesarios
└── README.md               # Estas instrucciones
```

Los enlaces a CSS, JavaScript y al Markdown son relativos (`styles.css`, `app.js`, `data.js`, `historial_original.md`). Así funcionan tanto al abrir el sitio localmente como en una URL de GitHub Pages, incluso cuando el repositorio se publica como `usuario.github.io/nombre-repo/`.

## Qué hace cada archivo

- **`index.html`**: estructura de la página y carga los otros archivos.
- **`styles.css`**: estética, distribución y adaptación a móviles.
- **`app.js`**: navegación, buscador, filtros, expansión de mensajes y presentación del contenido.
- **`data.js`**: base de datos local que utiliza la web. Contiene los mensajes organizados por chat y las etiquetas de revisión.
- **`historial_original.md`**: exportación Markdown de origen, disponible también desde la sección Progreso.
- **`.nojekyll`**: indica a GitHub Pages que publique los archivos sin el procesamiento de Jekyll.
- **`.gitignore`**: evita añadir archivos temporales del sistema y de editores. No excluye ninguno de los archivos necesarios para la web.

## Actualizar la bitácora

Cuando termines un nuevo chat, comparte su exportación Markdown. Se actualizarán `data.js` y, si corresponde, `historial_original.md`, además de los filtros y el estado de progreso. Después, reemplaza los archivos antiguos en el repositorio por los actualizados y haz un nuevo commit; Pages publicará los cambios.

## Importante sobre privacidad

El repositorio y la web pueden ser públicos según la configuración que elijas. `historial_original.md` contiene el historial de las conversaciones y la web incluye una opción para descargarlo. Si no quieres que ese historial quede accesible públicamente, no publiques el repositorio como público o pide una versión del proyecto sin el Markdown original ni su enlace de descarga. El archivo `data.js` también contiene el contenido de los chats que muestra la web, por lo que hacer público el sitio implica hacer público ese contenido.

## Dependencias externas

La hoja de estilos utiliza Google Fonts para cargar DM Sans y DM Mono. Si el visitante no tiene conexión o el servicio no está disponible, se utilizarán las fuentes alternativas del sistema. El resto del sitio funciona sin servicios externos.
