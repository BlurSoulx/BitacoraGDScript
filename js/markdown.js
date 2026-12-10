/* ==========================================================================
   markdown.js — conversión de Markdown a HTML.
   Incluye detección de código suelto en los mensajes del usuario, cajas de
   código con resaltado GDScript (ver highlight.js) y extractos para las
   vistas previas. Expone window.MD
   ========================================================================== */

(function (global) {
  "use strict";

  const HL = () => global.HL;

  /* --------------------------------------------------------------- básico */

  /** Quita las barras de escape que usa el export original (\: \. \! …). */
  function cleanMarkdown(s) {
    return String(s)
      .replace(/\\([.!?*_\[\]()#+`{}|>~:-])/g, "$1")
      .replace(/&#x20;/g, " ");
  }

  function escapeHtml(s) {
    return String(s).replace(
      /[&<>"']/g,
      (c) =>
        ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[
          c
        ])
    );
  }

  /** Texto plano sin Markdown: sirve para las vistas previas. */
  function plain(src) {
    return cleanMarkdown(src)
      .replace(/```[\s\S]*?```/g, " ")
      .replace(/^#{1,6}\s*/gm, "")
      .replace(/^\s*[-*+]\s+/gm, "• ")
      .replace(/^\s*\d+\.\s+/gm, "")
      .replace(/^\s*>\s?/gm, "")
      .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")
      .replace(/\|/g, " ")
      .replace(/[*_`~]/g, "")
      .replace(/\s+/g, " ")
      .trim();
  }

  /* ------------------------------------------------- detección de código */

  function looksLikeCode(line) {
    const t = line.trim();
    if (!t) return false;
    if (/^\t/.test(line)) return true; // indentación con tabulador
    if (/^[}\])]$/.test(t)) return true;
    if (/^(extends|func|var|const|signal|enum|class_name|class|preload)\b/.test(t))
      return true;
    if (/^@[a-z_]\w*/.test(t)) return true;
    if (/^(if|elif|else|for|while|return|match|break|continue|pass|print)\b/.test(t))
      return true;
    if (/^[A-Za-z_][\w.\[\]]*\(.*\)$/.test(t)) return true; // llamada
    if (/^[A-Za-z_][\w]*\s*(\+|-|\*|\/|%)?=/.test(t)) return true; // asignación
    if (/^(#|\/\/)/.test(t)) return true; // comentario
    if (/->|::/.test(t)) return true;
    if (
      /:$/.test(t) &&
      /^[A-Za-z_][\w\s.,()]*:$/.test(t) &&
      t.split(/\s+/).length <= 5
    )
      return true; // cabecera de bloque
    return false;
  }

  /** Líneas que merecen convertirse en caja de código aunque sean una sola. */
  function strongCode(line) {
    const t = line.trim();
    return (
      /^\t/.test(line) ||
      /^(extends|func|var|const|signal|enum|class_name)\b/.test(t) ||
      /^[A-Za-z_][\w.\[\]]*\(.*\)$/.test(t) ||
      /^[A-Za-z_][\w]*\s*(\+|-|\*|\/|%)?=/.test(t) ||
      /^(if|elif|else|for|while|return|print)\b/.test(t) ||
      /^[}\])]$/.test(t) ||
      /^(#|\/\/)/.test(t)
    );
  }

  const LANG_LABEL = {
    gdscript: "GDScript",
    gd: "GDScript",
    text: "Salida",
    txt: "Salida",
    json: "JSON",
    sh: "Shell",
    bash: "Shell",
    console: "Salida",
  };

  function codeBox(src, lang) {
    const hl = HL();
    const raw = String(lang || "").toLowerCase();
    const isGd =
      raw === "gdscript" || raw === "gd" || (!raw && hl && hl.looksLikeGd(src));
    let label = LANG_LABEL[raw];
    if (!label) {
      if (isGd) label = "GDScript";
      else if (raw) label = raw.charAt(0).toUpperCase() + raw.slice(1);
      else label = "Texto";
    }
    const html = isGd && hl ? hl.gdscript(src) : escapeHtml(src);
    return `<div class="code-box"><div class="code-lang">${escapeHtml(
      label
    )}</div><pre><code>${html}</code></pre></div>`;
  }

  /* ------------------------------------------------------- inline y bloques */

  /**
   * Figura con una imagen del propio Markdown.
   * Si venía envuelta en un enlace ([![descripción](imagen)](enlace)),
   * se muestran las dos cosas: la imagen arriba y debajo el enlace,
   * reutilizando la descripción y la URL que ya traía el enlace.
   * @param {string} alt descripción de la imagen (ya escapada)
   * @param {string} src dirección de la imagen
   * @param {string} href dirección del enlace (vacío si no lo había)
   */
  function figure(alt, src, href) {
    const img =
      `<img class="md-fig-img" src="${src}" alt="${alt}" ` +
      'loading="lazy" decoding="async">';
    if (!href) return `<span class="md-figure">${img}</span>`;
    const texto = alt || href;
    const enlace =
      `<a class="md-fig-link" href="${href}" target="_blank" ` +
      `rel="noreferrer">${texto}</a>`;
    return `<span class="md-figure">${img}${enlace}</span>`;
  }

  /** Negritas, cursivas, código inline, imágenes y enlaces. */
  function inline(s) {
    return escapeHtml(cleanMarkdown(s))
      // [![texto](imagen)](enlace) -> imagen con el enlace debajo
      .replace(/\[!\[([^\]]*)\]\(([^)]+)\)\]\(([^)]+)\)/g, (_, t, i, h) =>
        figure(t, i, h))
      // ![texto](imagen) -> sólo la imagen
      .replace(/!\[([^\]]*)\]\(([^)]+)\)/g, (_, t, i) => figure(t, i, ""))
      .replace(/`([^`]+)`/g, "<code>$1</code>")
      .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
      .replace(/\*([^*]+)\*/g, "<em>$1</em>")
      .replace(
        /\[([^\]]+)\]\((https?:\/\/[^)]+)\)/g,
        '<a href="$2" target="_blank" rel="noreferrer">$1</a>'
      );
  }

  /**
   * Convierte Markdown en HTML.
   * @param {string} src
   * @param {boolean} detectCode también detecta código suelto (mensajes del usuario)
   */
  function markdown(src, detectCode) {
    const lines = cleanMarkdown(src).replace(/\r/g, "").split("\n");
    let out = "";
    let para = [];
    let list = null;
    let inCode = false;
    let code = [];
    let codeLang = "";
    let table = [];
    let codeRun = [];

    const flushPara = () => {
      if (para.length) {
        out += `<p>${inline(para.join(" "))}</p>`;
        para = [];
      }
    };
    const flushList = () => {
      if (list) {
        out += `</${list}>`;
        list = null;
      }
    };
    const flushTable = () => {
      if (!table.length) return;
      const rows = table.filter((l) => !/^\s*\|?\s*:?-{3,}/.test(l));
      if (rows.length) {
        out += "<table>";
        rows.forEach((r, i) => {
          const cells = r
            .trim()
            .replace(/^\|/, "")
            .replace(/\|$/, "")
            .split("|");
          out += `<tr>${cells
            .map((c) =>
              i === 0
                ? `<th>${inline(c.trim())}</th>`
                : `<td>${inline(c.trim())}</td>`
            )
            .join("")}</tr>`;
        });
        out += "</table>";
      }
      table = [];
    };
    const flushCodeRun = () => {
      if (!codeRun.length) return;
      const run = codeRun;
      codeRun = [];
      if (run.length >= 2 || (run.length === 1 && strongCode(run[0]))) {
        flushPara();
        flushList();
        flushTable();
        out += codeBox(run.join("\n"), "");
      } else {
        para.push(run[0].trim());
      }
    };
    const startCodeRun = (line) => {
      flushPara();
      flushList();
      flushTable();
      codeRun = [line];
    };

    for (let i = 0; i < lines.length; i++) {
      const line = lines[i];

      if (line.trim().startsWith("```")) {
        flushCodeRun();
        flushPara();
        flushList();
        flushTable();
        if (inCode) {
          out += codeBox(code.join("\n"), codeLang);
          code = [];
          codeLang = "";
          inCode = false;
        } else {
          const m = line.trim().match(/^```([\w+-]*)/);
          codeLang = m ? m[1] : "";
          inCode = true;
        }
        continue;
      }
      if (inCode) {
        code.push(line);
        continue;
      }
      if (!line.trim()) {
        flushCodeRun();
        flushPara();
        flushList();
        flushTable();
        continue;
      }

      // dentro de una tanda de código se acumula todo hasta una línea en blanco
      if (codeRun.length) {
        if (looksLikeCode(line)) {
          codeRun.push(line);
          continue;
        }
        flushCodeRun();
      }

      if (/^\s*\|.*\|\s*$/.test(line)) {
        flushPara();
        flushList();
        table.push(line);
        continue;
      }
      flushTable();

      if (/^---+$/.test(line.trim())) {
        flushPara();
        flushList();
        out += "<hr>";
        continue;
      }

      // comentario de GDScript justo antes de una línea de código
      if (
        detectCode &&
        !codeRun.length &&
        /^\s*#\s*\S/.test(line) &&
        looksLikeCode(nextNonEmpty(lines, i + 1))
      ) {
        startCodeRun(line);
        continue;
      }

      const h = line.match(/^(#{1,4})\s+(.+)$/);
      if (h) {
        flushPara();
        flushList();
        out += `<h${h[1].length}>${inline(h[2])}</h${h[1].length}>`;
        continue;
      }
      const q = line.match(/^\s*>\s?(.*)$/);
      if (q) {
        flushPara();
        flushList();
        out += `<blockquote>${inline(q[1])}</blockquote>`;
        continue;
      }
      const li = line.match(/^\s*[-*]\s+(.+)$/);
      if (li) {
        flushPara();
        if (list !== "ul") {
          flushList();
          out += "<ul>";
          list = "ul";
        }
        out += `<li>${inline(li[1])}</li>`;
        continue;
      }
      const oi = line.match(/^\s*\d+\.\s+(.+)$/);
      if (oi) {
        flushPara();
        if (list !== "ol") {
          flushList();
          out += "<ol>";
          list = "ol";
        }
        out += `<li>${inline(oi[1])}</li>`;
        continue;
      }

      if (detectCode && looksLikeCode(line)) {
        startCodeRun(line);
        continue;
      }

      flushList();
      para.push(line.trim());
    }

    if (inCode) out += codeBox(code.join("\n"), codeLang);
    flushCodeRun();
    flushPara();
    flushList();
    flushTable();
    return out;
  }

  function nextNonEmpty(lines, from) {
    for (let i = from; i < lines.length; i++) {
      if (lines[i].trim()) return lines[i];
    }
    return "";
  }

  /* ------------------------------------------------------ título y extracto */

  /** Título corto para la cabecera de una tarjeta. */
  function titleFor(message) {
    const c = cleanMarkdown(message.content);
    const heading = c.match(/^#{1,3}\s+(.+)$/m);
    if (heading) return heading[1].replace(/[*`]/g, "").slice(0, 100);
    // preferimos la primera línea que sea prosa; si todo el mensaje es
    // código, usamos la primera línea igual (mejor "extends Node2D" que nada)
    const lines = c.split("\n");
    let inFence = false;
    const prose = lines.find((x) => {
      const t = x.trim();
      if (!t) return false;
      if (t.startsWith("```")) {
        inFence = !inFence;
        return false;
      }
      if (inFence) return false;
      return !/^#{1,6}\s/.test(t) && !looksLikeCode(x);
    });
    const first =
      prose ||
      lines.find((x) => x.trim() && !x.trim().startsWith("```")) ||
      "Mensaje";
    return first.replace(/^>\s*/, "").replace(/[*`#]/g, "").slice(0, 100);
  }

  /**
   * Extracto para la vista previa de la tarjeta colapsada.
   * @returns {{type:"text"|"code", text:string}}
   */
  function excerpt(src, maxLines, maxChars) {
    maxLines = maxLines || 4;
    maxChars = maxChars || 340;
    const lines = String(src).replace(/\r/g, "").split("\n");
    const start = lines.findIndex((l) => l.trim());
    if (start < 0) return { type: "text", text: "" };

    const first = lines[start].trim();
    if (first.startsWith("```")) {
      const body = [];
      for (
        let i = start + 1;
        i < lines.length && !lines[i].trim().startsWith("```");
        i++
      )
        body.push(lines[i]);
      return { type: "code", text: body.slice(0, maxLines).join("\n") };
    }
    if (looksLikeCode(lines[start])) {
      const body = [];
      for (let i = start; i < lines.length && body.length < maxLines; i++) {
        if (!lines[i].trim()) break;
        if (!looksLikeCode(lines[i])) break;
        body.push(lines[i].replace(/\t/g, "    "));
      }
      return { type: "code", text: body.join("\n") };
    }

    const text = plain(src);
    return {
      type: "text",
      text:
        text.length > maxChars ? text.slice(0, maxChars).trimEnd() + "…" : text,
    };
  }

  global.MD = {
    cleanMarkdown,
    escapeHtml,
    inline,
    markdown,
    titleFor,
    excerpt,
    plain,
    looksLikeCode,
  };
})(window);
