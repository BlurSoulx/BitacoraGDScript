# Bitácora GDScript · Chats 0–4

Web estática hecha con **HTML, CSS y JavaScript vanilla** (sin dependencias ni compilación) que reúne mis chats de aprendizaje de GDScript: 5 conversaciones y 268 mensajes, con buscador, filtros, resaltado de sintaxis y tarjetas plegables.

## Abrirla

Basta con abrir `index.html` en el navegador: no hace falta Node, npm, servidor ni nada parecido. Los enlaces son relativos, así que también funciona publicada tal cual en GitHub Pages (sube el contenido de la carpeta a la raíz del repositorio y activa **Settings → Pages → Deploy from a branch**, rama `main`, carpeta `/(root)`; cada commit vuelve a publicarla).

## Qué hay dentro

- **Clases y explicaciones**: las respuestas del asistente, con tinte verde en toda la vista.
- **Chats completos**: el historial entero, pregunta y respuesta, con selector de chat.
- **Mis resoluciones**: tus mensajes con el estado de cada uno (✓ registro, ↺ para repasar, ? duda).
- **Conceptos y progreso**: índice de términos y en qué punto vas.

Las tarjetas se abren y cierran al pulsar su cabecera; la abierta ocupa la fila entera, hace scroll dentro y lleva un índice lateral con sus títulos. El tema claro/oscuro se recuerda en el navegador y la vista activa queda en la dirección (`#lessons`, `#answers`…).

Atajos: `1`–`5` cambia de vista, `/` enfoca el buscador, `Esc` limpia la búsqueda.

## Archivos

- `index.html` — estructura y textos.
- `css/` — `base.css` (variables y reset), `layout.css` (barra lateral y cabecera), `components.css` (tarjetas y bloques), `themes.css` (tema claro, se carga al final).
- `js/` — `data.js` (los chats), `highlight.js` (resaltado GDScript a mano, paleta de Godot 4), `markdown.js` (Markdown → HTML), `content.js` (textos de la interfaz), `app.js` (navegación, búsqueda, filtros y reparto de la rejilla).
- `historial_original.md` y `Aprender GDScript progresivamente (4).md` — origen Markdown de los chats (sólo en local: el `.gitignore` deja fuera todos los `.md` que no son el README, junto con `capturas/`).

## Actualizar la bitácora

Cuando termines un nuevo chat, pásame su exportación Markdown: se actualiza `js/data.js` (y `historial_original.md` si toca), junto con los filtros y el estado de progreso. Después hay que subir los archivos y hacer commit; Pages publicará los cambios.

## A tener en cuenta

- `index.html` carga Google Fonts para **Inter** y **JetBrains Mono**; sin conexión se usan las fuentes del sistema.
- `js/data.js` contiene el contenido completo de los chats: si el repositorio es público, ese contenido también lo es. Los `.md` de origen y las capturas no se suben (`.gitignore`).
