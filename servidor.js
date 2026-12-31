// Banco completo de preguntas - Desarrollo Web en Entorno Servidor
// Temas 1 al 9 + Extra práctica de código PHP/SQL (250 preguntas: 25 por apartado)
window.PREGUNTAS = window.PREGUNTAS || [];
window.PREGUNTAS.push(
{
  "asignatura": "Entorno Servidor",
  "tema": "Tema 1: Arquitecturas y herramientas",
  "pregunta": "¿Qué define a la programación del lado del servidor en el desarrollo web?",
  "opciones": [
    "Código que se ejecuta siempre sin conexión a internet",
    "Un programa exclusivo para diseñar logotipos",
    "Tecnología que únicamente muestra estilos CSS en el navegador",
    "Tecnología que permite interactuar a cliente y servidor mediante peticiones y respuestas para gestionar páginas dinámicas"
  ],
  "correcta": 3,
  "explicacion": "La programación en servidor procesa las peticiones del cliente, gestiona datos y genera respuestas dinámicas."
},
{
  "asignatura": "Entorno Servidor",
  "tema": "Tema 1: Arquitecturas y herramientas",
  "pregunta": "¿Qué caracteriza a la programación del lado del cliente frente a la del lado del servidor?",
  "opciones": [
    "Oculta por completo su código fuente al usuario final",
    "Consiste en mostrar e interactuar con el contenido recibido desde el servidor en el navegador",
    "Accede directamente a las tablas privadas de MySQL sin intermediarios",
    "Solo puede programarse en PHP"
  ],
  "correcta": 1,
  "explicacion": "El cliente presenta el contenido enviado por el servidor y aporta interactividad en el navegador."
},
{
  "asignatura": "Entorno Servidor",
  "tema": "Tema 1: Arquitecturas y herramientas",
  "pregunta": "Según el temario, ¿qué es un error común pensar sobre qué hace que una página web sea 'dinámica'?",
  "opciones": [
    "Pensar que utiliza un lenguaje en el servidor",
    "Pensar que cambia su contenido según la petición del usuario",
    "Pensar que puede consultar una base de datos",
    "Pensar que es dinámica solo porque tiene animaciones visuales (como antiguo Flash)"
  ],
  "correcta": 3,
  "explicacion": "Una web dinámica no lo es por tener animaciones, sino porque su contenido se genera en tiempo real según cada petición."
},
{
  "asignatura": "Entorno Servidor",
  "tema": "Tema 1: Arquitecturas y herramientas",
  "pregunta": "¿Qué diferencia principal existe entre una página web estática y una página web dinámica?",
  "opciones": [
    "La estática requiere obligatoriamente PHP y MySQL",
    "La estática cambia automáticamente según el usuario autenticado",
    "La estática tiene contenido fijo ya escrito; la dinámica genera su contenido al vuelo según la petición del usuario",
    "La dinámica no puede contener HTML ni CSS"
  ],
  "correcta": 2,
  "explicacion": "Las webs dinámicas construyen la respuesta en el servidor (o con datos externos) dependiendo de cada interacción."
},
{
  "asignatura": "Entorno Servidor",
  "tema": "Tema 1: Arquitecturas y herramientas",
  "pregunta": "¿Qué recibe finalmente el navegador web del usuario cuando solicita una página programada en PHP?",
  "opciones": [
    "El documento resultante (normalmente HTML/CSS/JS), nunca el código fuente PHP original",
    "Una copia completa de la base de datos del servidor",
    "Un archivo ejecutable .exe",
    "El archivo .php sin ejecutar para que lo interprete el navegador"
  ],
  "correcta": 0,
  "explicacion": "El servidor ejecuta el código PHP y devuelve al cliente únicamente la salida generada (HTML, JSON, etc.)."
},
{
  "asignatura": "Entorno Servidor",
  "tema": "Tema 1: Arquitecturas y herramientas",
  "pregunta": "¿Cuál de los siguientes es un lenguaje de programación de entorno servidor?",
  "opciones": [
    "SVG",
    "HTML",
    "PHP",
    "CSS"
  ],
  "correcta": 2,
  "explicacion": "PHP, ASP.NET, JSP, Python, Ruby o Java se ejecutan en el servidor; HTML y CSS pertenecen al cliente."
},
{
  "asignatura": "Entorno Servidor",
  "tema": "Tema 1: Arquitecturas y herramientas",
  "pregunta": "¿Cuál de estos servidores web es el más habitual al trabajar con PHP sobre Linux?",
  "opciones": [
    "FileZilla Client",
    "Microsoft Excel",
    "Apache HTTP Server",
    "VirtualBox"
  ],
  "correcta": 2,
  "explicacion": "La combinación LAMP (Linux + Apache + MySQL + PHP) es uno de los entornos más extendidos."
},
{
  "asignatura": "Entorno Servidor",
  "tema": "Tema 1: Arquitecturas y herramientas",
  "pregunta": "¿Qué servidor web de Microsoft se utiliza habitualmente para ejecutar aplicaciones ASP y ASP.NET en Windows?",
  "opciones": [
    "Nginx exclusivamente",
    "Apache Tomcat",
    "Oracle SQL Developer",
    "IIS (Internet Information Services)"
  ],
  "correcta": 3,
  "explicacion": "ASP y ASP.NET requieren tradicionalmente Windows con el servidor web IIS."
},
{
  "asignatura": "Entorno Servidor",
  "tema": "Tema 1: Arquitecturas y herramientas",
  "pregunta": "¿Qué servidor de aplicaciones se utiliza habitualmente para ejecutar páginas JSP y Servlets de Java?",
  "opciones": [
    "IIS sin módulos",
    "Notepad++",
    "Apache Tomcat",
    "FileZilla"
  ],
  "correcta": 2,
  "explicacion": "JSP necesita un contenedor de servlets como Apache Tomcat (o Sun Java System Web Server) junto con el JDK."
},
{
  "asignatura": "Entorno Servidor",
  "tema": "Tema 1: Arquitecturas y herramientas",
  "pregunta": "¿Qué ventaja de seguridad aporta ejecutar la lógica sensible en el entorno servidor?",
  "opciones": [
    "Elimina la necesidad de usar contraseñas",
    "Desactiva el protocolo HTTP",
    "Impide que el usuario pueda ver el diseño HTML",
    "El código fuente, las consultas y las credenciales permanecen ocultos al navegador del usuario"
  ],
  "correcta": 3,
  "explicacion": "Al ejecutarse en el servidor remoto, el cliente nunca ve la lógica interna ni las credenciales de conexión."
},
{
  "asignatura": "Entorno Servidor",
  "tema": "Tema 1: Arquitecturas y herramientas",
  "pregunta": "¿Qué inconveniente principal puede presentar una sobrecarga de lógica en el entorno servidor?",
  "opciones": [
    "El código PHP queda visible al pulsar F12",
    "Solo funciona en un tipo de navegador",
    "Mayor consumo de recursos de CPU/memoria del servidor y dependencia de la latencia de red",
    "El navegador no puede mostrar colores CSS"
  ],
  "correcta": 2,
  "explicacion": "Cada petición procesada en el servidor consume recursos del servidor y requiere ida y vuelta por la red."
},
{
  "asignatura": "Entorno Servidor",
  "tema": "Tema 1: Arquitecturas y herramientas",
  "pregunta": "¿Qué protocolo de capa de aplicación rige el intercambio de peticiones y respuestas entre navegador y servidor web?",
  "opciones": [
    "HTTP / HTTPS",
    "SMTP",
    "FTP",
    "DHCP"
  ],
  "correcta": 0,
  "explicacion": "HTTP (y su versión cifrada HTTPS) es el protocolo base de la web."
},
{
  "asignatura": "Entorno Servidor",
  "tema": "Tema 1: Arquitecturas y herramientas",
  "pregunta": "¿Por qué se dice que HTTP es un protocolo 'sin estado' (stateless)?",
  "opciones": [
    "Porque borra los archivos del servidor tras cada visita",
    "Porque por sí mismo no recuerda peticiones anteriores del mismo cliente",
    "Porque no permite enviar texto HTML",
    "Porque solo funciona en ordenadores apagados"
  ],
  "correcta": 1,
  "explicacion": "Cada petición HTTP es independiente; por eso se usan sesiones y cookies para mantener el estado."
},
{
  "asignatura": "Entorno Servidor",
  "tema": "Tema 1: Arquitecturas y herramientas",
  "pregunta": "¿Qué necesita un servidor web para poder ejecutar código PHP integrado en páginas web?",
  "opciones": [
    "Tener instalado el módulo o intérprete de PHP configurado en el servidor",
    "Un navegador Chrome instalado en el servidor",
    "Tener instalado Adobe Flash Player",
    "Ejecutarse obligatoriamente en Windows"
  ],
  "correcta": 0,
  "explicacion": "PHP es multiplataforma, pero el servidor necesita el módulo/intérprete PHP para procesar los scripts."
},
{
  "asignatura": "Entorno Servidor",
  "tema": "Tema 1: Arquitecturas y herramientas",
  "pregunta": "¿Cómo se integran habitualmente los lenguajes de entorno servidor como PHP con los lenguajes de marcas (HTML)?",
  "opciones": [
    "Embebiendo (incrustando) bloques de código servidor mediante delimitadores especiales dentro del documento HTML",
    "No se pueden combinar en un mismo archivo",
    "Escribiendo el código PHP dentro de las hojas de estilo .css",
    "Sustituyendo por completo todas las etiquetas HTML por tablas SQL"
  ],
  "correcta": 0,
  "explicacion": "Se incrusta código PHP entre <?php y ?> dentro del HTML para generar contenido dinámico."
},
{
  "asignatura": "Entorno Servidor",
  "tema": "Tema 1: Arquitecturas y herramientas",
  "pregunta": "¿Qué paquete todo-en-uno suele usarse en desarrollo local para disponer rápidamente de Apache, MariaDB/MySQL y PHP?",
  "opciones": [
    "WinRAR",
    "VLC Media Player",
    "Photoshop",
    "XAMPP (o WampServer / MAMP)"
  ],
  "correcta": 3,
  "explicacion": "XAMPP empaqueta servidor web, base de datos e intérprete PHP listos para desarrollar en localhost."
},
{
  "asignatura": "Entorno Servidor",
  "tema": "Tema 1: Arquitecturas y herramientas",
  "pregunta": "¿Qué ocurre si abres un archivo .php haciendo doble clic directamente desde tu carpeta del explorador (ruta file:///)?",
  "opciones": [
    "El navegador no ejecuta el código PHP porque no está pasando por un servidor web con intérprete",
    "Se ejecuta más rápido que en Apache",
    "Se conecta automáticamente a la base de datos",
    "Se sube solo a internet"
  ],
  "correcta": 0,
  "explicacion": "Para ejecutar PHP debes acceder a través del servidor web (ej. http://localhost/...)."
},
{
  "asignatura": "Entorno Servidor",
  "tema": "Tema 1: Arquitecturas y herramientas",
  "pregunta": "¿Qué papel desempeña el navegador en el modelo cliente-servidor cuando se carga una web dinámica?",
  "opciones": [
    "Compila las consultas SQL contra Oracle",
    "Envía la solicitud HTTP al servidor y renderiza la respuesta HTML/CSS/JS recibida",
    "Gestiona los permisos del disco del servidor",
    "Aloja los archivos PHP del sitio"
  ],
  "correcta": 1,
  "explicacion": "El navegador es el cliente: pide recursos y dibuja el resultado final."
},
{
  "asignatura": "Entorno Servidor",
  "tema": "Tema 1: Arquitecturas y herramientas",
  "pregunta": "¿Cuál de estos lenguajes NO pertenece al grupo de tecnologías clásicas de servidor web?",
  "opciones": [
    "JSP",
    "CSS3",
    "ASP.NET",
    "PHP"
  ],
  "correcta": 1,
  "explicacion": "CSS3 es un lenguaje de hojas de estilo interpretado por el navegador cliente."
},
{
  "asignatura": "Entorno Servidor",
  "tema": "Tema 1: Arquitecturas y herramientas",
  "pregunta": "¿Qué tipo de herramientas facilitan escribir, probar y depurar aplicaciones en entorno servidor?",
  "opciones": [
    "Editores de código o IDEs (como VS Code, PhpStorm, NetBeans o Eclipse) junto a un servidor local",
    "Únicamente Paint y la calculadora",
    "Solo un navegador sin servidor",
    "Únicamente hojas de cálculo"
  ],
  "correcta": 0,
  "explicacion": "Un buen editor/IDE con resaltado, autocompletado y depurador (como Xdebug) acelera el desarrollo."
},
{
  "asignatura": "Entorno Servidor",
  "tema": "Tema 1: Arquitecturas y herramientas",
  "pregunta": "¿Qué significa que un lenguaje de servidor sea 'multiplataforma' como PHP o JSP?",
  "opciones": [
    "Que puede ejecutarse en distintos sistemas operativos (Linux, Windows, macOS)",
    "Que no necesita servidor web",
    "Que solo funciona en Windows IIS",
    "Que solo funciona en teléfonos móviles"
  ],
  "correcta": 0,
  "explicacion": "PHP y JSP son independientes del sistema operativo, a diferencia del ASP clásico ligado a Windows."
},
{
  "asignatura": "Entorno Servidor",
  "tema": "Tema 1: Arquitecturas y herramientas",
  "pregunta": "¿Qué tecnología permite combinar la potencia del servidor con actualizaciones parciales en cliente sin recargar toda la página?",
  "opciones": [
    "Etiquetas <font>",
    "Tablas HTML estáticas",
    "AJAX (peticiones asíncronas entre cliente y servidor)",
    "Comentarios HTML"
  ],
  "correcta": 2,
  "explicacion": "AJAX comunica cliente y servidor en segundo plano para actualizar solo fragmentos de la página."
},
{
  "asignatura": "Entorno Servidor",
  "tema": "Tema 1: Arquitecturas y herramientas",
  "pregunta": "¿Qué extensión debe tener un archivo para que Apache lo envíe normalmente al intérprete de PHP?",
  "opciones": [
    ".php",
    ".css",
    ".jpg",
    ".txt"
  ],
  "correcta": 0,
  "explicacion": "La extensión .php indica al servidor web que debe pasar el archivo por el intérprete PHP antes de devolverlo."
},
{
  "asignatura": "Entorno Servidor",
  "tema": "Tema 1: Arquitecturas y herramientas",
  "pregunta": "¿Qué componente del servidor es responsable de leer y ejecutar las instrucciones escritas en un lenguaje como PHP?",
  "opciones": [
    "El monitor del cliente",
    "El ratón del usuario",
    "El archivo CSS",
    "El intérprete del lenguaje"
  ],
  "correcta": 3,
  "explicacion": "El intérprete procesa el script y produce la salida que el servidor web envía al navegador."
},
{
  "asignatura": "Entorno Servidor",
  "tema": "Tema 1: Arquitecturas y herramientas",
  "pregunta": "En una arquitectura web típica de tres capas, ¿dónde reside la base de datos?",
  "opciones": [
    "En la barra de marcadores del navegador",
    "Dentro del archivo CSS del navegador",
    "En la capa de datos (lado servidor), accesible desde la aplicación de servidor",
    "En las cookies del usuario"
  ],
  "correcta": 2,
  "explicacion": "La base de datos forma parte de la infraestructura de servidor y se consulta desde el código backend."
},
{
  "asignatura": "Entorno Servidor",
  "tema": "Tema 2: Inserción de código (PHP, sintaxis)",
  "pregunta": "¿Cuáles son las etiquetas estándar que abren y cierran un fragmento de código PHP dentro de un documento HTML?",
  "opciones": [
    "<php? y ¿php>",
    "<?php y ?>",
    "No se puede declarar código PHP dentro de HTML",
    "<?php y php?>"
  ],
  "correcta": 1,
  "explicacion": "Todo bloque estándar de PHP se delimita con <?php al principio y ?> al final."
},
{
  "asignatura": "Entorno Servidor",
  "tema": "Tema 2: Inserción de código (PHP, sintaxis)",
  "pregunta": "¿Qué es JSP (JavaServer Pages) en comparación con PHP?",
  "opciones": [
    "Un gestor de bases de datos NoSQL",
    "Una tecnología basada en Java que se compila a servlets en el servidor para generar páginas dinámicas",
    "Un lenguaje interpretado exclusivo del navegador cliente",
    "Un preprocesador de hojas de estilo CSS"
  ],
  "correcta": 1,
  "explicacion": "JSP permite incrustar código Java en HTML y el contenedor (como Tomcat) lo traduce y compila a un servlet."
},
{
  "asignatura": "Entorno Servidor",
  "tema": "Tema 2: Inserción de código (PHP, sintaxis)",
  "pregunta": "¿Qué son los Servlets en el ecosistema Java web?",
  "opciones": [
    "Etiquetas de HTML5 para vídeos",
    "Archivos de configuración de CSS",
    "Miniaplicaciones o clases Java que se ejecutan en el servidor para procesar peticiones HTTP y devolver respuestas",
    "Cookies guardadas en el móvil"
  ],
  "correcta": 2,
  "explicacion": "Los servlets extienden las capacidades de un servidor Java gestionando peticiones y respuestas web."
},
{
  "asignatura": "Entorno Servidor",
  "tema": "Tema 2: Inserción de código (PHP, sintaxis)",
  "pregunta": "¿Qué es un 'tipo de dato' según el temario?",
  "opciones": [
    "Un atributo de los datos que indica al compilador o intérprete cómo comprenderlos y qué operaciones permiten",
    "La dirección IP de la máquina cliente",
    "El nombre del servidor web",
    "Un archivo comprimido .zip"
  ],
  "correcta": 0,
  "explicacion": "Cada tipo de dato (entero, cadena, booleano...) define cómo se almacena y qué operaciones son válidas sobre él."
},
{
  "asignatura": "Entorno Servidor",
  "tema": "Tema 2: Inserción de código (PHP, sintaxis)",
  "pregunta": "¿Con qué símbolo obligatorio comienzan todos los nombres de variables en PHP?",
  "opciones": [
    "@ (arroba)",
    "# (almohadilla)",
    "% (porcentaje)",
    "$ (dólar)"
  ],
  "correcta": 3,
  "explicacion": "En PHP todas las variables se declaran y utilizan anteponiendo el símbolo $ (ej. $nombre)."
},
{
  "asignatura": "Entorno Servidor",
  "tema": "Tema 2: Inserción de código (PHP, sintaxis)",
  "pregunta": "¿Con qué carácter debe terminar cada instrucción o sentencia en PHP?",
  "opciones": [
    "Coma (,)",
    "Dos puntos (:)",
    "Punto y coma (;)",
    "Guion (-)"
  ],
  "correcta": 2,
  "explicacion": "Cada sentencia PHP finaliza con punto y coma (;); olvidarlo produce un error de sintaxis (Parse error)."
},
{
  "asignatura": "Entorno Servidor",
  "tema": "Tema 2: Inserción de código (PHP, sintaxis)",
  "pregunta": "¿Es PHP sensible a mayúsculas y minúsculas en los nombres de las variables?",
  "opciones": [
    "Sí, $edad y $Edad son dos variables completamente distintas",
    "Solo dentro de archivos HTML",
    "No, las trata siempre igual",
    "Solo cuando contienen números"
  ],
  "correcta": 0,
  "explicacion": "Los nombres de variables en PHP son case-sensitive (distinguen mayúsculas de minúsculas)."
},
{
  "asignatura": "Entorno Servidor",
  "tema": "Tema 2: Inserción de código (PHP, sintaxis)",
  "pregunta": "¿Cuál de los siguientes nombres de variable es INVÁLIDO en PHP?",
  "opciones": [
    "$1usuario",
    "$usuario1",
    "$_usuario",
    "$nombre_usuario"
  ],
  "correcta": 0,
  "explicacion": "Una variable PHP debe empezar por letra o guion bajo tras el $, nunca por un número."
},
{
  "asignatura": "Entorno Servidor",
  "tema": "Tema 2: Inserción de código (PHP, sintaxis)",
  "pregunta": "¿Cómo se declara una constante en PHP?",
  "opciones": [
    "Con var PI = 3.1416;",
    "Con let PI = 3.1416;",
    "Con $const PI = 3.1416;",
    "Con define('PI', 3.1416); o const PI = 3.1416;"
  ],
  "correcta": 3,
  "explicacion": "En PHP las constantes no llevan $ y se crean con define() o con la palabra clave const."
},
{
  "asignatura": "Entorno Servidor",
  "tema": "Tema 2: Inserción de código (PHP, sintaxis)",
  "pregunta": "¿Qué instrucción de PHP se usa habitualmente para imprimir texto o código HTML en la respuesta al navegador?",
  "opciones": [
    "console.log",
    "echo (o print)",
    "document.write",
    "System.out.println"
  ],
  "correcta": 1,
  "explicacion": "echo (y print) envían salida directamente al flujo HTML que recibirá el cliente."
},
{
  "asignatura": "Entorno Servidor",
  "tema": "Tema 2: Inserción de código (PHP, sintaxis)",
  "pregunta": "¿Qué operador se utiliza en PHP para concatenar (unir) dos cadenas de texto?",
  "opciones": [
    "El doble igual (==)",
    "La barra (/)",
    "El signo más (+)",
    "El punto (.)"
  ],
  "correcta": 3,
  "explicacion": "En PHP las cadenas se concatenan con el punto: 'Hola ' . $nombre (el + es solo para suma numérica)."
},
{
  "asignatura": "Entorno Servidor",
  "tema": "Tema 2: Inserción de código (PHP, sintaxis)",
  "pregunta": "¿Qué diferencia importante hay en PHP entre usar comillas dobles (\"...\") y comillas simples ('...') en un string?",
  "opciones": [
    "Las comillas dobles solo sirven para números",
    "Las comillas simples no existen en PHP",
    "Las comillas dobles interpretan el valor de variables como $nombre dentro del texto; las simples lo muestran literal",
    "No existe ninguna diferencia"
  ],
  "correcta": 2,
  "explicacion": "\"Hola $nombre\" sustituye la variable por su valor; 'Hola $nombre' imprime literalmente $nombre."
},
{
  "asignatura": "Entorno Servidor",
  "tema": "Tema 2: Inserción de código (PHP, sintaxis)",
  "pregunta": "¿Qué tipo de tipado tiene PHP por defecto?",
  "opciones": [
    "No tiene tipos de datos",
    "Solo admite cadenas de texto",
    "Tipado estrictamente estático como C",
    "Tipado dinámico y débil (no es obligatorio declarar el tipo al crear la variable)"
  ],
  "correcta": 3,
  "explicacion": "PHP infiere y convierte tipos dinámicamente según el contexto, aunque permite conversiones explícitas (casting) y declaraciones de tipo."
},
{
  "asignatura": "Entorno Servidor",
  "tema": "Tema 2: Inserción de código (PHP, sintaxis)",
  "pregunta": "¿Cómo se fuerza una conversión explícita (casting) de una variable $precio a entero en PHP?",
  "opciones": [
    "toInteger($precio)",
    "int.parse($precio)",
    "(int) $precio",
    "convert($precio, 'int')"
  ],
  "correcta": 2,
  "explicacion": "El casting en PHP se hace anteponiendo el tipo entre paréntesis: (int), (float), (string), (bool)."
},
{
  "asignatura": "Entorno Servidor",
  "tema": "Tema 2: Inserción de código (PHP, sintaxis)",
  "pregunta": "¿Qué función de PHP resulta muy útil en depuración para ver el TIPO DE DATO y el VALOR exacto de una variable?",
  "opciones": [
    "console.dir($variable)",
    "var_dump($variable)",
    "echo_type($variable)",
    "typeof($variable)"
  ],
  "correcta": 1,
  "explicacion": "var_dump() muestra tipo, longitud y valor completo (incluso en arrays y objetos)."
},
{
  "asignatura": "Entorno Servidor",
  "tema": "Tema 2: Inserción de código (PHP, sintaxis)",
  "pregunta": "¿Qué diferencia hay entre los operadores de comparación == y === en PHP?",
  "opciones": [
    "== solo compara strings",
    "== compara solo el valor (convirtiendo tipos si hace falta); === compara valor Y tipo de dato",
    "No hay diferencia",
    "=== es para asignar valores"
  ],
  "correcta": 1,
  "explicacion": "5 == '5' es true en PHP, mientras que 5 === '5' es false por ser distinto tipo."
},
{
  "asignatura": "Entorno Servidor",
  "tema": "Tema 2: Inserción de código (PHP, sintaxis)",
  "pregunta": "¿Qué hace el operador combinado de asignación += en $total += 10;?",
  "opciones": [
    "Asigna siempre el valor 10 borrando el anterior",
    "Suma 10 al valor actual de $total y guarda el resultado en $total",
    "Multiplica $total por 10",
    "Comprueba si $total es mayor que 10"
  ],
  "correcta": 1,
  "explicacion": "$total += 10 equivale a $total = $total + 10; muy usado en acumuladores."
},
{
  "asignatura": "Entorno Servidor",
  "tema": "Tema 2: Inserción de código (PHP, sintaxis)",
  "pregunta": "¿Qué hace el operador de incremento ++ en $contador++;?",
  "opciones": [
    "Duplica el valor de $contador",
    "Pone $contador a cero",
    "Convierte $contador en texto",
    "Incrementa en 1 el valor de la variable $contador"
  ],
  "correcta": 3,
  "explicacion": "++ suma 1 a la variable; -- resta 1."
},
{
  "asignatura": "Entorno Servidor",
  "tema": "Tema 2: Inserción de código (PHP, sintaxis)",
  "pregunta": "¿Qué valores puede almacenar una variable de tipo booleano (bool) en PHP?",
  "opciones": [
    "true o false",
    "Únicamente 1 o 2",
    "Cualquier cadena de texto",
    "Solo números decimales"
  ],
  "correcta": 0,
  "explicacion": "Los booleanos representan valores lógicos verdadero (true) o falso (false)."
},
{
  "asignatura": "Entorno Servidor",
  "tema": "Tema 2: Inserción de código (PHP, sintaxis)",
  "pregunta": "¿Qué hace la etiqueta corta de impresión <?= $nombre ?> en PHP?",
  "opciones": [
    "Equivale a <?php echo $nombre; ?> para imprimir directamente una expresión dentro del HTML",
    "Cierra la conexión con la base de datos",
    "Comenta el código HTML",
    "Declara una nueva función"
  ],
  "correcta": 0,
  "explicacion": "<?= ... ?> es un atajo limpio y muy habitual en vistas y plantillas HTML."
},
{
  "asignatura": "Entorno Servidor",
  "tema": "Tema 2: Inserción de código (PHP, sintaxis)",
  "pregunta": "¿Qué operador aritmético devuelve el resto de una división en PHP?",
  "opciones": [
    "**",
    "% (módulo)",
    "/",
    "\\"
  ],
  "correcta": 1,
  "explicacion": "El operador % devuelve el resto (ej. 7 % 2 devuelve 1)."
},
{
  "asignatura": "Entorno Servidor",
  "tema": "Tema 2: Inserción de código (PHP, sintaxis)",
  "pregunta": "¿Qué tipo de dato representa un número con decimales en PHP (por ejemplo, 19.95)?",
  "opciones": [
    "int",
    "float (o double)",
    "bool",
    "string"
  ],
  "correcta": 1,
  "explicacion": "Los números en coma flotante se representan como float en PHP."
},
{
  "asignatura": "Entorno Servidor",
  "tema": "Tema 2: Inserción de código (PHP, sintaxis)",
  "pregunta": "¿Qué valor especial indica en PHP que una variable no tiene ningún valor asignado?",
  "opciones": [
    "null",
    "zero",
    "void",
    "NaN"
  ],
  "correcta": 0,
  "explicacion": "null es el único valor posible del tipo null y representa ausencia de valor."
},
{
  "asignatura": "Entorno Servidor",
  "tema": "Tema 2: Inserción de código (PHP, sintaxis)",
  "pregunta": "¿Cuál de estos operadores lógicos en PHP devuelve true solo si AMBAS condiciones se cumplen?",
  "opciones": [
    "|| (o or)",
    "!",
    "&& (o and)",
    "."
  ],
  "correcta": 2,
  "explicacion": "&& exige que las dos expresiones sean verdaderas."
},
{
  "asignatura": "Entorno Servidor",
  "tema": "Tema 2: Inserción de código (PHP, sintaxis)",
  "pregunta": "¿Qué función devuelve el tipo de dato actual de una variable en PHP como texto (ej. 'integer', 'string')?",
  "opciones": [
    "typeof($var)",
    "gettype($var)",
    "type_of($var)",
    "check_type($var)"
  ],
  "correcta": 1,
  "explicacion": "gettype() devuelve una cadena con el tipo; también existen is_int(), is_string(), is_array(), etc."
},
{
  "asignatura": "Entorno Servidor",
  "tema": "Tema 3: Estructuras, funciones y formularios",
  "pregunta": "¿Para qué sirven las estructuras condicionales (if, else, elseif, switch) en una aplicación web?",
  "opciones": [
    "Para controlar y gestionar qué bloque de código se ejecuta según se cumplan o no determinadas condiciones",
    "Para eliminar archivos del disco",
    "Para conectar directamente con el servidor DNS",
    "Para comprimir hojas de estilo"
  ],
  "correcta": 0,
  "explicacion": "Permiten tomar decisiones y bifurcar el flujo de ejecución de la aplicación."
},
{
  "asignatura": "Entorno Servidor",
  "tema": "Tema 3: Estructuras, funciones y formularios",
  "pregunta": "¿Cuál es el mejor uso de la instrucción 'while' en PHP?",
  "opciones": [
    "Sustituir a la etiqueta <?php",
    "Ejecutar un bucle condicional mientras una condición siga siendo verdadera",
    "Declarar una constante global",
    "Definir una tabla HTML sin repetir nada"
  ],
  "correcta": 1,
  "explicacion": "while evalúa la condición antes de cada vuelta y repite el bloque mientras sea true."
},
{
  "asignatura": "Entorno Servidor",
  "tema": "Tema 3: Estructuras, funciones y formularios",
  "pregunta": "¿Qué bucle está diseñado específicamente en PHP para recorrer todos los elementos de un array (indexado o asociativo) de forma sencilla?",
  "opciones": [
    "foreach",
    "goto",
    "if...else",
    "switch"
  ],
  "correcta": 0,
  "explicacion": "foreach ($array as $clave => $valor) recorre arrays sin necesidad de gestionar índices manualmente."
},
{
  "asignatura": "Entorno Servidor",
  "tema": "Tema 3: Estructuras, funciones y formularios",
  "pregunta": "¿Qué diferencia hay entre el bucle while y el bucle do...while en PHP?",
  "opciones": [
    "do...while solo sirve para arrays",
    "do...while ejecuta el cuerpo del bucle al menos una vez antes de comprobar la condición",
    "No hay ninguna diferencia",
    "while se ejecuta siempre al menos una vez"
  ],
  "correcta": 1,
  "explicacion": "do...while evalúa la condición al final de la iteración."
},
{
  "asignatura": "Entorno Servidor",
  "tema": "Tema 3: Estructuras, funciones y formularios",
  "pregunta": "¿Qué sentencia interrumpe inmediatamente un bucle o un bloque switch en PHP?",
  "opciones": [
    "exit_loop;",
    "stop;",
    "break;",
    "end;"
  ],
  "correcta": 2,
  "explicacion": "break sale del bucle o del switch actual; continue salta a la siguiente iteración."
},
{
  "asignatura": "Entorno Servidor",
  "tema": "Tema 3: Estructuras, funciones y formularios",
  "pregunta": "¿Cómo se crea un array asociativo en PHP (con claves de texto)?",
  "opciones": [
    "$persona = {'nombre' = 'Joel'};",
    "$persona = array('nombre' -> 'Joel');",
    "$persona = ['nombre' : 'Joel', 'edad' : 37];",
    "$persona = ['nombre' => 'Joel', 'edad' => 37];"
  ],
  "correcta": 3,
  "explicacion": "En PHP los pares clave-valor de un array asociativo se escriben con la flecha doble =>."
},
{
  "asignatura": "Entorno Servidor",
  "tema": "Tema 3: Estructuras, funciones y formularios",
  "pregunta": "¿Qué función devuelve el número de elementos que contiene un array en PHP?",
  "opciones": [
    "count($array)",
    "sizeOfArray($array)",
    "len($array)",
    "$array.length"
  ],
  "correcta": 0,
  "explicacion": "count() (o su alias sizeof()) devuelve la cantidad de elementos del array."
},
{
  "asignatura": "Entorno Servidor",
  "tema": "Tema 3: Estructuras, funciones y formularios",
  "pregunta": "¿Cómo se define una función propia en PHP?",
  "opciones": [
    "def calcularTotal($a, $b): return $a + $b",
    "func calcularTotal($a, $b) => $a + $b",
    "function calcularTotal($a, $b) { return $a + $b; }",
    "method calcularTotal($a, $b) { }"
  ],
  "correcta": 2,
  "explicacion": "Se usa la palabra clave function seguida del nombre, parámetros entre paréntesis y llaves."
},
{
  "asignatura": "Entorno Servidor",
  "tema": "Tema 3: Estructuras, funciones y formularios",
  "pregunta": "¿Qué diferencia hay entre incluir un archivo externo con 'include' y con 'require' en PHP?",
  "opciones": [
    "Son idénticos en todos los casos",
    "Si el archivo no existe, include emite un aviso (warning) y continúa; require produce un error fatal y detiene la ejecución",
    "require solo sirve para archivos CSS",
    "include detiene siempre la ejecución y require no"
  ],
  "correcta": 1,
  "explicacion": "require (y require_once) es ideal para archivos críticos como la conexión a la base de datos."
},
{
  "asignatura": "Entorno Servidor",
  "tema": "Tema 3: Estructuras, funciones y formularios",
  "pregunta": "¿Para qué sirve la variante require_once (o include_once) en PHP?",
  "opciones": [
    "Para borrar el archivo tras leerlo",
    "Para ejecutar el archivo solo una vez al año",
    "Para incluir únicamente la primera línea del archivo",
    "Para asegurarse de que el archivo se incluya una sola vez y evitar errores de redeclaración de funciones o clases"
  ],
  "correcta": 3,
  "explicacion": "Si el archivo ya fue cargado antes, PHP lo omite en lugar de volver a cargarlo."
},
{
  "asignatura": "Entorno Servidor",
  "tema": "Tema 3: Estructuras, funciones y formularios",
  "pregunta": "¿Cuál de las siguientes afirmaciones sobre los métodos HTTP GET y POST es CORRECTA?",
  "opciones": [
    "POST es exclusivamente para solicitar imágenes",
    "GET permite subir archivos pesados de varios gigabytes en la URL",
    "NO codifican/envían la información de igual forma: GET la adjunta visible en la URL y POST la envía en el cuerpo de la petición",
    "GET y POST codifican y envían exactamente igual la información en la URL"
  ],
  "correcta": 2,
  "explicacion": "Por eso la afirmación de que GET y POST codifican de idéntica forma es falsa: GET va en la URL (con límite de longitud) y POST en el body."
},
{
  "asignatura": "Entorno Servidor",
  "tema": "Tema 3: Estructuras, funciones y formularios",
  "pregunta": "¿Qué variable superglobal de PHP recoge los datos enviados por un formulario con method=\"POST\"?",
  "opciones": [
    "$_FORM",
    "$_BODY",
    "$_GET",
    "$_POST"
  ],
  "correcta": 3,
  "explicacion": "$_POST es un array asociativo cuyas claves coinciden con el atributo name de cada campo."
},
{
  "asignatura": "Entorno Servidor",
  "tema": "Tema 3: Estructuras, funciones y formularios",
  "pregunta": "¿Qué variable superglobal de PHP recoge los parámetros pasados en la URL (query string, ej. ?id=5)?",
  "opciones": [
    "$_GET",
    "$_URL",
    "$_SESSION",
    "$_POST"
  ],
  "correcta": 0,
  "explicacion": "$_GET['id'] devolvería '5' en ese ejemplo."
},
{
  "asignatura": "Entorno Servidor",
  "tema": "Tema 3: Estructuras, funciones y formularios",
  "pregunta": "¿Qué atributo HTML de un <input> determina la clave con la que llegará su valor a $_POST o $_GET en PHP?",
  "opciones": [
    "class",
    "id",
    "name",
    "placeholder"
  ],
  "correcta": 2,
  "explicacion": "Sin el atributo name=\"...\", el campo del formulario no se envía al servidor."
},
{
  "asignatura": "Entorno Servidor",
  "tema": "Tema 3: Estructuras, funciones y formularios",
  "pregunta": "¿Qué función de PHP se usa habitualmente antes de leer $_POST['campo'] para comprobar si esa clave existe y no es null?",
  "opciones": [
    "isset($_POST['campo'])",
    "hasKey($_POST['campo'])",
    "exists($_POST['campo'])",
    "defined($_POST['campo'])"
  ],
  "correcta": 0,
  "explicacion": "isset() evita avisos de 'Undefined array key' cuando aún no se ha enviado el formulario."
},
{
  "asignatura": "Entorno Servidor",
  "tema": "Tema 3: Estructuras, funciones y formularios",
  "pregunta": "¿Qué comprueba la función empty($valor) en PHP?",
  "opciones": [
    "Comprueba si un archivo existe en el disco",
    "Si una variable no existe o su valor se considera vacío ('', 0, null, false, [])",
    "Devuelve siempre true si es un número",
    "Borra el contenido de la variable"
  ],
  "correcta": 1,
  "explicacion": "empty() es muy útil para detectar campos obligatorios sin rellenar."
},
{
  "asignatura": "Entorno Servidor",
  "tema": "Tema 3: Estructuras, funciones y formularios",
  "pregunta": "¿Qué función de PHP limpia espacios en blanco sobrantes al principio y al final de una cadena introducida en un formulario?",
  "opciones": [
    "cut()",
    "strip()",
    "clean()",
    "trim()"
  ],
  "correcta": 3,
  "explicacion": "trim($texto) elimina espacios, tabulaciones y saltos de línea en los extremos."
},
{
  "asignatura": "Entorno Servidor",
  "tema": "Tema 3: Estructuras, funciones y formularios",
  "pregunta": "¿Para qué sirve la función htmlspecialchars() al mostrar en pantalla datos enviados por un usuario?",
  "opciones": [
    "Cifra la contraseña en la base de datos",
    "Convierte caracteres especiales (<, >, \", &) en entidades HTML para prevenir ataques XSS",
    "Elimina todas las vocales del texto",
    "Envía un correo electrónico"
  ],
  "correcta": 1,
  "explicacion": "Escapar la salida con htmlspecialchars() impide que el navegador ejecute código HTML/JS malicioso inyectado."
},
{
  "asignatura": "Entorno Servidor",
  "tema": "Tema 3: Estructuras, funciones y formularios",
  "pregunta": "¿Qué variable superglobal de PHP contiene información sobre archivos subidos mediante un formulario (<input type=\"file\">)?",
  "opciones": [
    "$_SERVER",
    "$_POST",
    "$_UPLOAD",
    "$_FILES"
  ],
  "correcta": 3,
  "explicacion": "Para subir ficheros, además, el formulario debe llevar enctype=\"multipart/form-data\" y method=\"POST\"."
},
{
  "asignatura": "Entorno Servidor",
  "tema": "Tema 3: Estructuras, funciones y formularios",
  "pregunta": "¿Qué superglobal de PHP permite saber si la petición actual llegó por GET o POST mediante $_SERVER['REQUEST_METHOD']?",
  "opciones": [
    "$_SERVER",
    "$_ENV",
    "$_FILES",
    "$_COOKIE"
  ],
  "correcta": 0,
  "explicacion": "$_SERVER contiene información del entorno del servidor y de la petición HTTP actual."
},
{
  "asignatura": "Entorno Servidor",
  "tema": "Tema 3: Estructuras, funciones y formularios",
  "pregunta": "¿Qué tres sintaxis de comentarios admite PHP según el temario?",
  "opciones": [
    "PHP no admite comentarios",
    "// para una línea, # para una línea y /* ... */ para varias líneas",
    "Únicamente <!-- ... -->",
    "Solo -- como en SQL"
  ],
  "correcta": 1,
  "explicacion": "PHP soporta // y # para comentarios de una línea, y /* ... */ para bloques multilínea."
},
{
  "asignatura": "Entorno Servidor",
  "tema": "Tema 3: Estructuras, funciones y formularios",
  "pregunta": "¿Qué ocurre si generas filas de una tabla HTML mediante un bucle PHP (por ejemplo, una factura dinámica)?",
  "opciones": [
    "No se puede mezclar HTML con bucles PHP",
    "El bucle inyecta dinámicamente las etiquetas <tr> y <td> con los cálculos en el HTML final enviado al navegador",
    "El navegador ejecuta el bucle PHP en el cliente",
    "Solo se muestra la primera fila siempre"
  ],
  "correcta": 1,
  "explicacion": "Empotrar bucles PHP en HTML es la base para renderizar listados, catálogos y facturas dinámicas."
},
{
  "asignatura": "Entorno Servidor",
  "tema": "Tema 3: Estructuras, funciones y formularios",
  "pregunta": "¿Qué función nativa de PHP permite validar fácilmente si una cadena tiene formato de email válido?",
  "opciones": [
    "check_mail_format($email)",
    "filter_var($email, FILTER_VALIDATE_EMAIL)",
    "validateEmail($email)",
    "is_email($email)"
  ],
  "correcta": 1,
  "explicacion": "filter_var() ofrece filtros integrados para validar y sanear emails, URLs, enteros, etc."
},
{
  "asignatura": "Entorno Servidor",
  "tema": "Tema 3: Estructuras, funciones y formularios",
  "pregunta": "¿Qué hace la función header('Location: panel.php'); en PHP?",
  "opciones": [
    "Redirige al navegador hacia la página panel.php (siempre que no se haya enviado salida HTML antes)",
    "Abre una ventana emergente con JavaScript",
    "Crea una cabecera <h1> en HTML",
    "Guarda una cookie automáticamente"
  ],
  "correcta": 0,
  "explicacion": "header() envía cabeceras HTTP crudas; debe llamarse antes de cualquier echo o texto HTML."
},
{
  "asignatura": "Entorno Servidor",
  "tema": "Tema 3: Estructuras, funciones y formularios",
  "pregunta": "En una función PHP, ¿cómo se pasa un parámetro por REFERENCIA para que los cambios dentro de la función afecten a la variable original?",
  "opciones": [
    "Anteponiendo & al parámetro: function doblar(&$num)",
    "En PHP siempre se pasan por referencia",
    "Usando la palabra ref delante",
    "Anteponiendo * al parámetro"
  ],
  "correcta": 0,
  "explicacion": "Por defecto PHP pasa valores por copia; añadir & permite modificar directamente la variable original."
},
{
  "asignatura": "Entorno Servidor",
  "tema": "Tema 4: Sesiones, cookies y seguridad",
  "pregunta": "¿Qué mecanismo principal permite mantener el estado y los datos de un cliente entre distintas páginas (como en un carrito o banco)?",
  "opciones": [
    "El archivo robots.txt",
    "Las hojas CSS",
    "Las sesiones",
    "Los comentarios PHP"
  ],
  "correcta": 2,
  "explicacion": "Las sesiones mantienen el estado del usuario en el servidor a lo largo de múltiples peticiones HTTP."
},
{
  "asignatura": "Entorno Servidor",
  "tema": "Tema 4: Sesiones, cookies y seguridad",
  "pregunta": "¿Qué función debe llamarse al principio de cada script PHP antes de leer o escribir variables en $_SESSION?",
  "opciones": [
    "init_session()",
    "start_session()",
    "session_open()",
    "session_start()"
  ],
  "correcta": 3,
  "explicacion": "session_start() inicia una nueva sesión o reanuda la existente basándose en el identificador de sesión."
},
{
  "asignatura": "Entorno Servidor",
  "tema": "Tema 4: Sesiones, cookies y seguridad",
  "pregunta": "¿Dónde se almacenan los datos reales guardados dentro del array $_SESSION?",
  "opciones": [
    "En la tarjeta gráfica del navegador",
    "Dentro del archivo index.html",
    "En texto plano dentro de la URL",
    "En el servidor (el cliente solo guarda habitualmente el ID de sesión en una cookie)"
  ],
  "correcta": 3,
  "explicacion": "Guardar los datos en servidor hace a las sesiones mucho más seguras que almacenar datos sensibles en cookies."
},
{
  "asignatura": "Entorno Servidor",
  "tema": "Tema 4: Sesiones, cookies y seguridad",
  "pregunta": "¿Qué función se utiliza en PHP para destruir la sesión en el servidor cuando el usuario cierra sesión (logout)?",
  "opciones": [
    "close_session()",
    "session_destroy()",
    "session_delete()",
    "remove_session()"
  ],
  "correcta": 1,
  "explicacion": "Suele combinarse con session_unset() (o $_SESSION = []) y session_destroy() para cerrar la sesión limpiamente."
},
{
  "asignatura": "Entorno Servidor",
  "tema": "Tema 4: Sesiones, cookies y seguridad",
  "pregunta": "¿Cómo se llama habitualmente la cookie por defecto que utiliza PHP para identificar la sesión de un usuario?",
  "opciones": [
    "PHPSESSID",
    "SESSION_KEY",
    "USER_TOKEN",
    "PHP_AUTH"
  ],
  "correcta": 0,
  "explicacion": "PHPSESSID transporta el identificador único de sesión entre cliente y servidor."
},
{
  "asignatura": "Entorno Servidor",
  "tema": "Tema 4: Sesiones, cookies y seguridad",
  "pregunta": "¿Dónde se almacenan físicamente las cookies (galletas)?",
  "opciones": [
    "En el navegador del cliente",
    "En el router del proveedor",
    "En el servidor DNS",
    "Exclusivamente en las tablas de MySQL"
  ],
  "correcta": 0,
  "explicacion": "Las cookies son pequeños archivos de texto que el servidor envía y el navegador guarda en el equipo del usuario."
},
{
  "asignatura": "Entorno Servidor",
  "tema": "Tema 4: Sesiones, cookies y seguridad",
  "pregunta": "¿Qué función de PHP se utiliza para crear o enviar una cookie al navegador del cliente?",
  "opciones": [
    "setcookie()",
    "cookie_start()",
    "create_cookie()",
    "addCookie()"
  ],
  "correcta": 0,
  "explicacion": "setcookie('nombre', 'valor', expiracion) envía la cabecera Set-Cookie al navegador."
},
{
  "asignatura": "Entorno Servidor",
  "tema": "Tema 4: Sesiones, cookies y seguridad",
  "pregunta": "¿Cómo se elimina una cookie en PHP desde el servidor para que el navegador la borre?",
  "opciones": [
    "Volviendo a llamar a setcookie() con una fecha de expiración pasada, ej. time() - 1 (y unset($_COOKIE['nombre']))",
    "Cerrando Apache",
    "Poniendo $_COOKIE = null únicamente",
    "Usando delete_cookie('nombre')"
  ],
  "correcta": 0,
  "explicacion": "Establecer un tiempo pasado (time() - 1 o time() - 3600) indica al navegador que la cookie ha caducado."
},
{
  "asignatura": "Entorno Servidor",
  "tema": "Tema 4: Sesiones, cookies y seguridad",
  "pregunta": "¿Qué variable superglobal de PHP permite leer las cookies enviadas por el navegador en la petición?",
  "opciones": [
    "$_GET",
    "$_COOKIE",
    "$_SESSION",
    "$_CLIENT"
  ],
  "correcta": 1,
  "explicacion": "$_COOKIE['nombre'] recupera el valor de la cookie enviada por el cliente."
},
{
  "asignatura": "Entorno Servidor",
  "tema": "Tema 4: Sesiones, cookies y seguridad",
  "pregunta": "En seguridad web, ¿qué es una ACL?",
  "opciones": [
    "Un motor de bases de datos",
    "Un tipo de bucle en PHP",
    "Una lista de permisos (Access Control List) que define qué usuarios o roles pueden acceder a cada recurso",
    "Un protocolo para enviar correos"
  ],
  "correcta": 2,
  "explicacion": "Una ACL controla la autorización detallando los permisos permitidos o denegados sobre cada recurso."
},
{
  "asignatura": "Entorno Servidor",
  "tema": "Tema 4: Sesiones, cookies y seguridad",
  "pregunta": "¿Qué diferencia existe entre autenticación y autorización en una aplicación web?",
  "opciones": [
    "Autenticación verifica quién es el usuario (login); autorización comprueba qué permisos tiene para hacer una acción",
    "Son exactamente lo mismo",
    "Autorización es escribir la contraseña y autenticación es cambiar el color",
    "Autenticación solo se usa en webs estáticas"
  ],
  "correcta": 0,
  "explicacion": "Primero se autentica la identidad y luego se autoriza el acceso según su rol o ACL."
},
{
  "asignatura": "Entorno Servidor",
  "tema": "Tema 4: Sesiones, cookies y seguridad",
  "pregunta": "¿Qué relación existe entre usuarios, perfiles y roles en el control de acceso?",
  "opciones": [
    "Los roles solo sirven para elegir el idioma",
    "Un rol agrupa un conjunto de permisos que se asignan a usuarios o perfiles para gestionar la seguridad de forma ordenada",
    "Un perfil impide iniciar sesión",
    "Cada usuario debe tener su propia base de datos separada"
  ],
  "correcta": 1,
  "explicacion": "Agrupar permisos en roles (admin, editor, invitado) simplifica enormemente la gestión de seguridad."
},
{
  "asignatura": "Entorno Servidor",
  "tema": "Tema 4: Sesiones, cookies y seguridad",
  "pregunta": "¿Qué función nativa de PHP es la recomendada actualmente para generar un hash seguro de una contraseña antes de guardarla en BD?",
  "opciones": [
    "md5()",
    "password_hash()",
    "sha1()",
    "base64_encode()"
  ],
  "correcta": 1,
  "explicacion": "password_hash() utiliza algoritmos modernos (bcrypt/Argon2) con sal aleatoria automática."
},
{
  "asignatura": "Entorno Servidor",
  "tema": "Tema 4: Sesiones, cookies y seguridad",
  "pregunta": "¿Qué función de PHP se usa durante el login para comprobar si una contraseña coincide con el hash guardado por password_hash()?",
  "opciones": [
    "hash_compare()",
    "password_verify()",
    "password_check()",
    "md5_verify()"
  ],
  "correcta": 1,
  "explicacion": "password_verify($claveIntroducida, $hashGuardado) devuelve true si coinciden."
},
{
  "asignatura": "Entorno Servidor",
  "tema": "Tema 4: Sesiones, cookies y seguridad",
  "pregunta": "¿Por qué NUNCA deben guardarse las contraseñas en texto plano en la base de datos?",
  "opciones": [
    "Porque ocupan menos espacio cifradas",
    "Porque PHP no puede comparar strings",
    "Porque MySQL no admite texto",
    "Porque si hay una fuga de datos, cualquier atacante obtendría todas las claves reales de los usuarios"
  ],
  "correcta": 3,
  "explicacion": "Almacenar hashes seguros con sal protege las credenciales incluso ante un robo de la base de datos."
},
{
  "asignatura": "Entorno Servidor",
  "tema": "Tema 4: Sesiones, cookies y seguridad",
  "pregunta": "¿Qué atributo de seguridad en una cookie impide que pueda ser leída desde JavaScript (protegiendo frente a robo por XSS)?",
  "opciones": [
    "NoCache",
    "Visible",
    "Public",
    "HttpOnly"
  ],
  "correcta": 3,
  "explicacion": "HttpOnly hace que la cookie solo viaje en cabeceras HTTP y sea inaccesible para document.cookie."
},
{
  "asignatura": "Entorno Servidor",
  "tema": "Tema 4: Sesiones, cookies y seguridad",
  "pregunta": "¿Qué atributo de una cookie indica al navegador que solo debe enviarla a través de conexiones cifradas HTTPS?",
  "opciones": [
    "PrivateKey",
    "Secure",
    "LocalOnly",
    "EncryptAll"
  ],
  "correcta": 1,
  "explicacion": "El flag Secure evita que la cookie viaje en texto plano por HTTP."
},
{
  "asignatura": "Entorno Servidor",
  "tema": "Tema 4: Sesiones, cookies y seguridad",
  "pregunta": "¿Qué buena práctica se recomienda realizar en PHP justo después de un inicio de sesión exitoso para prevenir ataques de fijación de sesión?",
  "opciones": [
    "Desactivar HTTPS",
    "Regenerar el ID de sesión con session_regenerate_id(true)",
    "Mostrar el ID de sesión en la URL",
    "Borrar la base de datos"
  ],
  "correcta": 1,
  "explicacion": "session_regenerate_id(true) asigna un nuevo identificador y borra el antiguo."
},
{
  "asignatura": "Entorno Servidor",
  "tema": "Tema 4: Sesiones, cookies y seguridad",
  "pregunta": "¿Qué ataque consiste en engañar al navegador de un usuario autenticado para que envíe una petición no deseada a otra web donde tiene sesión abierta?",
  "opciones": [
    "CSRF (Cross-Site Request Forgery)",
    "DNS Caching",
    "SEO",
    "CSS Grid"
  ],
  "correcta": 0,
  "explicacion": "Se mitiga usando tokens CSRF únicos en los formularios y el atributo SameSite en cookies."
},
{
  "asignatura": "Entorno Servidor",
  "tema": "Tema 4: Sesiones, cookies y seguridad",
  "pregunta": "¿Qué riesgo conlleva guardar el rol del usuario (ej. 'admin') únicamente en una cookie sin validar en el servidor?",
  "opciones": [
    "La web cargará más lento",
    "No existe ningún riesgo",
    "Se borrará el archivo CSS",
    "El usuario puede manipular fácilmente la cookie en su navegador y escalar privilegios"
  ],
  "correcta": 3,
  "explicacion": "Todo lo que viene del cliente (incluidas cookies) puede ser alterado por el usuario."
},
{
  "asignatura": "Entorno Servidor",
  "tema": "Tema 4: Sesiones, cookies y seguridad",
  "pregunta": "Según el temario, ¿para qué sirven las pruebas y la depuración en el desarrollo de aplicaciones web?",
  "opciones": [
    "Para ocultar fallos sin corregirlos",
    "Para comprobar que el código funciona según lo esperado, localizar errores a tiempo y seguir la ejecución paso a paso",
    "Para evitar documentar el proyecto",
    "Solo se hacen cuando la web ya ha fallado en producción"
  ],
  "correcta": 1,
  "explicacion": "Depurar y probar garantiza la calidad y estabilidad antes de publicar."
},
{
  "asignatura": "Entorno Servidor",
  "tema": "Tema 4: Sesiones, cookies y seguridad",
  "pregunta": "¿Qué herramienta de depuración muy popular en PHP permite poner puntos de interrupción (breakpoints) y ver variables paso a paso en VS Code?",
  "opciones": [
    "WinZip",
    "Photoshop",
    "Xdebug",
    "FileZilla"
  ],
  "correcta": 2,
  "explicacion": "Xdebug es la extensión estándar de depuración y perfilado para PHP."
},
{
  "asignatura": "Entorno Servidor",
  "tema": "Tema 4: Sesiones, cookies y seguridad",
  "pregunta": "¿Qué ocurre en PHP si intentas llamar a session_start() o setcookie() DESPUÉS de haber impreso texto HTML con echo?",
  "opciones": [
    "Se traduce a JavaScript",
    "Se produce un aviso de 'headers already sent' porque las cabeceras HTTP ya se enviaron",
    "Se borra el disco duro",
    "Se corrige automáticamente sin aviso"
  ],
  "correcta": 1,
  "explicacion": "Las funciones que modifican cabeceras HTTP (header, setcookie, session_start) deben ir antes de cualquier salida."
},
{
  "asignatura": "Entorno Servidor",
  "tema": "Tema 4: Sesiones, cookies y seguridad",
  "pregunta": "¿Por qué conviene desactivar display_errors en producción y registrar los errores en un archivo de log?",
  "opciones": [
    "Para no revelar rutas internas, nombres de tablas o detalles técnicos a posibles atacantes",
    "Porque Apache prohíbe los logs",
    "Porque en producción nunca ocurren errores",
    "Para que PHP funcione más despacio"
  ],
  "correcta": 0,
  "explicacion": "Mostrar errores detallados en pantalla ayuda a depurar en local, pero supone una fuga de información en producción."
},
{
  "asignatura": "Entorno Servidor",
  "tema": "Tema 4: Sesiones, cookies y seguridad",
  "pregunta": "¿Qué tipo de cookie desaparece automáticamente cuando el usuario cierra el navegador?",
  "opciones": [
    "Cookie de base de datos",
    "Cookie de sesión (sin fecha de expiración explícita)",
    "Cookie de servidor",
    "Cookie persistente de 1 año"
  ],
  "correcta": 1,
  "explicacion": "Si no se indica tiempo de expiración en setcookie(), la cookie solo vive durante la sesión del navegador."
},
{
  "asignatura": "Entorno Servidor",
  "tema": "Tema 5: Separación lógica de negocio (MVC)",
  "pregunta": "¿Cuáles son las tres capas principales de una aplicación web según el patrón de separación por responsabilidades?",
  "opciones": [
    "Programación, Hosting y Dominio",
    "Router, Cable y Monitor",
    "HTML, Imágenes y Sonido",
    "Presentación, Lógica de negocio y Datos"
  ],
  "correcta": 3,
  "explicacion": "La separación en capas distingue Presentación (Vista), Lógica de negocio (Controlador/Modelo) y Datos."
},
{
  "asignatura": "Entorno Servidor",
  "tema": "Tema 5: Separación lógica de negocio (MVC)",
  "pregunta": "¿Cuál de las siguientes capas NO forma parte de una web según el patrón Modelo-Vista-Controlador?",
  "opciones": [
    "Lógica de negocio",
    "Programación",
    "Datos",
    "Presentación"
  ],
  "correcta": 1,
  "explicacion": "Las tres capas del patrón son Presentación, Lógica de negocio y Datos; 'Programación' no es una capa."
},
{
  "asignatura": "Entorno Servidor",
  "tema": "Tema 5: Separación lógica de negocio (MVC)",
  "pregunta": "¿Qué significan las siglas MVC?",
  "opciones": [
    "Modelo - Vista - Controlador",
    "Memoria - Vídeo - Caché",
    "Módulo - Variable - Clase",
    "MySQL - Virtual - Cliente"
  ],
  "correcta": 0,
  "explicacion": "MVC es uno de los patrones arquitectónicos más usados en aplicaciones web modernas."
},
{
  "asignatura": "Entorno Servidor",
  "tema": "Tema 5: Separación lógica de negocio (MVC)",
  "pregunta": "En el patrón MVC, ¿de qué se encarga el MODELO?",
  "opciones": [
    "De dibujar los botones en el navegador",
    "De los colores y tipografías CSS",
    "De escuchar clics de ratón en el cliente",
    "De los datos, las reglas de negocio y la comunicación con la base de datos"
  ],
  "correcta": 3,
  "explicacion": "El Modelo encapsula los datos y la lógica de dominio independientemente de cómo se muestren."
},
{
  "asignatura": "Entorno Servidor",
  "tema": "Tema 5: Separación lógica de negocio (MVC)",
  "pregunta": "En el patrón MVC, ¿de qué se encarga la VISTA?",
  "opciones": [
    "De presentar los datos al usuario (interfaz HTML/CSS/plantillas) sin contener lógica de negocio compleja",
    "De ejecutar sentencias SQL directamente contra la BD",
    "De configurar el servidor Apache",
    "De cifrar las contraseñas en la BD"
  ],
  "correcta": 0,
  "explicacion": "La Vista es la capa de presentación encargada de mostrar la información de forma clara."
},
{
  "asignatura": "Entorno Servidor",
  "tema": "Tema 5: Separación lógica de negocio (MVC)",
  "pregunta": "En el patrón MVC, ¿qué papel cumple el CONTROLADOR?",
  "opciones": [
    "Sustituye al navegador web",
    "Recibe la petición del usuario, coordina al Modelo para obtener o modificar datos y selecciona la Vista a renderizar",
    "Define únicamente la paleta de colores",
    "Almacena las tablas SQL en disco"
  ],
  "correcta": 1,
  "explicacion": "El Controlador actúa como intermediario entre las peticiones del usuario, el Modelo y la Vista."
},
{
  "asignatura": "Entorno Servidor",
  "tema": "Tema 5: Separación lógica de negocio (MVC)",
  "pregunta": "¿Cuál es la mayor ventaja de separar la lógica de negocio del código de presentación?",
  "opciones": [
    "Impide hacer pruebas unitarias",
    "Hace que la web no necesite CSS",
    "Facilita el mantenimiento, la reutilización de código y permite que diseñadores y programadores trabajen en paralelo",
    "Obliga a mezclar SQL y HTML en un solo archivo gigante"
  ],
  "correcta": 2,
  "explicacion": "Desacoplar capas permite cambiar el diseño sin tocar la lógica de negocio y viceversa."
},
{
  "asignatura": "Entorno Servidor",
  "tema": "Tema 5: Separación lógica de negocio (MVC)",
  "pregunta": "¿Qué es el 'código espagueti' que se intenta evitar aplicando separación de capas?",
  "opciones": [
    "Un framework moderno de PHP",
    "Una técnica de optimización de imágenes",
    "Un patrón de diseño recomendado",
    "Código desordenado donde se mezclan consultas SQL, lógica PHP y etiquetas HTML sin estructura clara"
  ],
  "correcta": 3,
  "explicacion": "Mezclar todo en un mismo archivo dificulta enormemente depurar, escalar y mantener la aplicación."
},
{
  "asignatura": "Entorno Servidor",
  "tema": "Tema 5: Separación lógica de negocio (MVC)",
  "pregunta": "Según el solucionario del temario, ¿es cierto que 'en ningún caso se aconseja tratar de dividir el código en funcionalidades'?",
  "opciones": [
    "Verdadero: dividir el código rompe el servidor Apache",
    "Solo se divide en páginas estáticas",
    "Verdadero: todo debe ir en un único bloque sin funciones",
    "Falso: dividir el código en funcionalidades/módulos es muy aconsejable para mejorar claridad y mantenimiento"
  ],
  "correcta": 3,
  "explicacion": "Modularizar en funcionalidades pequeñas y reutilizables es una buena práctica esencial."
},
{
  "asignatura": "Entorno Servidor",
  "tema": "Tema 5: Separación lógica de negocio (MVC)",
  "pregunta": "¿Qué son los 'controles de servidor web' según el temario?",
  "opciones": [
    "Un tipo de cable de red",
    "Un antivirus instalado en el navegador",
    "Los botones físicos de encendido del servidor",
    "Un estándar formado por un conjunto de controles con funciones muy específicas que se procesan en el servidor para generar interfaz"
  ],
  "correcta": 3,
  "explicacion": "Permiten encapsular elementos reutilizables de interfaz y comportamiento gestionados desde el servidor (muy típicos en ASP.NET o frameworks)."
},
{
  "asignatura": "Entorno Servidor",
  "tema": "Tema 5: Separación lógica de negocio (MVC)",
  "pregunta": "¿Para qué sirve un motor de plantillas (como Twig, Blade o Smarty) en aplicaciones PHP?",
  "opciones": [
    "Para crear bases de datos relacionales",
    "Para sustituir al servidor Apache",
    "Para enviar archivos por FTP",
    "Para separar limpiamente el diseño HTML de la lógica PHP usando una sintaxis sencilla y segura en las vistas"
  ],
  "correcta": 3,
  "explicacion": "Los motores de plantillas limpian las vistas, facilitan herencia de layouts y suelen escapar salidas automáticamente."
},
{
  "asignatura": "Entorno Servidor",
  "tema": "Tema 5: Separación lógica de negocio (MVC)",
  "pregunta": "¿Qué es un 'Front Controller' (Controlador Frontal) en muchas arquitecturas MVC en PHP?",
  "opciones": [
    "Un único punto de entrada (como index.php) que recibe todas las peticiones y las enruta al controlador adecuado",
    "Un archivo CSS que controla la portada",
    "El teclado del usuario",
    "Una tabla de la base de datos"
  ],
  "correcta": 0,
  "explicacion": "Centraliza enrutamiento, seguridad, sesiones y carga de dependencias en un solo punto."
},
{
  "asignatura": "Entorno Servidor",
  "tema": "Tema 5: Separación lógica de negocio (MVC)",
  "pregunta": "¿Qué componente en MVC traduce una URL amigable (ej. /productos/ver/15) en la llamada a un controlador y método concretos?",
  "opciones": [
    "El motor de CSS",
    "El enrutador (Router)",
    "El archivo de cookies",
    "El servidor DNS"
  ],
  "correcta": 1,
  "explicacion": "El Router analiza la ruta y el verbo HTTP para despachar la petición al controlador correspondiente."
},
{
  "asignatura": "Entorno Servidor",
  "tema": "Tema 5: Separación lógica de negocio (MVC)",
  "pregunta": "¿Cuál de estos es un framework PHP muy popular basado en el patrón MVC?",
  "opciones": [
    "Laravel (o Symfony)",
    "Bootstrap",
    "SASS",
    "jQuery"
  ],
  "correcta": 0,
  "explicacion": "Laravel y Symfony estructuran aplicaciones PHP profesionales siguiendo MVC y buenas prácticas."
},
{
  "asignatura": "Entorno Servidor",
  "tema": "Tema 5: Separación lógica de negocio (MVC)",
  "pregunta": "¿Qué ventaja aporta el principio de 'bajo acoplamiento' entre capas?",
  "opciones": [
    "Duplica todo el código en cada archivo",
    "Cambiar una capa (por ejemplo, pasar de MySQL a PostgreSQL o renovar la vista) afecta lo mínimo posible al resto",
    "Impide usar funciones",
    "Hace que todas las clases dependan unas de otras"
  ],
  "correcta": 1,
  "explicacion": "Cuanto menor es el acoplamiento, más fácil es evolucionar y probar cada componente por separado."
},
{
  "asignatura": "Entorno Servidor",
  "tema": "Tema 5: Separación lógica de negocio (MVC)",
  "pregunta": "¿Qué significa el principio de 'alta cohesión' al diseñar módulos o clases?",
  "opciones": [
    "Que las variables no tienen nombre",
    "Que una sola clase hace absolutamente todo el programa",
    "Que cada módulo o clase tiene una responsabilidad clara y bien enfocada",
    "Que el código no lleva comentarios"
  ],
  "correcta": 2,
  "explicacion": "Alta cohesión y bajo acoplamiento son dos pilares clásicos del buen diseño de software."
},
{
  "asignatura": "Entorno Servidor",
  "tema": "Tema 5: Separación lógica de negocio (MVC)",
  "pregunta": "¿En qué capa de MVC debería colocarse el cálculo del IVA o los descuentos de un pedido?",
  "opciones": [
    "En el atributo alt de una imagen",
    "En la lógica de negocio (Modelo / capa de servicios), nunca en la Vista",
    "En el pie de página HTML",
    "En un archivo CSS"
  ],
  "correcta": 1,
  "explicacion": "Las reglas de negocio pertenecen al Modelo/Servicios para reutilizarlas y mantenerlas consistentes."
},
{
  "asignatura": "Entorno Servidor",
  "tema": "Tema 5: Separación lógica de negocio (MVC)",
  "pregunta": "¿Cómo fluye normalmente una petición en el patrón MVC clásico?",
  "opciones": [
    "Vista -> Servidor DNS -> Usuario",
    "Usuario -> Controlador -> Modelo -> Controlador -> Vista -> Usuario",
    "Usuario -> Base de datos -> CSS -> Usuario",
    "Modelo -> Navegador -> Controlador"
  ],
  "correcta": 1,
  "explicacion": "El Controlador recibe la petición, pide/manipula datos en el Modelo y pasa el resultado a la Vista."
},
{
  "asignatura": "Entorno Servidor",
  "tema": "Tema 5: Separación lógica de negocio (MVC)",
  "pregunta": "¿Qué función cumple Composer en proyectos modernos de PHP con arquitectura modular?",
  "opciones": [
    "Servidor de correo SMTP",
    "Editor de imágenes vectoriales",
    "Gestor de dependencias y autocarga de clases (autoloading PSR-4)",
    "Navegador web de pruebas"
  ],
  "correcta": 2,
  "explicacion": "Composer instala librerías externas y automatiza la carga de clases sin llenar el código de require manuales."
},
{
  "asignatura": "Entorno Servidor",
  "tema": "Tema 5: Separación lógica de negocio (MVC)",
  "pregunta": "¿Qué beneficios aportan los tests globales y unitarios en una arquitectura separada por capas?",
  "opciones": [
    "Hacen innecesario usar bases de datos",
    "Solo sirven para comprobar el color de fondo",
    "Sustituyen por completo al servidor web",
    "Permiten verificar cada servicio y componente de forma aislada y detectar regresiones al modificar código"
  ],
  "correcta": 3,
  "explicacion": "Probar unidades y flujos globales asegura que los cambios no rompan funcionalidades previas."
},
{
  "asignatura": "Entorno Servidor",
  "tema": "Tema 5: Separación lógica de negocio (MVC)",
  "pregunta": "¿Qué herramienta es el estándar en PHP para escribir y ejecutar pruebas unitarias automatizadas?",
  "opciones": [
    "FileZilla",
    "PHPUnit",
    "phpMyAdmin",
    "XAMPP"
  ],
  "correcta": 1,
  "explicacion": "PHPUnit permite definir aserciones y comprobar automáticamente que las clases y métodos cumplen su cometido."
},
{
  "asignatura": "Entorno Servidor",
  "tema": "Tema 5: Separación lógica de negocio (MVC)",
  "pregunta": "¿Por qué es útil usar espacios de nombres (namespaces) en PHP cuando una aplicación crece?",
  "opciones": [
    "Para cambiar el idioma del navegador",
    "Para ocultar el dominio web",
    "Para organizar clases lógicamente y evitar colisiones entre dos clases con el mismo nombre",
    "Para acelerar la velocidad del Wi-Fi"
  ],
  "correcta": 2,
  "explicacion": "Los namespaces actúan como carpetas lógicas que evitan conflictos entre código propio y librerías."
},
{
  "asignatura": "Entorno Servidor",
  "tema": "Tema 5: Separación lógica de negocio (MVC)",
  "pregunta": "¿Cuál de estos archivos es típico encontrar en una carpeta de configuración separada en un proyecto PHP?",
  "opciones": [
    "Imágenes PNG del banner",
    "Parámetros de conexión a BD y variables de entorno (.env / config.php) fuera de las vistas",
    "Videos MP4",
    "Comentarios de usuarios"
  ],
  "correcta": 1,
  "explicacion": "Aislar la configuración facilita mover el proyecto de desarrollo local a producción sin tocar el código."
},
{
  "asignatura": "Entorno Servidor",
  "tema": "Tema 5: Separación lógica de negocio (MVC)",
  "pregunta": "¿Qué buena práctica se recomienda respecto a la lógica dentro de las Vistas en MVC?",
  "opciones": [
    "Limitarla a lo mínimo necesario para mostrar datos (bucles simples e condicionales de presentación)",
    "Meter todas las consultas SQL y conexiones PDO dentro de la vista",
    "No mostrar nunca variables dinámicas en la vista",
    "Escribir todo el CSS en línea"
  ],
  "correcta": 0,
  "explicacion": "Mantener las vistas 'ligeras' hace que el código sea limpio y fácil de modificar por diseñadores."
},
{
  "asignatura": "Entorno Servidor",
  "tema": "Tema 5: Separación lógica de negocio (MVC)",
  "pregunta": "¿Qué ocurre si necesitas ofrecer los mismos datos de tu aplicación tanto en una web HTML como en una app móvil JSON usando MVC?",
  "opciones": [
    "Debes eliminar el Controlador",
    "Reutilizas el mismo Modelo y lógica de negocio, cambiando únicamente la capa de presentación/salida",
    "Debes reescribir toda la base de datos y las reglas de negocio desde cero",
    "Es imposible con MVC"
  ],
  "correcta": 1,
  "explicacion": "Esa reutilización del Modelo para múltiples vistas (HTML, JSON, PDF) es una de las mayores virtudes de MVC."
},
{
  "asignatura": "Entorno Servidor",
  "tema": "Tema 6: Técnicas de acceso a datos",
  "pregunta": "¿Qué es un DBMS (Database Management System)?",
  "opciones": [
    "Un lenguaje de hojas de estilo",
    "Un navegador web",
    "Un sistema manejador de bases de datos formado por un conjunto de programas que gestiona su almacenamiento (ej. MySQL, Oracle, SQL Server)",
    "Un protocolo de correo electrónico"
  ],
  "correcta": 2,
  "explicacion": "El DBMS (SGBD) gestiona la creación, consulta, integridad y almacenamiento de los datos."
},
{
  "asignatura": "Entorno Servidor",
  "tema": "Tema 6: Técnicas de acceso a datos",
  "pregunta": "¿Qué es el mapeo objeto-relacional (ORM) según el temario?",
  "opciones": [
    "Una etiqueta HTML para tablas",
    "Un formato de imagen vectorial",
    "Un servidor web de Windows",
    "Una técnica que relaciona los objetos/clases de una aplicación con sus tablas correspondientes en una base de datos relacional"
  ],
  "correcta": 3,
  "explicacion": "Cada clase del modelo de dominio se mapea con una tabla en la BD; es muy usada mediante frameworks como Doctrine o Hibernate."
},
{
  "asignatura": "Entorno Servidor",
  "tema": "Tema 6: Técnicas de acceso a datos",
  "pregunta": "¿Cuál de los siguientes es un framework ORM muy conocido en PHP o Java mencionado en el temario?",
  "opciones": [
    "Bootstrap",
    "FileZilla",
    "jQuery",
    "Doctrine (PHP) o Hibernate / JPA (Java)"
  ],
  "correcta": 3,
  "explicacion": "Hibernate, Java Persistence (JPA) y Doctrine implementan el patrón ORM."
},
{
  "asignatura": "Entorno Servidor",
  "tema": "Tema 6: Técnicas de acceso a datos",
  "pregunta": "¿Qué función de la extensión mysqli en PHP abre una conexión con una base de datos MySQL?",
  "opciones": [
    "connect_sql('bd')",
    "mysql_open('bd')",
    "mysqli_connect('localhost', 'usuario', 'contraseña', 'bd')",
    "db_start('localhost')"
  ],
  "correcta": 2,
  "explicacion": "mysqli_connect() recibe el host, usuario, contraseña y nombre de la base de datos."
},
{
  "asignatura": "Entorno Servidor",
  "tema": "Tema 6: Técnicas de acceso a datos",
  "pregunta": "¿Qué ventaja principal ofrece PDO (PHP Data Objects) frente a mysqli?",
  "opciones": [
    "No admite consultas preparadas",
    "Permite conectarse a múltiples SGBD distintos (MySQL, PostgreSQL, Oracle, SQLite...) con una misma interfaz orientada a objetos",
    "Es exclusivo para bases de datos Access",
    "Solo funciona con archivos de texto plano"
  ],
  "correcta": 1,
  "explicacion": "PDO abstrae el acceso a datos, facilitando cambiar de motor de base de datos sin reescribir todas las llamadas."
},
{
  "asignatura": "Entorno Servidor",
  "tema": "Tema 6: Técnicas de acceso a datos",
  "pregunta": "¿Qué instrucción SQL se utiliza para realizar modificaciones en un conjunto de datos ya almacenados en una tabla?",
  "opciones": [
    "SELECT",
    "INSERT",
    "ALTER",
    "UPDATE"
  ],
  "correcta": 3,
  "explicacion": "UPDATE modifica registros existentes (acompañado normalmente de WHERE para no alterar toda la tabla)."
},
{
  "asignatura": "Entorno Servidor",
  "tema": "Tema 6: Técnicas de acceso a datos",
  "pregunta": "¿Qué instrucción SQL se utiliza para recuperar o consultar datos de una o más tablas?",
  "opciones": [
    "INSERT",
    "DROP",
    "SELECT",
    "DELETE"
  ],
  "correcta": 2,
  "explicacion": "SELECT obtiene un conjunto de resultados según las columnas y filtros indicados."
},
{
  "asignatura": "Entorno Servidor",
  "tema": "Tema 6: Técnicas de acceso a datos",
  "pregunta": "¿Qué instrucción SQL inserta nuevos registros (filas) en una tabla?",
  "opciones": [
    "SELECT",
    "CREATE TABLE",
    "INSERT INTO",
    "UPDATE"
  ],
  "correcta": 2,
  "explicacion": "INSERT INTO tabla (...) VALUES (...) añade nuevas filas a la tabla."
},
{
  "asignatura": "Entorno Servidor",
  "tema": "Tema 6: Técnicas de acceso a datos",
  "pregunta": "¿Qué instrucción SQL elimina registros concretos de una tabla (sin borrar la estructura de la tabla)?",
  "opciones": [
    "ALTER TABLE",
    "DROP TABLE",
    "DELETE FROM ... WHERE ...",
    "SELECT"
  ],
  "correcta": 2,
  "explicacion": "DELETE elimina filas; DROP TABLE elimina la tabla completa y su estructura."
},
{
  "asignatura": "Entorno Servidor",
  "tema": "Tema 6: Técnicas de acceso a datos",
  "pregunta": "¿Qué sucede si ejecutas un UPDATE o un DELETE sin cláusula WHERE?",
  "opciones": [
    "No modificará ninguna fila",
    "Solo afectará a la primera fila",
    "Creará una copia de seguridad automática",
    "Afectará a TODAS las filas de la tabla"
  ],
  "correcta": 3,
  "explicacion": "Olvidar el WHERE en UPDATE o DELETE es uno de los errores más peligrosos en bases de datos."
},
{
  "asignatura": "Entorno Servidor",
  "tema": "Tema 6: Técnicas de acceso a datos",
  "pregunta": "¿Qué técnica es la defensa fundamental contra ataques de inyección SQL (SQL Injection) en PHP?",
  "opciones": [
    "Usar el método GET en lugar de POST",
    "Ocultar el botón de enviar con CSS",
    "Concatenar directamente $_POST en el string SQL",
    "Utilizar consultas preparadas (prepared statements) con parámetros enlazados"
  ],
  "correcta": 3,
  "explicacion": "Las consultas preparadas separan la estructura SQL de los datos del usuario, impidiendo que se ejecute SQL inyectado."
},
{
  "asignatura": "Entorno Servidor",
  "tema": "Tema 6: Técnicas de acceso a datos",
  "pregunta": "¿Qué es una 'transacción' en una base de datos?",
  "opciones": [
    "Un estilo CSS para tablas",
    "Un conjunto de operaciones SQL que se ejecutan como una unidad indivisible: o se cumplen todas o no se aplica ninguna",
    "Una copia del archivo HTML",
    "Una única consulta SELECT de solo lectura"
  ],
  "correcta": 1,
  "explicacion": "Es fundamental en operaciones críticas como transferencias bancarias (restar de una cuenta y sumar en otra)."
},
{
  "asignatura": "Entorno Servidor",
  "tema": "Tema 6: Técnicas de acceso a datos",
  "pregunta": "¿Qué significan las siglas ACID (o ACAD en español) que garantizan las transacciones en SQL?",
  "opciones": [
    "Array, Clase, Índice y Documento",
    "Atomicidad, Consistencia, Aislamiento y Durabilidad",
    "Acceso, Código, Internet y Datos",
    "Apache, CSS, IP y Dominio"
  ],
  "correcta": 1,
  "explicacion": "Las propiedades ACID aseguran la fiabilidad e integridad de los datos ante fallos o concurrencia."
},
{
  "asignatura": "Entorno Servidor",
  "tema": "Tema 6: Técnicas de acceso a datos",
  "pregunta": "¿Cómo se denomina el mecanismo/instrucción de SQL que permite deshacer o eliminar todas las operaciones realizadas en una transacción?",
  "opciones": [
    "BEGIN TRAN",
    "DELETE TRAN",
    "ROLLBACK (ROLLBACK TRAN)",
    "COMMIT (COMMIT TRAN)"
  ],
  "correcta": 2,
  "explicacion": "ROLLBACK revierte todos los cambios de la transacción si ocurre algún error."
},
{
  "asignatura": "Entorno Servidor",
  "tema": "Tema 6: Técnicas de acceso a datos",
  "pregunta": "¿Qué instrucción confirma y hace permanentes todos los cambios realizados dentro de una transacción SQL?",
  "opciones": [
    "ROLLBACK",
    "COMMIT (COMMIT TRAN)",
    "UNDO",
    "BEGIN TRAN"
  ],
  "correcta": 1,
  "explicacion": "COMMIT consolida definitivamente las operaciones de la transacción en la base de datos."
},
{
  "asignatura": "Entorno Servidor",
  "tema": "Tema 6: Técnicas de acceso a datos",
  "pregunta": "¿Qué instrucción inicia explícitamente un bloque de transacción en SQL?",
  "opciones": [
    "COMMIT",
    "END TRAN",
    "ROLLBACK",
    "BEGIN TRAN (o START TRANSACTION)"
  ],
  "correcta": 3,
  "explicacion": "Marca el punto de inicio desde el cual las operaciones quedarán agrupadas hasta COMMIT o ROLLBACK."
},
{
  "asignatura": "Entorno Servidor",
  "tema": "Tema 6: Técnicas de acceso a datos",
  "pregunta": "¿Qué propiedad ACID garantiza que una transacción se ejecute entera o no se ejecute nada en absoluto?",
  "opciones": [
    "Atomicidad",
    "Velocidad",
    "Durabilidad",
    "Aislamiento"
  ],
  "correcta": 0,
  "explicacion": "Atomicidad = 'todo o nada'."
},
{
  "asignatura": "Entorno Servidor",
  "tema": "Tema 6: Técnicas de acceso a datos",
  "pregunta": "¿Qué propiedad ACID garantiza que, una vez confirmada (COMMIT) una transacción, sus cambios persisten incluso si falla la energía?",
  "opciones": [
    "Atomicidad",
    "Volatilidad",
    "Durabilidad",
    "Aislamiento"
  ],
  "correcta": 2,
  "explicacion": "La durabilidad asegura que los datos confirmados quedan grabados de forma permanente."
},
{
  "asignatura": "Entorno Servidor",
  "tema": "Tema 6: Técnicas de acceso a datos",
  "pregunta": "¿Por qué es importante definir permisos específicos para el usuario de BD que utiliza nuestra aplicación web?",
  "opciones": [
    "Para que cualquier visitante pueda borrar tablas con DROP",
    "Para acelerar el CSS",
    "Porque MySQL no permite usuarios con contraseña",
    "Para que la aplicación solo pueda ejecutar las operaciones estrictamente necesarias (principio de mínimo privilegio)"
  ],
  "correcta": 3,
  "explicacion": "Evitar conectar la web como usuario 'root' limita drásticamente el daño ante una posible brecha."
},
{
  "asignatura": "Entorno Servidor",
  "tema": "Tema 6: Técnicas de acceso a datos",
  "pregunta": "En PDO, ¿qué método se utiliza para preparar una consulta SQL con marcadores (? o :nombre) antes de ejecutarla?",
  "opciones": [
    "$pdo->compileSql($sql)",
    "$pdo->runRaw($sql)",
    "$pdo->openQuery($sql)",
    "$pdo->prepare($sql)"
  ],
  "correcta": 3,
  "explicacion": "Primero se llama a prepare() y después a execute() pasando los valores de forma segura."
},
{
  "asignatura": "Entorno Servidor",
  "tema": "Tema 6: Técnicas de acceso a datos",
  "pregunta": "En PDO, ¿qué método devuelve todas las filas de un conjunto de resultados como un array?",
  "opciones": [
    "readRows()",
    "selectAll()",
    "fetchAll()",
    "getAllRows()"
  ],
  "correcta": 2,
  "explicacion": "fetch() obtiene la siguiente fila una a una y fetchAll() devuelve todas las filas a la vez."
},
{
  "asignatura": "Entorno Servidor",
  "tema": "Tema 6: Técnicas de acceso a datos",
  "pregunta": "¿Qué estructura de control de PHP se recomienda usar alrededor de conexiones y consultas PDO para capturar errores de base de datos?",
  "opciones": [
    "try { ... } catch (PDOException $e) { ... }",
    "do...while",
    "if...else únicamente",
    "switch...case"
  ],
  "correcta": 0,
  "explicacion": "El bloque try-catch captura las excepciones PDOException para gestionarlas limpiamente."
},
{
  "asignatura": "Entorno Servidor",
  "tema": "Tema 6: Técnicas de acceso a datos",
  "pregunta": "¿Qué significa el acrónimo CRUD en aplicaciones web con acceso a bases de datos?",
  "opciones": [
    "Connect, Run, Upload, Download",
    "Create, Read, Update, Delete (Crear, Leer, Actualizar, Borrar)",
    "Cache, Route, Url, Domain",
    "Code, Render, User, Design"
  ],
  "correcta": 1,
  "explicacion": "Representa las cuatro operaciones básicas de persistencia (INSERT, SELECT, UPDATE, DELETE)."
},
{
  "asignatura": "Entorno Servidor",
  "tema": "Tema 6: Técnicas de acceso a datos",
  "pregunta": "¿Por qué conviene liberar los resultados y cerrar la conexión con la base de datos cuando ya no se necesita?",
  "opciones": [
    "Porque si no el HTML no se muestra",
    "Para borrar las tablas automáticamente",
    "Para liberar memoria y evitar agotar el límite de conexiones simultáneas del SGBD",
    "Para desactivar las cookies"
  ],
  "correcta": 2,
  "explicacion": "Una buena gestión de recursos evita cuellos de botella en aplicaciones con muchos usuarios concurrentes."
},
{
  "asignatura": "Entorno Servidor",
  "tema": "Tema 6: Técnicas de acceso a datos",
  "pregunta": "¿Qué constante de PDO hace que fetch() devuelva cada fila como un array asociativo con los nombres de las columnas?",
  "opciones": [
    "PDO::FETCH_TEXT",
    "PDO::FETCH_ASSOC",
    "PDO::FETCH_NUM",
    "PDO::FETCH_HTML"
  ],
  "correcta": 1,
  "explicacion": "PDO::FETCH_ASSOC permite acceder cómodamente con $fila['nombre_columna']."
},
{
  "asignatura": "Entorno Servidor",
  "tema": "Tema 7: Programación de servicios web",
  "pregunta": "¿Qué es un servicio web (Web Service)?",
  "opciones": [
    "Una página HTML estática sin servidor",
    "Un software accesible en red que permite el intercambio estandarizado de información entre aplicaciones mediante protocolos web",
    "Un cable de fibra óptica",
    "Un editor de texto local"
  ],
  "correcta": 1,
  "explicacion": "Los servicios web siguen estándares abiertos para que sistemas distintos (incluso en lenguajes diferentes) puedan comunicarse."
},
{
  "asignatura": "Entorno Servidor",
  "tema": "Tema 7: Programación de servicios web",
  "pregunta": "¿Es cierto que los servicios web, al haber sido desarrollados por distintas empresas, NO se acogen a ningún estándar?",
  "opciones": [
    "Solo existe estándar para imágenes",
    "Verdadero: cada empresa usa un protocolo incompatible",
    "Falso: todos los protocolos y mecanismos que utilizan los servicios web están estandarizados",
    "Verdadero: no existe ningún estándar en internet"
  ],
  "correcta": 2,
  "explicacion": "Precisamente la interoperabilidad gracias a estándares (HTTP, XML, JSON, SOAP, REST) es su mayor virtud."
},
{
  "asignatura": "Entorno Servidor",
  "tema": "Tema 7: Programación de servicios web",
  "pregunta": "¿Qué relación existe entre una aplicación web y los servicios web?",
  "opciones": [
    "No son exactamente lo mismo: una aplicación web puede contener y ofrecer varios servicios web que responden a peticiones de recursos",
    "Los servicios web sustituyen al navegador",
    "Una aplicación web nunca puede usar servicios web",
    "Son términos idénticos sin matices"
  ],
  "correcta": 0,
  "explicacion": "Un servicio web expone funcionalidades o datos concretos que pueden consumir aplicaciones web, móviles u otros servidores."
},
{
  "asignatura": "Entorno Servidor",
  "tema": "Tema 7: Programación de servicios web",
  "pregunta": "¿Qué significan las siglas SOAP en servicios web?",
  "opciones": [
    "Server Online Application Page",
    "Secure Open API Process",
    "Simple Object Access Protocol",
    "Standard Output Array Protocol"
  ],
  "correcta": 2,
  "explicacion": "SOAP es un protocolo basado en mensajes XML (evolución de XML-RPC) para intercambiar información."
},
{
  "asignatura": "Entorno Servidor",
  "tema": "Tema 7: Programación de servicios web",
  "pregunta": "¿Qué formato de intercambio de mensajes utiliza obligatoriamente el protocolo SOAP?",
  "opciones": [
    "CSV",
    "XML",
    "MP3",
    "BMP"
  ],
  "correcta": 1,
  "explicacion": "SOAP envía y recibe documentos XML estructurados (con Envelope, Header y Body)."
},
{
  "asignatura": "Entorno Servidor",
  "tema": "Tema 7: Programación de servicios web",
  "pregunta": "¿Qué significan las siglas REST?",
  "opciones": [
    "Rapid External Style Transfer",
    "Relational Entity Storage Table",
    "Representational State Transfer",
    "Remote Execution Server Tool"
  ],
  "correcta": 2,
  "explicacion": "REST es un estilo de arquitectura que aprovecha directamente el protocolo HTTP y sus verbos."
},
{
  "asignatura": "Entorno Servidor",
  "tema": "Tema 7: Programación de servicios web",
  "pregunta": "¿Cuáles son los cuatro métodos (verbos) HTTP fundamentales utilizados en una arquitectura REST?",
  "opciones": [
    "GET, POST, PUT y DELETE",
    "SELECT, INSERT, UPDATE y DROP",
    "OPEN, CLOSE, READ y WRITE",
    "START, STOP, PAUSE y PLAY"
  ],
  "correcta": 0,
  "explicacion": "GET consulta, POST crea, PUT/PATCH actualiza y DELETE elimina recursos."
},
{
  "asignatura": "Entorno Servidor",
  "tema": "Tema 7: Programación de servicios web",
  "pregunta": "¿Cuál de estos protocolos NO se utiliza en ningún servicio web según el temario?",
  "opciones": [
    "SMTP",
    "UDP",
    "UDDI",
    "FTP"
  ],
  "correcta": 1,
  "explicacion": "En el temario se citan SOAP, REST/HTTP, FTP, SMTP y UDDI; UDP es un protocolo de transporte sin conexión no usado como protocolo de servicio web."
},
{
  "asignatura": "Entorno Servidor",
  "tema": "Tema 7: Programación de servicios web",
  "pregunta": "¿Qué significan las siglas UDDI en el ámbito de los servicios web?",
  "opciones": [
    "Unified Database Data Interface",
    "Universal Description, Discovery and Integration",
    "Universal Document Design Info",
    "User Direct Domain Index"
  ],
  "correcta": 1,
  "explicacion": "UDDI es un catálogo/directorio que permite publicar y descubrir qué servicios web están disponibles."
},
{
  "asignatura": "Entorno Servidor",
  "tema": "Tema 7: Programación de servicios web",
  "pregunta": "¿Para qué sirve un documento WSDL (Web Services Description Language) en servicios web SOAP?",
  "opciones": [
    "Para enviar correos electrónicos masivos",
    "Para comprimir imágenes",
    "Para describir formalmente en XML la interfaz del servicio: operaciones disponibles, parámetros y formato de respuesta",
    "Para diseñar los estilos visuales del sitio"
  ],
  "correcta": 2,
  "explicacion": "WSDL actúa como el 'contrato' técnico que explica cómo consumir un servicio SOAP."
},
{
  "asignatura": "Entorno Servidor",
  "tema": "Tema 7: Programación de servicios web",
  "pregunta": "¿Qué protocolo se menciona en el temario para el envío de correos electrónicos?",
  "opciones": [
    "XML-RPC",
    "UDDI",
    "SMTP (Simple Mail Transfer Protocol)",
    "FTP"
  ],
  "correcta": 2,
  "explicacion": "SMTP gestiona el envío de correo electrónico; FTP la transferencia de archivos."
},
{
  "asignatura": "Entorno Servidor",
  "tema": "Tema 7: Programación de servicios web",
  "pregunta": "¿Qué protocolo está orientado específicamente a la transferencia de archivos?",
  "opciones": [
    "UDDI",
    "SOAP",
    "SMTP",
    "FTP (File Transfer Protocol)"
  ],
  "correcta": 3,
  "explicacion": "FTP permite subir y descargar ficheros entre cliente y servidor."
},
{
  "asignatura": "Entorno Servidor",
  "tema": "Tema 7: Programación de servicios web",
  "pregunta": "¿Cuál de las siguientes afirmaciones sobre las pruebas de un servicio web es CORRECTA?",
  "opciones": [
    "Los servicios web no necesitan probarse antes de publicarse",
    "Solo se prueba que el logotipo sea bonito",
    "El tiempo de respuesta nunca importa en las pruebas de un servicio web",
    "El tiempo de respuesta SÍ es uno de los puntos clave a medir en las pruebas del servicio creado"
  ],
  "correcta": 3,
  "explicacion": "El rendimiento y el tiempo de respuesta son críticos en las pruebas de cualquier servicio web."
},
{
  "asignatura": "Entorno Servidor",
  "tema": "Tema 7: Programación de servicios web",
  "pregunta": "¿Qué formato de datos es el más extendido hoy en las APIs REST por su ligereza y compatibilidad directa con JavaScript?",
  "opciones": [
    "AVI",
    "JSON",
    "BMP",
    "DOCX"
  ],
  "correcta": 1,
  "explicacion": "JSON reduce el tamaño de los mensajes frente a XML y se parsea al instante en casi cualquier lenguaje."
},
{
  "asignatura": "Entorno Servidor",
  "tema": "Tema 7: Programación de servicios web",
  "pregunta": "¿Qué función de PHP convierte un array u objeto PHP en una cadena JSON para devolverlo desde una API REST?",
  "opciones": [
    "serialize_xml()",
    "json_encode()",
    "json_decode()",
    "to_json()"
  ],
  "correcta": 1,
  "explicacion": "json_encode($datos) genera texto JSON; json_decode($texto, true) convierte JSON en array PHP."
},
{
  "asignatura": "Entorno Servidor",
  "tema": "Tema 7: Programación de servicios web",
  "pregunta": "¿Qué cabecera HTTP debe enviar un servicio REST en PHP cuando devuelve una respuesta en formato JSON?",
  "opciones": [
    "header('Content-Type: image/png');",
    "header('Content-Type: application/json');",
    "header('Location: json');",
    "header('Content-Type: text/css');"
  ],
  "correcta": 1,
  "explicacion": "Indica al cliente que el cuerpo de la respuesta debe interpretarse como JSON."
},
{
  "asignatura": "Entorno Servidor",
  "tema": "Tema 7: Programación de servicios web",
  "pregunta": "¿Qué código de estado HTTP devuelve habitualmente una API REST tras crear con éxito un nuevo recurso mediante POST?",
  "opciones": [
    "403 Forbidden",
    "500 Internal Server Error",
    "404 Not Found",
    "201 Created"
  ],
  "correcta": 3,
  "explicacion": "200 OK es éxito general y 201 Created confirma la creación de un nuevo recurso."
},
{
  "asignatura": "Entorno Servidor",
  "tema": "Tema 7: Programación de servicios web",
  "pregunta": "¿Qué código de estado HTTP indica que el cliente NO está autenticado para acceder a un endpoint protegido?",
  "opciones": [
    "301 Moved Permanently",
    "401 Unauthorized",
    "200 OK",
    "201 Created"
  ],
  "correcta": 1,
  "explicacion": "401 indica falta de autenticación válida; 403 Forbidden indica que está autenticado pero sin permisos."
},
{
  "asignatura": "Entorno Servidor",
  "tema": "Tema 7: Programación de servicios web",
  "pregunta": "¿Qué herramienta muy popular se utiliza para probar peticiones GET, POST, PUT y DELETE contra una API REST?",
  "opciones": [
    "Paint",
    "WinRAR",
    "VLC",
    "Postman (o Insomnia / cURL)"
  ],
  "correcta": 3,
  "explicacion": "Postman, Insomnia o cURL permiten inspeccionar cabeceras, códigos de estado, tiempos de respuesta y cuerpos JSON."
},
{
  "asignatura": "Entorno Servidor",
  "tema": "Tema 7: Programación de servicios web",
  "pregunta": "¿Qué ventaja clave aporta la independencia de plataforma en los servicios web?",
  "opciones": [
    "Solo funciona dentro del mismo ordenador",
    "Impide usar internet",
    "Obliga a todos los sistemas a usar Windows",
    "Un cliente en JavaScript, Android o Python puede consumir un servicio escrito en PHP, Java o .NET sin problemas"
  ],
  "correcta": 3,
  "explicacion": "Al comunicarse mediante protocolos y formatos estándar (HTTP + JSON/XML), los lenguajes internos son independientes."
},
{
  "asignatura": "Entorno Servidor",
  "tema": "Tema 7: Programación de servicios web",
  "pregunta": "¿Qué diferencia principal destaca el temario entre conexión HTTP directa y SOAP?",
  "opciones": [
    "SOAP no utiliza XML",
    "HTTP (con GET/POST) es más común y ligero; SOAP separa el mensaje en XML añadiendo seguridad pero también mayor complejidad al servidor",
    "SOAP es siempre más ligero que REST",
    "HTTP no permite enviar parámetros"
  ],
  "correcta": 1,
  "explicacion": "SOAP aporta estándares estrictos de seguridad y contrato, pero con mayor sobrecarga que REST/HTTP."
},
{
  "asignatura": "Entorno Servidor",
  "tema": "Tema 7: Programación de servicios web",
  "pregunta": "¿Qué librería o extensión de PHP permite realizar peticiones HTTP desde el servidor PHP hacia servicios web externos?",
  "opciones": [
    "session_start",
    "cURL (o Guzzle)",
    "setcookie",
    "mysqli"
  ],
  "correcta": 1,
  "explicacion": "cURL permite consumir APIs externas con control total de cabeceras, métodos y tiempos de espera."
},
{
  "asignatura": "Entorno Servidor",
  "tema": "Tema 7: Programación de servicios web",
  "pregunta": "¿Qué es la 'idempotencia' en verbos HTTP como GET, PUT y DELETE?",
  "opciones": [
    "La petición falla siempre al segundo intento",
    "Solo se puede llamar al servidor una vez al día",
    "Realizar la misma petición varias veces produce el mismo estado final en el servidor que hacerla una sola vez",
    "El servidor borra la base de datos"
  ],
  "correcta": 2,
  "explicacion": "GET, PUT y DELETE son idempotentes; POST normalmente no lo es porque crea un recurso nuevo cada vez."
},
{
  "asignatura": "Entorno Servidor",
  "tema": "Tema 7: Programación de servicios web",
  "pregunta": "¿Qué pasos básicos implica generar un servicio web según el temario?",
  "opciones": [
    "Eliminar el servidor Apache",
    "Desactivar el protocolo HTTP",
    "Solo subir una imagen JPG",
    "Generar el código del servicio, identificar su interfaz asociada y elegir su ruta de acceso (endpoint) en la web"
  ],
  "correcta": 3,
  "explicacion": "Lenguajes como PHP, ASP.NET o Java ofrecen clases y APIs para estructurar estos pasos fácilmente."
},
{
  "asignatura": "Entorno Servidor",
  "tema": "Tema 7: Programación de servicios web",
  "pregunta": "¿Qué estándar moderno (antes Swagger) se usa habitualmente para documentar interfaces de APIs REST?",
  "opciones": [
    "CSS3",
    "WSDL exclusivamente",
    "FTP",
    "OpenAPI"
  ],
  "correcta": 3,
  "explicacion": "OpenAPI/Swagger permite documentar y probar de forma interactiva los endpoints de una API REST."
},
{
  "asignatura": "Entorno Servidor",
  "tema": "Tema 8: Páginas web interactivas dinámicas",
  "pregunta": "¿Qué requisito es necesario para ejecutar una aplicación web de servidor de forma personal/local en tu propio ordenador?",
  "opciones": [
    "Desconectar la pantalla",
    "Comprar obligatoriamente un dominio .com",
    "Que el ordenador actúe a su vez como servidor donde se aloja la aplicación (ej. localhost con XAMPP)",
    "Convertir todos los archivos a PDF"
  ],
  "correcta": 2,
  "explicacion": "Para pruebas locales el propio equipo ejecuta el servidor web; para acceso público en internet sí hace falta hosting y dominio."
},
{
  "asignatura": "Entorno Servidor",
  "tema": "Tema 8: Páginas web interactivas dinámicas",
  "pregunta": "Según el temario, ¿qué requisitos de ejecución necesita la tecnología ASP clásica?",
  "opciones": [
    "Linux con Apache Tomcat",
    "Cualquier navegador sin servidor",
    "Sistema operativo Windows con servidor web IIS",
    "macOS con Nginx"
  ],
  "correcta": 2,
  "explicacion": "ASP requiere Windows + IIS; ASP.NET añade además el framework .NET."
},
{
  "asignatura": "Entorno Servidor",
  "tema": "Tema 8: Páginas web interactivas dinámicas",
  "pregunta": "¿Qué requisitos de ejecución necesita la tecnología PHP según el temario?",
  "opciones": [
    "No necesita ningún módulo en el servidor",
    "Exclusivamente Windows con IIS",
    "Exclusivamente Apache Tomcat y J2SDK",
    "Sistema operativo indiferente y un servidor con el módulo de PHP instalado (muy habitual Linux + Apache)"
  ],
  "correcta": 3,
  "explicacion": "PHP es multiplataforma y muy frecuente sobre servidores Linux con Apache."
},
{
  "asignatura": "Entorno Servidor",
  "tema": "Tema 8: Páginas web interactivas dinámicas",
  "pregunta": "¿Qué requisitos necesita la tecnología JSP para ejecutarse?",
  "opciones": [
    "Solo Windows e IIS",
    "Cualquier sistema operativo, un servidor como Apache Tomcat (o Sun Java System) y una versión del J2SDK/JDK",
    "Solo jQuery en el navegador",
    "Únicamente el módulo de PHP"
  ],
  "correcta": 1,
  "explicacion": "JSP se ejecuta sobre la máquina virtual de Java mediante un contenedor como Tomcat."
},
{
  "asignatura": "Entorno Servidor",
  "tema": "Tema 8: Páginas web interactivas dinámicas",
  "pregunta": "¿Qué es ReactJS según el temario?",
  "opciones": [
    "Una librería JavaScript del lado del cliente que permite desarrollar interfaces de usuario",
    "Un servidor web de Microsoft",
    "Un protocolo de correo",
    "Un sistema gestor de bases de datos"
  ],
  "correcta": 0,
  "explicacion": "ReactJS facilita construir interfaces interactivas basadas en componentes en el cliente."
},
{
  "asignatura": "Entorno Servidor",
  "tema": "Tema 8: Páginas web interactivas dinámicas",
  "pregunta": "¿Qué es PolymerJS según el temario?",
  "opciones": [
    "Un lenguaje de consultas SQL",
    "Un protocolo de transferencia de archivos",
    "Un framework que combina HTML, CSS y JavaScript para crear componentes web reutilizables",
    "Un programa para editar audio"
  ],
  "correcta": 2,
  "explicacion": "PolymerJS se centra en la creación de Web Components estandarizados."
},
{
  "asignatura": "Entorno Servidor",
  "tema": "Tema 8: Páginas web interactivas dinámicas",
  "pregunta": "¿Qué es Bootstrap según el temario?",
  "opciones": [
    "Un servidor FTP",
    "Un framework basado en HTML5 y CSS3 para crear webs con diseño responsive",
    "Un compilador de Java",
    "Una base de datos relacional"
  ],
  "correcta": 1,
  "explicacion": "Bootstrap proporciona un sistema de rejilla y componentes listos para adaptarse a cualquier pantalla."
},
{
  "asignatura": "Entorno Servidor",
  "tema": "Tema 8: Páginas web interactivas dinámicas",
  "pregunta": "¿Qué es ATLAS según el temario?",
  "opciones": [
    "Un navegador web de código abierto",
    "Un formato de imagen sin pérdida",
    "Un framework que integra una serie de librerías para el desarrollo del lado del servidor",
    "Un tipo de cookie"
  ],
  "correcta": 2,
  "explicacion": "ATLAS aparece en el temario como framework de librerías para el desarrollo en servidor (no es una tecnología base de requisitos como ASP/PHP/JSP)."
},
{
  "asignatura": "Entorno Servidor",
  "tema": "Tema 8: Páginas web interactivas dinámicas",
  "pregunta": "En una web dinámica, ¿cómo se denomina el componente encargado de transformar la información del usuario en la obtención de los datos asociados a dicha petición?",
  "opciones": [
    "Biblioteca",
    "Protocolo",
    "Compilador",
    "Intérprete"
  ],
  "correcta": 3,
  "explicacion": "El intérprete del lenguaje instalado en el servidor procesa la petición y construye la respuesta dinámica."
},
{
  "asignatura": "Entorno Servidor",
  "tema": "Tema 8: Páginas web interactivas dinámicas",
  "pregunta": "¿Cuál es el objetivo principal de las páginas web interactivas dinámicas?",
  "opciones": [
    "Funcionar únicamente sin JavaScript",
    "Evitar que el usuario pueda enviar comentarios o formularios",
    "Proporcionar al usuario información completamente actualizada en cada momento según su interacción",
    "Mostrar siempre exactamente el mismo texto fijo durante años"
  ],
  "correcta": 2,
  "explicacion": "Ejemplos clásicos son tiendas online con carrito, noticias en tiempo real, blogs y foros."
},
{
  "asignatura": "Entorno Servidor",
  "tema": "Tema 8: Páginas web interactivas dinámicas",
  "pregunta": "¿Qué concepto describe a las webs donde el propio usuario participa creando contenido (comentarios, respuestas, filtros, carrito)?",
  "opciones": [
    "Web offline",
    "Web de solo lectura",
    "Web colaborativa",
    "Web estática plana"
  ],
  "correcta": 2,
  "explicacion": "La web colaborativa involucra activamente al cliente en la generación y filtrado del contenido."
},
{
  "asignatura": "Entorno Servidor",
  "tema": "Tema 8: Páginas web interactivas dinámicas",
  "pregunta": "¿Qué papel desempeña AJAX en la generación dinámica de páginas interactivas?",
  "opciones": [
    "Permite hacer peticiones asíncronas al servidor y actualizar partes concretas de la página sin recargarla entera",
    "Sustituye al servidor web Apache",
    "Elimina el uso de JavaScript",
    "Obliga a recargar toda la página tras cada clic"
  ],
  "correcta": 0,
  "explicacion": "AJAX combina JavaScript con peticiones asíncronas para ofrecer interfaces rápidas y fluidas."
},
{
  "asignatura": "Entorno Servidor",
  "tema": "Tema 8: Páginas web interactivas dinámicas",
  "pregunta": "¿Por qué sigue siendo útil JavaScript en cliente cuando trabajamos con formularios en una aplicación de servidor?",
  "opciones": [
    "Porque el servidor no puede leer formularios",
    "Porque sustituye a SQL",
    "Para tratar y validar la información antes de enviarla al servidor, dando feedback inmediato",
    "Para evitar que el usuario escriba texto"
  ],
  "correcta": 2,
  "explicacion": "Validar en cliente mejora la UX y ahorra peticiones innecesarias, complementando la validación del servidor."
},
{
  "asignatura": "Entorno Servidor",
  "tema": "Tema 8: Páginas web interactivas dinámicas",
  "pregunta": "¿Qué fase final del ciclo de programación de una aplicación web implica corregir problemas y añadir mejoras continuamente tras publicarla?",
  "opciones": [
    "Maquetación inicial únicamente",
    "Instalación de fuentes",
    "Compra de teclado",
    "Pruebas y mantenimiento"
  ],
  "correcta": 3,
  "explicacion": "Una vez publicada la web, la fase de pruebas y mantenimiento se repite ante cada corrección o mejora."
},
{
  "asignatura": "Entorno Servidor",
  "tema": "Tema 8: Páginas web interactivas dinámicas",
  "pregunta": "¿Qué requiere la fase de 'publicación de la web' para que todos los clientes puedan acceder a ella desde internet?",
  "opciones": [
    "Guardar el archivo solo en el escritorio del PC",
    "Identificar un nombre de dominio y alojar la aplicación en un servidor accesible en internet",
    "Desactivar el protocolo HTTP",
    "Imprimir el código en papel"
  ],
  "correcta": 1,
  "explicacion": "El dominio y el alojamiento (hosting/servidor) hacen visible la aplicación a cualquier usuario."
},
{
  "asignatura": "Entorno Servidor",
  "tema": "Tema 8: Páginas web interactivas dinámicas",
  "pregunta": "¿Qué librería JavaScript se menciona en el temario por facilitar al máximo el trabajo con el DOM, eventos y AJAX?",
  "opciones": [
    "Tomcat",
    "jQuery",
    "Hibernate",
    "Doctrine"
  ],
  "correcta": 1,
  "explicacion": "jQuery simplifica la manipulación dinámica del documento y las peticiones AJAX."
},
{
  "asignatura": "Entorno Servidor",
  "tema": "Tema 8: Páginas web interactivas dinámicas",
  "pregunta": "¿Por qué las páginas web de noticias, blogs o tiendas online se benefician especialmente de la arquitectura dinámica?",
  "opciones": [
    "Porque no necesitan base de datos",
    "Porque su contenido cambia constantemente y se genera automáticamente desde bases de datos sin editar HTML a mano",
    "Porque no utilizan servidor",
    "Porque nunca cambian de contenido"
  ],
  "correcta": 1,
  "explicacion": "Permiten actualizar artículos, precios o stock en tiempo real desde un panel o base de datos."
},
{
  "asignatura": "Entorno Servidor",
  "tema": "Tema 8: Páginas web interactivas dinámicas",
  "pregunta": "¿Qué diferencia existe entre renderizado en servidor (SSR) y actualización dinámica en cliente con AJAX/JS?",
  "opciones": [
    "Son incompatibles entre sí",
    "Con AJAX no se usa JavaScript",
    "En SSR no se usa servidor",
    "En SSR el servidor construye el HTML completo de la página; con AJAX/JS el cliente solicita datos y modifica el DOM sin recargar"
  ],
  "correcta": 3,
  "explicacion": "Muchas aplicaciones modernas combinan ambos enfoques para lograr velocidad inicial e interactividad fluida."
},
{
  "asignatura": "Entorno Servidor",
  "tema": "Tema 8: Páginas web interactivas dinámicas",
  "pregunta": "¿Qué ventaja aporta la obtención remota de información desde formularios mediante peticiones asíncronas?",
  "opciones": [
    "Cierra la sesión automáticamente",
    "Permite autocompletar campos, filtrar resultados en vivo o validar usuarios disponibles sin recargar la página",
    "Obliga al usuario a recargar con F5 cada tecla",
    "Deshabilita los botones"
  ],
  "correcta": 1,
  "explicacion": "Mejora drásticamente la experiencia de usuario en buscadores, registros y filtros."
},
{
  "asignatura": "Entorno Servidor",
  "tema": "Tema 8: Páginas web interactivas dinámicas",
  "pregunta": "¿Qué permite la modificación dinámica de la estructura de la página web (DOM)?",
  "opciones": [
    "Reinstalar el sistema operativo",
    "Añadir, ocultar, reordenar o actualizar elementos HTML en tiempo real en respuesta a eventos o datos del servidor",
    "Cambiar físicamente el tamaño del monitor",
    "Modificar el código fuente PHP del servidor"
  ],
  "correcta": 1,
  "explicacion": "La manipulación del DOM junto a datos del servidor hace que la interfaz se adapte al instante."
},
{
  "asignatura": "Entorno Servidor",
  "tema": "Tema 8: Páginas web interactivas dinámicas",
  "pregunta": "¿Cuál de estos ejemplos ilustra mejor una web dinámica interactiva?",
  "opciones": [
    "Un folleto PDF descargable sin cambios",
    "Una imagen PNG fija",
    "Un archivo .txt en local",
    "Un carrito de compra que actualiza existencias y precios en tiempo real al añadir productos"
  ],
  "correcta": 3,
  "explicacion": "Combina estado de sesión, base de datos en servidor e interactividad inmediata en el navegador."
},
{
  "asignatura": "Entorno Servidor",
  "tema": "Tema 8: Páginas web interactivas dinámicas",
  "pregunta": "¿Cuál de estas tecnologías NO determina por sí sola los requisitos de servidor para ejecutar páginas web dinámicas según el solucionario?",
  "opciones": [
    "JSP",
    "ATLAS",
    "PHP",
    "ASP"
  ],
  "correcta": 1,
  "explicacion": "El temario distingue las tecnologías base de servidor (ASP, ASP.NET, PHP, JSP) frente a librerías/frameworks complementarios como ATLAS."
},
{
  "asignatura": "Entorno Servidor",
  "tema": "Tema 8: Páginas web interactivas dinámicas",
  "pregunta": "¿Qué ventaja aporta combinar un framework CSS como Bootstrap con un backend PHP?",
  "opciones": [
    "Acelera la creación de interfaces limpias y responsive mientras PHP se encarga de la lógica y los datos",
    "Impide usar JavaScript",
    "Bootstrap sustituye a MySQL",
    "Elimina la necesidad de tener rutas"
  ],
  "correcta": 0,
  "explicacion": "Frontend y backend se complementan: Bootstrap facilita la presentación y PHP la lógica de servidor."
},
{
  "asignatura": "Entorno Servidor",
  "tema": "Tema 8: Páginas web interactivas dinámicas",
  "pregunta": "¿Por qué es clave que el servidor y el cliente acuerden el formato de los datos intercambiados (ej. JSON)?",
  "opciones": [
    "Para que el navegador pueda interpretar correctamente la respuesta y actualizar la interfaz sin errores",
    "No hace falta acordar ningún formato",
    "Para aumentar el tamaño de las imágenes",
    "Para desactivar las sesiones"
  ],
  "correcta": 0,
  "explicacion": "Un contrato claro de entrada y salida evita fallos al renderizar datos remotos."
},
{
  "asignatura": "Entorno Servidor",
  "tema": "Tema 8: Páginas web interactivas dinámicas",
  "pregunta": "¿Qué ocurre cuando el usuario dispara un evento que solicita datos al servidor en una página dinámica?",
  "opciones": [
    "Se apaga el servidor Apache",
    "El servidor recibe los datos, el intérprete consulta/procesa la información y devuelve el contenido actualizado",
    "Se borra el historial del navegador",
    "El navegador adivina los datos sin red"
  ],
  "correcta": 1,
  "explicacion": "Es el ciclo continuo de petición, procesamiento en servidor y actualización en cliente."
},
{
  "asignatura": "Entorno Servidor",
  "tema": "Tema 9: Aplicaciones web híbridas",
  "pregunta": "¿Qué es una aplicación web híbrida (o mashup)?",
  "opciones": [
    "Una web que solo usa HTML sin CSS",
    "Un antivirus de servidor",
    "Un programa de escritorio sin conexión a internet",
    "Una aplicación que combina e integra contenidos, datos o funcionalidades procedentes de distintas fuentes o servicios externos"
  ],
  "correcta": 3,
  "explicacion": "Las aplicaciones híbridas reutilizan APIs y depósitos heterogéneos para ofrecer un servicio integrado."
},
{
  "asignatura": "Entorno Servidor",
  "tema": "Tema 9: Aplicaciones web híbridas",
  "pregunta": "¿Qué ventaja principal destaca el temario sobre el uso de aplicaciones híbridas?",
  "opciones": [
    "Aumentan al triple el coste de desarrollo",
    "Solo funcionan en un único modelo de teléfono",
    "Obligan a programar una app distinta para cada sistema operativo",
    "Permiten llegar con menor coste a más clientes, reducen complejidad y facilitan el acceso desde cualquier dispositivo y SO"
  ],
  "correcta": 3,
  "explicacion": "Reutilizar tecnologías web y servicios existentes ahorra costes y amplía la compatibilidad multiplataforma."
},
{
  "asignatura": "Entorno Servidor",
  "tema": "Tema 9: Aplicaciones web híbridas",
  "pregunta": "¿Qué es una API según el solucionario del temario?",
  "opciones": [
    "Un servidor físico en la nube",
    "Un formato de archivo de audio",
    "Una interfaz de programación que facilita y provee el acceso a los métodos creados dentro de un determinado sitio web o sistema",
    "Un tipo de cable Ethernet"
  ],
  "correcta": 2,
  "explicacion": "Las APIs exponen métodos controlados para que otras aplicaciones integren funcionalidades externas."
},
{
  "asignatura": "Entorno Servidor",
  "tema": "Tema 9: Aplicaciones web híbridas",
  "pregunta": "¿Qué objetivo persigue el catálogo de negocios de internet UDDI según el temario?",
  "opciones": [
    "Crear una plataforma centralizada donde se publiquen, descubran y comprueben servicios web",
    "Sustituir al lenguaje HTML",
    "Diseñar logotipos corporativos",
    "Almacenar vídeos en formato MP4"
  ],
  "correcta": 0,
  "explicacion": "UDDI facilita obtener y publicar información sobre servicios web disponibles de distintos proveedores."
},
{
  "asignatura": "Entorno Servidor",
  "tema": "Tema 9: Aplicaciones web híbridas",
  "pregunta": "¿Por qué es tan valiosa la reutilización de código y de información en aplicaciones web híbridas?",
  "opciones": [
    "Evita reinventar la rueda, ahorra tiempo de desarrollo y permite integrar servicios probados (mapas, pagos, login, clima)",
    "Hace que el proyecto sea más lento de construir",
    "Obliga a eliminar el CSS",
    "Impide actualizar la web en el futuro"
  ],
  "correcta": 0,
  "explicacion": "Integrar APIs externas maduras permite centrarse en el valor diferencial de nuestra propia aplicación."
},
{
  "asignatura": "Entorno Servidor",
  "tema": "Tema 9: Aplicaciones web híbridas",
  "pregunta": "¿Qué son los 'depósitos' o repositorios heterogéneos de información en este contexto?",
  "opciones": [
    "Solo cookies del navegador",
    "Archivos de fuentes tipográficas",
    "Fuentes diversas de datos (bases de datos, APIs externas, feeds RSS/XML, servicios cloud) que la aplicación combina",
    "Únicamente carpetas vacías en el escritorio"
  ],
  "correcta": 2,
  "explicacion": "Una app híbrida puede unir datos propios de MySQL con datos remotos de una API de mapas o meteorología."
},
{
  "asignatura": "Entorno Servidor",
  "tema": "Tema 9: Aplicaciones web híbridas",
  "pregunta": "¿Cuál de los siguientes es un ejemplo cotidiano de aplicación web híbrida?",
  "opciones": [
    "Un documento de texto plano en el Bloc de notas",
    "Una calculadora sin internet",
    "Una web inmobiliaria que muestra sus pisos de su BD situados sobre un mapa interactivo mediante la API de Google Maps",
    "Una página con solo un título <h1> fijo"
  ],
  "correcta": 2,
  "explicacion": "Combina datos internos (pisos) con un servicio externo (mapas y geolocalización) en una sola interfaz."
},
{
  "asignatura": "Entorno Servidor",
  "tema": "Tema 9: Aplicaciones web híbridas",
  "pregunta": "¿Qué riesgo o dependencia conviene tener en cuenta al integrar servicios o APIs de terceros en una web híbrida?",
  "opciones": [
    "Que el servicio externo cambie su API, limite peticiones (rate limit) o sufra caídas temporales",
    "Que el navegador deje de soportar HTML",
    "Que la web se vuelva estática automáticamente",
    "No existe ningún riesgo ni limitación"
  ],
  "correcta": 0,
  "explicacion": "Por eso es importante manejar errores, tiempos de espera (timeouts) y caché local si procede."
},
{
  "asignatura": "Entorno Servidor",
  "tema": "Tema 9: Aplicaciones web híbridas",
  "pregunta": "¿Qué mecanismo suelen exigir las APIs externas comerciales para identificar y controlar quién consume su servicio?",
  "opciones": [
    "Un archivo .mp3",
    "El tamaño de la pantalla",
    "Una clave de API (API Key) o token de autenticación (como OAuth / Bearer Token)",
    "El color favorito del usuario"
  ],
  "correcta": 2,
  "explicacion": "Las API Keys y tokens OAuth permiten autenticar al cliente, medir cuotas y proteger los recursos."
},
{
  "asignatura": "Entorno Servidor",
  "tema": "Tema 9: Aplicaciones web híbridas",
  "pregunta": "¿Dónde deben guardarse las claves privadas (API Keys secretas) cuando nuestra web híbrida consume un servicio externo?",
  "opciones": [
    "En el servidor (variables de entorno / configuración segura), nunca expuestas en el JavaScript público del cliente",
    "En el título de la página",
    "En un comentario CSS",
    "Dentro del código HTML visible"
  ],
  "correcta": 0,
  "explicacion": "Si expones una clave privada en el navegador, cualquiera puede copiarla y consumir tu cuota o facturación."
},
{
  "asignatura": "Entorno Servidor",
  "tema": "Tema 9: Aplicaciones web híbridas",
  "pregunta": "¿Qué estándar abierto permite a los usuarios iniciar sesión en una web híbrida usando su cuenta de Google, GitHub, etc., sin compartir su contraseña?",
  "opciones": [
    "HTML4",
    "OAuth 2.0 (y OpenID Connect)",
    "SMTP",
    "FTP"
  ],
  "correcta": 1,
  "explicacion": "OAuth 2.0 delega la autenticación/autorización de forma segura mediante tokens."
},
{
  "asignatura": "Entorno Servidor",
  "tema": "Tema 9: Aplicaciones web híbridas",
  "pregunta": "¿Qué formatos de sindicación en XML se han usado clásicamente como depósitos de noticias o contenidos actualizables?",
  "opciones": [
    "JPEG y PNG",
    "RSS y Atom",
    "MP3 y OGG",
    "CSS y SASS"
  ],
  "correcta": 1,
  "explicacion": "Los canales RSS y Atom permiten leer y reutilizar titulares y entradas de otros sitios de forma automatizada."
},
{
  "asignatura": "Entorno Servidor",
  "tema": "Tema 9: Aplicaciones web híbridas",
  "pregunta": "¿Por qué es útil implementar caché al consumir datos de un depósito externo en una aplicación híbrida?",
  "opciones": [
    "Reduce el tiempo de respuesta, ahorra llamadas a la API externa y mantiene disponibilidad si el servicio remoto va lento",
    "Obliga a pedir el dato el doble de veces",
    "Borra la base de datos cada minuto",
    "Desactiva el protocolo HTTPS"
  ],
  "correcta": 0,
  "explicacion": "Cachear respuestas frecuentes (ej. previsión meteorológica durante 15 min) optimiza rendimiento y costes."
},
{
  "asignatura": "Entorno Servidor",
  "tema": "Tema 9: Aplicaciones web híbridas",
  "pregunta": "¿Qué significa 'crear un depósito propio' en una aplicación web híbrida?",
  "opciones": [
    "Exponer nuestros propios datos o servicios de forma estructurada (por ejemplo, mediante una API o feed) para que otros módulos o apps los consuman",
    "Comprar un disco duro externo",
    "Eliminar los usuarios de MySQL",
    "Subir un archivo PDF sin formato"
  ],
  "correcta": 0,
  "explicacion": "Una app híbrida no solo consume depósitos ajenos, sino que puede publicar su propio repositorio de datos."
},
{
  "asignatura": "Entorno Servidor",
  "tema": "Tema 9: Aplicaciones web híbridas",
  "pregunta": "¿Por qué es fundamental la documentación al programar servicios y aplicaciones web híbridas?",
  "opciones": [
    "Para que otros desarrolladores (o tu yo del futuro) sepan qué endpoints, parámetros, autenticación y respuestas ofrece el sistema",
    "Solo sirve para aumentar el número de páginas",
    "Sirve para sustituir al servidor web",
    "No hace falta si el código funciona hoy"
  ],
  "correcta": 0,
  "explicacion": "Una documentación clara reduce errores de integración y facilita el mantenimiento en equipo."
},
{
  "asignatura": "Entorno Servidor",
  "tema": "Tema 9: Aplicaciones web híbridas",
  "pregunta": "¿Qué tipo de prueba verifica que nuestra aplicación híbrida se comunica correctamente con los servicios externos e internos conectados?",
  "opciones": [
    "Pruebas de brillo de pantalla",
    "Pruebas de impresión en papel",
    "Pruebas de integración",
    "Pruebas tipográficas"
  ],
  "correcta": 2,
  "explicacion": "Las pruebas de integración validan que los distintos módulos, bases de datos y APIs funcionan bien juntos."
},
{
  "asignatura": "Entorno Servidor",
  "tema": "Tema 9: Aplicaciones web híbridas",
  "pregunta": "¿Qué ocurre cuando una aplicación web híbrida combina una pasarela de pagos externa (como Stripe o Redsys) con su tienda propia?",
  "opciones": [
    "Guarda los números de tarjeta en texto plano en cookies",
    "No puede emitir facturas",
    "Deja de necesitar carrito de compra",
    "Delega el cobro seguro y cumplimiento normativo en un servicio especializado mediante su API"
  ],
  "correcta": 3,
  "explicacion": "Incorporar funcionalidades específicas de terceros reduce riesgos legales y técnicos."
},
{
  "asignatura": "Entorno Servidor",
  "tema": "Tema 9: Aplicaciones web híbridas",
  "pregunta": "¿Qué es un Webhook en la integración de servicios y aplicaciones híbridas?",
  "opciones": [
    "Un tipo de etiqueta HTML para enlaces",
    "Un programa para comprimir archivos",
    "Una notificación HTTP automática (callback) que un servicio externo envía a tu servidor cuando ocurre un evento (ej. pago completado)",
    "Una regla de CSS Grid"
  ],
  "correcta": 2,
  "explicacion": "Evita tener que preguntar constantemente al servicio externo; es el servicio quien avisa a tu endpoint."
},
{
  "asignatura": "Entorno Servidor",
  "tema": "Tema 9: Aplicaciones web híbridas",
  "pregunta": "¿Cómo se suele llamar la estrategia de degradación elegante cuando falla una API externa secundaria en una web híbrida?",
  "opciones": [
    "Borrar la sesión del usuario",
    "Mostrar un mensaje controlado o contenido alternativo sin romper el resto de la aplicación",
    "Cerrar el servidor Apache",
    "Dejar toda la pantalla en blanco con un error fatal PHP"
  ],
  "correcta": 1,
  "explicacion": "Gestionar excepciones y timeouts asegura que un fallo externo no tumbe toda tu web."
},
{
  "asignatura": "Entorno Servidor",
  "tema": "Tema 9: Aplicaciones web híbridas",
  "pregunta": "¿Qué ventaja ofrece el uso de contenedores o wrappers web en aplicaciones híbridas multiplataforma?",
  "opciones": [
    "Impide actualizar el contenido desde el servidor",
    "Permite reutilizar una base de código web (HTML/CSS/JS + backend) para llegar a escritorio y móviles con menor esfuerzo",
    "Elimina la compatibilidad con navegadores",
    "Solo funciona en sistemas sin internet"
  ],
  "correcta": 1,
  "explicacion": "Unifica el desarrollo y reduce la necesidad de equipos completamente separados por plataforma."
},
{
  "asignatura": "Entorno Servidor",
  "tema": "Tema 9: Aplicaciones web híbridas",
  "pregunta": "¿Qué protocolo seguro debe usarse siempre al intercambiar tokens o datos personales entre nuestra app híbrida y un depósito externo?",
  "opciones": [
    "Telnet",
    "HTTPS (HTTP sobre TLS/SSL)",
    "FTP plano",
    "HTTP sin cifrar"
  ],
  "correcta": 1,
  "explicacion": "HTTPS cifra la comunicación evitando interceptaciones (Man-in-the-Middle)."
},
{
  "asignatura": "Entorno Servidor",
  "tema": "Tema 9: Aplicaciones web híbridas",
  "pregunta": "¿Qué conviene comprobar siempre en los datos que devuelve una API externa antes de insertarlos en nuestra BD o mostrarlos en HTML?",
  "opciones": [
    "Insertarlos ciegamente sin comprobar nada",
    "Validar su estructura, comprobar que no faltan campos y sanear/escapar la salida",
    "Convertirlos siempre a imagen",
    "Ignorar el código de estado HTTP"
  ],
  "correcta": 1,
  "explicacion": "Nunca se debe asumir que una fuente externa devolverá siempre datos perfectos o libres de código malicioso."
},
{
  "asignatura": "Entorno Servidor",
  "tema": "Tema 9: Aplicaciones web híbridas",
  "pregunta": "¿Qué papel juegan los frameworks de servidor en el desarrollo de aplicaciones web híbridas?",
  "opciones": [
    "Solo sirven para webs estáticas",
    "Impiden conectarse a APIs externas",
    "Proporcionan clientes HTTP, enrutamiento, autenticación, caché y serialización JSON listos para integrar servicios externos",
    "Sustituyen la conexión a internet"
  ],
  "correcta": 2,
  "explicacion": "Agilizan tanto el consumo de APIs externas como la creación de endpoints propios."
},
{
  "asignatura": "Entorno Servidor",
  "tema": "Tema 9: Aplicaciones web híbridas",
  "pregunta": "¿Por qué es importante respetar las licencias y términos de uso de los depósitos externos que integra una web híbrida?",
  "opciones": [
    "Para evitar bloqueos de la API, sanciones legales o infracciones de propiedad intelectual",
    "Porque los términos de uso nunca se aplican en internet",
    "Para aumentar el tamaño de las cookies",
    "Solo importa si la web usa CSS"
  ],
  "correcta": 0,
  "explicacion": "Muchos servicios externos exigen atribución (ej. logo en mapas) o limitan el uso comercial."
},
{
  "asignatura": "Entorno Servidor",
  "tema": "Tema 9: Aplicaciones web híbridas",
  "pregunta": "¿Qué práctica facilita depurar fallos de comunicación entre tu servidor y una API externa en una aplicación híbrida?",
  "opciones": [
    "Reiniciar el ordenador cada hora",
    "Cambiar el color del botón de envío",
    "Registrar en logs el código HTTP recibido, el tiempo de respuesta y el mensaje de error (sin guardar contraseñas ni claves)",
    "Ocultar todos los errores y no registrar nada"
  ],
  "correcta": 2,
  "explicacion": "Un buen registro de logs permite diagnosticar rápido si el fallo está en tu petición o en el servicio remoto."
},
{
  "asignatura": "Entorno Servidor",
  "tema": "💻 Extra: Práctica de código (PHP/SQL)",
  "pregunta": "¿Qué imprime exactamente este código PHP?\n$curso = \"DAW\";\necho 'Módulo: $curso';",
  "opciones": [
    "Módulo: $curso",
    "Error de sintaxis",
    "Módulo: DAW",
    "Módulo: "
  ],
  "correcta": 0,
  "explicacion": "Las comillas simples ('...') NO interpretan variables en PHP; muestran el texto literalmente."
},
{
  "asignatura": "Entorno Servidor",
  "tema": "💻 Extra: Práctica de código (PHP/SQL)",
  "pregunta": "¿Qué imprime exactamente este código PHP?\n$curso = \"DAW\";\necho \"Módulo: $curso\";",
  "opciones": [
    "Módulo: DAW",
    "DAW",
    "Módulo: $curso",
    "Error de variable"
  ],
  "correcta": 0,
  "explicacion": "Las comillas dobles (\"...\") sí evalúan e interpolan el valor de la variable $curso."
},
{
  "asignatura": "Entorno Servidor",
  "tema": "💻 Extra: Práctica de código (PHP/SQL)",
  "pregunta": "¿Qué muestra por pantalla este código PHP?\necho \"10\" . \"5\";",
  "opciones": [
    "15",
    "Error de tipos",
    "10.5",
    "105"
  ],
  "correcta": 3,
  "explicacion": "En PHP el punto (.) es el operador de concatenación de cadenas, así que une \"10\" y \"5\" en \"105\"."
},
{
  "asignatura": "Entorno Servidor",
  "tema": "💻 Extra: Práctica de código (PHP/SQL)",
  "pregunta": "¿Qué muestra por pantalla este código PHP?\necho \"10\" + \"5\";",
  "opciones": [
    "15",
    "NaN",
    "105",
    "10+5"
  ],
  "correcta": 0,
  "explicacion": "El operador + en PHP siempre realiza suma numérica, convirtiendo ambas cadenas a números: 15."
},
{
  "asignatura": "Entorno Servidor",
  "tema": "💻 Extra: Práctica de código (PHP/SQL)",
  "pregunta": "¿Qué devuelve este código PHP?\n$a = 5;\n$b = \"5\";\nvar_dump($a == $b, $a === $b);",
  "opciones": [
    "bool(true) bool(false)",
    "bool(false) bool(true)",
    "bool(false) bool(false)",
    "bool(true) bool(true)"
  ],
  "correcta": 0,
  "explicacion": "== compara valor (true) y === compara valor y tipo (int vs string -> false)."
},
{
  "asignatura": "Entorno Servidor",
  "tema": "💻 Extra: Práctica de código (PHP/SQL)",
  "pregunta": "¿Qué imprime este código PHP?\n$x = 10;\n$x += 5;\necho ++$x;",
  "opciones": [
    "16",
    "15",
    "11",
    "10"
  ],
  "correcta": 0,
  "explicacion": "$x += 5 deja $x en 15, y ++$x (pre-incremento) suma 1 antes de imprimir: 16."
},
{
  "asignatura": "Entorno Servidor",
  "tema": "💻 Extra: Práctica de código (PHP/SQL)",
  "pregunta": "¿Qué imprime este código PHP?\n$x = 10;\necho $x++ . \" \" . $x;",
  "opciones": [
    "11 10",
    "10 10",
    "11 11",
    "10 11"
  ],
  "correcta": 3,
  "explicacion": "$x++ devuelve primero 10 y luego incrementa $x a 11 para la segunda lectura."
},
{
  "asignatura": "Entorno Servidor",
  "tema": "💻 Extra: Práctica de código (PHP/SQL)",
  "pregunta": "¿Qué devuelve esta comprobación en PHP?\n$a = \"\";\nvar_dump(isset($a), empty($a));",
  "opciones": [
    "bool(true) bool(true)",
    "bool(false) bool(true)",
    "bool(false) bool(false)",
    "bool(true) bool(false)"
  ],
  "correcta": 0,
  "explicacion": "isset($a) es true porque está definida y no es null; empty($a) es true porque una cadena vacía se considera vacía."
},
{
  "asignatura": "Entorno Servidor",
  "tema": "💻 Extra: Práctica de código (PHP/SQL)",
  "pregunta": "¿Qué imprime este código PHP con arrays?\n$colores = [\"rojo\", \"verde\", \"azul\"];\necho count($colores) . \"-\" . $colores[1];",
  "opciones": [
    "2-verde",
    "3-azul",
    "3-verde",
    "3-rojo"
  ],
  "correcta": 2,
  "explicacion": "count() devuelve 3 elementos y el índice 1 corresponde al segundo elemento: \"verde\"."
},
{
  "asignatura": "Entorno Servidor",
  "tema": "💻 Extra: Práctica de código (PHP/SQL)",
  "pregunta": "¿Qué imprime este array asociativo en PHP?\n$u = [\"nombre\" => \"Ana\", \"rol\" => \"admin\"];\necho $u[\"rol\"];",
  "opciones": [
    "Error de índice",
    "rol",
    "Ana",
    "admin"
  ],
  "correcta": 3,
  "explicacion": "Se accede al valor asociado a la clave \"rol\", que es \"admin\"."
},
{
  "asignatura": "Entorno Servidor",
  "tema": "💻 Extra: Práctica de código (PHP/SQL)",
  "pregunta": "¿Qué valor imprime este bucle foreach?\n$s = 0;\nforeach ([2, 4, 6] as $v) {\n  $s += $v;\n}\necho $s;",
  "opciones": [
    "246",
    "12",
    "6",
    "3"
  ],
  "correcta": 1,
  "explicacion": "foreach recorre cada número del array y acumula 2 + 4 + 6 = 12."
},
{
  "asignatura": "Entorno Servidor",
  "tema": "💻 Extra: Práctica de código (PHP/SQL)",
  "pregunta": "¿Qué imprime esta función con parámetro por defecto?\nfunction suma($a, $b = 10) {\n  return $a + $b;\n}\necho suma(5);",
  "opciones": [
    "5",
    "15",
    "10",
    "Error: falta un argumento"
  ],
  "correcta": 1,
  "explicacion": "Al no pasar el segundo argumento, $b toma su valor por defecto (10), devolviendo 5 + 10 = 15."
},
{
  "asignatura": "Entorno Servidor",
  "tema": "💻 Extra: Práctica de código (PHP/SQL)",
  "pregunta": "¿Qué imprime este código PHP (paso por referencia)?\nfunction inc(&$n) { $n += 5; }\n$x = 10;\ninc($x);\necho $x;",
  "opciones": [
    "5",
    "Error de sintaxis",
    "10",
    "15"
  ],
  "correcta": 3,
  "explicacion": "El símbolo & pasa la variable por referencia, modificando directamente el valor original de $x a 15."
},
{
  "asignatura": "Entorno Servidor",
  "tema": "💻 Extra: Práctica de código (PHP/SQL)",
  "pregunta": "¿Qué imprime este código PHP (paso por valor)?\nfunction inc($n) { $n += 5; }\n$x = 10;\ninc($x);\necho $x;",
  "opciones": [
    "null",
    "15",
    "10",
    "5"
  ],
  "correcta": 2,
  "explicacion": "Sin &, PHP pasa una copia de $x; los cambios dentro de la función no alteran la variable externa $x."
},
{
  "asignatura": "Entorno Servidor",
  "tema": "💻 Extra: Práctica de código (PHP/SQL)",
  "pregunta": "Si un usuario accede a la URL:\nperfil.php?id=42&modo=edit\n¿Qué devuelve $_GET[\"id\"] en PHP?",
  "opciones": [
    "Error porque falta POST",
    "\"42\"",
    "null",
    "\"edit\""
  ],
  "correcta": 1,
  "explicacion": "Los parámetros de la query string llegan en $_GET como cadenas de texto."
},
{
  "asignatura": "Entorno Servidor",
  "tema": "💻 Extra: Práctica de código (PHP/SQL)",
  "pregunta": "¿Para qué sirve el resultado de esta línea PHP?\necho htmlspecialchars(\"<b>Hola</b>\");",
  "opciones": [
    "Genera un hash MD5 de la cadena",
    "Imprime Hola en negrita interpretando la etiqueta <b>",
    "Elimina la palabra Hola",
    "Escapa < y > como entidades HTML (&lt;b&gt;Hola&lt;/b&gt;) para evitar ataques XSS"
  ],
  "correcta": 3,
  "explicacion": "htmlspecialchars() neutraliza código HTML/JS inyectado por usuarios antes de mostrarlo en la página."
},
{
  "asignatura": "Entorno Servidor",
  "tema": "💻 Extra: Práctica de código (PHP/SQL)",
  "pregunta": "¿Qué imprime este código de autenticación en PHP?\n$h = password_hash(\"1234\", PASSWORD_DEFAULT);\nvar_dump(password_verify(\"1234\", $h));",
  "opciones": [
    "bool(true)",
    "bool(false)",
    "string(4) \"1234\"",
    "Error: el hash cambia cada vez"
  ],
  "correcta": 0,
  "explicacion": "Aunque password_hash() genere un hash distinto cada vez por la sal aleatoria, password_verify() sabe validarlo y devuelve true."
},
{
  "asignatura": "Entorno Servidor",
  "tema": "💻 Extra: Práctica de código (PHP/SQL)",
  "pregunta": "¿Qué efecto produce esta línea en PHP?\nsetcookie(\"tema\", \"oscuro\", time() - 3600);",
  "opciones": [
    "Crea la cookie \"tema\" válida durante 1 hora",
    "Borra todas las variables de $_SESSION",
    "Indica al navegador que elimine la cookie \"tema\" porque su fecha de expiración ya pasó",
    "Cierra la conexión con MySQL"
  ],
  "correcta": 2,
  "explicacion": "Enviar una cookie con una marca de tiempo pasada hace que el navegador la descarte."
},
{
  "asignatura": "Entorno Servidor",
  "tema": "💻 Extra: Práctica de código (PHP/SQL)",
  "pregunta": "¿Qué cadena genera este código de API REST en PHP?\necho json_encode([\"ok\" => true, \"total\" => 3]);",
  "opciones": [
    "<ok>true</ok><total>3</total>",
    "{\"ok\":true,\"total\":3}",
    "Array ( [ok] => 1 [total] => 3 )",
    "[ok=>true,total=>3]"
  ],
  "correcta": 1,
  "explicacion": "json_encode() serializa el array asociativo PHP a un objeto JSON válido."
},
{
  "asignatura": "Entorno Servidor",
  "tema": "💻 Extra: Práctica de código (PHP/SQL)",
  "pregunta": "¿Qué problema puede provocar este código PHP (sin output buffering activado)?\necho \"Hola\";\nsession_start();",
  "opciones": [
    "Aviso de 'headers already sent' por enviar salida HTML antes de iniciar la sesión",
    "Destruye la base de datos",
    "No pasa nada nunca",
    "Imprime Hola dos veces"
  ],
  "correcta": 0,
  "explicacion": "session_start(), header() y setcookie() deben invocarse antes de emitir cualquier salida al navegador."
},
{
  "asignatura": "Entorno Servidor",
  "tema": "💻 Extra: Práctica de código (PHP/SQL)",
  "pregunta": "¿Qué ocurre al ejecutar esta consulta SQL?\nUPDATE productos SET precio = 0;",
  "opciones": [
    "Borra la tabla productos completa",
    "Actualiza el precio a 0 en TODAS las filas de la tabla productos",
    "No modifica ninguna fila por faltar el WHERE",
    "Solo cambia el primer producto"
  ],
  "correcta": 1,
  "explicacion": "Un UPDATE sin cláusula WHERE se aplica sin filtro a todos los registros de la tabla."
},
{
  "asignatura": "Entorno Servidor",
  "tema": "💻 Extra: Práctica de código (PHP/SQL)",
  "pregunta": "¿Qué devuelve esta consulta SQL?\nSELECT nombre FROM alumnos\nWHERE nota >= 5\nORDER BY nota DESC LIMIT 1;",
  "opciones": [
    "El nombre del alumno aprobado con la nota más alta",
    "El número total de alumnos",
    "Todos los alumnos suspensos",
    "El alumno aprobado con la nota más baja"
  ],
  "correcta": 0,
  "explicacion": "Filtra aprobados (>= 5), ordena de mayor a menor (DESC) y se queda solo con el primero (LIMIT 1)."
},
{
  "asignatura": "Entorno Servidor",
  "tema": "💻 Extra: Práctica de código (PHP/SQL)",
  "pregunta": "¿Qué diferencia hay al ejecutar estas dos sentencias SQL?\n1) DELETE FROM pedidos WHERE id = 10;\n2) DROP TABLE pedidos;",
  "opciones": [
    "La 1 borra la base de datos entera",
    "La 2 vacía las filas pero mantiene las columnas intactas",
    "Ambas borran únicamente el registro 10",
    "La 1 borra solo el registro con id 10; la 2 elimina la tabla pedidos completa y su estructura"
  ],
  "correcta": 3,
  "explicacion": "DELETE (DML) elimina filas concretas; DROP TABLE (DDL) destruye toda la tabla."
},
{
  "asignatura": "Entorno Servidor",
  "tema": "💻 Extra: Práctica de código (PHP/SQL)",
  "pregunta": "¿Cómo queda la base de datos tras ejecutar este bloque SQL?\nBEGIN TRAN;\nUPDATE cuentas SET saldo = saldo - 50 WHERE id = 1;\nROLLBACK TRAN;",
  "opciones": [
    "El saldo queda permanentemente reducido en 50",
    "Intacta: la resta de 50 se deshace y el saldo queda igual que antes de BEGIN TRAN",
    "El saldo se multiplica por 50",
    "Se borra la cuenta con id = 1"
  ],
  "correcta": 1,
  "explicacion": "ROLLBACK revierte todas las operaciones pendientes de la transacción actual."
},
{
  "asignatura": "Entorno Servidor",
  "tema": "💻 Extra: Práctica de código (PHP/SQL)",
  "pregunta": "¿Qué ventaja de seguridad clave aporta este código PDO?\n$stmt = $pdo->prepare(\"SELECT * FROM users WHERE email = ?\");\n$stmt->execute([$email]);",
  "opciones": [
    "Acelera la carga del archivo CSS",
    "Previene ataques de inyección SQL separando la consulta de los parámetros",
    "Evita tener que iniciar sesión",
    "Cifra automáticamente la base de datos con HTTPS"
  ],
  "correcta": 1,
  "explicacion": "Las consultas preparadas (prepare + execute) son la protección estándar frente a SQL Injection."
}
);
