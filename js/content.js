/* ==========================================================================
   content.js — textos editoriales de la interfaz.
   Todo lo que es "contenido escrito a mano" vive acá: títulos de vista,
   descripciones, conceptos, listas del progreso y mensajes de vacío.
   Expone window.CONTENT
   ========================================================================== */

(function (global) {
  "use strict";

  const views = [
    {
      id: "lessons",
      label: "CLASES",
      nav: "Clases y explicaciones",
      title: "Clases y explicaciones",
      description:
        "Las explicaciones originales, en el orden en que fueron apareciendo.",
    },
    {
      id: "answers",
      label: "RESOLUCIONES",
      nav: "Mis resoluciones",
      title: "Mis resoluciones",
      description:
        "Tus respuestas, los ejercicios y las correcciones que recibiste.",
    },
    {
      id: "chats",
      label: "CHATS COMPLETOS",
      nav: "Chats completos",
      title: "Chats completos",
      description: "El recorrido íntegro de usuario y asistente, mensaje por mensaje.",
    },
    {
      id: "concepts",
      label: "CONCEPTOS",
      nav: "Índice de conceptos",
      title: "Índice de conceptos",
      description: "Una referencia rápida de los conceptos que aparecen en los chats.",
    },
    {
      id: "progress",
      label: "PROGRESO",
      nav: "Progreso",
      title: "Progreso",
      description: "Lo trabajado hasta el final del chat 3 y el punto para continuar.",
    },
  ];

  const answerFilters = [
    { id: "all", label: "Todas" },
    { id: "review", label: "Para repasar" },
    { id: "note", label: "Dudas / aclaraciones" },
    { id: "correct", label: "Correctas / restantes" },
  ];

  const concepts = [
    ["_ready()", "Godot la ejecuta automáticamente cuando el nodo está listo en el árbol de escenas."],
    ["var / asignación", "Declara una variable y guarda un valor. Reasignar cambia el valor; no hace falta volver a escribir var."],
    ["+= / *= / -=", "Operadores compuestos para actualizar el valor actual de una variable."],
    ["Funciones", "Definir una función describe sus instrucciones; llamarla ejecuta esas instrucciones."],
    ["Parámetros", "Los argumentos de cada llamada se reciben en parámetros locales. Dos funciones pueden usar el mismo nombre sin compartir la variable."],
    ["Ámbito (scope)", "Una variable declarada fuera de las funciones pertenece al script; un parámetro o variable local solo existe en su ámbito."],
    ["return / -> bool", "Una función puede devolver un resultado. bool representa true o false y puede usarse directamente en un if."],
    ["if / elif / else", "if comprueba la primera condición; elif prueba alternativas si las anteriores fallaron; else cubre el caso restante."],
    ["if independientes", "Cada if se evalúa por separado. Pueden ejecutarse varios bloques en una misma función."],
    ["and / or / not", "and exige ambas condiciones; or necesita al menos una; not invierte el valor lógico."],
    ["Prioridad y paréntesis", "En las combinaciones vistas, and tiene prioridad sobre or. Los paréntesis agrupan y cambian qué se evalúa primero."],
    ["while", "Repite mientras la condición sea verdadera. La condición se comprueba antes de cada vuelta."],
    ["for / range()", "for recorre una secuencia. range(inicio, límite, salto) excluye el límite final."],
    ["Array e índices", "Colección ordenada. Los índices empiezan en 0; size() devuelve la cantidad, no el último índice."],
    [".append() / .remove_at()", "Agrega al final o elimina por índice. Al eliminar, los elementos posteriores cambian de índice."],
    [".erase() / .has()", "erase(valor) elimina la primera aparición; has(valor) devuelve true o false."],
    [".is_empty()", "Devuelve true si el Array está vacío y false si contiene elementos."],
    ["Recorrer arrays", "for elemento in array recorre los valores; for i in range(array.size()) permite usar índices para modificar posiciones."],
    ["break", "Termina inmediatamente el bucle actual y continúa con la instrucción posterior al bucle."],
    ["Indentación", "Determina qué instrucciones pertenecen al if o al bucle y cuáles se ejecutan después."],
  ];

  const doneList = [
    "Ejecución secuencial, _ready() y print()",
    "Variables, asignación, acumuladores y operadores",
    "Funciones, llamadas, parámetros y ámbito",
    "if / elif / else y operadores lógicos",
    "while, for y range()",
    "Arrays: índices, size(), append(), remove_at()",
    "Recorridos, reemplazos, contadores y break",
    "has(), erase(), is_empty()",
    "Funciones reutilizables que reciben Arrays",
  ];

  const nextStep =
    "Chat 3 termina con una función agregar_material(inventario, recurso) que evita duplicados. " +
    "El siguiente concepto anunciado en el historial es return: devolver información desde una función. " +
    "El chat 4 todavía no está incluido.";

  const empty = {
    lessons: "No hay explicaciones que coincidan con la búsqueda.",
    answers: "No hay resoluciones en este filtro.",
    chats: "No hay mensajes que coincidan con la búsqueda.",
    concepts: "No se encontraron conceptos.",
    clear: "Limpiar búsqueda",
  };

  global.CONTENT = {
    views,
    answerFilters,
    concepts,
    doneList,
    nextStep,
    empty,
  };
})(window);
