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
      description: "Lo trabajado hasta el final del chat 4 y el punto para continuar.",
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

    /* --- chat 4 --- */
    ["print() vs return", "print() muestra algo en la consola; return entrega un resultado a quien llamó a la función."],
    ["Tipos de retorno", "-> bool, -> int y -> String declaran qué tipo devuelve la función; una función con tipo debe devolver en todos los caminos."],
    ["Dictionary", "Colección de pares clave → valor. Se accede por la clave, inventario['Hierro'], en lugar de por posición."],
    ["diccionario[clave] = valor", "Agrega una clave nueva o modifica la existente; no hace falta append() como en los Arrays."],
    [".has() / .erase() en diccionarios", "has(clave) comprueba si la clave existe; erase(clave) elimina la entrada y su valor."],
    ["Recorrer diccionarios", "for clave in diccionario recorre las claves; el valor se obtiene con diccionario[clave] en cada vuelta."],
    ["enum", "Define un conjunto limitado de opciones con nombres; cada opción representa un valor entero (DISPONIBLE = 0…)."],
    ["match", "Ejecuta el bloque que coincide con el valor de una variable: sólo la primera coincidencia, con _ como caso por defecto."],
    ["const", "Constante cuyo valor no puede reasignarse. No limita el valor de las otras variables ni valida rangos."],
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
    "return y tipos de retorno (bool, int, String)",
    "Diccionarios: claves, valores, has(), erase() y recorridos",
    "enum, match y el caso por defecto _",
    "constantes (const) frente a variables",
  ];

  const nextStep =
    "Chat 4 avanza desde return hasta los diccionarios, enum, match y const. " +
    "Se quedó en constantes, con un ejercicio pendiente: comprobar qué ocurre al intentar " +
    "asignar VIDA_MAXIMA = 150. Siguen abiertos los fundamentos por practicar: clases y objetos, " +
    "null y comprobaciones de tipos, señales (signals) y static.";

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
