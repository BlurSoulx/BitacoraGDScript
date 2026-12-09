/* ==========================================================================
   highlight.js — resaltado de sintaxis GDScript hecho a mano.
   La paleta es la del tema por defecto del editor de Godot 4:
     keyword  #ff7085   string   #f9eca8   function #57b3ff
     type     #42ffc2   number   #a1ffe0   comment  #8d8d8d
     symbol   #abc9ff   text     #c6c6c6
   Expone window.HL
   ========================================================================== */

(function (global) {
  "use strict";

  const KEYWORDS = new Set([
    "if", "elif", "else", "for", "while", "match", "break", "continue", "pass",
    "return", "class", "class_name", "extends", "is", "in", "as", "self",
    "super", "signal", "func", "static", "const", "enum", "var", "preload",
    "assert", "await", "yield", "void", "breakpoint", "and", "or", "not",
  ]);

  const CONSTANTS = new Set([
    "true", "false", "null", "PI", "TAU", "INF", "NAN",
  ]);

  const TYPES = new Set([
    "bool", "int", "float", "String", "StringName", "NodePath", "Array",
    "Dictionary", "Callable", "Signal", "Variant", "Vector2", "Vector2i",
    "Vector3", "Vector3i", "Vector4", "Rect2", "Transform2D", "Transform3D",
    "Color", "Plane", "Quaternion", "Basis", "Node", "Node2D", "Node3D",
    "Control", "Object", "Resource", "PackedScene", "Sprite2D",
    "CharacterBody2D", "StaticBody2D", "RigidBody2D", "Area2D", "Camera2D",
    "Label", "Button", "Timer", "AudioStreamPlayer", "Input", "OS", "Engine",
    "SceneTree", "FileAccess", "DirAccess", "PackedStringArray",
    "PackedInt32Array", "PackedFloat32Array", "PackedVector2Array",
    "PackedColorArray", "GDScript", "WeakRef", "RID", "StringName",
  ]);

  const cache = new Map();
  const CACHE_MAX = 400;

  function escapeHtml(s) {
    return String(s).replace(
      /[&<>"']/g,
      (c) =>
        ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[
          c
        ])
    );
  }

  function span(cls, text) {
    return cls ? `<span class="${cls}">${escapeHtml(text)}</span>` : escapeHtml(text);
  }

  function prevNonSpace(line, i) {
    for (let j = i; j >= 0; j--) if (!/\s/.test(line[j])) return line[j];
    return "";
  }

  function nextNonSpace(line, i) {
    for (let j = i; j < line.length; j++) if (!/\s/.test(line[j])) return line[j];
    return "";
  }

  function classifyWord(line, index, word) {
    if (KEYWORDS.has(word)) return "tok-key";
    if (CONSTANTS.has(word)) return "tok-const";
    if (TYPES.has(word)) return "tok-type";
    const next = nextNonSpace(line, index + word.length);
    if (next === "(") return "tok-fn"; // definición o llamada
    return "";
  }

  const TOKEN_RE =
    /(#[^\n]*)|("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*')|(\$[A-Za-z_][\w/]*|%[A-Za-z_]\w*|@[A-Za-z_]\w*)|(0x[0-9a-fA-F_]+|0b[01_]+|\d[\d_]*(?:\.\d[\d_]*)?(?:[eE][+-]?\d+)?)|([A-Za-z_]\w*)|([^\sA-Za-z0-9_]+)|(\s+)/g;

  function highlightLine(line) {
    let out = "";
    let m;
    TOKEN_RE.lastIndex = 0;
    while ((m = TOKEN_RE.exec(line))) {
      if (m[1]) out += span("tok-com", m[1]);
      else if (m[2]) out += span("tok-str", m[2]);
      else if (m[3]) out += span("tok-node", m[3]);
      else if (m[4]) out += span("tok-num", m[4]);
      else if (m[5]) out += span(classifyWord(line, m.index, m[5]), m[5]);
      else if (m[6]) out += span("tok-sym", m[6]);
      else out += escapeHtml(m[7]);
    }
    return out;
  }

  /** ¿Este bloque se parece a GDScript? Para decidir sin etiqueta. */
  function looksLikeGd(src) {
    return (
      /^\s*(extends|func|var|const|class_name|signal|enum|@)\b/m.test(src) ||
      /^\s{1,}\S/m.test(src)
    );
  }

  function gdscript(src) {
    if (cache.has(src)) return cache.get(src);
    const html = String(src)
      .replace(/\r/g, "")
      .split("\n")
      .map(highlightLine)
      .join("\n");
    if (cache.size > CACHE_MAX) cache.clear();
    cache.set(src, html);
    return html;
  }

  global.HL = { gdscript, looksLikeGd };
})(window);
