// Banco completo de preguntas - Desarrollo Web en Entorno Cliente
// Temas 1 al 7 + Extra práctica de código JS (200 preguntas: 25 por apartado)
window.PREGUNTAS = window.PREGUNTAS || [];
window.PREGUNTAS.push(
{
  "asignatura": "Entorno Cliente",
  "tema": "Tema 1: Arquitecturas y herramientas",
  "pregunta": "¿En qué arquitectura se basan principalmente los sitios web actuales?",
  "opciones": [
    "Modelo monolítico local",
    "Modelo punto a punto (P2P)",
    "Modelo en anillo",
    "Modelo cliente-servidor"
  ],
  "correcta": 3,
  "explicacion": "La arquitectura web actual se basa en el modelo cliente-servidor: servidor, máquina cliente y conectividad de red."
},
{
  "asignatura": "Entorno Cliente",
  "tema": "Tema 1: Arquitecturas y herramientas",
  "pregunta": "¿Cuáles son los tres elementos comunes en el modelo cliente-servidor de un sitio web?",
  "opciones": [
    "Router, base de datos y DNS",
    "Navegador, editor de texto y disco duro",
    "Servidor, máquina cliente y conectividad de la red",
    "HTML, CSS y PHP"
  ],
  "correcta": 2,
  "explicacion": "El modelo cliente-servidor se compone del servidor, la máquina cliente y la conectividad de la red."
},
{
  "asignatura": "Entorno Cliente",
  "tema": "Tema 1: Arquitecturas y herramientas",
  "pregunta": "¿Dónde se encuentran implementados los programas que realizan las peticiones de solicitud web al servidor?",
  "opciones": [
    "En la máquina servidor",
    "En el sistema gestor de bases de datos",
    "En la máquina de conectividad",
    "En la máquina cliente"
  ],
  "correcta": 3,
  "explicacion": "Es la máquina cliente, mediante el navegador web, la encargada de enviar las peticiones al servidor."
},
{
  "asignatura": "Entorno Cliente",
  "tema": "Tema 1: Arquitecturas y herramientas",
  "pregunta": "¿Qué característica se recomienda para el lenguaje de programación utilizado en el lado del servidor?",
  "opciones": [
    "Que solo funcione sin conexión",
    "Que no necesite sistema operativo",
    "Que soporte multihilos",
    "Que se ejecute dentro del navegador"
  ],
  "correcta": 2,
  "explicacion": "En el servidor se aconseja un lenguaje que soporte multihilos para atender múltiples peticiones simultáneas."
},
{
  "asignatura": "Entorno Cliente",
  "tema": "Tema 1: Arquitecturas y herramientas",
  "pregunta": "¿Cuál es el objetivo principal de un navegador web?",
  "opciones": [
    "Alojar páginas web para responder a solicitudes externas",
    "Gestionar tablas de bases de datos SQL",
    "Compilar código Java del servidor",
    "Presentar la información (normalmente HTML) alojada en un servidor"
  ],
  "correcta": 3,
  "explicacion": "El navegador solicita y presenta la información alojada en un servidor; no aloja la página."
},
{
  "asignatura": "Entorno Cliente",
  "tema": "Tema 1: Arquitecturas y herramientas",
  "pregunta": "¿Qué ventaja principal tiene la ejecución de código en entorno cliente frente al entorno servidor?",
  "opciones": [
    "Oculta completamente el código fuente al usuario",
    "No depende del navegador del usuario",
    "Permite acceder directamente a la base de datos del servidor",
    "Mayor rapidez de respuesta al no consultar al servidor por cada acción"
  ],
  "correcta": 3,
  "explicacion": "Al ejecutarse en el navegador del usuario, las respuestas son inmediatas y descargan de trabajo al servidor."
},
{
  "asignatura": "Entorno Cliente",
  "tema": "Tema 1: Arquitecturas y herramientas",
  "pregunta": "¿Cuál es uno de los principales inconvenientes del código ejecutado en entorno cliente?",
  "opciones": [
    "Consume siempre los recursos de CPU del servidor remoto",
    "Exige recargar la página completa ante cada clic",
    "El código es visible para el usuario y depende del navegador utilizado",
    "No puede interactuar con el HTML"
  ],
  "correcta": 2,
  "explicacion": "Cualquier usuario puede ver el código cliente y su comportamiento puede variar según el navegador."
},
{
  "asignatura": "Entorno Cliente",
  "tema": "Tema 1: Arquitecturas y herramientas",
  "pregunta": "En páginas web dinámicas, ¿qué relación existe entre los lenguajes de entorno cliente y entorno servidor?",
  "opciones": [
    "Son incompatibles y nunca se usan juntos",
    "El entorno servidor impide ejecutar JavaScript",
    "Se complementan entre sí para construir el sitio web",
    "El entorno cliente sustituye totalmente al servidor"
  ],
  "correcta": 2,
  "explicacion": "Ambos entornos se complementan: el servidor procesa datos y seguridad, y el cliente aporta interactividad."
},
{
  "asignatura": "Entorno Cliente",
  "tema": "Tema 1: Arquitecturas y herramientas",
  "pregunta": "Dentro de las cuatro capas de desarrollo web en el lado cliente, ¿qué capa gestiona JavaScript?",
  "opciones": [
    "Capa de comportamiento",
    "Capa de estructura",
    "Capa de presentación",
    "Capa de contenido"
  ],
  "correcta": 0,
  "explicacion": "JavaScript se sitúa en la capa superior gestionando el comportamiento e interactividad."
},
{
  "asignatura": "Entorno Cliente",
  "tema": "Tema 1: Arquitecturas y herramientas",
  "pregunta": "En las capas del entorno cliente, ¿a qué corresponde CSS?",
  "opciones": [
    "Capa de estructura (DOM)",
    "Capa de red",
    "Capa de presentación",
    "Capa de comportamiento"
  ],
  "correcta": 2,
  "explicacion": "CSS define la capa de presentación (colores, tipografías y diseño visual)."
},
{
  "asignatura": "Entorno Cliente",
  "tema": "Tema 1: Arquitecturas y herramientas",
  "pregunta": "¿Por qué HTML NO permite por sí solo diseñar páginas web dinámicas en el lado del servidor?",
  "opciones": [
    "Porque HTML está obsoleto desde HTML5",
    "Porque HTML solo sirve para bases de datos",
    "Porque HTML es un lenguaje compilado de servidor",
    "Porque HTML es un lenguaje de marcado de estructura en el lado cliente"
  ],
  "correcta": 3,
  "explicacion": "HTML define estructura y contenido en cliente; no es un lenguaje de programación de servidor."
},
{
  "asignatura": "Entorno Cliente",
  "tema": "Tema 1: Arquitecturas y herramientas",
  "pregunta": "¿Qué tecnologías antiguas de cliente web han quedado obsoletas frente a HTML5 y JavaScript?",
  "opciones": [
    "DOM y Eventos",
    "JSON y AJAX",
    "CSS3 y Flexbox",
    "Adobe Flash y Applets de Java"
  ],
  "correcta": 3,
  "explicacion": "Complementos como Flash o Applets de Java quedaron obsoletos por seguridad y rendimiento."
},
{
  "asignatura": "Entorno Cliente",
  "tema": "Tema 1: Arquitecturas y herramientas",
  "pregunta": "¿Qué tipo de lenguaje es JavaScript según su mecanismo de ejecución en el navegador?",
  "opciones": [
    "Un lenguaje exclusivo de servidor",
    "Un lenguaje ensamblador",
    "Un lenguaje interpretado",
    "Un lenguaje que se compila manualmente a .exe"
  ],
  "correcta": 2,
  "explicacion": "JavaScript es interpretado en tiempo real por el motor integrado en cada navegador."
},
{
  "asignatura": "Entorno Cliente",
  "tema": "Tema 1: Arquitecturas y herramientas",
  "pregunta": "¿Cómo se llama el motor de JavaScript integrado en Google Chrome?",
  "opciones": [
    "Gecko",
    "Tomcat",
    "SpiderMonkey",
    "V8"
  ],
  "correcta": 3,
  "explicacion": "Chrome utiliza V8 y Firefox utiliza SpiderMonkey."
},
{
  "asignatura": "Entorno Cliente",
  "tema": "Tema 1: Arquitecturas y herramientas",
  "pregunta": "¿Cómo se denomina el entorno aislado de seguridad donde el navegador ejecuta JavaScript?",
  "opciones": [
    "Sandbox (caja de arena)",
    "Firewall físico",
    "Kernel local",
    "Proxy inverso"
  ],
  "correcta": 0,
  "explicacion": "El sandbox aísla la ejecución para que una web maliciosa no pueda dañar el equipo."
},
{
  "asignatura": "Entorno Cliente",
  "tema": "Tema 1: Arquitecturas y herramientas",
  "pregunta": "¿En cuál de los siguientes casos NO ofrece soluciones JavaScript en el navegador cliente?",
  "opciones": [
    "Modificar el contenido de la página sin recargarla",
    "Escribir ficheros directamente en el servidor",
    "Responder a clics o pulsaciones de teclas",
    "Validar los campos de un formulario antes de enviarlo"
  ],
  "correcta": 1,
  "explicacion": "Por seguridad, JS en cliente no puede escribir ficheros en el servidor ni en el disco duro."
},
{
  "asignatura": "Entorno Cliente",
  "tema": "Tema 1: Arquitecturas y herramientas",
  "pregunta": "¿Qué acción SÍ está permitida a JavaScript dentro de las limitaciones del navegador?",
  "opciones": [
    "Borrar archivos del disco duro del usuario",
    "Leer carpetas privadas del equipo sin permiso",
    "Ejecutar programas del sistema operativo",
    "Guardar pequeños datos en cookies o localStorage"
  ],
  "correcta": 3,
  "explicacion": "Puede almacenar pequeños datos controlados por el navegador (cookies, localStorage)."
},
{
  "asignatura": "Entorno Cliente",
  "tema": "Tema 1: Arquitecturas y herramientas",
  "pregunta": "¿Qué es un script (o guion) en programación web en entorno cliente?",
  "opciones": [
    "Una hoja de estilos para cambiar colores",
    "Una base de datos relacional",
    "Una lista de instrucciones paso a paso que el navegador ejecuta",
    "Un servidor web local como XAMPP"
  ],
  "correcta": 2,
  "explicacion": "Un script es un conjunto de instrucciones secuenciales diseñadas para aportar interactividad."
},
{
  "asignatura": "Entorno Cliente",
  "tema": "Tema 1: Arquitecturas y herramientas",
  "pregunta": "¿Cuál es la forma MÁS recomendada de integrar código JavaScript en un documento HTML?",
  "opciones": [
    "Duplicado dentro de cada párrafo",
    "Escrito dentro de un archivo CSS",
    "En línea dentro de los atributos de cada etiqueta HTML",
    "En un archivo externo (.js) enlazado mediante etiqueta script con src"
  ],
  "correcta": 3,
  "explicacion": "El archivo .js externo separa estructura y lógica, facilita el mantenimiento y permite reutilizarlo."
},
{
  "asignatura": "Entorno Cliente",
  "tema": "Tema 1: Arquitecturas y herramientas",
  "pregunta": "¿Por qué es mala práctica escribir JavaScript en línea dentro de las etiquetas HTML (ej. onclick=\"...\")?",
  "opciones": [
    "Porque mezcla estructura HTML con lógica y dificulta el mantenimiento",
    "Porque los navegadores prohíben onclick",
    "Porque obliga a instalar Apache",
    "Porque impide cargar CSS"
  ],
  "correcta": 0,
  "explicacion": "Mezclar JS dentro del HTML ensucia el documento y complica reutilizar y mantener el código."
},
{
  "asignatura": "Entorno Cliente",
  "tema": "Tema 1: Arquitecturas y herramientas",
  "pregunta": "¿Qué dos herramientas mínimas se necesitan para crear y visualizar cualquier página web en cliente?",
  "opciones": [
    "Un editor de texto y un navegador web",
    "Photoshop y un servidor FTP",
    "Docker y un compilador de C++",
    "Un IDE de pago y Oracle"
  ],
  "correcta": 0,
  "explicacion": "Para escribir HTML/CSS/JS y probarlo basta con un editor de texto y un navegador web."
},
{
  "asignatura": "Entorno Cliente",
  "tema": "Tema 1: Arquitecturas y herramientas",
  "pregunta": "¿Qué tipo de herramientas se recomienda EVITAR para desarrollar código web limpio según el temario?",
  "opciones": [
    "Editores orientados solo a modificación visual como FrontPage o Dreamweaver",
    "Las DevTools del navegador",
    "Editores multipropósito como Sublime Text o Notepad++",
    "Editores de código como Visual Studio Code"
  ],
  "correcta": 0,
  "explicacion": "Se recomienda evitar editores visuales de presentación y usar editores de código."
},
{
  "asignatura": "Entorno Cliente",
  "tema": "Tema 1: Arquitecturas y herramientas",
  "pregunta": "¿A qué categoría de editores pertenecen Sublime Text, Notepad++ y Geany?",
  "opciones": [
    "Entornos de desarrollo integrados (IDE) pesados",
    "Editores exclusivamente online",
    "Navegadores web",
    "Editores de texto multipropósito"
  ],
  "correcta": 3,
  "explicacion": "Son editores de texto multipropósito, rápidos, ligeros y ampliables con plugins."
},
{
  "asignatura": "Entorno Cliente",
  "tema": "Tema 1: Arquitecturas y herramientas",
  "pregunta": "¿Qué caracteriza a un Entorno de Desarrollo Integrado (IDE) frente a un editor ligero?",
  "opciones": [
    "Solo funciona online como CodePen",
    "Carece de verificación de sintaxis",
    "Incorpora todas las herramientas en un software más pesado y suele tardar más en arrancar",
    "No permite escribir JavaScript"
  ],
  "correcta": 2,
  "explicacion": "Los IDEs son más completos, pero más pesados y con frecuencia de pago."
},
{
  "asignatura": "Entorno Cliente",
  "tema": "Tema 1: Arquitecturas y herramientas",
  "pregunta": "¿Para qué sirven principalmente las DevTools del navegador (tecla F12)?",
  "opciones": [
    "Guardar archivos directamente en el servidor remoto",
    "Inspeccionar HTML/CSS, ver mensajes o errores en Consola y depurar código",
    "Subir automáticamente la web a GitHub Pages",
    "Compilar SASS a PDF"
  ],
  "correcta": 1,
  "explicacion": "Las DevTools permiten inspeccionar el DOM/CSS, revisar la consola y depurar scripts."
},
{
  "asignatura": "Entorno Cliente",
  "tema": "Tema 2: Sintaxis del lenguaje",
  "pregunta": "¿Es JavaScript sensible a mayúsculas y minúsculas (case-sensitive)?",
  "opciones": [
    "No, trata igual mayúsculas y minúsculas",
    "Solo dentro de los comentarios",
    "Sí, 'nombre' y 'Nombre' son identificadores distintos",
    "Solo en los nombres de funciones"
  ],
  "correcta": 2,
  "explicacion": "JavaScript distingue entre mayúsculas y minúsculas en variables, funciones y palabras clave."
},
{
  "asignatura": "Entorno Cliente",
  "tema": "Tema 2: Sintaxis del lenguaje",
  "pregunta": "¿Qué caracteres se utilizan en JavaScript para comentar una sola línea de código?",
  "opciones": [
    "#",
    "<!-- -->",
    "/* */",
    "//"
  ],
  "correcta": 3,
  "explicacion": "// comenta una sola línea; /* ... */ se utiliza para comentarios de varias líneas."
},
{
  "asignatura": "Entorno Cliente",
  "tema": "Tema 2: Sintaxis del lenguaje",
  "pregunta": "¿Cómo se escribe un comentario multilínea en JavaScript?",
  "opciones": [
    "// comentario //",
    "** comentario **",
    "/* comentario */",
    "<!-- comentario -->"
  ],
  "correcta": 2,
  "explicacion": "Los comentarios de bloque o varias líneas se delimitan entre /* y */."
},
{
  "asignatura": "Entorno Cliente",
  "tema": "Tema 2: Sintaxis del lenguaje",
  "pregunta": "¿Qué palabra clave se recomienda actualmente para declarar una variable cuyo valor va a cambiar?",
  "opciones": [
    "static",
    "const",
    "let",
    "var"
  ],
  "correcta": 2,
  "explicacion": "let permite reasignar el valor y respeta el ámbito de bloque."
},
{
  "asignatura": "Entorno Cliente",
  "tema": "Tema 2: Sintaxis del lenguaje",
  "pregunta": "¿Qué palabra clave se utiliza para declarar una constante cuyo valor no debe reasignarse?",
  "opciones": [
    "const",
    "let",
    "var",
    "fixed"
  ],
  "correcta": 0,
  "explicacion": "const crea una referencia constante que no puede ser reasignada."
},
{
  "asignatura": "Entorno Cliente",
  "tema": "Tema 2: Sintaxis del lenguaje",
  "pregunta": "¿Por qué se evita actualmente el uso de 'var' en favor de 'let' y 'const'?",
  "opciones": [
    "Porque no permite guardar números",
    "Porque tiene ámbito de función y puede provocar fallos inesperados",
    "Porque solo funciona en Firefox",
    "Porque ya está eliminada del lenguaje"
  ],
  "correcta": 1,
  "explicacion": "var ignora el ámbito de bloque (como if o for) y puede generar comportamientos confusos."
},
{
  "asignatura": "Entorno Cliente",
  "tema": "Tema 2: Sintaxis del lenguaje",
  "pregunta": "¿Qué tipo de dato tiene una variable declarada pero sin valor asignado (let x;)?",
  "opciones": [
    "undefined",
    "empty",
    "NaN",
    "null"
  ],
  "correcta": 0,
  "explicacion": "undefined indica que la variable existe pero aún no tiene ningún valor inicial."
},
{
  "asignatura": "Entorno Cliente",
  "tema": "Tema 2: Sintaxis del lenguaje",
  "pregunta": "¿Qué representa el valor 'null' en JavaScript?",
  "opciones": [
    "Un valor intencionadamente vacío o ausencia de objeto",
    "Una variable que nunca se declaró",
    "El número cero",
    "Un error de sintaxis"
  ],
  "correcta": 0,
  "explicacion": "null se asigna explícitamente cuando queremos indicar que una variable está vacía."
},
{
  "asignatura": "Entorno Cliente",
  "tema": "Tema 2: Sintaxis del lenguaje",
  "pregunta": "¿Cuáles son los tres tipos de datos primitivos más habituales vistos en el temario?",
  "opciones": [
    "Array, Object y Class",
    "HTML, CSS y JS",
    "String, Number y Boolean",
    "Int, Float y Char"
  ],
  "correcta": 2,
  "explicacion": "String (texto), Number (enteros o decimales) y Boolean (true/false) son los primitivos principales."
},
{
  "asignatura": "Entorno Cliente",
  "tema": "Tema 2: Sintaxis del lenguaje",
  "pregunta": "¿Qué resultado obtendremos al ejecutar console.log(\"23\" + 95); en JavaScript?",
  "opciones": [
    "118",
    "NaN",
    "\"2395\"",
    "Error de tipos"
  ],
  "correcta": 2,
  "explicacion": "Al usar + con un String (\"23\"), JavaScript convierte el número a texto y los concatena: \"2395\"."
},
{
  "asignatura": "Entorno Cliente",
  "tema": "Tema 2: Sintaxis del lenguaje",
  "pregunta": "¿Qué operador aritmético devuelve el resto de una división entera?",
  "opciones": [
    "/",
    "//",
    "mod",
    "%"
  ],
  "correcta": 3,
  "explicacion": "El operador módulo (%) devuelve el resto de la división (por ejemplo, 10 % 3 es 1)."
},
{
  "asignatura": "Entorno Cliente",
  "tema": "Tema 2: Sintaxis del lenguaje",
  "pregunta": "¿Qué diferencia existe entre los operadores de comparación == y ===?",
  "opciones": [
    "== es más estricto que ===",
    "== compara solo valor, mientras que === compara valor y tipo de dato",
    "=== solo sirve para cadenas de texto",
    "No hay ninguna diferencia"
  ],
  "correcta": 1,
  "explicacion": "5 == \"5\" es true porque convierte tipos, pero 5 === \"5\" es false porque uno es Number y otro String."
},
{
  "asignatura": "Entorno Cliente",
  "tema": "Tema 2: Sintaxis del lenguaje",
  "pregunta": "¿Qué devuelve la expresión 5 === \"5\"?",
  "opciones": [
    "false",
    "undefined",
    "true",
    "5"
  ],
  "correcta": 0,
  "explicacion": "La igualdad estricta (===) devuelve false porque los tipos de dato no coinciden."
},
{
  "asignatura": "Entorno Cliente",
  "tema": "Tema 2: Sintaxis del lenguaje",
  "pregunta": "¿Qué operador lógico devuelve true únicamente cuando AMBAS condiciones son verdaderas?",
  "opciones": [
    "||",
    "&&",
    "!=",
    "!"
  ],
  "correcta": 1,
  "explicacion": "&& es el operador lógico Y (AND)."
},
{
  "asignatura": "Entorno Cliente",
  "tema": "Tema 2: Sintaxis del lenguaje",
  "pregunta": "¿Qué operador lógico devuelve true si AL MENOS UNA de las dos condiciones es verdadera?",
  "opciones": [
    "===",
    "&&",
    "!",
    "||"
  ],
  "correcta": 3,
  "explicacion": "|| es el operador lógico O (OR)."
},
{
  "asignatura": "Entorno Cliente",
  "tema": "Tema 2: Sintaxis del lenguaje",
  "pregunta": "¿Qué hace el operador lógico ! (negación) delante de un booleano?",
  "opciones": [
    "Termina un bucle",
    "Lo convierte en número",
    "Invierte su valor (true pasa a false y viceversa)",
    "Compara dos variables"
  ],
  "correcta": 2,
  "explicacion": "!true evalúa a false y !false evalúa a true."
},
{
  "asignatura": "Entorno Cliente",
  "tema": "Tema 2: Sintaxis del lenguaje",
  "pregunta": "¿Para qué sirve la estructura condicional switch?",
  "opciones": [
    "Para declarar constantes globales",
    "Para repetir un bloque de código infinitamente",
    "Para evaluar una expresión frente a múltiples casos concretos",
    "Para comentar código"
  ],
  "correcta": 2,
  "explicacion": "switch compara un valor contra distintos bloques 'case' (por ejemplo, días del 1 al 7)."
},
{
  "asignatura": "Entorno Cliente",
  "tema": "Tema 2: Sintaxis del lenguaje",
  "pregunta": "¿Qué palabra clave se utiliza dentro de cada 'case' de un switch para evitar que se sigan ejecutando los casos siguientes?",
  "opciones": [
    "end",
    "stop",
    "exit",
    "break"
  ],
  "correcta": 3,
  "explicacion": "break sale inmediatamente del bloque switch al finalizar el caso coincidente."
},
{
  "asignatura": "Entorno Cliente",
  "tema": "Tema 2: Sintaxis del lenguaje",
  "pregunta": "¿Qué bucle resulta más adecuado cuando conocemos de antemano cuántas iteraciones queremos dar?",
  "opciones": [
    "switch",
    "for",
    "if",
    "while"
  ],
  "correcta": 1,
  "explicacion": "El bucle for integra inicialización, condición e incremento en una sola cabecera."
},
{
  "asignatura": "Entorno Cliente",
  "tema": "Tema 2: Sintaxis del lenguaje",
  "pregunta": "¿Qué diferencia principal tiene el bucle do...while frente al bucle while?",
  "opciones": [
    "while siempre se ejecuta al menos una vez",
    "do...while ejecuta el bloque al menos una vez antes de comprobar la condición",
    "Son exactamente iguales en todos los casos",
    "do...while no lleva condición"
  ],
  "correcta": 1,
  "explicacion": "do...while evalúa la condición al final, garantizando mínimo una ejecución."
},
{
  "asignatura": "Entorno Cliente",
  "tema": "Tema 2: Sintaxis del lenguaje",
  "pregunta": "¿Qué muestra el siguiente código?\nlet v = 10;\nwhile (v > 0) { console.log(v--); }",
  "opciones": [
    "9 8 7 6 5 4 3 2 1",
    "10 9 8 7 6 5 4 3 2 1",
    "No muestra nada",
    "9 8 7 6 5 4 3 2 1 0"
  ],
  "correcta": 1,
  "explicacion": "v-- usa primero el valor actual (empieza en 10) y luego lo decrementa hasta llegar a 1."
},
{
  "asignatura": "Entorno Cliente",
  "tema": "Tema 2: Sintaxis del lenguaje",
  "pregunta": "¿Qué hace la sentencia 'continue' dentro de un bucle?",
  "opciones": [
    "Cierra la consola",
    "Termina completamente el bucle",
    "Reinicia la página web",
    "Salta a la siguiente iteración del bucle sin ejecutar el resto del bloque actual"
  ],
  "correcta": 3,
  "explicacion": "continue omite lo que queda de la vuelta actual y pasa a la siguiente iteración."
},
{
  "asignatura": "Entorno Cliente",
  "tema": "Tema 2: Sintaxis del lenguaje",
  "pregunta": "¿Qué función se utiliza para mostrar mensajes en la consola de las DevTools (F12) y depurar código?",
  "opciones": [
    "alert()",
    "prompt()",
    "console.log()",
    "confirm()"
  ],
  "correcta": 2,
  "explicacion": "console.log() escribe en la consola sin interrumpir la navegación del usuario."
},
{
  "asignatura": "Entorno Cliente",
  "tema": "Tema 2: Sintaxis del lenguaje",
  "pregunta": "¿Qué cuadro de diálogo del navegador permite pedir al usuario que introduzca un texto?",
  "opciones": [
    "console.log()",
    "prompt()",
    "alert()",
    "confirm()"
  ],
  "correcta": 1,
  "explicacion": "prompt() abre una ventana emergente con un campo de texto y devuelve lo que escriba el usuario."
},
{
  "asignatura": "Entorno Cliente",
  "tema": "Tema 2: Sintaxis del lenguaje",
  "pregunta": "¿Qué devuelve el método confirm() cuando el usuario pulsa Aceptar o Cancelar?",
  "opciones": [
    "El texto escrito por el usuario",
    "Siempre devuelve undefined",
    "Un número entero",
    "Un booleano: true si acepta y false si cancela"
  ],
  "correcta": 3,
  "explicacion": "confirm() muestra botones Aceptar/Cancelar y devuelve true o false respectivamente."
},
{
  "asignatura": "Entorno Cliente",
  "tema": "Tema 3: Objetos predefinidos (BOM)",
  "pregunta": "¿Qué dos elementos agrupa un objeto en JavaScript?",
  "opciones": [
    "Únicamente archivos CSS",
    "Solo etiquetas HTML",
    "Solo variables booleanas",
    "Propiedades (datos) y métodos (acciones)"
  ],
  "correcta": 3,
  "explicacion": "Los objetos encapsulan propiedades (datos) y métodos (funciones asociadas)."
},
{
  "asignatura": "Entorno Cliente",
  "tema": "Tema 3: Objetos predefinidos (BOM)",
  "pregunta": "¿Qué operador o carácter se usa habitualmente para acceder a una propiedad o método de un objeto?",
  "opciones": [
    "El guion (objeto-propiedad)",
    "El punto y coma (objeto;propiedad)",
    "La arroba (objeto@propiedad)",
    "El punto (objeto.propiedad)"
  ],
  "correcta": 3,
  "explicacion": "La notación de punto (objeto.propiedad u objeto.metodo()) es la forma estándar."
},
{
  "asignatura": "Entorno Cliente",
  "tema": "Tema 3: Objetos predefinidos (BOM)",
  "pregunta": "¿Qué palabra clave se utiliza para crear una nueva instancia a partir de una clase o constructor?",
  "opciones": [
    "new",
    "instance",
    "make",
    "create"
  ],
  "correcta": 0,
  "explicacion": "new crea el objeto en memoria e invoca al constructor (ej. new Date())."
},
{
  "asignatura": "Entorno Cliente",
  "tema": "Tema 3: Objetos predefinidos (BOM)",
  "pregunta": "Cuando accedemos a caracteres de un String o elementos por posición (índice) en JavaScript, ¿por qué número se empieza a contar?",
  "opciones": [
    "Por el 0",
    "Por el -1",
    "Depende del navegador",
    "Por el 1"
  ],
  "correcta": 0,
  "explicacion": "En JavaScript las posiciones (índices) siempre comienzan en 0."
},
{
  "asignatura": "Entorno Cliente",
  "tema": "Tema 3: Objetos predefinidos (BOM)",
  "pregunta": "En el objeto String, ¿qué propiedad nos sirve para obtener la longitud de una cadena de texto?",
  "opciones": [
    "chars",
    "length",
    "count",
    "size"
  ],
  "correcta": 1,
  "explicacion": "cadena.length devuelve el número total de caracteres de la cadena."
},
{
  "asignatura": "Entorno Cliente",
  "tema": "Tema 3: Objetos predefinidos (BOM)",
  "pregunta": "¿Qué devuelve el método toUpperCase() aplicado a un objeto String?",
  "opciones": [
    "La cadena convertida completamente a mayúsculas",
    "El primer carácter de la cadena",
    "La cadena en minúsculas",
    "La longitud de la cadena"
  ],
  "correcta": 0,
  "explicacion": "toUpperCase() devuelve una nueva cadena en mayúsculas (y toLowerCase() en minúsculas)."
},
{
  "asignatura": "Entorno Cliente",
  "tema": "Tema 3: Objetos predefinidos (BOM)",
  "pregunta": "¿Qué devolverá la expresión Math.abs('-1') en JavaScript?",
  "opciones": [
    "1",
    "-1",
    "NaN",
    "undefined"
  ],
  "correcta": 0,
  "explicacion": "Math.abs() devuelve el valor absoluto numérico (convierte '-1' a -1 y retorna 1)."
},
{
  "asignatura": "Entorno Cliente",
  "tema": "Tema 3: Objetos predefinidos (BOM)",
  "pregunta": "¿Qué método del objeto Math devuelve un número pseudoaleatorio entre 0 (incluido) y 1 (excluido)?",
  "opciones": [
    "Math.round()",
    "Math.floor()",
    "Math.max()",
    "Math.random()"
  ],
  "correcta": 3,
  "explicacion": "Math.random() genera un decimal aleatorio en el rango [0, 1)."
},
{
  "asignatura": "Entorno Cliente",
  "tema": "Tema 3: Objetos predefinidos (BOM)",
  "pregunta": "¿Qué objeto nativo de JavaScript se utiliza para trabajar con fechas y horas?",
  "opciones": [
    "Calendar",
    "Clock",
    "Time",
    "Date"
  ],
  "correcta": 3,
  "explicacion": "El objeto Date (new Date()) permite obtener y manipular fechas y horas."
},
{
  "asignatura": "Entorno Cliente",
  "tema": "Tema 3: Objetos predefinidos (BOM)",
  "pregunta": "¿Cuál es el objeto principal y contenedor raíz del BOM (Browser Object Model)?",
  "opciones": [
    "navigator",
    "window",
    "history",
    "screen"
  ],
  "correcta": 1,
  "explicacion": "window representa la ventana del navegador y contiene subobjetos como document, location e history."
},
{
  "asignatura": "Entorno Cliente",
  "tema": "Tema 3: Objetos predefinidos (BOM)",
  "pregunta": "¿Qué propiedad del objeto window indica si una ventana ha sido cerrada?",
  "opciones": [
    "isClosed",
    "open",
    "status",
    "closed"
  ],
  "correcta": 3,
  "explicacion": "window.closed devuelve un booleano indicando si la ventana está cerrada."
},
{
  "asignatura": "Entorno Cliente",
  "tema": "Tema 3: Objetos predefinidos (BOM)",
  "pregunta": "¿Qué propiedades de window devuelven el ancho y alto útil del área de contenido de la ventana?",
  "opciones": [
    "boxWidth y boxHeight",
    "pageWidth y pageHeight",
    "innerWidth e innerHeight",
    "screenWidth y screenHeight"
  ],
  "correcta": 2,
  "explicacion": "innerWidth e innerHeight miden el viewport interior de la ventana del navegador."
},
{
  "asignatura": "Entorno Cliente",
  "tema": "Tema 3: Objetos predefinidos (BOM)",
  "pregunta": "¿Qué método de window abre una nueva ventana o pestaña emergente?",
  "opciones": [
    "window.new()",
    "window.start()",
    "window.open()",
    "window.create()"
  ],
  "correcta": 2,
  "explicacion": "window.open(url, nombre, caracteristicas) abre una nueva ventana."
},
{
  "asignatura": "Entorno Cliente",
  "tema": "Tema 3: Objetos predefinidos (BOM)",
  "pregunta": "¿Qué método de window abre el cuadro de diálogo de impresión del navegador?",
  "opciones": [
    "window.print()",
    "window.pdf()",
    "window.export()",
    "window.paper()"
  ],
  "correcta": 0,
  "explicacion": "window.print() invoca la impresión de la página actual."
},
{
  "asignatura": "Entorno Cliente",
  "tema": "Tema 3: Objetos predefinidos (BOM)",
  "pregunta": "¿Qué subobjeto de window contiene la información de la URL actual de la página?",
  "opciones": [
    "cookie",
    "location",
    "navigator",
    "screen"
  ],
  "correcta": 1,
  "explicacion": "window.location (o simplemente location) gestiona la URL y permite redirecciones."
},
{
  "asignatura": "Entorno Cliente",
  "tema": "Tema 3: Objetos predefinidos (BOM)",
  "pregunta": "¿Qué representa el objeto predefinido 'screen'?",
  "opciones": [
    "Las pestañas abiertas",
    "El código HTML de la web",
    "La pantalla física del dispositivo del usuario",
    "El servidor web"
  ],
  "correcta": 2,
  "explicacion": "screen ofrece información sobre resolución, área disponible y profundidad de color."
},
{
  "asignatura": "Entorno Cliente",
  "tema": "Tema 3: Objetos predefinidos (BOM)",
  "pregunta": "¿Qué característica fundamental tiene el objeto 'screen' en JavaScript?",
  "opciones": [
    "Permite cambiar la resolución del monitor",
    "Borra el historial al cerrarse",
    "Es de solo lectura: no se pueden modificar sus valores",
    "Solo existe en dispositivos móviles"
  ],
  "correcta": 2,
  "explicacion": "Sus propiedades (width, height, availWidth, colorDepth) son únicamente de lectura."
},
{
  "asignatura": "Entorno Cliente",
  "tema": "Tema 3: Objetos predefinidos (BOM)",
  "pregunta": "¿Qué NO permite hacer el objeto 'history' por motivos de privacidad y seguridad?",
  "opciones": [
    "Desplazarse un número de pasos con go()",
    "Retroceder a la página anterior con back()",
    "Avanzar a la página siguiente con forward()",
    "Leer los nombres exactos de las URLs visitadas por el usuario"
  ],
  "correcta": 3,
  "explicacion": "Por privacidad, history permite navegar pero nunca expone las direcciones URL visitadas."
},
{
  "asignatura": "Entorno Cliente",
  "tema": "Tema 3: Objetos predefinidos (BOM)",
  "pregunta": "¿Qué método de 'history' permite desplazarse hacia atrás o adelante según un índice numérico (ej. -2)?",
  "opciones": [
    "history.go()",
    "history.step()",
    "history.move()",
    "history.jump()"
  ],
  "correcta": 0,
  "explicacion": "history.go(-1) equivale a back() y history.go(1) equivale a forward()."
},
{
  "asignatura": "Entorno Cliente",
  "tema": "Tema 3: Objetos predefinidos (BOM)",
  "pregunta": "¿Qué método especial dentro de una clase permite crear e inicializar un objeto al instanciarlo?",
  "opciones": [
    "init",
    "constructor",
    "start",
    "extends"
  ],
  "correcta": 1,
  "explicacion": "El método constructor se ejecuta automáticamente al crear una instancia con 'new'."
},
{
  "asignatura": "Entorno Cliente",
  "tema": "Tema 3: Objetos predefinidos (BOM)",
  "pregunta": "En clases de JavaScript, ¿para qué sirve la palabra clave 'extends'?",
  "opciones": [
    "Para cerrar una ventana",
    "Para llamar directamente a una función del objeto padre",
    "Para crear una cookie",
    "Para declarar que una clase hereda de una clase padre"
  ],
  "correcta": 3,
  "explicacion": "extends define la herencia entre clases; para llamar a métodos/constructor del padre se usa super()."
},
{
  "asignatura": "Entorno Cliente",
  "tema": "Tema 3: Objetos predefinidos (BOM)",
  "pregunta": "¿Qué palabra clave se utiliza dentro de una subclase para llamar al constructor o a un método de la clase padre?",
  "opciones": [
    "extends",
    "base",
    "super",
    "parent"
  ],
  "correcta": 2,
  "explicacion": "super() invoca al constructor del padre y super.metodo() a un método heredado."
},
{
  "asignatura": "Entorno Cliente",
  "tema": "Tema 3: Objetos predefinidos (BOM)",
  "pregunta": "¿Qué objeto o etiqueta permite incrustar un documento HTML independiente dentro de otro (marco)?",
  "opciones": [
    "span",
    "header",
    "iframe / frame",
    "div"
  ],
  "correcta": 2,
  "explicacion": "Los marcos (frame / iframe) permiten mostrar una página dentro de otra."
},
{
  "asignatura": "Entorno Cliente",
  "tema": "Tema 3: Objetos predefinidos (BOM)",
  "pregunta": "¿Qué son las cookies en el contexto del navegador web?",
  "opciones": [
    "Scripts de servidor en PHP",
    "Pequeños archivos de texto guardados en el navegador para recordar información entre visitas",
    "Tablas de la base de datos MySQL",
    "Imágenes temporales en caché"
  ],
  "correcta": 1,
  "explicacion": "Las cookies almacenan pequeños pares clave-valor en el cliente (idioma, sesión, carrito)."
},
{
  "asignatura": "Entorno Cliente",
  "tema": "Tema 3: Objetos predefinidos (BOM)",
  "pregunta": "¿Mediante qué propiedad del DOM se leen y escriben las cookies desde JavaScript?",
  "opciones": [
    "history.cookie",
    "document.cookie",
    "window.cookies",
    "screen.cookie"
  ],
  "correcta": 1,
  "explicacion": "document.cookie permite consultar y asignar cookies del sitio actual."
},
{
  "asignatura": "Entorno Cliente",
  "tema": "Tema 4: Arrays, funciones y objetos",
  "pregunta": "¿Cuál de las siguientes opciones NO es una función predefinida por JavaScript?",
  "opciones": [
    "parseFloat()",
    "isNaN()",
    "parseInt()",
    "parseString()"
  ],
  "correcta": 3,
  "explicacion": "parseString() no existe en JavaScript; para convertir a texto se usa String() o toString()."
},
{
  "asignatura": "Entorno Cliente",
  "tema": "Tema 4: Arrays, funciones y objetos",
  "pregunta": "¿Qué devuelve la función predefinida isNaN(x)?",
  "opciones": [
    "true si el valor x es un número entero",
    "Convierte x a cadena de texto",
    "Siempre devuelve 0",
    "true si el valor x NO es un número"
  ],
  "correcta": 3,
  "explicacion": "isNaN significa 'is Not a Number': devuelve true cuando el valor no es numérico."
},
{
  "asignatura": "Entorno Cliente",
  "tema": "Tema 4: Arrays, funciones y objetos",
  "pregunta": "¿Qué hace la función predefinida parseInt(\"42px\")?",
  "opciones": [
    "Devuelve NaN siempre",
    "Devuelve \"42\"",
    "Genera un error de sintaxis",
    "Devuelve el número entero 42"
  ],
  "correcta": 3,
  "explicacion": "parseInt analiza la cadena desde el principio y extrae el entero inicial (42)."
},
{
  "asignatura": "Entorno Cliente",
  "tema": "Tema 4: Arrays, funciones y objetos",
  "pregunta": "¿Para qué sirve la función predefinida parseFloat()?",
  "opciones": [
    "Para convertir una cadena de texto en un número decimal (coma flotante)",
    "Para convertir un array en objeto",
    "Para redondear un número hacia abajo",
    "Para ordenar números"
  ],
  "correcta": 0,
  "explicacion": "parseFloat() interpreta decimales a partir de una cadena (ej. parseFloat(\"3.14\") -> 3.14)."
},
{
  "asignatura": "Entorno Cliente",
  "tema": "Tema 4: Arrays, funciones y objetos",
  "pregunta": "¿Cuál de las siguientes formas es válida para crear un array en JavaScript?",
  "opciones": [
    "Únicamente const a = {}",
    "Tanto const a = [] como const a = new Array()",
    "const a = array()",
    "Únicamente const a = new Array()"
  ],
  "correcta": 1,
  "explicacion": "Se pueden crear arrays con notación literal [] o mediante el constructor new Array()."
},
{
  "asignatura": "Entorno Cliente",
  "tema": "Tema 4: Arrays, funciones y objetos",
  "pregunta": "¿Qué propiedad indica cuántos elementos contiene un array?",
  "opciones": [
    "count",
    "length",
    "total",
    "size"
  ],
  "correcta": 1,
  "explicacion": "array.length devuelve el número de elementos almacenados."
},
{
  "asignatura": "Entorno Cliente",
  "tema": "Tema 4: Arrays, funciones y objetos",
  "pregunta": "¿Qué método elimina el ÚLTIMO elemento de un array y lo devuelve?",
  "opciones": [
    "pop()",
    "shift()",
    "push()",
    "unshift()"
  ],
  "correcta": 0,
  "explicacion": "pop() extrae y retorna el último elemento del array."
},
{
  "asignatura": "Entorno Cliente",
  "tema": "Tema 4: Arrays, funciones y objetos",
  "pregunta": "¿Qué método añade uno o más elementos al FINAL de un array?",
  "opciones": [
    "push()",
    "slice()",
    "pop()",
    "shift()"
  ],
  "correcta": 0,
  "explicacion": "push() inserta elementos al final y devuelve la nueva longitud del array."
},
{
  "asignatura": "Entorno Cliente",
  "tema": "Tema 4: Arrays, funciones y objetos",
  "pregunta": "¿Qué método elimina el PRIMER elemento de un array y lo devuelve?",
  "opciones": [
    "unshift()",
    "push()",
    "shift()",
    "pop()"
  ],
  "correcta": 2,
  "explicacion": "shift() extrae el elemento en la posición 0 y desplaza el resto."
},
{
  "asignatura": "Entorno Cliente",
  "tema": "Tema 4: Arrays, funciones y objetos",
  "pregunta": "¿Qué método añade uno o más elementos al PRINCIPIO de un array?",
  "opciones": [
    "concat()",
    "push()",
    "unshift()",
    "shift()"
  ],
  "correcta": 2,
  "explicacion": "unshift() inserta elementos al inicio del array."
},
{
  "asignatura": "Entorno Cliente",
  "tema": "Tema 4: Arrays, funciones y objetos",
  "pregunta": "¿Qué método une todos los elementos de un array en una sola cadena de texto usando un separador?",
  "opciones": [
    "split()",
    "push()",
    "join()",
    "slice()"
  ],
  "correcta": 2,
  "explicacion": "join(', ') convierte un array en String separando los elementos con el texto indicado."
},
{
  "asignatura": "Entorno Cliente",
  "tema": "Tema 4: Arrays, funciones y objetos",
  "pregunta": "¿Qué diferencia principal hay entre slice() y splice() en un array?",
  "opciones": [
    "splice() nunca modifica el array original",
    "slice() devuelve una copia sin modificar el original; splice() modifica el array original",
    "slice() solo funciona con números",
    "No hay diferencia"
  ],
  "correcta": 1,
  "explicacion": "slice() es inmutable (extrae una porción); splice() inserta, reemplaza o elimina en el propio array."
},
{
  "asignatura": "Entorno Cliente",
  "tema": "Tema 4: Arrays, funciones y objetos",
  "pregunta": "¿Qué método invierte el orden de los elementos de un array in situ?",
  "opciones": [
    "invert()",
    "back()",
    "flip()",
    "reverse()"
  ],
  "correcta": 3,
  "explicacion": "reverse() da la vuelta al orden del array modificándolo directamente."
},
{
  "asignatura": "Entorno Cliente",
  "tema": "Tema 4: Arrays, funciones y objetos",
  "pregunta": "¿Qué método devuelve la primera posición (índice) donde se encuentra un elemento en un array, o -1 si no existe?",
  "opciones": [
    "locate()",
    "searchAt()",
    "indexOf()",
    "findPos()"
  ],
  "correcta": 2,
  "explicacion": "indexOf(valor) retorna el índice de la primera coincidencia o -1 si no está."
},
{
  "asignatura": "Entorno Cliente",
  "tema": "Tema 4: Arrays, funciones y objetos",
  "pregunta": "¿Qué método recorre un array y devuelve un NUEVO array con los elementos que cumplan una condición?",
  "opciones": [
    "push()",
    "filter()",
    "pop()",
    "forEach()"
  ],
  "correcta": 1,
  "explicacion": "filter() selecciona únicamente los elementos para los que el callback devuelve true."
},
{
  "asignatura": "Entorno Cliente",
  "tema": "Tema 4: Arrays, funciones y objetos",
  "pregunta": "¿Qué método transforma cada elemento de un array y devuelve un nuevo array de la misma longitud?",
  "opciones": [
    "includes()",
    "map()",
    "shift()",
    "pop()"
  ],
  "correcta": 1,
  "explicacion": "map() aplica una función a cada elemento y construye un nuevo array con los resultados."
},
{
  "asignatura": "Entorno Cliente",
  "tema": "Tema 4: Arrays, funciones y objetos",
  "pregunta": "¿Cómo se define una función tradicional con nombre en JavaScript?",
  "opciones": [
    "void miFuncion(a, b) { ... }",
    "func miFuncion(a, b) => ...",
    "def miFuncion(a, b): ...",
    "function miFuncion(a, b) { ... }"
  ],
  "correcta": 3,
  "explicacion": "Las funciones declaradas usan la palabra clave function seguida del nombre y parámetros."
},
{
  "asignatura": "Entorno Cliente",
  "tema": "Tema 4: Arrays, funciones y objetos",
  "pregunta": "¿Qué sentencia se utiliza dentro de una función para devolver un resultado al punto donde fue llamada?",
  "opciones": [
    "yield_end",
    "output",
    "return",
    "send"
  ],
  "correcta": 2,
  "explicacion": "return finaliza la ejecución de la función y entrega el valor indicado."
},
{
  "asignatura": "Entorno Cliente",
  "tema": "Tema 4: Arrays, funciones y objetos",
  "pregunta": "¿Qué devuelve una función en JavaScript si termina sin ejecutar ninguna sentencia 'return'?",
  "opciones": [
    "undefined",
    "0",
    "false",
    "null"
  ],
  "correcta": 0,
  "explicacion": "Toda función sin return explícito devuelve undefined por defecto."
},
{
  "asignatura": "Entorno Cliente",
  "tema": "Tema 4: Arrays, funciones y objetos",
  "pregunta": "¿Qué sintaxis corresponde a una función flecha (arrow function) en JavaScript moderno?",
  "opciones": [
    "const sumar = (a, b) => a + b;",
    "const sumar => (a, b) { a + b }",
    "arrow sumar(a, b) { a + b }",
    "const sumar = (a, b) -> a + b;"
  ],
  "correcta": 0,
  "explicacion": "Las funciones flecha utilizan => entre los parámetros y el cuerpo."
},
{
  "asignatura": "Entorno Cliente",
  "tema": "Tema 4: Arrays, funciones y objetos",
  "pregunta": "Al crear objetos definidos por el usuario con una función constructora, ¿a qué hace referencia la palabra clave 'this'?",
  "opciones": [
    "Siempre al primer elemento de un array",
    "A la instancia concreta del objeto que se está creando o usando",
    "Al archivo HTML actual",
    "Al servidor web"
  ],
  "correcta": 1,
  "explicacion": "this enlaza propiedades y métodos a la instancia actual del objeto."
},
{
  "asignatura": "Entorno Cliente",
  "tema": "Tema 4: Arrays, funciones y objetos",
  "pregunta": "¿Cómo se define un objeto literal simple en JavaScript con propiedades clave-valor?",
  "opciones": [
    "const coche = ( marca = 'Dacia' );",
    "object coche { marca: 'Dacia' }",
    "const coche = [ marca: 'Dacia', modelo: 'Sandero' ];",
    "const coche = { marca: 'Dacia', modelo: 'Sandero' };"
  ],
  "correcta": 3,
  "explicacion": "Los objetos literales se escriben entre llaves {} con pares clave: valor."
},
{
  "asignatura": "Entorno Cliente",
  "tema": "Tema 4: Arrays, funciones y objetos",
  "pregunta": "¿Qué permite almacenar un 'array de objetos' en JavaScript?",
  "opciones": [
    "Únicamente números enteros",
    "Solo etiquetas HTML sin propiedades",
    "Solo un objeto máximo",
    "Múltiples instancias de objetos agrupadas en una misma lista ordenable y recorrible"
  ],
  "correcta": 3,
  "explicacion": "Combinar arrays con objetos permite gestionar colecciones completas (productos, alumnos, coches, etc.)."
},
{
  "asignatura": "Entorno Cliente",
  "tema": "Tema 4: Arrays, funciones y objetos",
  "pregunta": "¿Es posible añadir una nueva propiedad a un objeto definido por el usuario en tiempo de ejecución?",
  "opciones": [
    "Únicamente usando PHP",
    "No, los objetos en JS son siempre inmutables",
    "Sí, por ejemplo haciendo objeto.nuevaProp = valor;",
    "Solo si se recompila el archivo"
  ],
  "correcta": 2,
  "explicacion": "JavaScript ofrece gran flexibilidad para expandir propiedades y métodos dinámicamente."
},
{
  "asignatura": "Entorno Cliente",
  "tema": "Tema 4: Arrays, funciones y objetos",
  "pregunta": "¿Qué operador permite eliminar una propiedad concreta de un objeto en JavaScript?",
  "opciones": [
    "unset objeto.propiedad",
    "remove objeto.propiedad",
    "clear objeto.propiedad",
    "delete objeto.propiedad"
  ],
  "correcta": 3,
  "explicacion": "El operador delete elimina la propiedad indicada del objeto."
},
{
  "asignatura": "Entorno Cliente",
  "tema": "Tema 5: Eventos, formularios y RegExp",
  "pregunta": "Al hacer clic con el ratón sobre un elemento, ¿qué evento se produce ANTES?",
  "opciones": [
    "ondblclick",
    "onmouseup",
    "onmousedown",
    "onclick"
  ],
  "correcta": 2,
  "explicacion": "El orden real al hacer clic es: primero onmousedown (pulsar), luego onmouseup (soltar) y por último onclick."
},
{
  "asignatura": "Entorno Cliente",
  "tema": "Tema 5: Eventos, formularios y RegExp",
  "pregunta": "¿Qué método del objeto evento permite cancelar el comportamiento por defecto (como el envío de un formulario o seguir un enlace)?",
  "opciones": [
    "stopPropagation()",
    "preventDefault()",
    "returnFalse()",
    "cancelAction()"
  ],
  "correcta": 1,
  "explicacion": "event.preventDefault() impide que el navegador ejecute la acción predeterminada del elemento."
},
{
  "asignatura": "Entorno Cliente",
  "tema": "Tema 5: Eventos, formularios y RegExp",
  "pregunta": "¿Qué método detiene la propagación (burbujeo) de un evento hacia los elementos padre en el árbol DOM?",
  "opciones": [
    "preventDefault()",
    "stopPropagation()",
    "clearEvent()",
    "stopBubbleNow()"
  ],
  "correcta": 1,
  "explicacion": "event.stopPropagation() evita que el evento siga subiendo por los contenedores padres."
},
{
  "asignatura": "Entorno Cliente",
  "tema": "Tema 5: Eventos, formularios y RegExp",
  "pregunta": "¿Qué evento se dispara cuando un campo de formulario recibe el foco (el usuario entra a escribir en él)?",
  "opciones": [
    "submit (onsubmit)",
    "focus (onfocus)",
    "reset (onreset)",
    "blur (onblur)"
  ],
  "correcta": 1,
  "explicacion": "focus salta al seleccionar el campo y blur salta cuando el campo pierde el foco."
},
{
  "asignatura": "Entorno Cliente",
  "tema": "Tema 5: Eventos, formularios y RegExp",
  "pregunta": "¿Qué evento se dispara cuando un campo de texto pierde el foco?",
  "opciones": [
    "focus (onfocus)",
    "load (onload)",
    "keydown (onkeydown)",
    "blur (onblur)"
  ],
  "correcta": 3,
  "explicacion": "blur es muy útil para validar un campo justo cuando el usuario termina de escribir y sale de él."
},
{
  "asignatura": "Entorno Cliente",
  "tema": "Tema 5: Eventos, formularios y RegExp",
  "pregunta": "¿Qué evento se dispara cuando el usuario pulsa una tecla del teclado?",
  "opciones": [
    "submit",
    "keydown",
    "mouseover",
    "resize"
  ],
  "correcta": 1,
  "explicacion": "keydown salta al presionar la tecla y keyup al soltarla."
},
{
  "asignatura": "Entorno Cliente",
  "tema": "Tema 5: Eventos, formularios y RegExp",
  "pregunta": "¿Qué evento se produce cuando el puntero del ratón entra sobre un elemento?",
  "opciones": [
    "change",
    "mouseout / mouseleave",
    "mouseover / mouseenter",
    "blur"
  ],
  "correcta": 2,
  "explicacion": "mouseover y mouseenter detectan la entrada del cursor sobre un elemento."
},
{
  "asignatura": "Entorno Cliente",
  "tema": "Tema 5: Eventos, formularios y RegExp",
  "pregunta": "¿Qué evento se dispara en un formulario justo antes de enviarlo al servidor?",
  "opciones": [
    "load (onload)",
    "submit (onsubmit)",
    "click (onclick)",
    "focus (onfocus)"
  ],
  "correcta": 1,
  "explicacion": "El evento submit permite interceptar el envío del formulario para validarlo en cliente."
},
{
  "asignatura": "Entorno Cliente",
  "tema": "Tema 5: Eventos, formularios y RegExp",
  "pregunta": "¿Qué evento se dispara en un <select> o <input> cuando su valor cambia y se confirma?",
  "opciones": [
    "dblclick",
    "mouseover",
    "unload",
    "change (onchange)"
  ],
  "correcta": 3,
  "explicacion": "change avisa cuando el valor seleccionado o introducido ha cambiado."
},
{
  "asignatura": "Entorno Cliente",
  "tema": "Tema 5: Eventos, formularios y RegExp",
  "pregunta": "En los formularios HTML, ¿en qué propiedad o atributo indicaremos la ruta (URL) a la cual se enviará la petición?",
  "opciones": [
    "method",
    "name",
    "action",
    "target"
  ],
  "correcta": 2,
  "explicacion": "El atributo action indica la dirección del servidor o script que recibirá y procesará los datos."
},
{
  "asignatura": "Entorno Cliente",
  "tema": "Tema 5: Eventos, formularios y RegExp",
  "pregunta": "¿Cuál de los siguientes métodos HTTP permite enviar los datos de un formulario de forma 'oculta' (sin mostrarlos en la URL)?",
  "opciones": [
    "HEAD",
    "GET",
    "POST",
    "URL"
  ],
  "correcta": 2,
  "explicacion": "POST envía los datos en el cuerpo de la petición HTTP, mientras que GET los adjunta visibles en la URL."
},
{
  "asignatura": "Entorno Cliente",
  "tema": "Tema 5: Eventos, formularios y RegExp",
  "pregunta": "¿Qué propiedad de un elemento <input type=\"checkbox\"> se comprueba en JavaScript para saber si está marcado?",
  "opciones": [
    ".checked",
    ".active",
    ".marked",
    ".selected"
  ],
  "correcta": 0,
  "explicacion": "Para validar un checkbox (ej. términos legales) se consulta elemento.checked (devuelve true o false)."
},
{
  "asignatura": "Entorno Cliente",
  "tema": "Tema 5: Eventos, formularios y RegExp",
  "pregunta": "¿Qué propiedad permite leer o modificar el texto escrito dentro de un campo <input type=\"text\">?",
  "opciones": [
    ".innerText",
    ".value",
    ".checked",
    ".placeholder"
  ],
  "correcta": 1,
  "explicacion": "Los controles de formulario guardan el dato introducido por el usuario en la propiedad .value."
},
{
  "asignatura": "Entorno Cliente",
  "tema": "Tema 5: Eventos, formularios y RegExp",
  "pregunta": "Cuando falla la validación de un formulario en el navegador, ¿qué acción es buena práctica de feedback al usuario?",
  "opciones": [
    "Enviar el formulario igualmente al servidor",
    "Cerrar la pestaña del navegador",
    "Borrar todos los campos sin avisar",
    "Interrumpir el envío, mostrar el error específico y enfocar el campo con .focus()"
  ],
  "correcta": 3,
  "explicacion": "Se detiene la petición, se informa claramente del fallo y se lleva el foco al campo a corregir."
},
{
  "asignatura": "Entorno Cliente",
  "tema": "Tema 5: Eventos, formularios y RegExp",
  "pregunta": "¿Qué son los eventos de mutación o eventos DOM (como DOMNodeInserted o DOMSubtreeModified)?",
  "opciones": [
    "Eventos del servidor MySQL",
    "Eventos para cerrar cookies",
    "Eventos que solo ocurren al pulsar teclas",
    "Eventos que se originan cuando existe algún cambio en la estructura DOM de la página"
  ],
  "correcta": 3,
  "explicacion": "Se disparan al añadir, eliminar o modificar nodos dentro de la estructura del árbol DOM."
},
{
  "asignatura": "Entorno Cliente",
  "tema": "Tema 5: Eventos, formularios y RegExp",
  "pregunta": "¿Qué evento de mutación DOM se produce cuando añadimos un nodo hijo a un nodo padre?",
  "opciones": [
    "DOMNodeRemoved",
    "DOMFocusOut",
    "DOMNodeInserted",
    "DOMLoaded"
  ],
  "correcta": 2,
  "explicacion": "DOMNodeInserted salta al insertar un nodo hijo; DOMNodeRemoved al eliminarlo."
},
{
  "asignatura": "Entorno Cliente",
  "tema": "Tema 5: Eventos, formularios y RegExp",
  "pregunta": "¿Qué son las expresiones regulares (RegExp) en JavaScript?",
  "opciones": [
    "Reglas CSS para dispositivos móviles",
    "Patrones de búsqueda utilizados para hacer coincidir combinaciones de caracteres en cadenas de texto",
    "Funciones matemáticas para sumar arrays",
    "Etiquetas de HTML5 para formularios"
  ],
  "correcta": 1,
  "explicacion": "Permiten validar formatos complejos como teléfonos, correos electrónicos, códigos postales o DNI."
},
{
  "asignatura": "Entorno Cliente",
  "tema": "Tema 5: Eventos, formularios y RegExp",
  "pregunta": "¿Qué método de un objeto RegExp devuelve true si una cadena coincide con el patrón y false si no?",
  "opciones": [
    "regex.check(cadena)",
    "regex.isOk(cadena)",
    "regex.test(cadena)",
    "regex.validate(cadena)"
  ],
  "correcta": 2,
  "explicacion": "El método test() evalúa si existe coincidencia y retorna un booleano."
},
{
  "asignatura": "Entorno Cliente",
  "tema": "Tema 5: Eventos, formularios y RegExp",
  "pregunta": "En una expresión regular, ¿qué indica el metacaracter ^ al principio del patrón?",
  "opciones": [
    "Un espacio en blanco",
    "Cualquier dígito numérico",
    "El final de la cadena de texto",
    "El inicio de la cadena de texto"
  ],
  "correcta": 3,
  "explicacion": "^ marca el principio de la cadena y $ marca el final."
},
{
  "asignatura": "Entorno Cliente",
  "tema": "Tema 5: Eventos, formularios y RegExp",
  "pregunta": "En una expresión regular, ¿qué representa el metacaracter $ al final del patrón?",
  "opciones": [
    "Un carácter opcional",
    "Un número decimal",
    "El final de la cadena de texto",
    "Una variable de PHP"
  ],
  "correcta": 2,
  "explicacion": "$ exige que la coincidencia termine exactamente ahí."
},
{
  "asignatura": "Entorno Cliente",
  "tema": "Tema 5: Eventos, formularios y RegExp",
  "pregunta": "En una expresión regular, ¿qué coincide con \\d (o [0-9])?",
  "opciones": [
    "Solo la letra d minúscula",
    "Cualquier dígito numérico del 0 al 9",
    "Un salto de línea",
    "Cualquier letra mayúscula"
  ],
  "correcta": 1,
  "explicacion": "\\d representa cualquier carácter numérico (dígito)."
},
{
  "asignatura": "Entorno Cliente",
  "tema": "Tema 5: Eventos, formularios y RegExp",
  "pregunta": "En una expresión regular, ¿qué significa el cuantificador {5} en /^\\d{5}$/ (como un código postal en España)?",
  "opciones": [
    "Exactamente 5 dígitos seguidos",
    "5 espacios en blanco",
    "El número 5 literal",
    "Al menos 1 dígito y máximo 5"
  ],
  "correcta": 0,
  "explicacion": "{n} exige exactamente n repeticiones del elemento anterior."
},
{
  "asignatura": "Entorno Cliente",
  "tema": "Tema 5: Eventos, formularios y RegExp",
  "pregunta": "En una expresión regular, ¿qué indica la bandera (flag) 'i' al final, como en /hola/i?",
  "opciones": [
    "Solo buscar números enteros",
    "Insensible a mayúsculas y minúsculas (case-insensitive)",
    "Detener la búsqueda al primer carácter",
    "Invertir el patrón"
  ],
  "correcta": 1,
  "explicacion": "La flag 'i' hace que coincida tanto 'hola' como 'HOLA' o 'Hola'."
},
{
  "asignatura": "Entorno Cliente",
  "tema": "Tema 5: Eventos, formularios y RegExp",
  "pregunta": "En una expresión regular, ¿qué indica la bandera (flag) 'g'?",
  "opciones": [
    "Solo letras griegas",
    "Solo caracteres en mayúscula",
    "Búsqueda global (encuentra todas las coincidencias, no solo la primera)",
    "Modo gráfico"
  ],
  "correcta": 2,
  "explicacion": "La flag 'g' (global) busca todas las apariciones del patrón en el texto."
},
{
  "asignatura": "Entorno Cliente",
  "tema": "Tema 5: Eventos, formularios y RegExp",
  "pregunta": "¿Por qué es importante validar también en el servidor aunque ya validemos el formulario en JavaScript?",
  "opciones": [
    "Porque los navegadores no soportan expresiones regulares",
    "Porque JavaScript no puede leer el valor de los inputs",
    "Porque el usuario podría desactivar o manipular el código cliente en su navegador",
    "Porque el servidor no entiende HTTP POST"
  ],
  "correcta": 2,
  "explicacion": "La validación en cliente mejora la experiencia de usuario, pero la seguridad real siempre se refuerza en servidor."
},
{
  "asignatura": "Entorno Cliente",
  "tema": "Tema 6: Modelo de objetos del documento (DOM)",
  "pregunta": "¿Qué significan las siglas DOM en desarrollo web?",
  "opciones": [
    "Dynamic Online Module",
    "Direct Object Method",
    "Document Object Model (Modelo de Objetos del Documento)",
    "Data Output Manager"
  ],
  "correcta": 2,
  "explicacion": "El DOM representa el documento HTML/XML como un árbol de nodos manipulable desde JavaScript."
},
{
  "asignatura": "Entorno Cliente",
  "tema": "Tema 6: Modelo de objetos del documento (DOM)",
  "pregunta": "En el árbol del DOM, ¿de qué nodo derivan el resto de los nodos del documento?",
  "opciones": [
    "Div",
    "Document",
    "Body",
    "Head"
  ],
  "correcta": 1,
  "explicacion": "Document es el nodo raíz del que cuelgan todos los demás nodos del árbol DOM."
},
{
  "asignatura": "Entorno Cliente",
  "tema": "Tema 6: Modelo de objetos del documento (DOM)",
  "pregunta": "Según la especificación del DOM vista en el temario, ¿cuántos tipos de nodos existen en total y cuántos se emplean habitualmente?",
  "opciones": [
    "Solo existe el nodo Element",
    "Existen 50 tipos y todos son obligatorios",
    "Se definen 12 tipos, aunque generalmente se emplean 5",
    "Solo existen 2 tipos en total"
  ],
  "correcta": 2,
  "explicacion": "La especificación define 12 tipos de nodos, pero en la práctica habitual se trabajan 5 (Document, Element, Attr, Text, Comment)."
},
{
  "asignatura": "Entorno Cliente",
  "tema": "Tema 6: Modelo de objetos del documento (DOM)",
  "pregunta": "¿Qué método selecciona un único elemento del DOM a partir de su identificador único (id)?",
  "opciones": [
    "document.getElementById()",
    "document.getElementsByClassName()",
    "document.getElementsByTagName()",
    "document.findById()"
  ],
  "correcta": 0,
  "explicacion": "getElementById('miId') devuelve directamente el nodo cuyo id coincida (o null si no existe)."
},
{
  "asignatura": "Entorno Cliente",
  "tema": "Tema 6: Modelo de objetos del documento (DOM)",
  "pregunta": "¿Qué devuelve el método document.getElementsByTagName('p')?",
  "opciones": [
    "Un booleano",
    "Un número entero con el tamaño del texto",
    "Únicamente el primer párrafo",
    "Una colección (HTMLCollection) con todos los elementos <p> del documento"
  ],
  "correcta": 3,
  "explicacion": "Devuelve una colección de todos los nodos que coincidan con el nombre de etiqueta indicado."
},
{
  "asignatura": "Entorno Cliente",
  "tema": "Tema 6: Modelo de objetos del documento (DOM)",
  "pregunta": "¿Qué método selecciona el PRIMER elemento del DOM que coincida con un selector CSS (ej. '.tarjeta p')?",
  "opciones": [
    "document.querySelector()",
    "document.querySelectorAll()",
    "document.getElementById()",
    "document.selectFirst()"
  ],
  "correcta": 0,
  "explicacion": "querySelector() devuelve el primer nodo que cumple el selector CSS; querySelectorAll() devuelve todos."
},
{
  "asignatura": "Entorno Cliente",
  "tema": "Tema 6: Modelo de objetos del documento (DOM)",
  "pregunta": "¿Qué devuelve document.querySelectorAll('.btn')?",
  "opciones": [
    "Un string con el CSS",
    "Solo el primer botón",
    "Elimina todos los botones",
    "Una lista de nodos (NodeList) con todos los elementos que tengan la clase 'btn'"
  ],
  "correcta": 3,
  "explicacion": "querySelectorAll() devuelve una NodeList estática con todas las coincidencias."
},
{
  "asignatura": "Entorno Cliente",
  "tema": "Tema 6: Modelo de objetos del documento (DOM)",
  "pregunta": "¿Qué método permite crear un nuevo nodo elemento HTML (por ejemplo, un <li>) desde JavaScript?",
  "opciones": [
    "document.createElement()",
    "document.buildNode()",
    "document.appendChild()",
    "document.newTag()"
  ],
  "correcta": 0,
  "explicacion": "createElement('li') crea el elemento en memoria; luego se añade al árbol con appendChild() o append()."
},
{
  "asignatura": "Entorno Cliente",
  "tema": "Tema 6: Modelo de objetos del documento (DOM)",
  "pregunta": "¿Qué método permite crear un nuevo nodo de texto puro para insertarlo dentro de un elemento?",
  "opciones": [
    "document.newText()",
    "document.createString()",
    "document.writeText()",
    "document.createTextNode()"
  ],
  "correcta": 3,
  "explicacion": "createTextNode('Hola') crea un nodo de texto seguro sin interpretar etiquetas HTML."
},
{
  "asignatura": "Entorno Cliente",
  "tema": "Tema 6: Modelo de objetos del documento (DOM)",
  "pregunta": "¿Qué método inserta un nodo hijo al final de la lista de hijos de un nodo padre?",
  "opciones": [
    "padre.appendChild(hijo)",
    "padre.createElement(hijo)",
    "padre.insertLast(hijo)",
    "padre.removeChild(hijo)"
  ],
  "correcta": 0,
  "explicacion": "appendChild() añade el nodo al final del elemento padre en el árbol DOM."
},
{
  "asignatura": "Entorno Cliente",
  "tema": "Tema 6: Modelo de objetos del documento (DOM)",
  "pregunta": "¿Qué método elimina un nodo hijo concreto desde su nodo padre?",
  "opciones": [
    "padre.deleteNode(hijo)",
    "padre.removeChild(hijo)",
    "padre.popChild(hijo)",
    "padre.clear(hijo)"
  ],
  "correcta": 1,
  "explicacion": "removeChild() elimina el nodo hijo especificado (en JS moderno también existe hijo.remove())."
},
{
  "asignatura": "Entorno Cliente",
  "tema": "Tema 6: Modelo de objetos del documento (DOM)",
  "pregunta": "¿Qué diferencia clave hay entre las propiedades innerHTML y textContent de un elemento?",
  "opciones": [
    "textContent ejecuta código HTML y scripts",
    "innerHTML interpreta etiquetas HTML, mientras que textContent inserta únicamente texto plano",
    "innerHTML solo sirve para leer, no para escribir",
    "Son exactamente idénticas"
  ],
  "correcta": 1,
  "explicacion": "textContent es más seguro frente a inyección de HTML (XSS) porque trata todo como texto literal."
},
{
  "asignatura": "Entorno Cliente",
  "tema": "Tema 6: Modelo de objetos del documento (DOM)",
  "pregunta": "¿Qué propiedad permite navegar al nodo padre de un elemento dado en el DOM?",
  "opciones": [
    "nextSibling",
    "childNodes",
    "parentNode (o parentElement)",
    "firstChild"
  ],
  "correcta": 2,
  "explicacion": "parentNode apunta directamente al nodo superior en la jerarquía del árbol."
},
{
  "asignatura": "Entorno Cliente",
  "tema": "Tema 6: Modelo de objetos del documento (DOM)",
  "pregunta": "¿Qué propiedad devuelve la colección de nodos hijos directos de un elemento?",
  "opciones": [
    "parentNode",
    "ownerDocument",
    "nextSibling",
    "childNodes (o children para solo elementos)"
  ],
  "correcta": 3,
  "explicacion": "childNodes incluye todos los nodos hijos (incluso textos/espacios) y children solo los elementos HTML."
},
{
  "asignatura": "Entorno Cliente",
  "tema": "Tema 6: Modelo de objetos del documento (DOM)",
  "pregunta": "¿Qué propiedad devuelve el siguiente nodo hermano al mismo nivel en el árbol DOM?",
  "opciones": [
    "lastChild",
    "nextSibling (o nextElementSibling)",
    "previousSibling",
    "parentNode"
  ],
  "correcta": 1,
  "explicacion": "nextSibling / nextElementSibling avanza al hermano siguiente; previousSibling retrocede al anterior."
},
{
  "asignatura": "Entorno Cliente",
  "tema": "Tema 6: Modelo de objetos del documento (DOM)",
  "pregunta": "¿Cómo se accede o modifica un atributo HTML (como 'src' o 'href') usando métodos del DOM?",
  "opciones": [
    "getAttribute() y setAttribute()",
    "readAttr() y writeAttr()",
    "attrGet() y attrPut()",
    "fetchAttr() y putAttr()"
  ],
  "correcta": 0,
  "explicacion": "elemento.getAttribute('href') lee el atributo y elemento.setAttribute('href', '...') lo modifica."
},
{
  "asignatura": "Entorno Cliente",
  "tema": "Tema 6: Modelo de objetos del documento (DOM)",
  "pregunta": "¿Qué propiedad moderna facilita añadir, quitar o alternar clases CSS en un elemento del DOM?",
  "opciones": [
    "elemento.classes()",
    "elemento.cssArray",
    "elemento.styleList",
    "elemento.classList (con add, remove, toggle)"
  ],
  "correcta": 3,
  "explicacion": "classList.add(), classList.remove() y classList.toggle() gestionan las clases de forma limpia."
},
{
  "asignatura": "Entorno Cliente",
  "tema": "Tema 6: Modelo de objetos del documento (DOM)",
  "pregunta": "Si quieres cambiar el color de fondo de un elemento desde JavaScript usando la propiedad style, ¿cómo se escribe?",
  "opciones": [
    "elemento.style.backgroundColor = 'blue';",
    "elemento.style.background-color = 'blue';",
    "elemento.color.bg = 'blue';",
    "elemento.css.background = 'blue';"
  ],
  "correcta": 0,
  "explicacion": "Las propiedades CSS con guion se escriben en camelCase al acceder mediante elemento.style."
},
{
  "asignatura": "Entorno Cliente",
  "tema": "Tema 6: Modelo de objetos del documento (DOM)",
  "pregunta": "¿A qué modelo de registro de eventos pertenece el código <p onclick=\"miFuncion()\">Pulsa aquí</p>?",
  "opciones": [
    "Modelo de registro de eventos en línea",
    "Modelo asíncrono AJAX",
    "Modelo de registro avanzado (W3C)",
    "Modelo tradicional por propiedad JS"
  ],
  "correcta": 0,
  "explicacion": "Al escribir el manejador dentro de un atributo HTML se trata del modelo de eventos en línea."
},
{
  "asignatura": "Entorno Cliente",
  "tema": "Tema 6: Modelo de objetos del documento (DOM)",
  "pregunta": "¿Cuál es la principal limitación del modelo tradicional de eventos (ej. boton.onclick = fn;)?",
  "opciones": [
    "Obliga a escribir el JS dentro del HTML",
    "No soporta el evento click",
    "Solo permite asignar una única función por tipo de evento (una nueva sobrescribe la anterior)",
    "No funciona en navegadores modernos"
  ],
  "correcta": 2,
  "explicacion": "Si vuelves a asignar boton.onclick = fn2, se pierde la función fn1 anterior."
},
{
  "asignatura": "Entorno Cliente",
  "tema": "Tema 6: Modelo de objetos del documento (DOM)",
  "pregunta": "¿Qué método del modelo avanzado (estándar W3C) permite registrar múltiples escuchadores para el mismo evento en un nodo?",
  "opciones": [
    "attachEvent()",
    "addEventListener()",
    "onEvent()",
    "bindClick()"
  ],
  "correcta": 1,
  "explicacion": "addEventListener('click', fn) permite apilar varias funciones sin sobrescribir las previas."
},
{
  "asignatura": "Entorno Cliente",
  "tema": "Tema 6: Modelo de objetos del documento (DOM)",
  "pregunta": "¿Qué método se utiliza para eliminar un escuchador registrado previamente con addEventListener()?",
  "opciones": [
    "offEvent()",
    "removeEventListener()",
    "deleteEventListener()",
    "clearEvent()"
  ],
  "correcta": 1,
  "explicacion": "removeEventListener() exige pasar el mismo tipo de evento y la misma referencia de función."
},
{
  "asignatura": "Entorno Cliente",
  "tema": "Tema 6: Modelo de objetos del documento (DOM)",
  "pregunta": "¿Qué indican las fases de 'captura' y 'burbujeo' (bubbling) en la propagación de eventos del DOM?",
  "opciones": [
    "La creación de cookies en el navegador",
    "El recorrido del evento desde la raíz hasta el objetivo (captura) y su vuelta hacia arriba (burbujeo)",
    "La velocidad de descarga del archivo CSS",
    "El cifrado de una petición HTTPS"
  ],
  "correcta": 1,
  "explicacion": "En captura el evento baja desde Document al elemento; en burbujeo sube desde el elemento hacia Document."
},
{
  "asignatura": "Entorno Cliente",
  "tema": "Tema 6: Modelo de objetos del documento (DOM)",
  "pregunta": "¿Qué evento se dispara cuando el navegador ha terminado de construir el árbol DOM inicial (sin esperar a imágenes pesadas)?",
  "opciones": [
    "DOMContentLoaded",
    "unload",
    "resize",
    "beforeprint"
  ],
  "correcta": 0,
  "explicacion": "DOMContentLoaded permite manipular el DOM de forma segura en cuanto el HTML está parseado."
},
{
  "asignatura": "Entorno Cliente",
  "tema": "Tema 6: Modelo de objetos del documento (DOM)",
  "pregunta": "¿Qué técnica consiste en poner un único addEventListener en un contenedor padre para gestionar eventos de muchos hijos dinámicos?",
  "opciones": [
    "Delegación de eventos",
    "Compilación en línea",
    "Herencia de clases",
    "Clonación profunda"
  ],
  "correcta": 0,
  "explicacion": "Aprovechando el burbujeo y event.target, la delegación ahorra memoria y funciona con nodos creados después."
},
{
  "asignatura": "Entorno Cliente",
  "tema": "Tema 7: Comunicación asíncrona (AJAX)",
  "pregunta": "¿Qué significan las siglas AJAX?",
  "opciones": [
    "Asynchronous JavaScript And XML",
    "Advanced JavaScript Array XML",
    "Active JSON API Exchange",
    "Automatic Java Application Extension"
  ],
  "correcta": 0,
  "explicacion": "AJAX combina JavaScript y peticiones asíncronas (originalmente XML, hoy muy usado con JSON)."
},
{
  "asignatura": "Entorno Cliente",
  "tema": "Tema 7: Comunicación asíncrona (AJAX)",
  "pregunta": "¿Cuál es la ventaja principal que aporta AJAX a una aplicación web?",
  "opciones": [
    "Hace que la web funcione sin internet",
    "Permite actualizar partes de la página en segundo plano sin recargarla por completo",
    "Sustituye a HTML y CSS",
    "Elimina la necesidad de tener servidor web"
  ],
  "correcta": 1,
  "explicacion": "AJAX intercambia datos con el servidor de forma asíncrona evitando recargas completas y esperas."
},
{
  "asignatura": "Entorno Cliente",
  "tema": "Tema 7: Comunicación asíncrona (AJAX)",
  "pregunta": "¿Qué objeto nativo de JavaScript está clásicamente relacionado con el manejo de peticiones AJAX?",
  "opciones": [
    "XMLHttpRequest",
    "AJAXObject",
    "XMLAllowRequest",
    "XMLHtmlRequest"
  ],
  "correcta": 0,
  "explicacion": "XMLHttpRequest (XHR) es el objeto clásico de JavaScript para realizar solicitudes asíncronas."
},
{
  "asignatura": "Entorno Cliente",
  "tema": "Tema 7: Comunicación asíncrona (AJAX)",
  "pregunta": "¿Qué ocurre cuando trabajamos en modo asíncrono al ejecutar una petición con miXHR.send()?",
  "opciones": [
    "La página se recarga automáticamente",
    "El navegador se congela completamente hasta recibir respuesta",
    "Se cierra la pestaña actual",
    "El navegador continúa ejecutando las instrucciones siguientes sin esperar a que responda el servidor"
  ],
  "correcta": 3,
  "explicacion": "La asincronía permite que la interfaz siga respondiendo mientras la petición viaja en segundo plano."
},
{
  "asignatura": "Entorno Cliente",
  "tema": "Tema 7: Comunicación asíncrona (AJAX)",
  "pregunta": "¿Qué método del objeto XMLHttpRequest configura el método HTTP, la URL y si la petición es asíncrona?",
  "opciones": [
    "connect()",
    "config()",
    "open()",
    "send()"
  ],
  "correcta": 2,
  "explicacion": "xhr.open('GET', 'datos.json', true) prepara la petición antes de enviarla con send()."
},
{
  "asignatura": "Entorno Cliente",
  "tema": "Tema 7: Comunicación asíncrona (AJAX)",
  "pregunta": "¿Qué método del objeto XMLHttpRequest envía efectivamente la solicitud al servidor?",
  "opciones": [
    "open()",
    "push()",
    "submit()",
    "send()"
  ],
  "correcta": 3,
  "explicacion": "Tras configurar la solicitud con open(), se lanza la petición con xhr.send()."
},
{
  "asignatura": "Entorno Cliente",
  "tema": "Tema 7: Comunicación asíncrona (AJAX)",
  "pregunta": "¿Qué método del objeto XMLHttpRequest nos permite cancelar una solicitud en curso?",
  "opciones": [
    "cancel()",
    "abort()",
    "null()",
    "notsend()"
  ],
  "correcta": 1,
  "explicacion": "xhr.abort() detiene inmediatamente una petición AJAX que aún no ha finalizado."
},
{
  "asignatura": "Entorno Cliente",
  "tema": "Tema 7: Comunicación asíncrona (AJAX)",
  "pregunta": "¿Qué propiedad del objeto XMLHttpRequest indica el estado actual de la solicitud asíncrona con valores del 0 al 4?",
  "opciones": [
    "stateCode",
    "readyState",
    "status",
    "progress"
  ],
  "correcta": 1,
  "explicacion": "readyState recorre los 5 estados (0 a 4) desde que se crea el objeto hasta que termina la respuesta."
},
{
  "asignatura": "Entorno Cliente",
  "tema": "Tema 7: Comunicación asíncrona (AJAX)",
  "pregunta": "En XMLHttpRequest, ¿qué significa que readyState tenga el valor 4?",
  "opciones": [
    "La operación se ha completado y la respuesta está lista",
    "La conexión acaba de abrirse",
    "La petición aún no se ha inicializado",
    "El servidor ha dado error 404"
  ],
  "correcta": 0,
  "explicacion": "readyState === 4 (DONE) indica que la petición ha finalizado (luego se comprueba status)."
},
{
  "asignatura": "Entorno Cliente",
  "tema": "Tema 7: Comunicación asíncrona (AJAX)",
  "pregunta": "¿Qué evento de XMLHttpRequest se dispara cada vez que cambia el valor de readyState?",
  "opciones": [
    "oncomplete",
    "onclick",
    "onreadystatechange",
    "onstatuschange"
  ],
  "correcta": 2,
  "explicacion": "onreadystatechange permite ejecutar una función de callback al avanzar el estado de la petición."
},
{
  "asignatura": "Entorno Cliente",
  "tema": "Tema 7: Comunicación asíncrona (AJAX)",
  "pregunta": "¿Qué propiedad de XMLHttpRequest contiene el código de estado HTTP devuelto por el servidor (ej. 200, 404)?",
  "opciones": [
    "responseText",
    "httpCode",
    "readyState",
    "status"
  ],
  "correcta": 3,
  "explicacion": "status devuelve el código numérico HTTP de la respuesta del servidor."
},
{
  "asignatura": "Entorno Cliente",
  "tema": "Tema 7: Comunicación asíncrona (AJAX)",
  "pregunta": "¿Qué código de estado HTTP en xhr.status indica que la solicitud se completó con éxito (OK)?",
  "opciones": [
    "200",
    "301",
    "500",
    "404"
  ],
  "correcta": 0,
  "explicacion": "200 OK significa que el servidor respondió correctamente con el recurso solicitado."
},
{
  "asignatura": "Entorno Cliente",
  "tema": "Tema 7: Comunicación asíncrona (AJAX)",
  "pregunta": "¿Qué código de estado HTTP indica que el recurso solicitado no se ha encontrado en el servidor?",
  "opciones": [
    "200",
    "503",
    "201",
    "404"
  ],
  "correcta": 3,
  "explicacion": "404 Not Found indica que la URL o fichero pedido no existe en el servidor."
},
{
  "asignatura": "Entorno Cliente",
  "tema": "Tema 7: Comunicación asíncrona (AJAX)",
  "pregunta": "¿Qué código de estado HTTP indica un error interno en el servidor?",
  "opciones": [
    "401",
    "404",
    "200",
    "500"
  ],
  "correcta": 3,
  "explicacion": "Los códigos 5xx (como 500 Internal Server Error) señalan fallos en el lado del servidor."
},
{
  "asignatura": "Entorno Cliente",
  "tema": "Tema 7: Comunicación asíncrona (AJAX)",
  "pregunta": "Cuando xhr.readyState === 4 y xhr.status === 200, ¿en qué propiedad podemos leer la respuesta como texto plano o JSON?",
  "opciones": [
    "responseText",
    "statusText",
    "requestBody",
    "innerText"
  ],
  "correcta": 0,
  "explicacion": "responseText contiene la respuesta en formato texto; responseXML la devuelve como árbol XML."
},
{
  "asignatura": "Entorno Cliente",
  "tema": "Tema 7: Comunicación asíncrona (AJAX)",
  "pregunta": "¿En qué propiedad de XMLHttpRequest se obtiene la respuesta ya parseada como documento XML?",
  "opciones": [
    "responseXML",
    "responseText",
    "xmlData",
    "documentXML"
  ],
  "correcta": 0,
  "explicacion": "responseXML devuelve un objeto Document XML navegable con métodos del DOM."
},
{
  "asignatura": "Entorno Cliente",
  "tema": "Tema 7: Comunicación asíncrona (AJAX)",
  "pregunta": "¿Qué formato ligero de intercambio de datos (clave-valor) es el más usado actualmente en AJAX en lugar de XML?",
  "opciones": [
    "PDF",
    "BMP",
    "JSON",
    "RTF"
  ],
  "correcta": 2,
  "explicacion": "JSON (JavaScript Object Notation) es más compacto, legible y directo de usar en JS."
},
{
  "asignatura": "Entorno Cliente",
  "tema": "Tema 7: Comunicación asíncrona (AJAX)",
  "pregunta": "¿Qué método de JavaScript convierte una cadena de texto en formato JSON en un objeto o array manipulable?",
  "opciones": [
    "JSON.decode()",
    "JSON.parse()",
    "JSON.stringify()",
    "JSON.toObject()"
  ],
  "correcta": 1,
  "explicacion": "JSON.parse(texto) transforma texto JSON en estructuras de datos JavaScript."
},
{
  "asignatura": "Entorno Cliente",
  "tema": "Tema 7: Comunicación asíncrona (AJAX)",
  "pregunta": "¿Qué método convierte un objeto o array de JavaScript en una cadena de texto JSON para enviarla al servidor?",
  "opciones": [
    "JSON.stringify()",
    "JSON.parse()",
    "JSON.toString()",
    "JSON.encode()"
  ],
  "correcta": 0,
  "explicacion": "JSON.stringify(objeto) serializa un objeto JS a una cadena JSON."
},
{
  "asignatura": "Entorno Cliente",
  "tema": "Tema 7: Comunicación asíncrona (AJAX)",
  "pregunta": "¿Qué API moderna nativa de JavaScript basada en Promesas se usa habitualmente hoy como alternativa a XMLHttpRequest?",
  "opciones": [
    "fetch()",
    "loadAsync()",
    "ajaxGet()",
    "pull()"
  ],
  "correcta": 0,
  "explicacion": "fetch(url) simplifica las peticiones HTTP asíncronas devolviendo una Promesa."
},
{
  "asignatura": "Entorno Cliente",
  "tema": "Tema 7: Comunicación asíncrona (AJAX)",
  "pregunta": "¿Cuáles son los tres estados posibles de una Promesa (Promise) en JavaScript?",
  "opciones": [
    "True, False y Null",
    "Open, Closed y Error",
    "Start, Run y Stop",
    "Pending (pendiente), Fulfilled (cumplida) y Rejected (rechazada)"
  ],
  "correcta": 3,
  "explicacion": "Una Promesa nace pendiente y termina resolviéndose con éxito (fulfilled) o fallando (rejected)."
},
{
  "asignatura": "Entorno Cliente",
  "tema": "Tema 7: Comunicación asíncrona (AJAX)",
  "pregunta": "¿Qué método se encadena a una Promesa para ejecutar código cuando esta se resuelve correctamente?",
  "opciones": [
    ".then()",
    ".error()",
    ".stop()",
    ".catch()"
  ],
  "correcta": 0,
  "explicacion": ".then() gestiona el resultado exitoso y .catch() captura los errores."
},
{
  "asignatura": "Entorno Cliente",
  "tema": "Tema 7: Comunicación asíncrona (AJAX)",
  "pregunta": "¿Qué palabras clave modernas permiten escribir código asíncrono basado en Promesas con una sintaxis más limpia y legible?",
  "opciones": [
    "sync y wait",
    "async y await",
    "try y pause",
    "defer y hold"
  ],
  "correcta": 1,
  "explicacion": "Dentro de una función async, await pausa esa función hasta que la Promesa se resuelva."
},
{
  "asignatura": "Entorno Cliente",
  "tema": "Tema 7: Comunicación asíncrona (AJAX)",
  "pregunta": "Al enviar datos JSON en una petición POST con XMLHttpRequest, ¿qué método se usa para indicar la cabecera Content-Type?",
  "opciones": [
    "xhr.header()",
    "xhr.contentType()",
    "xhr.setRequestHeader()",
    "xhr.addHeader()"
  ],
  "correcta": 2,
  "explicacion": "xhr.setRequestHeader('Content-Type', 'application/json') define las cabeceras HTTP de la solicitud."
},
{
  "asignatura": "Entorno Cliente",
  "tema": "Tema 7: Comunicación asíncrona (AJAX)",
  "pregunta": "¿Qué mecanismo de seguridad del navegador controla si una web puede hacer peticiones AJAX a un dominio distinto al suyo?",
  "opciones": [
    "CSS Grid",
    "CORS (Cross-Origin Resource Sharing)",
    "DOMContentLoaded",
    "LocalStorage"
  ],
  "correcta": 1,
  "explicacion": "CORS restringe las peticiones entre distintos orígenes salvo que el servidor incluya las cabeceras de permiso."
},
{
  "asignatura": "Entorno Cliente",
  "tema": "💻 Extra: Práctica de código (JS)",
  "pregunta": "¿Qué muestra por consola el siguiente código?\nlet a = \"10\";\nlet b = 5;\nconsole.log(a + b);",
  "opciones": [
    "\"105\"",
    "NaN",
    "Error de tipos",
    "15"
  ],
  "correcta": 0,
  "explicacion": "Cuando uno de los operandos de + es un String, JavaScript concatena como texto: \"105\"."
},
{
  "asignatura": "Entorno Cliente",
  "tema": "💻 Extra: Práctica de código (JS)",
  "pregunta": "¿Qué muestra por consola el siguiente código?\nlet a = \"10\";\nlet b = 5;\nconsole.log(a - b);",
  "opciones": [
    "5",
    "\"105\"",
    "NaN",
    "\"5\""
  ],
  "correcta": 0,
  "explicacion": "A diferencia de +, el operador resta (-) convierte la cadena numérica \"10\" a número y realiza 10 - 5 = 5."
},
{
  "asignatura": "Entorno Cliente",
  "tema": "💻 Extra: Práctica de código (JS)",
  "pregunta": "¿Qué imprime este código?\nconsole.log(5 == \"5\", 5 === \"5\");",
  "opciones": [
    "true true",
    "true false",
    "false true",
    "false false"
  ],
  "correcta": 1,
  "explicacion": "== compara solo el valor (true), mientras que === exige que coincidan valor y tipo (false)."
},
{
  "asignatura": "Entorno Cliente",
  "tema": "💻 Extra: Práctica de código (JS)",
  "pregunta": "¿Qué devuelve el siguiente fragmento?\nlet x;\nconsole.log(typeof x);",
  "opciones": [
    "\"undefined\"",
    "\"null\"",
    "\"object\"",
    "\"empty\""
  ],
  "correcta": 0,
  "explicacion": "Una variable declarada sin valor inicial tiene tipo y valor undefined."
},
{
  "asignatura": "Entorno Cliente",
  "tema": "💻 Extra: Práctica de código (JS)",
  "pregunta": "¿Qué muestra por consola este código?\nlet n = null;\nconsole.log(n == undefined, n === undefined);",
  "opciones": [
    "false false",
    "Error de referencia",
    "true false",
    "true true"
  ],
  "correcta": 2,
  "explicacion": "Con == null y undefined se consideran equivalentes (true), pero son tipos distintos, así que === da false."
},
{
  "asignatura": "Entorno Cliente",
  "tema": "💻 Extra: Práctica de código (JS)",
  "pregunta": "¿Qué secuencia imprime este bucle?\nlet v = 3;\nwhile (v > 0) { console.log(v--); }",
  "opciones": [
    "3, 2, 1, 0",
    "Bucle infinito",
    "2, 1, 0",
    "3, 2, 1"
  ],
  "correcta": 3,
  "explicacion": "v-- (post-decremento) muestra primero el valor actual (3, luego 2, luego 1) y después resta 1."
},
{
  "asignatura": "Entorno Cliente",
  "tema": "💻 Extra: Práctica de código (JS)",
  "pregunta": "¿Qué secuencia imprime este bucle con pre-decremento?\nlet v = 3;\nwhile (v > 0) { console.log(--v); }",
  "opciones": [
    "No imprime nada",
    "3, 2, 1",
    "3, 2, 1, 0",
    "2, 1, 0"
  ],
  "correcta": 3,
  "explicacion": "--v resta 1 ANTES de imprimir: entra con 3 (imprime 2), luego 2 (imprime 1) y luego 1 (imprime 0)."
},
{
  "asignatura": "Entorno Cliente",
  "tema": "💻 Extra: Práctica de código (JS)",
  "pregunta": "¿Qué valor imprime 's' al finalizar el bucle?\nlet s = 0;\nfor (let i = 1; i <= 4; i++) {\n  if (i === 3) continue;\n  s += i;\n}\nconsole.log(s);",
  "opciones": [
    "7",
    "10",
    "6",
    "3"
  ],
  "correcta": 0,
  "explicacion": "continue salta la iteración cuando i === 3, por lo que suma 1 + 2 + 4 = 7."
},
{
  "asignatura": "Entorno Cliente",
  "tema": "💻 Extra: Práctica de código (JS)",
  "pregunta": "¿Qué valor imprime 's' al finalizar el bucle?\nlet s = 0;\nfor (let i = 1; i <= 5; i++) {\n  if (i === 3) break;\n  s += i;\n}\nconsole.log(s);",
  "opciones": [
    "15",
    "12",
    "6",
    "3"
  ],
  "correcta": 3,
  "explicacion": "break detiene completamente el bucle cuando i llega a 3, así que solo ha sumado 1 + 2 = 3."
},
{
  "asignatura": "Entorno Cliente",
  "tema": "💻 Extra: Práctica de código (JS)",
  "pregunta": "¿Qué imprime el siguiente código?\nlet i = 5;\ndo {\n  i++;\n} while (i < 5);\nconsole.log(i);",
  "opciones": [
    "5",
    "6",
    "0",
    "4"
  ],
  "correcta": 1,
  "explicacion": "do...while ejecuta el bloque al menos una vez antes de evaluar la condición, así que i pasa de 5 a 6."
},
{
  "asignatura": "Entorno Cliente",
  "tema": "💻 Extra: Práctica de código (JS)",
  "pregunta": "¿Qué muestra este código sobre arrays?\nconst arr = [10, 20, 30];\nconst x = arr.pop();\nconsole.log(x, arr.length);",
  "opciones": [
    "10 2",
    "30 2",
    "30 3",
    "20 2"
  ],
  "correcta": 1,
  "explicacion": "pop() elimina y devuelve el último elemento (30), dejando el array con longitud 2."
},
{
  "asignatura": "Entorno Cliente",
  "tema": "💻 Extra: Práctica de código (JS)",
  "pregunta": "¿Qué imprime el siguiente código?\nconst arr = [\"a\", \"b\", \"c\"];\narr.unshift(\"z\");\nconsole.log(arr[0], arr.length);",
  "opciones": [
    "\"a\" 4",
    "\"z\" 4",
    "\"c\" 4",
    "\"z\" 3"
  ],
  "correcta": 1,
  "explicacion": "unshift() inserta \"z\" al principio del array (índice 0), subiendo su longitud a 4."
},
{
  "asignatura": "Entorno Cliente",
  "tema": "💻 Extra: Práctica de código (JS)",
  "pregunta": "¿Qué muestra por consola este código?\nconst arr = [1, 2, 3, 4];\nconst res = arr.slice(1, 3);\nconsole.log(res, arr.length);",
  "opciones": [
    "[2, 3] 2",
    "[2, 3, 4] 4",
    "[1, 2, 3] 1",
    "[2, 3] 4"
  ],
  "correcta": 3,
  "explicacion": "slice(1, 3) copia desde índice 1 hasta 3 (sin incluir el 3 -> [2, 3]) y NO modifica el array original (sigue midiendo 4)."
},
{
  "asignatura": "Entorno Cliente",
  "tema": "💻 Extra: Práctica de código (JS)",
  "pregunta": "¿Qué devuelve el siguiente código?\nconst nums = [1, 2, 3, 4];\nconsole.log(nums.filter(n => n % 2 === 0));",
  "opciones": [
    "[false, true, false, true]",
    "[1, 3]",
    "[2, 4]",
    "2"
  ],
  "correcta": 2,
  "explicacion": "filter() crea un nuevo array únicamente con los elementos pares (resto al dividir entre 2 igual a 0)."
},
{
  "asignatura": "Entorno Cliente",
  "tema": "💻 Extra: Práctica de código (JS)",
  "pregunta": "¿Qué imprime este código?\nconst nums = [2, 4, 6];\nconsole.log(nums.map(n => n / 2));",
  "opciones": [
    "6",
    "[1, 2]",
    "[1, 2, 3]",
    "[2, 4, 6]"
  ],
  "correcta": 2,
  "explicacion": "map() transforma cada elemento dividiéndolo entre 2 y devuelve un nuevo array de igual longitud."
},
{
  "asignatura": "Entorno Cliente",
  "tema": "💻 Extra: Práctica de código (JS)",
  "pregunta": "¿Qué resultado imprime esta línea?\nconsole.log(parseInt(\"25px\") + 5);",
  "opciones": [
    "25",
    "\"25px5\"",
    "30",
    "NaN"
  ],
  "correcta": 2,
  "explicacion": "parseInt(\"25px\") extrae el número entero inicial 25, y al sumarle 5 resulta 30."
},
{
  "asignatura": "Entorno Cliente",
  "tema": "💻 Extra: Práctica de código (JS)",
  "pregunta": "¿Qué imprime la siguiente comprobación?\nconsole.log(isNaN(\"hola\"), isNaN(\"42\"));",
  "opciones": [
    "false true",
    "false false",
    "true true",
    "true false"
  ],
  "correcta": 3,
  "explicacion": "\"hola\" no es convertible a número (true), mientras que \"42\" sí equivale a un número (false)."
},
{
  "asignatura": "Entorno Cliente",
  "tema": "💻 Extra: Práctica de código (JS)",
  "pregunta": "¿Qué valor muestra por consola?\nconsole.log(Math.abs(\"-7\") + Math.floor(2.9));",
  "opciones": [
    "10",
    "9",
    "-5",
    "NaN"
  ],
  "correcta": 1,
  "explicacion": "Math.abs(\"-7\") devuelve 7 y Math.floor(2.9) redondea hacia abajo a 2; 7 + 2 = 9."
},
{
  "asignatura": "Entorno Cliente",
  "tema": "💻 Extra: Práctica de código (JS)",
  "pregunta": "¿Qué muestra este código con cadenas?\nconst txt = \"DAW\";\nconsole.log(txt.length, txt[1]);",
  "opciones": [
    "3 \"A\"",
    "3 \"D\"",
    "2 \"A\"",
    "3 \"W\""
  ],
  "correcta": 0,
  "explicacion": "La longitud de \"DAW\" es 3 y como los índices empiezan en 0, txt[1] es \"A\"."
},
{
  "asignatura": "Entorno Cliente",
  "tema": "💻 Extra: Práctica de código (JS)",
  "pregunta": "¿Qué imprime este código?\nfunction saluda(nombre) {\n  let msg = \"Hola \" + nombre;\n}\nconsole.log(saluda(\"Ana\"));",
  "opciones": [
    "\"Hola Ana\"",
    "Error de sintaxis",
    "undefined",
    "null"
  ],
  "correcta": 2,
  "explicacion": "La función no tiene sentencia return, por lo que devuelve undefined automáticamente."
},
{
  "asignatura": "Entorno Cliente",
  "tema": "💻 Extra: Práctica de código (JS)",
  "pregunta": "¿Qué resultado imprime esta función flecha?\nconst doble = x => x * 2;\nconsole.log(doble(4) + 1);",
  "opciones": [
    "undefined",
    "8",
    "9",
    "10"
  ],
  "correcta": 2,
  "explicacion": "doble(4) devuelve 8 de forma implícita; 8 + 1 = 9."
},
{
  "asignatura": "Entorno Cliente",
  "tema": "💻 Extra: Práctica de código (JS)",
  "pregunta": "¿Qué devuelve esta validación con expresión regular?\nconst re = /^\\d{3}$/;\nconsole.log(re.test(\"123\"), re.test(\"1234\"));",
  "opciones": [
    "false true",
    "false false",
    "true true",
    "true false"
  ],
  "correcta": 3,
  "explicacion": "^ y $ exigen inicio y fin exactos con 3 dígitos; \"123\" cumple (true), pero \"1234\" tiene 4 dígitos (false)."
},
{
  "asignatura": "Entorno Cliente",
  "tema": "💻 Extra: Práctica de código (JS)",
  "pregunta": "¿Qué imprime este código con JSON?\nconst obj = JSON.parse('{\"curso\":\"DAW\",\"num\":2}');\nconsole.log(obj.curso);",
  "opciones": [
    "undefined",
    "Error de JSON",
    "\"DAW\"",
    "\"curso\""
  ],
  "correcta": 2,
  "explicacion": "JSON.parse() transforma el string JSON en un objeto JavaScript accesible mediante obj.curso."
},
{
  "asignatura": "Entorno Cliente",
  "tema": "💻 Extra: Práctica de código (JS)",
  "pregunta": "¿Qué se verá en pantalla tras ejecutar este código DOM?\nconst el = document.getElementById(\"caja\");\nel.textContent = \"<b>Hola</b>\";",
  "opciones": [
    "Se borra el elemento #caja",
    "La palabra Hola en negrita",
    "Nada, porque textContent da error con etiquetas",
    "El texto literal \"<b>Hola</b>\" sin aplicar negrita"
  ],
  "correcta": 3,
  "explicacion": "textContent inserta siempre texto plano sin interpretar HTML (para interpretar etiquetas se usa innerHTML)."
},
{
  "asignatura": "Entorno Cliente",
  "tema": "💻 Extra: Práctica de código (JS)",
  "pregunta": "¿Qué efecto tiene este manejador de eventos en un formulario?\nform.addEventListener(\"submit\", e => {\n  e.preventDefault();\n});",
  "opciones": [
    "Envía el formulario dos veces seguidas",
    "Borra todos los campos del formulario",
    "Evita el envío tradicional y la recarga de la página al pulsar Enviar",
    "Desactiva todos los clics del ratón en la web"
  ],
  "correcta": 2,
  "explicacion": "e.preventDefault() cancela la acción por defecto del evento submit, clave para validar con JS o enviar por AJAX/fetch."
}
);
