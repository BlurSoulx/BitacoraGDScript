# Aprender GDScript progresivamente (4)

**User:** Anonymous  
**Created:** 12/8/2026 17:59:18  
**Updated:** 12/9/2026 16:34:59  
**Exported:** 12/10/2026 11:33:05  
**Link:** [https://chatgpt.com/c/6b186fa6-2b80-83e8-9310-b3f09dd04f6c](https://chatgpt.com/c/6b186fa6-2b80-83e8-9310-b3f09dd04f6c)  

## Response:
8/12/2026, 05:57:17 · gpt-6-mini

¡Exactamente\! Y lo resolviste correctamente. Lo que quería comprobar era si habías entendido que **la función no está ligada a un Array específico**, sino que trabaja con el Array que recibe en cada llamada.

Vamos a recorrer tu código\:

1. `agregar_material(materiales, "Hierro")`\: recibe `materiales`, comprueba que no exista Hierro y lo agrega.
2. `agregar_material(herramientas, "Pico")`\: recibe `herramientas`, comprueba que Pico ya existe y no lo agrega.
3. `agregar_material(materiales, "Oro")`\: vuelve a recibir `materiales`, comprueba que Oro no existe y lo agrega.

El resultado sería\:

```gdscript
materiales = ["Madera", "Piedra", "Hierro", "Oro"]
herramientas = ["Pico", "Hacha"]
```

Y hay un detalle que me gustó de tu implementación: también cambiaste el mensaje del `else` para que utilice `recurso`\. Así la función sirve con cualquier material o herramienta, sin tener que modificar el mensaje.

## Un concepto importante que acabamos de practicar

Fijate en esto\:

```gdscript
func agregar_material(inventario: Array, recurso: String) -> void:
```

`inventario` no es una copia de `materiales` ni de `herramientas`\. Es el parámetro que recibe el Array que le pasamos. Por eso podemos reutilizar la misma función con distintos inventarios.

---

## Próximo paso: devolver información desde una función

Hasta ahora nuestras funciones modifican datos o ejecutan instrucciones, pero todavía no hemos trabajado con algo muy importante: **hacer que una función devuelva un resultado**\.

Por ejemplo, imaginá una función que comprueba si tenemos suficiente madera. En lugar de imprimir un mensaje, podría devolver `true` o `false` para que otra parte del programa utilice ese resultado.

Pero antes de avanzar, quiero que te quedes con lo que acabamos de practicar.

**Resumen de continuidad**

- Aprendido: variables, funciones, parámetros, condicionales, bucles, Arrays y sus métodos.
- Nuevo: funciones reutilizables que reciben Arrays como parámetros.
- Estado actual: comprendés cómo una misma función puede trabajar con diferentes inventarios.
- Próximo tema: `return`, cómo devolver valores desde una función y cómo utilizarlos.

## Prompt:
8/12/2026, 05:59:35

toca chat nuevo, asi que continuemos con lo proximo que me ibas a explicar, recuerda siempre al final el resumen para que no pierdas tu el contexto

## Response:
8/12/2026, 05:59:38 · gpt-6-mini

¡Perfecto\! Continuamos desde donde lo dejamos. Vamos a aprender algo fundamental en programación: **`return`**\.

Hasta ahora nuestras funciones hacían cosas directamente: agregaban materiales, comprobaban si existían o imprimían mensajes. Pero hay otra posibilidad: una función puede **calcular o comprobar algo y devolver el resultado** para que otra parte del programa lo utilice.

## 1\. ¿Qué hace `return`?

Imaginá que queremos comprobar si tenemos madera en nuestro inventario.

```gdscript
var materiales = ["Madera", "Piedra"]

func tenemos_madera() -> bool:
	return materiales.has("Madera")
```

Hay dos cosas nuevas\:

- `-> bool`\: indica que la función devolverá un valor booleano (`true` o `false`\).
- `return`\: devuelve ese valor a quien llamó a la función.

Por ejemplo\:

```gdscript
func _ready() -> void:
	var resultado = tenemos_madera()
	print(resultado)
```

¿Qué sucede?

1. Se llama a `tenemos_madera()`\.
2. La función comprueba si existe `"Madera"`\.
3. `return` devuelve `true`\.
4. Ese `true` se guarda en `resultado`\.
5. Se imprime `true`\.

**Una diferencia importante\:**

- `print()` muestra algo en la consola.
- `return` entrega un resultado a quien llamó a la función.

Además, cuando se ejecuta `return`, la función termina inmediatamente. No continúa ejecutando las instrucciones que estén debajo.

## 2\. Tu primer ejercicio

Vamos a modificar un poquito el ejemplo.

Tenemos este inventario\:

```gdscript
var materiales = ["Piedra", "Hierro", "Madera"]
```

Quiero que crees una función llamada `tiene_material()` que\:

1. Reciba un Array llamado `inventario`\.
2. Reciba un String llamado `recurso`\.
3. Devuelva si ese recurso existe en el inventario.

Desde `_ready()` llamala dos veces\:

```gdscript
print(tiene_material(materiales, "Madera"))
print(tiene_material(materiales, "Oro"))
```

El resultado esperado es\:

```text
true
false
```

No te preocupes por hacerlo rápido. Intentá escribir la función vos mismo. Después revisamos cómo funciona cada parte.

---

**Resumen de continuidad**

- **Aprendido\:** variables, funciones, parámetros, condicionales, bucles, Arrays y métodos de Array.
- **Último concepto\:** reutilizar una misma función con distintos Arrays.
- **Tema actual\:** `return`, que permite devolver resultados desde una función.
- **Ejercicio pendiente\:** crear `tiene_material()` para devolver `true` o `false` según si un recurso existe en un inventario.
- **Próximo paso\:** revisar tu implementación y aprender a utilizar los valores devueltos en otras condiciones.

## Prompt:
8/12/2026, 06:18:40

extends Node2D

var materiales = ["Piedra", "Hierro", "Madera"]

func _ready() -> void:
	print(tiene_material(materiales, "Madera"))
	print(tiene_material(materiales, "Oro"))

func tiene_material(inventario: Array, recurso: String) -> bool:
	return inventario.has(recurso)

## Response:
8/12/2026, 06:18:42 · gpt-6-mini

¡Perfecto\! Está completamente correcto. Y lo resolviste de la forma más directa posible.

```gdscript
func tiene_material(inventario: Array, recurso: String) -> bool:
	return inventario.has(recurso)
```

Vamos a desarmarlo para asegurarnos de que entendés qué está pasando\:

- `inventario: Array`\: recibe el inventario que le pasamos.
- `recurso: String`\: recibe el nombre del material que queremos buscar.
- `-> bool`\: promete devolver un booleano.
- `return inventario.has(recurso)`\: comprueba si existe el recurso y devuelve directamente el resultado.

Hay algo interesante acá: **no necesitamos crear una variable intermedia** para guardar el resultado de `.has()`\. Podemos devolverlo directamente.

## 1\. Una pequeña prueba de razonamiento

¿Qué creés que sucedería si modificamos `_ready()` de esta manera?

```gdscript
func _ready() -> void:
	var resultado = tiene_material(materiales, "Oro")
	print(resultado)

	if tiene_material(materiales, "Madera"):
		print("Podemos fabricar una herramienta")
	else:
		print("No tenemos los materiales")
```

Quiero que me expliques dos cosas\:

1. ¿Qué valor se guarda en `resultado`?
2. ¿Por qué podemos utilizar `tiene_material()` directamente dentro del `if`, sin escribir `== true`?

No hace falta modificar el código todavía. Primero razonemos sobre lo que hace.

---

**Resumen de continuidad**

- **Aprendido\:** variables, funciones, parámetros, condicionales, bucles, Arrays y métodos de Array.
- **Nuevo\:** `return`, tipos de retorno (`-> bool`\) y devolución directa del resultado de otro método.
- **Estado actual\:** implementaste correctamente una función que comprueba si un recurso existe en un inventario.
- **Próximo paso\:** utilizar el valor devuelto por una función para tomar decisiones con `if`\.

## Prompt:
8/12/2026, 06:23:22

1. El resultado es falso, ya que aunque estamos agregando que tiene_material, tiene dentro el array y el recurso que le indicamos, nunca estamos agregando ese material al array, asi que nunca será true.
2. Podemos utilizarlo sin el true porque ya la propia funcion devuelve un bool

## Response:
8/12/2026, 06:23:24 · gpt-6-mini

¡Muy bien\! Las dos respuestas son correctas. Especialmente la primera, porque identificaste algo importante: **consultar si existe un elemento no significa agregarlo**\.

Veamos cada punto.

### 1\. El valor de `resultado`

```gdscript
var resultado = tiene_material(materiales, "Oro")
```

Como `"Oro"` no está dentro de `materiales`, `.has()` devuelve `false`\.

Por lo tanto\:

```gdscript
resultado = false
```

La función solamente consulta el Array. No lo modifica.

### 2\. ¿Por qué funciona directamente en un `if`?

Exactamente como dijiste: la función devuelve un `bool`\.

Estas dos condiciones hacen lo mismo\:

```gdscript
if tiene_material(materiales, "Madera"):
```

```gdscript
if tiene_material(materiales, "Madera") == true:
```

La segunda es innecesaria porque el `if` ya sabe interpretar un booleano.

---

## 3\. Un pequeño ejercicio nuevo

Ahora vamos a aprovechar lo aprendido para devolver algo diferente de `true` o `false`\.

Imaginá que queremos saber cuántos materiales tenemos en un inventario.

La función debería recibir un Array y devolver un número entero.

Te dejo la estructura\:

```gdscript
func cantidad_materiales(inventario: Array) -> int:
	# Tu código aquí
```

Y desde `_ready()`\:

```gdscript
print(cantidad_materiales(materiales))
```

El resultado debería ser `3`\.

**Tu desafío\:** ¿qué método de Array que ya conocemos podríamos utilizar para devolver esa cantidad directamente?

No escribas más código del necesario. ¡Intentá resolverlo\!

---

**Resumen de continuidad**

- **Aprendido\:** funciones, parámetros, Arrays, métodos, `return` y tipos de retorno.
- **Comprensión demostrada\:** una función puede devolver un booleano y utilizarse directamente en un `if`\.
- **Estado actual\:** ejercicio de devolver un número entero desde una función.
- **Próximo paso\:** practicar `return` con distintos tipos de datos (`bool`, `int` y posiblemente `String`\).

## Prompt:
9/12/2026, 11:26:15

me da error el codigo de la funcion, dice "Not all code paths return a value" lo estoy colocando igual que tu no se que pasó

## Response:
9/12/2026, 11:26:33 · gpt-6

¡Ah, ya sé qué está pasando\! No es un error tuyo, es porque te dejé una función incompleta en el ejemplo. 😅

Te había puesto esto\:

```gdscript
func cantidad_materiales(inventario: Array) -> int:
	# Tu código aquí
```

El problema es `-> int`\. Con eso le estamos diciendo a Godot que la función **debe devolver un número entero**\.

Pero todavía no escribimos ningún `return`\. Por eso aparece\:

`Not all code paths return a value`

Significa que no todos los caminos de ejecución de la función devuelven un valor.

### ¿Cómo lo solucionamos?

Recordá que ya conocemos un método de Array que devuelve la cantidad de elementos\:

`.size()`

La idea es que la función devuelva directamente ese resultado.

**Tu turno\:** probá completar la función utilizando `.size()` y `return`\. No hace falta agregar ninguna variable.

---

**Resumen de continuidad**

- **Aprendido\:** `return`, funciones con retorno `bool` y uso de funciones directamente en condiciones.
- **Tema actual\:** funciones que devuelven números enteros (`-> int`\).
- **Error encontrado\:** una función declarada con tipo de retorno necesita devolver un valor.
- **Próximo paso\:** completar `cantidad_materiales()` usando `return` y `.size()`\.

## Prompt:
9/12/2026, 11:38:45

asi? extends Node2D

var materiales = ["Piedra", "Hierro", "Madera"]

func _ready() -> void:
	print(cantidad_materiales(materiales))
	
func cantidad_materiales(inventario: Array) -> int:
	return materiales.size()

## Response:
9/12/2026, 11:38:49 · gpt-6

¡Casi perfecto\! La función está bien estructurada y devuelve un `int`, pero hay un pequeño detalle que quiero que corrijas.

Fijate en esta línea\:

```gdscript
return materiales.size()
```

Estamos utilizando la variable global `materiales`, en lugar del parámetro `inventario`\.

¿Por qué importa? Porque justamente queremos que nuestra función sea reutilizable, como hicimos con `agregar_material()`\.

Si mañana llamamos a la función con otro Array, queremos que cuente ese otro Array, no siempre `materiales`\.

**Tu desafío\:** cambiá únicamente esa línea para que la función trabaje con el Array que recibe como parámetro.

Una pregunta para comprobar que quedó claro: si mañana llamamos a `cantidad_materiales(herramientas)`, ¿qué Array debería contar?

---

**Resumen de continuidad**

- **Aprendido\:** `return` con distintos tipos de retorno (`bool` e `int`\).
- **Estado actual\:** implementaste `cantidad_materiales()`, pero utilizaste la variable global en lugar del parámetro.
- **Concepto a reforzar\:** trabajar con los parámetros recibidos para crear funciones reutilizables.
- **Próximo paso\:** corregir esa referencia y probar la función con dos Arrays diferentes.

## Prompt:
9/12/2026, 11:39:09

extends Node2D

var materiales = ["Piedra", "Hierro", "Madera"]

func _ready() -> void:
	print(cantidad_materiales(materiales))
	
func cantidad_materiales(inventario: Array) -> int:
	return inventario.size()

## Response:
9/12/2026, 11:39:13 · gpt-6

¡Ahora sí\! Perfectamente corregido.

```gdscript
func cantidad_materiales(inventario: Array) -> int:
	return inventario.size()
```

Ahora la función es completamente reutilizable: cuenta los elementos del Array que recibe, independientemente de cómo se llame la variable original.

Quiero que hagamos una última comprobación antes de avanzar.

## Ejercicio: combinar lo aprendido

Agregá otro Array\:

```gdscript
var herramientas = ["Pico", "Hacha", "Espada", "Pala"]
```

Y llamá a la misma función desde `_ready()` para contar ambos inventarios.

**Pregunta\:** ¿Necesitamos crear otra función para contar las herramientas o podemos utilizar la misma? ¿Por qué?

No modifiques la función. Quiero comprobar que quedó claro el concepto de reutilización.

---

**Resumen de continuidad**

- **Aprendido\:** `return`, tipos de retorno `bool` e `int`, `.has()` y `.size()`\.
- **Estado actual\:** función `cantidad_materiales()` correctamente implementada usando el parámetro `inventario`\.
- **Próximo paso\:** reutilizar esa función con dos Arrays distintos y después avanzar hacia funciones que devuelven otros tipos de datos.

## Prompt:
9/12/2026, 11:42:25

No hace falta, porque lo que estamos pidiendo por parametro es un array, y herramientas lo es asi que se ejecuta correctamente el codigo y marca 3 y 4 respectivamente

## Response:
9/12/2026, 11:42:28 · gpt-6

¡Exactamente\! Muy bien razonado.

No importa si el Array se llama `materiales`, `herramientas` o de cualquier otra manera. Lo importante es que el argumento que pasamos sea un Array, porque eso es lo que espera el parámetro `inventario`\.

Y los resultados son correctos\:

- `cantidad_materiales(materiales)` → `3`
- `cantidad_materiales(herramientas)` → `4`

Ya estás aplicando un concepto fundamental: **escribir una función una sola vez y reutilizarla con diferentes datos**\.

## Siguiente concepto: devolver Strings

Hasta ahora practicamos dos tipos de retorno\:

| Tipo | Qué devuelve |
|--------|--------|
| `bool` | `true` o `false` |
| `int` | Un número entero |

También podemos devolver un `String`\.

Por ejemplo\:

```gdscript
func obtener_mensaje() -> String:
	return "Hola, mundo"
```

Y podemos utilizarlo así\:

```gdscript
print(obtener_mensaje())
```

El resultado será `Hola, mundo`\.

**Tu ejercicio\:**

Creá una función llamada `obtener_nombre_material` que\:

1. Reciba un `String` llamado `recurso`\.
2. Devuelva ese mismo String.
3. Desde `_ready()`, llamala pasando `"Hierro"` e imprimí el resultado.

Parece sencillo, pero quiero que veas algo: una función no necesariamente tiene que calcular o modificar algo. También puede recibir un dato y devolverlo.

---

**Resumen de continuidad**

- **Aprendido\:** `return`, tipos de retorno `bool` e `int`, métodos `.has()` y `.size()`\.
- **Comprensión demostrada\:** reutilización de funciones con distintos Arrays y parámetros.
- **Tema actual\:** funciones que devuelven `String`\.
- **Ejercicio pendiente\:** crear `obtener_nombre_material(recurso: String) -> String`\.
- **Metodología\:** seguimos con un concepto por vez, ejercicios pequeños y código escrito por vos.

## Prompt:
9/12/2026, 11:48:00

asi?
extends Node2D

var materiales = ["Piedra", "Hierro", "Madera"]

func _ready() -> void:
	print(obtener_nombre_material("Hierro"))

func obtener_nombre_material(recurso: String) -> String:
	return recurso
Por cierto, me gustaria que me respondas de forma consica, que cosas de los fundamentos todavia nos faltan aprender, como para tener una idea, luego corrigeme y seguimos

## Response:
9/12/2026, 11:48:03 · gpt-6

¡Correcto\! Está perfecto. Ya utilizaste `return` para devolver un `String` sin necesidad de modificarlo.

```gdscript
func obtener_nombre_material(recurso: String) -> String:
	return recurso
```

## ¿Qué nos falta de los fundamentos?

Ya tenemos una buena base. Para completar los fundamentos de GDScript, todavía nos quedan estos temas\:

| Tema | Estado |
|--------|--------|
| Variables y tipos de datos | Aprendido |
| Operadores y expresiones | Aprendido |
| Condicionales (`if`, `elif`, `else`\) | Aprendido |
| Bucles (`for`, `while`\) | Aprendido |
| Arrays y sus métodos | Aprendido |
| Funciones y parámetros | Aprendido |
| Retornos (`return`\) | En práctica |
| Diccionarios (`Dictionary`\) | Pendiente |
| Enumeraciones (`enum`\) | Pendiente |
| `match` | Pendiente |
| Clases, objetos y referencias | Pendiente |
| `null` y comprobaciones de tipos | Pendiente |
| Señales (`signals`\) | Pendiente |
| Constantes (`const`\) y `static` | Pendiente |

También practicaremos cómo combinar estos conceptos en ejercicios pequeños.

No significa que necesitemos dominar absolutamente todo GDScript antes de hacer proyectos. La idea es construir una base sólida.

## Seguimos: un pequeño ejercicio

Quiero que modifiques tu función para que reciba un nombre y devuelva un mensaje completo.

Por ejemplo\:

- Entrada: `"Hierro"`
- Salida: `"Has obtenido Hierro"`

**Pista\:** podés unir Strings utilizando `+`\.

**Resumen de continuidad**

- Aprendido: funciones con retorno `bool`, `int` y `String`\.
- Estado actual: practicando la devolución y manipulación de Strings.
- Próximo paso: concatenación de Strings y luego continuar con los fundamentos pendientes.

## Prompt:
9/12/2026, 11:50:56

está bien hecho asi? para no tener que escribir hierro sino usar el array que ya tenemos
extends Node2D

var materiales = ["Piedra", "Hierro", "Madera"]

func _ready() -> void:
	print(obtener_nombre_material("Has obtenido " + str(materiales[1])))

func obtener_nombre_material(recurso: String) -> String:
	return recurso

## Response:
9/12/2026, 11:50:58 · gpt-6-mini

¡Sí\! Está bien hecho y además estás reutilizando el Array que ya tenías. Es una buena iniciativa.

Hay dos cosas que hiciste correctamente\:

- `materiales[1]` obtiene `"Hierro"` del Array.
- `+` concatena ese valor con `"Has obtenido "`\.

Un detalle: **`str()` no es necesario en este caso**, porque `materiales[1]` ya es un String.

Podrías escribirlo así\:

```gdscript
print(obtener_nombre_material("Has obtenido " + materiales[1]))
```

La función sigue funcionando perfectamente.

## Siguiente paso

Quiero que hagamos un pequeño ejercicio más: en lugar de pasarle a la función el mensaje completo, pasale solamente el nombre del material y que sea la propia función la que construya el mensaje.

Así practicamos separar responsabilidades entre quien llama a la función y la función misma.

**Resumen de continuidad**

- Aprendido: `return` con `bool`, `int` y `String`; concatenación de Strings e índices de Arrays.
- Estado actual: trabajando con funciones que construyen y devuelven mensajes.
- Próximo paso: mover la concatenación al interior de la función.

## Prompt:
9/12/2026, 11:55:48

asi? extends Node2D

var materiales = ["Piedra", "Hierro", "Madera"]

func _ready() -> void:
	obtener_nombre_material(materiales[1])

func obtener_nombre_material(recurso: String) -> String:
	print("Has obtenido: " + recurso)
	return recurso

## Response:
9/12/2026, 11:55:51 · gpt-6-mini

¡Casi\! La concatenación está en el lugar correcto, pero hay un detalle importante que quiero que observes.

Tu función hace dos cosas\:

1. `print()` muestra el mensaje en consola.
2. `return recurso` devuelve solamente el nombre del material, no el mensaje completo.

Si queremos que la función **devuelva el mensaje completo**, la concatenación debería formar parte del `return`, no del `print`\.

Por ejemplo, la idea sería que `obtener_nombre_material(materiales[1])` devuelva `"Has obtenido: Hierro"`\.

**Tu turno\:** ¿qué tendrías que modificar para conseguirlo?

---

**Resumen de continuidad**

- Aprendido: funciones, parámetros, `return` con `bool`, `int` y `String`, concatenación e índices de Arrays.
- Estado actual: diferenciando entre mostrar un resultado con `print()` y devolverlo con `return`\.
- Próximo paso: corregir la función para que devuelva el mensaje completo.

## Prompt:
9/12/2026, 11:57:13

asi? extends Node2D

var materiales = ["Piedra", "Hierro", "Madera"]

func _ready() -> void:
	print(obtener_nombre_material(materiales[1]))

func obtener_nombre_material(recurso: String) -> String:
	return "Has obtenido: " + recurso

## Response:
9/12/2026, 11:57:15 · gpt-6-mini

¡Ahora sí\! Perfecto. Esta vez la función devuelve exactamente el mensaje que queremos.

```gdscript
func obtener_nombre_material(recurso: String) -> String:
	return "Has obtenido: " + recurso
```

Y algo importante: ahora `print()` está fuera de la función. Eso permite reutilizarla en otros lugares sin obligarla a imprimir cada vez que se ejecuta.

Por ejemplo, podríamos guardar el resultado en una variable, utilizarlo en una condición o imprimirlo. Esa es una de las ventajas de separar `return` de `print()`\.

## Próximo tema: Diccionarios (`Dictionary`\)

Es uno de los fundamentos que nos faltan. Ya conocemos los Arrays, que almacenan elementos mediante índices numéricos. Los diccionarios permiten almacenar información mediante **claves y valores**\.

Lo veremos desde cero, sin mezclarlo todavía con otros conceptos.

**Resumen de continuidad**

- Aprendido: funciones, parámetros, `return` con `bool`, `int` y `String`, concatenación.
- Comprensión reforzada: diferencia entre mostrar (`print`\) y devolver (`return`\) un resultado.
- Próximo tema: Diccionarios (`Dictionary`\), cómo funcionan y cuándo utilizarlos en lugar de Arrays.

## Prompt:
9/12/2026, 11:58:45

bien, comencemos nomas

## Response:
9/12/2026, 11:58:47 · gpt-6-mini

¡Vamos\! Empezamos con **Diccionarios (`Dictionary`\)**\.

## 1\. ¿Qué es un diccionario?

Hasta ahora usamos Arrays para almacenar varios elementos\:

```gdscript
var materiales = ["Piedra", "Hierro", "Madera"]
```

Para acceder a ellos utilizamos índices numéricos\:

- `materiales[0]` → Piedra
- `materiales[1]` → Hierro
- `materiales[2]` → Madera

Pero imaginá que queremos guardar información sobre cada material, por ejemplo, su cantidad.

Ahí aparecen los diccionarios.

```gdscript
var inventario = {
	"Piedra": 10,
	"Hierro": 5,
	"Madera": 20
}
```

En lugar de índices numéricos, utilizamos **claves** para identificar cada valor.

- `"Piedra"` es la clave y `10` es su valor.
- `"Hierro"` es la clave y `5` es su valor.
- `"Madera"` es la clave y `20` es su valor.

**Representación del diccionario**

CLAVE VALOR

**Piedra** 10

**Hierro** 5

**Madera** 20

## 2\. Acceder a los valores

Para obtener la cantidad de hierro\:

```gdscript
print(inventario["Hierro"])
```

Resultado\:

```text
5
```

Fijate en la diferencia\:

- Array: `materiales[1]`
- Dictionary: `inventario["Hierro"]`

En el diccionario usamos el nombre de la clave en lugar de su posición.

## 3\. Tu primer ejercicio

Tenemos este diccionario\:

```gdscript
var inventario = {
	"Piedra": 10,
	"Hierro": 5,
	"Madera": 20
}
```

Quiero que escribas tres `print()` para mostrar\:

1. La cantidad de Piedra.
2. La cantidad de Hierro.
3. La cantidad de Madera.

**Una pregunta antes de hacerlo\:** ¿qué ventaja creés que tiene acceder a un material por su nombre en lugar de tener que recordar su posición numérica dentro de un Array?

---

**Resumen de continuidad**

- Fundamentos aprendidos: variables, operadores, condicionales, bucles, Arrays, funciones y `return`\.
- Tema actual: Diccionarios (`Dictionary`\).
- Concepto aprendido: almacenan pares de clave y valor.
- Próximo paso: acceder a valores mediante sus claves y comparar su uso con los Arrays.

## Prompt:
9/12/2026, 12:06:18

Una ventaja de practicidad, es mas facil recordar el nombre que un indice que quizas te puedas confundir y poner el que no toca y obtienes un valor que no esperabas:
extends Node2D

var inventario = {
	"Piedra": 10,
	"Hierro": 5,
	"Madera": 20
}

func _ready() -> void:
	print(inventario["Piedra"])
	print(inventario["Hierro"])
	print(inventario["Madera"])

## Response:
9/12/2026, 12:06:21 · gpt-6-mini

¡Exactamente\! Tanto tu razonamiento como el código están correctos.

La ventaja principal es la legibilidad: `inventario["Hierro"]` expresa claramente qué dato buscamos, mientras que `inventario[1]` requiere recordar qué elemento ocupa esa posición.

## 2\. Modificar valores de un diccionario

También podemos modificar los valores después de crear el diccionario.

Por ejemplo\:

```gdscript
inventario["Hierro"] = 15
```

Esto cambia la cantidad de Hierro de `5` a `15`\.

Y si queremos agregar una clave nueva, hacemos exactamente lo mismo\:

```gdscript
inventario["Oro"] = 3
```

Si `"Oro"` no existía, se agrega. Si ya existía, se modifica su valor.

**Una diferencia importante con los Arrays\:** en un diccionario no necesitamos `append()` para agregar una entrada.

## Tu ejercicio

Partiendo de este inventario\:

```gdscript
var inventario = {
	"Piedra": 10,
	"Hierro": 5,
	"Madera": 20
}
```

Hacé lo siguiente dentro de `_ready()`\:

1. Cambiá la cantidad de Hierro a `12`\.
2. Agregá `"Oro"` con una cantidad de `8`\.
3. Imprimí el diccionario completo.

No hace falta crear funciones todavía.

---

**Resumen de continuidad**

- Aprendido: estructura de diccionarios, claves, valores y acceso mediante claves.
- Nuevo: modificar valores y agregar entradas mediante `diccionario["clave"] = valor`\.
- Próximo paso: resolver el ejercicio y después aprender a comprobar si una clave existe.

## Prompt:
9/12/2026, 12:08:04

extends Node2D

var inventario = {
	"Piedra": 10,
	"Hierro": 5,
	"Madera": 20
}

func _ready() -> void:
	inventario["Hierro"] = 12
	inventario["Oro"] = 8
	print(inventario)

## Response:
9/12/2026, 12:08:06 · gpt-6-mini

¡Perfecto\! Está todo correcto. Ya sabés modificar una entrada existente y agregar una nueva en un diccionario.

El resultado será\:

```text
{ "Piedra": 10, "Hierro": 12, "Madera": 20, "Oro": 8 }
```

## 3\. Comprobar si existe una clave

Los diccionarios tienen un método que ya conocés de los Arrays: `.has()`\.

Por ejemplo\:

```gdscript
if inventario.has("Oro"):
	print("Tenemos oro")
```

Devuelve `true` si la clave existe y `false` si no existe.

La diferencia es que ahora estamos comprobando **si existe una clave**, no si hay un elemento dentro de un Array.

### Ejercicio

Con este inventario\:

```gdscript
var inventario = {
	"Piedra": 10,
	"Hierro": 5,
	"Madera": 20
}
```

Escribí dos comprobaciones\:

1. Si existe `"Hierro"`, imprimí `"Tenemos hierro"`\.
2. Si existe `"Oro"`, imprimí `"Tenemos oro"`\.

No agregues Oro al diccionario todavía. Queremos comprobar qué sucede cuando una clave no existe.

---

**Resumen de continuidad**

- Aprendido: crear diccionarios, acceder a sus valores, modificar entradas y agregar claves.
- Tema actual: `.has()` para comprobar si existe una clave.
- Próximo paso: resolver el ejercicio y luego aprender a eliminar entradas.

## Prompt:
9/12/2026, 01:38:59

extends Node2D

var inventario = {
	"Piedra": 10,
	"Hierro": 5,
	"Madera": 20
}

func _ready() -> void:
	if inventario.has("Hierro"):
		print("Tenemos Hierro")
		
	if inventario.has("Oro"):
		print("Tenemos Oro")

## Response:
9/12/2026, 01:39:03 · gpt-6-mini

¡Correcto\! Las dos comprobaciones están bien implementadas.

- `"Hierro"` existe, así que imprime `Tenemos Hierro`\.
- `"Oro"` no existe, así que el segundo `if` no ejecuta su bloque.

Fijate que estamos reutilizando exactamente el mismo método `.has()` que aprendimos con los Arrays, aunque ahora comprueba claves.

## 4\. Eliminar entradas

Para eliminar una entrada de un diccionario utilizamos `.erase()`\.

Por ejemplo\:

```gdscript
inventario.erase("Piedra")
```

Esto elimina la clave `"Piedra"` y su valor asociado.

Es parecido al `.erase()` de los Arrays, aunque allí eliminábamos un elemento por su contenido.

**Tu ejercicio\:**

Partiendo del inventario original\:

```gdscript
var inventario = {
	"Piedra": 10,
	"Hierro": 5,
	"Madera": 20
}
```

1. Eliminá `"Madera"`\.
2. Imprimí el diccionario.
3. Comprobá con `.has()` si `"Madera"` sigue existiendo.

¿Qué resultado esperás obtener?

---

**Resumen de continuidad**

- Aprendido: crear diccionarios, acceder y modificar valores, agregar claves y comprobar su existencia con `.has()`\.
- Tema actual: `.erase()` para eliminar entradas.
- Próximo paso: resolver el ejercicio y después aprender a recorrer un diccionario con `for`\.

## Prompt:
9/12/2026, 02:05:21

extends Node2D

var inventario = {
	"Piedra": 10,
	"Hierro": 5,
	"Madera": 20
}

func _ready() -> void:
	inventario.erase("Madera")
	print(inventario)
	
	if inventario.has("Madera"):
		print("Tenemos Madera")

## Response:
9/12/2026, 02:05:23 · gpt-6-mini

¡Perfecto\! Está todo correcto.

Después de `inventario.erase("Madera")`, la clave y su valor desaparecen. Por eso el `if` devuelve `false` y no imprime nada.

Ya conocemos cuatro operaciones fundamentales de los diccionarios\:

| Operación | Método |
|--------|--------|
| Consultar un valor | `inventario["Hierro"]` |
| Agregar o modificar | `inventario["Oro"] = 8` |
| Comprobar una clave | `inventario.has("Oro")` |
| Eliminar una entrada | `inventario.erase("Oro")` |

## 5\. Recorrer un diccionario con `for`

Ahora viene algo interesante. Ya recorrimos Arrays utilizando `for`, pero los diccionarios funcionan de una manera ligeramente diferente.

Podemos hacer esto\:

```gdscript
for material in inventario:
	print(material)
```

En este caso, `material` recibe las **claves** del diccionario, no sus valores.

Por ejemplo, imprimiría\:

```text
Piedra
Hierro
Madera
```

**Ejercicio\:** utilizá un `for` para recorrer el diccionario e imprimir todas sus claves.

Antes de escribirlo, una pregunta: ¿qué creés que tendríamos que hacer para imprimir también las cantidades asociadas a cada material?

---

**Resumen de continuidad**

- Aprendido: crear diccionarios, consultar, agregar, modificar, comprobar claves y eliminar entradas.
- Tema actual: recorrer diccionarios con `for`\.
- Próximo paso: recorrer las claves y aprender a obtener sus valores durante el recorrido.

## Prompt:
9/12/2026, 02:08:00

extends Node2D

var inventario = {
	"Piedra": 10,
	"Hierro": 5,
	"Madera": 20
}

func _ready() -> void:
	for claves in inventario:
		print(claves)

## Response:
9/12/2026, 02:08:03 · gpt-6-mini

¡Correcto\! Tu código recorre el diccionario e imprime todas sus claves.

Ahora vamos con la pregunta que quedó pendiente: **¿cómo obtenemos también los valores?**

Recordá que para acceder a un valor utilizábamos\:

```gdscript
inventario["Hierro"]
```

Podemos aprovechar la variable `claves` del bucle\:

```gdscript
for claves in inventario:
	print(claves, inventario[claves])
```

En cada vuelta\:

- `claves` contiene el nombre del material.
- `inventario[claves]` obtiene la cantidad asociada a ese material.

Por ejemplo\:

```text
Piedra 10
Hierro 5
Madera 20
```

### Tu ejercicio

Modificá tu código para que imprima cada material con un mensaje como este\:

```text
Piedra: 10 unidades
Hierro: 5 unidades
Madera: 20 unidades
```

Pista: podés combinar `print()` con comas, como ya hicimos anteriormente.

---

**Resumen de continuidad**

- Aprendido: crear, consultar, modificar, agregar, comprobar y eliminar entradas de diccionarios.
- Nuevo: recorrer las claves con `for` y acceder a sus valores mediante `inventario[claves]`\.
- Próximo paso: imprimir claves y valores juntos; después practicaremos los diccionarios con funciones.

## Prompt:
9/12/2026, 02:10:37

extends Node2D

var inventario = {
	"Piedra": 10,
	"Hierro": 5,
	"Madera": 20
}

func _ready() -> void:
	for claves in inventario:
		print(claves, ": " + str(inventario[claves]))

## Response:
9/12/2026, 02:10:41 · gpt-6-mini

¡Perfecto\! Funciona correctamente. Ya estás recorriendo un diccionario y obteniendo tanto sus claves como sus valores.

Además, utilizaste `str()` correctamente: convertís el número a String para poder concatenarlo con `": "`\.

Una alternativa sería usar comas en `print()` y evitar la conversión, pero tu solución está bien.

## 6\. Último ejercicio de diccionarios: combinar lo aprendido

Vamos a juntar un par de conceptos que ya conocés.

Tenemos esta función\:

```gdscript
func agregar_material(inventario: Dictionary, recurso: String, cantidad: int) -> void:
```

Quiero que la completes para que\:

1. Compruebe si el recurso ya existe.
2. Si existe, sume la cantidad recibida a la cantidad actual.
3. Si no existe, agregue una nueva entrada con esa cantidad.

Por ejemplo, si tenemos\:

```gdscript
var inventario = {"Hierro": 5}
```

Y llamamos\:

```gdscript
agregar_material(inventario, "Hierro", 3)
agregar_material(inventario, "Oro", 8)
```

El resultado debería ser\:

```text
{"Hierro": 8, "Oro": 8}
```

No te doy la solución porque ya tenés todas las herramientas necesarias: `.has()`, `if`, parámetros y modificación de valores.

---

**Resumen de continuidad**

- Aprendido: creación, consulta, modificación, eliminación y recorrido de diccionarios.
- Nuevo: recorrer claves y obtener sus valores con `inventario[claves]`\.
- Estado actual: listo para combinar diccionarios con funciones.
- Próximo paso: completar `agregar_material()` y después revisar qué otros fundamentos quedan pendientes.

## Prompt:
9/12/2026, 02:38:30

listo, si ves que en el parametro dice inventory es porque le cambie el nombre porque sino godot me lo resaltaba porque se repetia el nombre, y pense que era por eso que no andaba, pero no, era que estaba haciendo todo con un for y aunque estaba bien el for recorria todo y sumaba los numeros en cada vuelta y salian numeros que no deberian de salir xd.
extends Node2D

var inventario = {
	"Piedra": 10,
	"Hierro": 5,
	"Madera": 20
}

func _ready() -> void:
	agregar_material(inventario, "Piedra", 4)
	agregar_material(inventario, "Hierro", 10)
	agregar_material(inventario, "Madera", 8)
	agregar_material(inventario, "Oro", 6)
	print(inventario)
	
func agregar_material(inventory: Dictionary, recurso: String, cantidad: int) -> void:
		if inventory.has(recurso):
			inventory[recurso] += cantidad
		else:
			inventory[recurso] = cantidad

## Response:
9/12/2026, 02:38:33 · gpt-6-mini

¡Muy bien\! Está completamente correcto. Y lo mejor es que encontraste por tu cuenta el problema del `for`\: estabas recorriendo el diccionario cuando realmente solo necesitabas comprobar una clave concreta.

Tu función quedó perfecta\:

```gdscript
func agregar_material(inventory: Dictionary, recurso: String, cantidad: int) -> void:
	if inventory.has(recurso):
		inventory[recurso] += cantidad
	else:
		inventory[recurso] = cantidad
```

El resultado esperado es\:

```text
{
	"Piedra": 14,
	"Hierro": 15,
	"Madera": 28,
	"Oro": 6
}
```

Un detalle sobre los nombres: cambiar `inventario` por `inventory` en el parámetro es totalmente válido. Los parámetros son variables locales de la función. No necesitan llamarse igual que el diccionario global.

## ¿Qué nos falta de los fundamentos?

Actualizo nuestra lista\:

| Tema | Estado |
|--------|--------|
| Variables y tipos de datos | (Aprendido) |
| Operadores y expresiones | (Aprendido) |
| Condicionales y bucles | (Aprendido) |
| Arrays y métodos | (Aprendido) |
| Funciones, parámetros y `return` | (Aprendido) |
| Diccionarios | (Aprendido) |
| Enumeraciones (`enum`\) | Pendiente |
| `match` | Pendiente |
| Constantes (`const`\) | Pendiente |
| Clases y objetos | Pendiente |
| `null` y comprobaciones de tipos | Pendiente |
| Señales (`signals`\) | Pendiente |
| `static` | Pendiente |

Todavía tendremos que practicar algunos de estos temas antes de considerarlos dominados.

## Próximo tema: `enum` \(enumeraciones)

Sirven para definir un conjunto limitado de opciones con nombres. Son útiles, por ejemplo, para representar estados de un personaje, tipos de herramientas o direcciones.

Lo veremos desde cero, con un ejercicio pequeño.

---

**Resumen de continuidad**

- Aprendido: Arrays, diccionarios, funciones, parámetros, retornos, condicionales y bucles.
- Último ejercicio: función reutilizable que agrega cantidades a un inventario y evita duplicar claves.
- Próximo tema: `enum`, qué problema resuelve y cómo se utiliza.
- Metodología: explicaciones concisas, un concepto por vez y ejercicios escritos por vos.

## Prompt:
9/12/2026, 03:41:10

bien, empecemos con los enum

## Response:
9/12/2026, 03:41:12 · gpt-6-mini

¡Vamos\! Empezamos con **`enum` \(enumeraciones)**\.

## 1\. ¿Qué es un enum?

Un `enum` permite definir un conjunto limitado de opciones con nombres.

Imaginá que estamos creando un sistema de herramientas y queremos representar su estado\:

- Disponible
- En uso
- Rota

Podríamos utilizar Strings, pero tendríamos que escribirlos manualmente cada vez, con el riesgo de cometer errores.

Con `enum` podemos definir esas opciones una sola vez\:

```gdscript
enum EstadoHerramienta {
	DISPONIBLE,
	EN_USO,
	ROTA
}
```

Godot asigna automáticamente un número a cada opción\:

| Opción | Valor |
|--------|--------|
| DISPONIBLE | 0 |
| EN\_USO | 1 |
| ROTA | 2 |

Es decir, cada nombre representa un valor entero.

## 2\. ¿Cómo lo utilizamos?

Podemos declarar una variable que almacene uno de esos estados\:

```gdscript
enum EstadoHerramienta {
	DISPONIBLE,
	EN_USO,
	ROTA
}

var estado = EstadoHerramienta.DISPONIBLE
```

Y comprobarlo con un `if`\:

```gdscript
if estado == EstadoHerramienta.DISPONIBLE:
	print("La herramienta está disponible")
```

Fijate que utilizamos `EstadoHerramienta.DISPONIBLE` en lugar de escribir directamente `0`\.

Esto hace que el código sea mucho más legible.

## 3\. Tu primer ejercicio

Creá un enum llamado `EstadoJuego` con estas tres opciones\:

- MENU
- JUGANDO
- PAUSADO

Después\:

1. Creá una variable llamada `estado_actual` que inicialmente sea `MENU`\.
2. Cambiá su valor a `JUGANDO` dentro de `_ready()`\.
3. Utilizá un `if` para comprobar si el estado actual es `JUGANDO` e imprimí `"La partida está en curso"`\.

No agregues nada más por ahora.

---

**Resumen de continuidad**

- Aprendido: variables, operadores, condicionales, bucles, Arrays, funciones, retornos y diccionarios.
- Tema actual: `enum`\.
- Concepto aprendido: permite definir opciones con nombres que representan valores enteros.
- Próximo paso: completar el ejercicio y comprobar que podés cambiar y comparar estados.

## Prompt:
9/12/2026, 03:46:46

extends Node2D

enum EstadoJuego {
	MENU,
	JUGANDO,
	PAUSADO
}

var estado_actual = EstadoJuego.MENU

func _ready() -> void:
	estado_actual = EstadoJuego.JUGANDO
	if estado_actual == EstadoJuego.JUGANDO:
		print("La partida está en curso")

## Response:
9/12/2026, 03:46:49 · gpt-6-mini

¡Perfecto\! Está todo correcto. Definiste el `enum`, inicializaste la variable y cambiaste su estado correctamente.

Hay algo importante que quiero destacar: aunque `JUGANDO` internamente representa el número `1`, utilizar `EstadoJuego.JUGANDO` hace que el código sea mucho más fácil de leer.

## 2\. ¿Podemos utilizar `enum` con `match`?

Sí, y es una combinación muy habitual en Godot.

`match` permite ejecutar diferentes bloques dependiendo del valor de una variable. Es parecido a una cadena de `if / elif / else`, pero resulta especialmente cómodo cuando tenemos varias opciones concretas.

Por ejemplo\:

```gdscript
match estado_actual:
	EstadoJuego.MENU:
		print("Estamos en el menú")
	EstadoJuego.JUGANDO:
		print("Estamos jugando")
	EstadoJuego.PAUSADO:
		print("El juego está pausado")
```

Godot compara `estado_actual` con cada opción y ejecuta únicamente el bloque que coincide.

**Todavía no vamos a profundizar en `match`**, porque quiero que primero practiquemos un poco más los enums.

## Ejercicio

Utilizando tu mismo código\:

1. Cambiá el estado a `PAUSADO`\.
2. Comprobá con un `if` si el estado es `PAUSADO`\.
3. Si lo es, imprimí `"La partida está pausada"`\.

Es un ejercicio sencillo, pero nos sirve para comprobar que podés utilizar distintas opciones del mismo enum.

---

**Resumen de continuidad**

- Aprendido: declarar `enum`, asignar sus opciones a variables y compararlas con `if`\.
- Estado actual: `EstadoJuego` con `MENU`, `JUGANDO` y `PAUSADO`\.
- Próximo paso: practicar cambios de estado y después estudiar `match`\.

## Prompt:
9/12/2026, 03:48:52

extends Node2D

enum EstadoJuego {
	MENU,
	JUGANDO,
	PAUSADO
}

var estado_actual = EstadoJuego.MENU

func _ready() -> void:
	estado_actual = EstadoJuego.PAUSADO
	if estado_actual == EstadoJuego.PAUSADO:
		print("La partida está en pausa")

## Response:
9/12/2026, 03:48:53 · gpt-6-mini

¡Correcto\! Todo funciona como esperamos. Cambiaste el estado y comprobaste su valor con `if` sin problemas.

Vamos con algo nuevo.

## 3\. `match`

Como te adelanté, `match` permite evaluar una variable frente a distintas posibilidades.

Imaginá que queremos comprobar los tres estados del juego. Con `if / elif / else` podríamos hacerlo, pero `match` nos permite escribirlo de una manera más ordenada\:

```gdscript
match estado_actual:
	EstadoJuego.MENU:
		print("Estamos en el menú")
	EstadoJuego.JUGANDO:
		print("Estamos jugando")
	EstadoJuego.PAUSADO:
		print("La partida está pausada")
```

La estructura es\:

- `match`\: indica qué variable queremos evaluar.
- Cada opción representa un posible valor.
- Cuando encuentra una coincidencia, ejecuta ese bloque y termina el `match`\.

**Importante\:** a diferencia de varios `if` independientes, `match` ejecuta solamente la primera coincidencia.

## Ejercicio

Utilizando tu enum `EstadoJuego`\:

1. Conservá las tres opciones.
2. Utilizá `match` para comprobar `estado_actual`\.
3. Escribí un mensaje diferente para cada estado.
4. Probá cambiando `estado_actual` entre `MENU`, `JUGANDO` y `PAUSADO`\.

No agregues todavía `if` ni otras estructuras.

---

**Resumen de continuidad**

- Aprendido: declarar enums, asignar estados y compararlos con `if`\.
- Nuevo concepto: `match`, que permite ejecutar un bloque según el valor de una variable.
- Estado actual: practicando `match` junto con `EstadoJuego`\.
- Próximo paso: resolver el ejercicio y luego conocer el caso por defecto (`_`\) de `match`\.

## Prompt:
9/12/2026, 03:50:58

extends Node2D

enum EstadoJuego {
	MENU,
	JUGANDO,
	PAUSADO
}

var estado_actual = EstadoJuego.MENU

func _ready() -> void:
	match estado_actual:
		EstadoJuego.MENU:
			print("Estamos en el Menu")
		EstadoJuego.JUGANDO:
			print("Estamos Jugando")
		EstadoJuego.PAUSADO:
			print("El Juego está Pausado")

## Response:
9/12/2026, 03:51:01 · gpt-6-mini

¡Perfecto\! Está todo correcto. Utilizaste `match` correctamente y cada estado tiene su propio bloque.

## 4\. El caso por defecto: `_`

¿Qué pasa si `estado_actual` tiene un valor que no coincide con ninguna de las opciones?

Para eso existe `_`, que funciona como caso por defecto\:

```gdscript
match estado_actual:
	EstadoJuego.MENU:
		print("Estamos en el menú")
	EstadoJuego.JUGANDO:
		print("Estamos jugando")
	EstadoJuego.PAUSADO:
		print("El juego está pausado")
	_:
		print("Estado desconocido")
```

El `_` se ejecuta cuando ninguna de las opciones anteriores coincide.

Es parecido al `else` de los condicionales.

### Tu ejercicio

Agregá el caso `_` a tu código.

Después, probá asignando temporalmente un valor que no corresponda a ningún estado\:

```gdscript
estado_actual = 5
```

¿Qué mensaje aparece?

---

**Resumen de continuidad**

- Aprendido: `enum`, asignación y comparación de estados, `match` y sus opciones.
- Tema actual: caso por defecto `_` en `match`\.
- Próximo paso: comprobar qué sucede cuando no hay coincidencias y después practicar `match` con otros valores.

## Prompt:
9/12/2026, 03:52:52

aparece el mensaje de "Estamos en el Menu" ya que es la que tiene estado_actual, no llegó nunca a ese estado_actual = 5 por que revisó y al ser el primero el que tiene el menu comprobó y termino ahi el "recorrido"

## Response:
9/12/2026, 03:52:55 · gpt-6-mini

¡Tu razonamiento sobre `match` es correcto\! Pero hay un detalle: `estado_actual = 5` tiene que ejecutarse **antes del `match`** para que este evalúe ese valor.

En tu explicación identificaste correctamente que `match` encuentra una coincidencia y termina. Pero en este caso, si `estado_actual` sigue siendo `MENU`, nunca llegará al `_`\.

Por ejemplo\:

```gdscript
func _ready() -> void:
	estado_actual = 5

	match estado_actual:
		EstadoJuego.MENU:
			print("Estamos en el menú")
		EstadoJuego.JUGANDO:
			print("Estamos jugando")
		EstadoJuego.PAUSADO:
			print("El juego está pausado")
		_:
			print("Estado desconocido")
```

Ahora sí debería aparecer\:

```text
Estado desconocido
```

**Una aclaración\:** `estado_actual = 5` es una asignación, no una comprobación. Cambia el valor de la variable antes de que `match` comience.

Probalo y seguimos.

---

**Resumen de continuidad**

- Aprendido: `enum`, comparación de estados y estructura `match`\.
- Tema actual: caso por defecto `_`\.
- Concepto a reforzar: el orden de ejecución; las instrucciones anteriores a `match` modifican el valor que este evalúa.
- Próximo paso: probar el estado `5` y continuar con los fundamentos pendientes.

## Prompt:
9/12/2026, 03:53:35

extends Node2D

enum EstadoJuego {
	MENU,
	JUGANDO,
	PAUSADO
}

var estado_actual = EstadoJuego.MENU

func _ready() -> void:
	estado_actual = 5
	match estado_actual:
		EstadoJuego.MENU:
			print("Estamos en el Menu")
		EstadoJuego.JUGANDO:
			print("Estamos Jugando")
		EstadoJuego.PAUSADO:
			print("El Juego está Pausado")
		_:
			print(estado_actual)

## Response:
9/12/2026, 03:53:39 · gpt-6-mini

¡Ahora sí\! Perfecto. Tu código funciona correctamente y el resultado será `5`, porque ninguna de las opciones del enum coincide.

Además, elegiste imprimir directamente `estado_actual` en el caso por defecto, lo cual también es válido.

Con esto ya entendemos\:

- Cómo declarar un `enum`\.
- Cómo asignar y modificar estados.
- Cómo comparar estados con `if`\.
- Cómo utilizar `match`\.
- Cómo utilizar `_` como caso por defecto.

## ¿Qué sigue?

Ya que aprendimos `enum` y `match`, pasamos al siguiente fundamento: **constantes (`const`\)**\.

Son parecidas a las variables, pero tienen una diferencia fundamental: su valor no puede modificarse después de declararlas.

Lo vemos desde cero en la próxima lección.

---

**Resumen de continuidad**

- Aprendido: `enum`, `match`, opciones y caso por defecto `_`\.
- Estado actual: fundamentos de enumeraciones completados.
- Próximo tema: `const`, diferencias entre constantes y variables.
- Pendientes posteriores: clases y objetos, `null`, señales y `static`\.

## Prompt:
9/12/2026, 03:54:53

bien, vayamos a por las constantes

## Response:
9/12/2026, 03:54:56 · gpt-6-mini

¡Vamos\! Seguimos con **constantes (`const`\)**\.

## 1\. ¿Qué es una constante?

Hasta ahora declaramos variables con `var`\:

```gdscript
var vida = 100
```

Podemos modificar su valor cuando queramos\:

```gdscript
vida = 80
```

Pero imaginá que tenemos un valor que nunca debería cambiar, como la velocidad base de un personaje o el tamaño de una cuadrícula.

Para eso utilizamos `const`\:

```gdscript
const VELOCIDAD = 200
```

Si intentamos hacer esto\:

```gdscript
VELOCIDAD = 300
```

Godot mostrará un error porque estamos intentando modificar una constante.

## 2\. Diferencia entre `var` y `const`

| `var` | `const` |
|--------|--------|
| Su valor puede cambiar. | Su valor no puede cambiar. |
| Se utiliza para datos variables. | Se utiliza para valores fijos. |
| `var vida = 100` | `const VIDA_MAXIMA = 100` |

Un detalle: en GDScript es habitual escribir los nombres de constantes en mayúsculas para diferenciarlas visualmente.

## 3\. Tu primer ejercicio

Imaginá que estamos creando un juego y tenemos estos valores\:

- La vida máxima del personaje es 100.
- La vida actual comienza en 100.
- La velocidad del personaje es 250.

Quiero que declares\:

1. Una constante `VIDA_MAXIMA` con valor `100`\.
2. Una variable `vida_actual` que utilice `VIDA_MAXIMA` como valor inicial.
3. Una constante `VELOCIDAD` con valor `250`\.

Después, dentro de `_ready()`\:

- Cambiá `vida_actual` a `80`\.
- Imprimí `vida_actual`\.
- Imprimí `VIDA_MAXIMA`\.

**Pregunta\:** ¿Por qué podemos modificar `vida_actual` pero no deberíamos modificar `VIDA_MAXIMA`?

---

**Resumen de continuidad**

- Aprendido: variables, funciones, Arrays, diccionarios, `enum` y `match`\.
- Tema actual: constantes (`const`\).
- Concepto aprendido: una constante almacena un valor que no puede reasignarse.
- Próximo paso: resolver el ejercicio y comprender cuándo conviene utilizar `var` o `const`\.

## Prompt:
9/12/2026, 04:33:14

Porque vida actual es una variable entonces podemos modificarla y vida maxima es una constanta, aunque me imagino que podemos modificar la variable porque el numero colocado es menor a vida maxima, quizas si quisieramos que vida actual sea 120 quizas da error porque se pasa de vida maxima.
extends Node2D

const VIDA_MAXIMA = 100
var vida_actual = VIDA_MAXIMA
const VELOCIDAD = 250

func _ready() -> void:
	vida_actual = 80
	print(vida_actual)
	print(VIDA_MAXIMA)

## Response:
9/12/2026, 04:33:21 · gpt-6

¡Muy bien\! Tu código está perfecto. Pero hay una pequeña confusión conceptual que quiero aclarar.

**`const` no establece un límite para las variables.** Simplemente impide que se modifique el valor de la constante.

Por ejemplo, esto es completamente válido\:

```gdscript
vida_actual = 120
```

Aunque supere `VIDA_MAXIMA`, Godot no dará error por ese motivo.

¿Por qué? Porque todavía no hemos programado ninguna regla que impida superar ese límite.

La diferencia es\:

- `const VIDA_MAXIMA = 100`\: no podemos cambiar el 100.
- `var vida_actual = VIDA_MAXIMA`\: podemos cambiar su valor libremente.

Si queremos impedir que la vida supere el máximo, tendremos que programar esa condición más adelante.

## 2\. Un pequeño ejercicio

Agregá esta instrucción dentro de `_ready()`\:

```gdscript
vida_actual = VIDA_MAXIMA + 20
```

Después imprimí ambas variables.

**Pregunta\:** ¿Qué valores creés que aparecerán en consola? ¿Cambiará la constante o solamente la variable?

---

**Resumen de continuidad**

- Aprendido: `const` y diferencias entre constantes y variables.
- Comprensión a reforzar: una constante no establece límites sobre otras variables.
- Estado actual: ejercicio para comprobar que una variable puede superar el valor de una constante.
- Próximo paso: terminar el ejercicio y practicar constantes en combinación con funciones.

## Prompt:
9/12/2026, 04:34:48

Cambia la variable, me da 120 vida actual y vida maxima sigue en 100

## Response:
9/12/2026, 04:34:51 · gpt-6

¡Exactamente\! Eso confirma que entendiste la diferencia.

- `vida_actual` es una variable (`var`\), por lo tanto podemos modificarla libremente.
- `VIDA_MAXIMA` es una constante (`const`\), por lo tanto conserva su valor de 100.

Aunque uses `VIDA_MAXIMA + 20` para asignarle un valor a otra variable, la constante no cambia.

### Un último detalle

Las constantes también sirven para evitar repetir valores en el código.

Por ejemplo, en lugar de escribir\:

```gdscript
vida_actual = 100
```

Podemos escribir\:

```gdscript
vida_actual = VIDA_MAXIMA
```

Así, si algún día cambiamos la constante a 150, las instrucciones que la utilizan tomarán automáticamente ese nuevo valor.

**Pequeño ejercicio\:** ¿Qué pasaría si intentaras hacer esto?

```gdscript
VIDA_MAXIMA = 150
```

¿Godot lo permitiría o daría un error?

---

**Resumen de continuidad**

- Fundamentos: variables, condiciones, bucles, arrays, funciones, diccionarios, `enum` y `match`\.
- Tema actual: constantes (`const`\). Ya comprobaste que no limitan otras variables.
- Próximo paso: comprobar qué ocurre al intentar modificar una constante y después continuar con el siguiente fundamento.



---
Powered by [ChatGPT Exporter](https://www.chatgptexporter.com)