/* ==========================================================================
   app.js — comportamiento de la bitácora: navegación, búsqueda, filtros,
   expansión de mensajes, tema y atajos de teclado.
   El contenido está en content.js, el Markdown en markdown.js y los datos
   en data.js.
   ========================================================================== */

(function () {
  "use strict";

  const book = window.BOOK;
  const CONTENT = window.CONTENT;
  const MD = window.MD;

  const $ = (sel, root) => (root || document).querySelector(sel);
  const $$ = (sel, root) => Array.from((root || document).querySelectorAll(sel));

  const VIEW_IDS = CONTENT.views.map((v) => v.id);

  const state = {
    view: "lessons",
    chat: -1,
    answerFilter: "all",
    query: "",
  };

  /* ---------------------------------------------------------------- utils */

  const store = {
    get(key) {
      try {
        return localStorage.getItem(key);
      } catch (e) {
        return null;
      }
    },
    set(key, value) {
      try {
        localStorage.setItem(key, value);
      } catch (e) {
        /* sin almacenamiento disponible (p. ej. modo privado) */
      }
    },
  };

  function escapeAttr(s) {
    return MD.escapeHtml(s);
  }

  /* ------------------------------------------------------- filtros y datos */

  const matchesQuery = (m) =>
    !state.query ||
    (m.content + " " + m.meta).toLowerCase().includes(state.query);

  const matchesChat = (m) => state.chat < 0 || m.chat === state.chat;

  const filtered = (m) => matchesChat(m) && matchesQuery(m);

  const matchesConcept = ([term, desc]) =>
    !state.query || (term + " " + desc).toLowerCase().includes(state.query);

  const pool = (role) =>
    book.messages.filter((m) => m.role === role && filtered(m));

  function countForAnswerFilter(id) {
    const base = pool("prompt");
    if (id === "review") return base.filter((m) => m.status === "review").length;
    if (id === "note") return base.filter((m) => m.status === "note").length;
    if (id === "correct")
      return base.filter((m) => m.status !== "review" && m.status !== "note")
        .length;
    return base.length;
  }

  /* ------------------------------------------------------------- plantillas */

  function emptyState(message) {
    const clear = state.query
      ? `<button type="button" class="text-button" data-action="clear-search">${CONTENT.empty.clear}</button>`
      : "";
    return `<div class="empty"><p>${MD.escapeHtml(message)}</p>${clear}</div>`;
  }

  /** Fecha y modelo sin la hora: entra en la línea de metadatos. */
  function metaShort(m) {
    return String(m.meta || "").replace(/,\s*\d{2}:\d{2}:\d{2}/, "");
  }

  /** Vista previa dentro de la tarjeta cerrada: texto o caja de código. */
  function previewFor(m) {
    const ex = MD.excerpt(m.content);
    if (ex.type === "code") {
      const hl = window.HL ? window.HL.gdscript(ex.text) : MD.escapeHtml(ex.text);
      return `<div class="message-preview is-code">${hl}</div>`;
    }
    return `<div class="message-preview">${MD.escapeHtml(ex.text)}</div>`;
  }

  /* ------------------------------------------------- índice lateral */

  /** Posición de cada mensaje dentro de su chat («12 de 48»). Se calcula
     una sola vez y se guarda en un mapa para no recorrer el libro en
     cada tarjeta. */
  let posiciones = null;
  function posicionEnChat(m) {
    if (!posiciones) {
      posiciones = new Map();
      const totales = new Map();
      const contados = new Map();
      book.messages.forEach((x) => {
        totales.set(x.chat, (totales.get(x.chat) || 0) + 1);
      });
      book.messages.forEach((x) => {
        const n = (contados.get(x.chat) || 0) + 1;
        contados.set(x.chat, n);
        posiciones.set(x, `${n} de ${totales.get(x.chat)}`);
      });
    }
    return posiciones.get(m) || "";
  }

  /**
   * Índice lateral de la tarjeta abierta.
   * Le pega un id a cada título del mensaje (para poder saltar a él desde
   * el índice) y devuelve el contenido ya identificado junto con el HTML
   * de la columna derecha: el índice de títulos y la ficha del mensaje.
   */
  function railFor(m, cuerpo) {
    const tmp = document.createElement("div");
    tmp.innerHTML = cuerpo;

    const titulos = Array.from(tmp.querySelectorAll("h2, h3"));
    const enlaces = titulos.map((h, i) => {
      h.id = `msg-${m.id}-${i}`;
      return `<button type="button" class="rail-link n${h.tagName[1]}" data-ir="${h.id}">${MD.escapeHtml(h.textContent)}</button>`;
    });

    const indice = titulos.length
      ? `<div class="rail-box">
          <span class="rail-label">Contenido</span>
          <nav class="rail-toc">${enlaces.join("")}</nav>
        </div>`
      : "";

    const datos = [["Fecha", metaShort(m).split("·")[0].trim()]];
    if (m.role === "response")
      datos.push(["Modelo", (metaShort(m).split("·")[1] || "").trim()]);
    datos.push(["Chat", `Chat ${m.chat}`]);
    datos.push(["Posición", posicionEnChat(m)]);

    const ficha = `<div class="rail-box">
        <span class="rail-label">Ficha</span>
        <dl class="rail-ficha">${datos
          .map(([k, v]) => `<div><dt>${k}</dt><dd>${MD.escapeHtml(v)}</dd></div>`)
          .join("")}</dl>
      </div>`;

    return {
      html: tmp.innerHTML,
      rail: `<aside class="message-rail">${indice}${ficha}</aside>`,
    };
  }

  function messageCard(m, forceOpen) {
    const role = m.role === "response" ? "ASISTENTE" : "USUARIO";
    const cls =
      m.status === "review"
        ? "review"
        : m.status === "note"
        ? "note"
        : m.role === "response"
        ? "assistant"
        : "user";
    // en los mensajes del usuario detectamos código suelto para mostrarlo
    // en caja de código; las respuestas ya vienen con \`\`\` etiquetadas
    const cuerpo = MD.markdown(m.content, m.role !== "response");
    const { html, rail } = railFor(m, cuerpo);
    return `<details class="message-card ${cls}" ${forceOpen ? "open" : ""}>
      <summary class="message-head">
        <div class="head-row">
          <span class="message-title">${MD.escapeHtml(MD.titleFor(m))}</span>
        </div>
        <div class="head-meta">
          <span class="role-pill">${role}</span>
          <span class="message-meta">${MD.escapeHtml(metaShort(m))} · CHAT ${m.chat}</span>
        </div>
        ${previewFor(m)}
      </summary>
      <div class="message-body"><div class="message-text">${html}</div>${rail}</div>
    </details>`;
  }

  /* ------------------------------------------------------------ renderizado */

  function renderLessons() {
    const list = pool("response");
    $("#lesson-list").innerHTML = list.length
      ? list.map((m) => messageCard(m)).join("")
      : emptyState(CONTENT.empty.lessons);
  }

  function renderChats() {
    const list = book.messages.filter(filtered);
    $("#chat-list").innerHTML = list.length
      ? list.map((m) => messageCard(m)).join("")
      : emptyState(CONTENT.empty.chats);
  }

  function renderAnswers() {
    let list = pool("prompt");
    if (state.answerFilter === "review")
      list = list.filter((m) => m.status === "review");
    if (state.answerFilter === "note")
      list = list.filter((m) => m.status === "note");
    if (state.answerFilter === "correct")
      list = list.filter((m) => m.status !== "review" && m.status !== "note");

    $("#answer-list").innerHTML = list.length
      ? list
          .map((m) => {
            const response = book.messages.find(
              (x) => x.id === m.id + 1 && x.role === "response"
            );
            const status =
              m.status === "review"
                ? "review"
                : m.status === "note"
                ? "note"
                : "correct";
            const label =
              status === "review"
                ? "↺ PARA REPASAR"
                : status === "note"
                ? "? DUDA / ACLARACIÓN"
                : "✓ REGISTRO";
            // es un <details>: la cabecera pliega y despliega la tarjeta,
            // igual que en las demás vistas (empieza desplegada)
            return `<details class="answer-card ${status}" open>
              <summary class="answer-top">
                <h3>${MD.escapeHtml(MD.titleFor(m))}</h3>
                <span class="answer-status ${status}">${label} · CHAT ${m.chat}</span>
              </summary>
              <div class="answer-question">${MD.escapeHtml(m.meta)} · TU MENSAJE</div>
              <div class="answer-content">${MD.markdown(m.content, true)}</div>
              ${
                m.review_note
                  ? `<div class="correction"><b>Qué había que corregir:</b> ${MD.escapeHtml(
                      m.review_note
                    )}</div>`
                  : ""
              }
              ${
                m.note
                  ? `<div class="note-box"><b>Contexto:</b> ${MD.escapeHtml(
                      m.note
                    )}</div>`
                  : ""
              }
              ${
                response
                  ? `<details class="feedback"><summary>Ver la respuesta original y la corrección del asistente</summary><div class="message-body">${MD.markdown(
                      response.content
                    )}</div></details>`
                  : ""
              }
            </details>`;
          })
          .join("")
      : emptyState(CONTENT.empty.answers);
  }

  function renderConcepts() {
    const list = CONTENT.concepts.filter(matchesConcept);
    $("#concept-list").innerHTML = list.length
      ? list
          .map(
            ([term, desc]) =>
              `<article class="concept"><code>${MD.escapeHtml(
                term
              )}</code><p>${MD.escapeHtml(desc)}</p></article>`
          )
          .join("")
      : emptyState(CONTENT.empty.concepts);
  }

  function renderProgress() {
    $("#stat-messages").textContent = book.messages.length;
    $("#stat-chats").textContent = book.chats.length;
    $("#stat-concepts").textContent = CONTENT.concepts.length;
    $("#stat-review").textContent = book.messages.filter(
      (m) => m.status === "review"
    ).length;
  }

  /* ------------------------------------------------------- cromos dinámicos */

  function renderChatFilters() {
    const items = [
      { label: "Todos los chats", chat: -1, count: book.messages.length },
    ];
    book.chats.forEach((name, i) => {
      items.push({
        label: `Chat ${i}`,
        chat: i,
        title: name,
        count: book.messages.filter((m) => m.chat === i).length,
      });
    });
    $("#chat-filters").innerHTML = items
      .map(
        (it) =>
          `<button type="button" class="chat-filter${
            state.chat === it.chat ? " active" : ""
          }" data-chat="${it.chat}"${
            it.title ? ` title="${escapeAttr(it.title)}"` : ""
          }>${it.label}<span class="count">${it.count}</span></button>`
      )
      .join("");
  }

  function renderAnswerFilters() {
    $("#answer-filters").innerHTML = CONTENT.answerFilters
      .map(
        (f) =>
          `<button type="button" class="filter${
            state.answerFilter === f.id ? " active" : ""
          }" data-filter="${f.id}">${f.label}<span class="count">${countForAnswerFilter(
            f.id
          )}</span></button>`
      )
      .join("");
  }

  function updateChrome() {
    const messages = book.messages;

    $("#entry-count").textContent = `${messages.length} mensajes`;

    const totals = {
      lessons: messages.filter((m) => m.role === "response").length,
      answers: messages.filter((m) => m.role === "prompt").length,
      chats: messages.length,
      concepts: CONTENT.concepts.length,
      progress: "4/5",
    };
    $$(".nav-count").forEach((el) => {
      el.textContent = totals[el.dataset.count];
    });

    const pill = $("#search-count");
    const clear = $("#search-clear");
    const showPill = Boolean(state.query) && state.view !== "progress";
    if (showPill) {
      let n = 0;
      if (state.view === "lessons") n = pool("response").length;
      else if (state.view === "answers") n = pool("prompt").length;
      else if (state.view === "concepts")
        n = CONTENT.concepts.filter(matchesConcept).length;
      else n = messages.filter(filtered).length;
      pill.textContent = n;
    }
    pill.hidden = !showPill;
    clear.hidden = !state.query;
  }

  function render() {
    updateChrome();
    renderChatFilters();
    if (state.view === "answers") renderAnswerFilters();

    /* Sólo la vista activa se pinta; las demás listas se vacían. Si no,
       sus tarjetas ocultas seguirían en el HTML con los mismos ids que
       las visibles (los llevan los títulos del índice lateral). */
    if (state.view !== "lessons") $("#lesson-list").innerHTML = "";
    if (state.view !== "chats") $("#chat-list").innerHTML = "";
    if (state.view !== "answers") $("#answer-list").innerHTML = "";

    if (state.view === "lessons") renderLessons();
    else if (state.view === "answers") renderAnswers();
    else if (state.view === "chats") renderChats();
    else if (state.view === "concepts") renderConcepts();
    else if (state.view === "progress") renderProgress();

    programar(listaDeVista());
  }

  /* ------------------------------------------------ rejillas dinámicas */

  /* Las rejillas de tarjetas se reparten con filas finas: cada tarjeta
     indica cuántas filas ocupa según su altura, así una caja corta no deja
     un hueco debajo y las de abajo suben a llenarlo. Además, la tarjeta
     que se abre se ancla a la fila en la que está y cubre todas las
     columnas, en vez de bajar una fila y empujar todo hacia abajo. */

  const FILA = 4; // alto de cada fila fina, en px (más fino = hueco más parejo)

  /** Rejilla de la vista activa (las demás están ocultas y no se tocan). */
  function listaDeVista() {
    if (state.view === "lessons") return $("#lesson-list");
    if (state.view === "answers") return $("#answer-list");
    if (state.view === "chats") return $("#chat-list");
    return null;
  }

  function columnasDe(list) {
    const t = getComputedStyle(list).gridTemplateColumns;
    return t ? t.split(" ").filter(Boolean).length : 1;
  }

  /** La tarjeta abierta pasa a ocupar la fila entera (todas las columnas). */
  function aplicarAncho(list) {
    const tarjetas = Array.from(list.children);
    tarjetas.forEach((c) => {
      c.style.gridColumn = "";
      c.style.gridRowStart = "";
      c.classList.remove("is-wide");
    });

    const ancha = list._ancha;
    /* «cerrando» cuenta como abierta: mientras la tarjeta se encoge sigue
       mostrando todo el contenido, así que si volviera a una sola columna
       el texto se estrecharía en vertical. */
    const visible =
      ancha &&
      ancha.isConnected &&
      (ancha.open || ancha.classList.contains("cerrando"));
    if (!visible) {
      list._ancha = null;
      return;
    }
    const cols = columnasDe(list);
    if (cols < 2) return; // una columna: nada que ensanchar

    /* Se ancla a la fila en la que está. Sin el ancla, la rejilla buscaría
       la primera fila con sitio para todas las columnas y la tarjeta bajaría
       una fila en vez de cubrir a las vecinas que tiene delante. Para leer
       la fila hace falta que las filas midan lo mismo que en el reparto
       normal, así que se fija el tamaño de fila antes de medir. */
    list.style.gridAutoRows = FILA + "px";
    const estilo = getComputedStyle(list);
    const borde = parseFloat(estilo.borderTopWidth) || 0;
    const relleno = parseFloat(estilo.paddingTop) || 0;
    const listaTop = list.getBoundingClientRect().top + borde + relleno;
    const fila = Math.max(
      0,
      Math.round((ancha.getBoundingClientRect().top - listaTop) / FILA)
    );

    const span = `1 / span ${cols}`; // de la primera a la última columna
    if (ancha.style.gridColumn !== span) ancha.style.gridColumn = span;
    ancha.style.gridRowStart = String(fila + 1);
    ancha.classList.add("is-wide");
  }

  /** Asigna a cada tarjeta las filas que ocupa para que no queden huecos. */
  function aplicarFilas(list) {
    const items = Array.from(list.children);
    if (!items.length) return;

    // 1) rejilla natural: sin filas asignadas para medir alturas reales
    list.style.gridAutoRows = "";
    items.forEach((el) => {
      if (el.style.gridRowEnd) el.style.gridRowEnd = "";
    });
    const alturas = items.map((el) => el.getBoundingClientRect().height);

    // 2) filas finas y reparto (sólo se escribe si el valor cambia, para no
    //    provocar un bucle con el observador de abajo)
    const estilo = getComputedStyle(list);
    const entreFilas = parseFloat(estilo.rowGap) || 0;
    const margen = parseFloat(getComputedStyle(items[0]).marginBottom) || 0;
    const paso = FILA + entreFilas; // espacio que avanza cada fila
    list.style.gridAutoRows = FILA + "px";
    items.forEach((el, i) => {
      // la tarjeta (con su margen) debe caber en las filas que ocupe
      const filas = Math.max(1, Math.ceil((alturas[i] + margen) / paso));
      const span = `span ${filas}`;
      if (el.style.gridRowEnd !== span) el.style.gridRowEnd = span;
    });
  }

  function reacomodar(list) {
    if (!list || !list.children.length) return;
    observar(list);
    aplicarAncho(list);
    aplicarFilas(list);
  }

  /* Si una tarjeta cambia de alto después de medirla —una imagen que acaba
     de cargar o una fuente tardía— el observador vuelve a repartir la
     rejilla. Las escrituras de arriba sólo ocurren cuando algo cambia, así
     que el ciclo se detiene solo. */
  const observador =
    typeof ResizeObserver !== "undefined"
      ? new ResizeObserver(() => programar(listaDeVista()))
      : null;

  function observar(list) {
    if (!observador) return;
    Array.from(list.children).forEach((el) => {
      if (el._vista) return;
      el._vista = true;
      observador.observe(el);
    });
  }

  /* Se agrupan los cambios en un solo cuadro de animación: al abrir varias
     tarjetas seguidas (p. ej. «Expandir todo») sólo se reacomoda una vez. */
  let reacomodarPendiente = false;
  function programar(list, visible) {
    if (!list) return;
    if (reacomodarPendiente) return;
    reacomodarPendiente = true;
    requestAnimationFrame(() => {
      reacomodarPendiente = false;
      reacomodar(list);
      if (visible && visible.isConnected)
        visible.scrollIntoView({ block: "nearest" });
    });
  }

  /* ------------------------------------------------------------- navegación */

  function setView(view, options) {
    const opts = options || {};
    if (!VIEW_IDS.includes(view)) return;

    state.view = view;
    const meta = CONTENT.views.find((v) => v.id === view);

    VIEW_IDS.forEach((id) => {
      $(`#view-${id}`).classList.toggle("active", id === view);
    });

    $$(".nav-link").forEach((btn) => {
      const active = btn.dataset.view === view;
      btn.classList.toggle("active", active);
      if (active) btn.setAttribute("aria-current", "page");
      else btn.removeAttribute("aria-current");
    });

    $("#crumb-current").textContent = meta.label;
    $("#page-title").innerHTML = `${meta.title}<span class="accent">.</span>`;
    $("#page-description").textContent = meta.description;

    const withToolbar = ["lessons", "answers", "chats"].includes(view);
    $(".toolbar").style.display = withToolbar ? "flex" : "none";

    if (opts.updateHash !== false) {
      try {
        history.replaceState(null, "", `#${view}`);
      } catch (e) {
        /* algunos navegadores restringen history en file:// */
      }
    }
    if (opts.scroll !== false) window.scrollTo({ top: 0, behavior: "instant" });

    render();
  }

  /* ------------------------------------------------------------------ tema */

  function applyTheme(theme) {
    const light = theme === "light";
    document.body.classList.toggle("light", light);
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", light ? "#f4f5f1" : "#101113");
    const btn = $("#theme-toggle");
    btn.setAttribute(
      "title",
      light ? "Cambiar al tema oscuro" : "Cambiar al tema claro"
    );
    store.set("theme", theme);
  }

  /* --------------------------------------------------------------- eventos */

  $$(".nav-link").forEach((btn) =>
    btn.addEventListener("click", () => setView(btn.dataset.view))
  );

  $(".brand").addEventListener("click", (e) => {
    e.preventDefault();
    setView("lessons");
  });

  $("#chat-filters").addEventListener("click", (e) => {
    const btn = e.target.closest(".chat-filter");
    if (!btn) return;
    state.chat = Number(btn.dataset.chat);
    render();
  });

  $("#answer-filters").addEventListener("click", (e) => {
    const btn = e.target.closest(".filter");
    if (!btn) return;
    state.answerFilter = btn.dataset.filter;
    render();
  });

  let searchTimer = null;
  $("#search").addEventListener("input", (e) => {
    const value = e.target.value.trim().toLowerCase();
    clearTimeout(searchTimer);
    searchTimer = setTimeout(() => {
      state.query = value;
      render();
    }, 120);
  });

  function clearSearch() {
    const input = $("#search");
    input.value = "";
    state.query = "";
    render();
    input.focus();
  }

  $("#search-clear").addEventListener("click", clearSearch);

  document.addEventListener("click", (e) => {
    const action = e.target.closest('[data-action="clear-search"]');
    if (action) clearSearch();
  });

  /* Un clic en el índice lateral salta al título correspondiente dentro
     de la tarjeta abierta: el desplazamiento es doble (la página y el
     cuerpo de la tarjeta), así que se lo dejamos al navegador. */
  document.addEventListener("click", (e) => {
    const btn = e.target.closest(".rail-link");
    if (!btn) return;
    const destino = document.getElementById(btn.dataset.ir);
    if (destino) destino.scrollIntoView({ behavior: "smooth", block: "center" });
  });

  $("#theme-toggle").addEventListener("click", () =>
    applyTheme(document.body.classList.contains("light") ? "dark" : "light")
  );

  /* Si una imagen de un mensaje no se puede cargar (la exportación apunta
     a servidores externos y puede no haber conexión), se marca la figura
     para que muestre un aviso en vez del icono roto del navegador. Se
     escucha en fase de captura porque los errores de imagen no burbujean. */
  document.addEventListener(
    "error",
    (e) => {
      const img = e.target;
      if (!(img instanceof HTMLImageElement)) return;
      const fig = img.closest(".md-figure");
      if (fig) fig.classList.add("is-broken");
    },
    true
  );

  /** Tarjetas plegables de la vista activa: las dos clases de tarjeta. */
  const tarjetasDeVista = () =>
    $$(".view.active details.message-card, .view.active details.answer-card");

  $("#expand-all").addEventListener("click", () => {
    tarjetasDeVista().forEach((d) => (d.open = true));
    const list = listaDeVista();
    if (list) list._ancha = null; // todas abiertas: ninguna ocupa dos columnas
    programar(list);
  });

  $("#collapse-all").addEventListener("click", () => {
    const list = listaDeVista();
    const ancha = list && list._ancha;
    /* la que estaba abierta se marca ya como «cerrando» para que, mientras
       se anima el cierre, siga ocupando todas las columnas (el reloj lo
       pone y quita marcarCierre); si no, el texto se estrecharía */
    if (ancha && ancha.open) ancha.classList.add("cerrando");
    tarjetasDeVista().forEach((d) => (d.open = false));
    programar(list);
  });

  /* ------------------------------------------- animación de cierre */

  /* Al abrir no hace falta nada: el CSS anima el crecimiento en cuanto la
     tarjeta gana la clase [open]. Al cerrar, en cambio, el contenido del
     <details> deja de estar montado en cuanto la tarjeta pierde [open] y
     no queda nada que animar; por eso se la marca con la clase «cerrando»
     durante los 400 ms que dura la animación, tiempo en el que el CSS
     vuelve a montar el contenido y lo encoge. La clase se quita al
     terminar o antes, si la tarjeta se vuelve a abrir. */
  const relojesDeCierre = new WeakMap();

  /* Quitar la marca cuando la tarjeta ya no se está cerrando (o cuando
     termina la animación). */
  function marcarCierre(tarjeta) {
    if (!(tarjeta instanceof HTMLDetailsElement)) return;
    const reloj = relojesDeCierre.get(tarjeta);
    if (reloj) clearTimeout(reloj);
    relojesDeCierre.delete(tarjeta);
    tarjeta.classList.remove("cerrando");
    if (tarjeta.open) return;
    tarjeta.classList.add("cerrando");
    relojesDeCierre.set(
      tarjeta,
      setTimeout(() => {
        tarjeta.classList.remove("cerrando");
        /* ya no ocupa todas las columnas: hay que volver a repartir la
           rejilla como al abrir o cerrar con el ratón */
        const list = tarjeta.closest("#lesson-list, #chat-list, #answer-list");
        if (list) programar(list);
      }, 400)
    );
  }

  /* Señalar la cabecera que se va a plegar, ANTES de que el navegador
     cambie el estado: si se esperara al evento «toggle» habría un fotograma
     en el que el contenido ya ha desaparecido y la tarjeta salta. Se
     comprueba además que el clic no vaya dirigido a un enlace o botón
     dentro de la cabecera, porque ése no pliega nada; por si acaso, la
     marca se retira sola si la tarjeta sigue abierta a los 600 ms. */
  function marcarAntesDeClic(tarjeta) {
    if (!tarjeta.open) return;
    tarjeta.classList.add("cerrando");
    setTimeout(() => {
      if (tarjeta.open) tarjeta.classList.remove("cerrando");
    }, 600);
  }

  /* ------------------------------------------------ rejillas dinámicas */

  ["#lesson-list", "#chat-list", "#answer-list"].forEach((sel) => {
    const list = $(sel);
    if (!list) return;

    /* Al cerrar o abrir cualquier <details> de la rejilla (también las
       respuestas plegadas dentro de una resolución) hay que volver a
       repartir las filas. El evento «toggle» no burbujea, pero se capta
       en la fase de captura. */
    list.addEventListener(
      "toggle",
      (e) => {
        marcarCierre(e.target);
        programar(list);
      },
      true
    );

    /* Marca como «cerrando» la cabecera que se va a plegar con este clic
       (ver «animación de cierre», más arriba). */
    list.addEventListener("click", (e) => {
      const resumen = e.target.closest("summary");
      if (!resumen) return;
      if (e.target.closest("a, button, input, select, textarea, label"))
        return;
      const tarjeta = resumen.closest("details");
      if (tarjeta) marcarAntesDeClic(tarjeta);
    });

    /* Sólo un clic del usuario decide qué tarjeta se ensancha: así
       «Expandir todo» no deja ninguna en dos columnas. */
    list.addEventListener("click", (e) => {
      const head = e.target.closest(".message-head");
      if (!head) return;
      const card = head.closest(".message-card");
      if (!card) return;
      requestAnimationFrame(() => {
        /* «cerrando» sigue ocupando todas las columnas mientras se encoge */
        const cerrando = card.classList.contains("cerrando");
        if (card.open || cerrando) list._ancha = card;
        else if (list._ancha === card) list._ancha = null;
        programar(list, card.open ? card : null);
      });
    });
  });

  /* Reacomodar al redimensionar y cuando terminan de cargar las fuentes
     (cambian las alturas de los textos). */
  window.addEventListener("resize", () => programar(listaDeVista()));
  if (document.fonts && document.fonts.ready)
    document.fonts.ready.then(() => programar(listaDeVista()));

  const toTop = $("#to-top");
  window.addEventListener(
    "scroll",
    () => toTop.classList.toggle("show", window.scrollY > 650),
    { passive: true }
  );
  toTop.addEventListener("click", () =>
    window.scrollTo({ top: 0, behavior: "smooth" })
  );

  /* atajos de teclado: / busca, Esc limpia, 1-5 cambia de vista */
  document.addEventListener("keydown", (e) => {
    const el = document.activeElement;
    const typing =
      el &&
      (el.tagName === "INPUT" ||
        el.tagName === "TEXTAREA" ||
        el.tagName === "SELECT" ||
        el.isContentEditable);

    if (e.key === "/" && !typing) {
      e.preventDefault();
      const input = $("#search");
      input.focus();
      input.select();
      return;
    }
    if (e.key === "Escape" && el === $("#search")) {
      clearSearch();
      $("#search").blur();
      return;
    }
    if (!typing && !e.metaKey && !e.ctrlKey && !e.altKey && /^[1-5]$/.test(e.key)) {
      setView(VIEW_IDS[Number(e.key) - 1]);
    }
  });

  window.addEventListener("hashchange", () => {
    const view = location.hash.replace("#", "");
    if (VIEW_IDS.includes(view) && view !== state.view) setView(view);
  });

  /* --------------------------------------------------------------- arranque */

  function init() {
    applyTheme(store.get("theme") === "light" ? "light" : "dark");

    $("#done-list").innerHTML = CONTENT.doneList
      .map((item) => `<li>${MD.escapeHtml(item)}</li>`)
      .join("");
    $("#next-step").textContent = CONTENT.nextStep;

    const fromHash = location.hash.replace("#", "");
    setView(VIEW_IDS.includes(fromHash) ? fromHash : "lessons", {
      updateHash: false,
      scroll: false,
    });
  }

  init();
})();
