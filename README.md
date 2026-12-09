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
├── index.html                 # Página de entrada obligatoria
├── css/
│   ├── base.css               # Variables, reset y elementos base
│   ├── layout.css             # Barra lateral, cabecera, pie y responsive
│   ├── components.css         # Tarjetas, conceptos, progreso y avisos
│   └── themes.css             # Tema claro (va al final)
├── js/
│   ├── data.js                # Conversaciones y datos que lee la web
│   ├── highlight.js           # Resaltado de sintaxis GDScript
│   ├── markdown.js            # Convierte Markdown en HTML
│   ├── content.js             # Textos escritos a mano de la interfaz
│   └── app.js                 # Navegación, búsqueda, filtros y atajos
├── historial_original.md      # Markdown fuente de los chats 0–3
├── .nojekyll                  # Evita el procesamiento Jekyll
├── .gitignore                 # Excluye archivos locales innecesarios
└── README.md                  # Estas instrucciones
```

Los enlaces a CSS, JavaScript y al Markdown son relativos (`css/base.css`, `js/app.js`, `historial_original.md`). Así funcionan tanto al abrir el sitio localmente como en una URL de GitHub Pages, incluso cuando el repositorio se publica como `usuario.github.io/nombre-repo/`. Los archivos se cargan en este orden: `css/base.css`, `css/layout.css`, `css/components.css`, `css/themes.css` y luego `js/data.js`, `js/highlight.js`, `js/markdown.js`, `js/content.js`, `js/app.js`.

## Qué hace cada archivo

- **`index.html`**: estructura de la página, textos principales y carga de los otros archivos.
- **`css/base.css`**: variables de color y tipografía, reset y utilidades. Casi todo el tema claro se resuelve cambiando estas variables.
- **`css/layout.css`**: disposición general: barra lateral, cabecera fija, encabezado, barra de herramientas, pie y adaptación a pantallas chicas.
- **`css/components.css`**: bloques de contenido: tarjetas de mensaje, resoluciones, conceptos, progreso y avisos.
- **`css/themes.css`**: tema claro. Se carga al final para poder sobreescribir los colores fijos del tema oscuro.
- **`js/data.js`**: base de datos local: los mensajes organizados por chat con sus etiquetas de revisión.
- **`js/highlight.js`**: resaltado de sintaxis GDScript escrito a mano (sin librerías), con la paleta del editor de Godot 4: palabras clave `#ff7085`, cadenas `#f9eca8`, funciones `#57b3ff`, tipos `#42ffc2`, números `#a1ffe0` y comentarios `#8d8d8d`. Las variantes para el tema claro están en `css/themes.css`.
- **`js/markdown.js`**: convierte el Markdown de los chats en HTML (párrafos, listas, tablas, código y enlaces), detecta el código suelto de tus mensajes y lo envuelve en una caja de código con el resaltado de arriba. También prepara los títulos y las vistas previas de las tarjetas.
- **`js/content.js`**: textos editoriales: títulos de cada vista, índice de conceptos y listas de progreso.
- **`js/app.js`**: navegación, buscador, filtros por chat y por estado, expansión de mensajes, tema y atajos de teclado.
- **`historial_original.md`**: exportación Markdown de origen, disponible también desde la sección Progreso.
- **`.nojekyll`**: indica a GitHub Pages que publique los archivos sin el procesamiento de Jekyll.
- **`.gitignore`**: evita añadir archivos temporales del sistema y de editores. No excluye ninguno de los archivos necesarios para la web.

## Cómo se presenta el contenido

- **Todo el ancho disponible**: no hay columna centrada ni tope de ancho: cada sección reparte el espacio que queda a la derecha de la barra lateral, en todas las vistas y tamaños de pantalla.
- **Rejilla tipo bento**: las explicaciones y las resoluciones se muestran en mosaico (3 columnas en pantallas anchas, 2 en las resoluciones, 1 en móvil) en vez de una sola columna larga.
- **Rejilla sin huecos**: `js/app.js` reparte el espacio en filas finas y le da a cada tarjeta las que necesita según su alto, así una caja corta no deja un vacío debajo y las de abajo suben a llenarlo. La separación entre cajas se mantiene siempre entre 16 y 20 px.
- **La tarjeta abierta ocupa la fila entera**: se ancla a la fila en la que está y cubre todas las columnas —empieza en el borde izquierdo— en lugar de estirarse hacia abajo. Su texto se limita a unos 100 caracteres por línea y hace scroll dentro, de modo que la página no se dispara y todo sigue bastante en pantalla.
- **Todo es plegable**: en «Mis resoluciones» las tarjetas también se cierran y se abren al clicar su cabecera, igual que en el resto de vistas, y «Expandir todo» / «Contraer todo» las afectan a todas.
- **El tipo de tarjeta se ve de un vistazo**: cada tarjeta lleva un punto de color delante del título y el fondo ligeramente teñido con el color de su rol (verde para el asistente, rojo para lo que hay que repasar, ámbar para las dudas, gris para tus mensajes), en vez de la franja de color que llevaba en el borde izquierdo.
- **Vista previa en cada tarjeta**: la tarjeta cerrada muestra las primeras líneas del mensaje (o un fragmento de código con colores), así se puede ojear el contenido sin abrir nada.
- **Cajas de código**: el código que aparece en los mensajes —también el que escribiste sin cercar— se muestra en una caja con etiqueta de lenguaje, indentación conservada y colores de Godot.
- **Lectura cómoda**: cuerpo de texto a 14 px con interlineado 1,9, separación amplia entre párrafos y medida de línea limitada a 100 caracteres.

## Atajos de teclado

- **`1` – `5`**: cambia entre las cinco vistas.
- **`/`**: enfoca el buscador.
- **`Esc`**: limpia la búsqueda.

La vista activa queda guardada en la dirección (`#lessons`, `#answers`…), así que se puede compartir o recargar sin perder el lugar. El tema elegido se recuerda en el navegador.

## Actualizar la bitácora

Cuando termines un nuevo chat, comparte su exportación Markdown. Se actualizarán `js/data.js` y, si corresponde, `historial_original.md`, además de los filtros y el estado de progreso. Después, reemplaza los archivos antiguos en el repositorio por los actualizados y haz un nuevo commit; Pages publicará los cambios.

## Importante sobre privacidad

El repositorio y la web pueden ser públicos según la configuración que elijas. `historial_original.md` contiene el historial de las conversaciones y la web incluye una opción para descargarlo. Si no quieres que ese historial quede accesible públicamente, no publiques el repositorio como público o pide una versión del proyecto sin el Markdown original ni su enlace de descarga. El archivo `js/data.js` también contiene el contenido de los chats que muestra la web, por lo que hacer público el sitio implica hacer público ese contenido.

## Dependencias externas

`index.html` carga Google Fonts para obtener **Inter** (pesos 100–900 e itálica) como tipografía de lectura y **JetBrains Mono** (pesos 100–800 e itálica) para código, fechas y etiquetas. Ambas se eligieron por legibilidad en pantallas más que por estética, y el rango completo de pesos permite jugar con la jerarquía. Si el visitante no tiene conexión o el servicio no está disponible, se utilizarán las fuentes alternativas del sistema. El resto del sitio funciona sin servicios externos.
