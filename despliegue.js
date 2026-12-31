// Banco completo de preguntas - Despliegue de Aplicaciones Web
// Temas 1 al 6 completos (150 preguntas: 25 por tema)
window.PREGUNTAS = window.PREGUNTAS || [];
window.PREGUNTAS.push(
{
  "asignatura": "Despliegue Web",
  "tema": "Tema 1: Implantación de arquitectura web",
  "pregunta": "¿Cuál es el protocolo más utilizado cuando un cliente web se conecta a internet para solicitar páginas?",
  "opciones": [
    "FTP",
    "LDAP",
    "SMTP",
    "HTTP"
  ],
  "correcta": 3,
  "explicacion": "HTTP (y su variante cifrada HTTPS) es el protocolo estándar de comunicación entre navegador y servidor web."
},
{
  "asignatura": "Despliegue Web",
  "tema": "Tema 1: Implantación de arquitectura web",
  "pregunta": "¿Qué dos características principales destacan de la arquitectura web (WWW) según el temario?",
  "opciones": [
    "Es un modelo de conexión poderoso y flexible adaptable a las necesidades de la red",
    "Impide conectar equipos con arquitecturas distintas",
    "Funciona exclusivamente en redes locales sin internet",
    "Es rígido y solo admite un único sistema operativo"
  ],
  "correcta": 0,
  "explicacion": "La arquitectura WWW suministra un modelo poderoso y flexible que permite conectar equipos heterogéneos."
},
{
  "asignatura": "Despliegue Web",
  "tema": "Tema 1: Implantación de arquitectura web",
  "pregunta": "En una arquitectura web clásica de tres capas, ¿cuáles son esas tres capas?",
  "opciones": [
    "Capa de presentación (cliente), capa de lógica de negocio (aplicación) y capa de datos (BD)",
    "Capa física, capa de enlace y capa de transporte",
    "Capa HTML, capa JPG y capa MP4",
    "Capa DNS, capa FTP y capa SSH"
  ],
  "correcta": 0,
  "explicacion": "Separar presentación, negocio y datos mejora la escalabilidad, seguridad y mantenimiento."
},
{
  "asignatura": "Despliegue Web",
  "tema": "Tema 1: Implantación de arquitectura web",
  "pregunta": "¿Qué diferencia principal existe entre un servidor web tradicional y un servidor de aplicaciones?",
  "opciones": [
    "No existe ninguna diferencia",
    "El servidor de aplicaciones solo sirve imágenes JPG",
    "El servidor web sirve sobre todo contenido estático/HTTP; el servidor de aplicaciones ejecuta lógica empresarial compleja (servlets, EJB, transacciones)",
    "El servidor web no entiende HTTP"
  ],
  "correcta": 2,
  "explicacion": "Ejemplos: Apache o Nginx como servidores web; Tomcat, GlassFish o WildFly como servidores de aplicaciones Java."
},
{
  "asignatura": "Despliegue Web",
  "tema": "Tema 1: Implantación de arquitectura web",
  "pregunta": "¿Qué función cumple un proxy inverso (como Nginx delante de un servidor de aplicaciones)?",
  "opciones": [
    "Edita el código fuente de la aplicación",
    "Sirve únicamente para enviar correos",
    "Sustituye al navegador del usuario",
    "Recibe las peticiones de los clientes, las reenvía a servidores internos, balancea carga y puede gestionar caché o SSL"
  ],
  "correcta": 3,
  "explicacion": "El proxy inverso protege los servidores backend, reparte el tráfico y optimiza el rendimiento."
},
{
  "asignatura": "Despliegue Web",
  "tema": "Tema 1: Implantación de arquitectura web",
  "pregunta": "¿Qué es un balanceador de carga (Load Balancer) en una arquitectura web?",
  "opciones": [
    "Un archivo CSS",
    "Una herramienta para comprimir vídeos",
    "Un componente que distribuye las peticiones entrantes entre varios servidores para evitar saturaciones y mejorar disponibilidad",
    "Un cable de alimentación eléctrica"
  ],
  "correcta": 2,
  "explicacion": "Reparte el tráfico entre nodos y permite seguir dando servicio si uno de los servidores cae."
},
{
  "asignatura": "Despliegue Web",
  "tema": "Tema 1: Implantación de arquitectura web",
  "pregunta": "¿Qué tipo de recursos componen habitualmente una aplicación web según el temario?",
  "opciones": [
    "Exclusivamente documentos PDF",
    "Únicamente archivos de texto plano .txt",
    "Archivos de código (servlets, JSP, HTML, CSS, PHP, JS) y recursos estáticos (imágenes, audio, vídeo)",
    "Solo bases de datos sin interfaz"
  ],
  "correcta": 2,
  "explicacion": "Todos estos recursos se organizan en una estructura de directorios para empaquetarse y desplegarse."
},
{
  "asignatura": "Despliegue Web",
  "tema": "Tema 1: Implantación de arquitectura web",
  "pregunta": "¿Qué es el 'descriptor de despliegue' en una aplicación web Java (como en Tomcat)?",
  "opciones": [
    "El archivo XML (web.xml) que define la configuración, rutas de servlets, páginas de inicio y seguridad de la aplicación",
    "Un script de copias de seguridad",
    "Un manual en papel para el usuario final",
    "El archivo index.css"
  ],
  "correcta": 0,
  "explicacion": "El descriptor de despliegue indica al servidor de aplicaciones cómo mapear URLs y gestionar los componentes."
},
{
  "asignatura": "Despliegue Web",
  "tema": "Tema 1: Implantación de arquitectura web",
  "pregunta": "¿Cuántas capas tiene el modelo de referencia OSI para la comunicación en red?",
  "opciones": [
    "4 capas",
    "7 capas",
    "3 capas",
    "10 capas"
  ],
  "correcta": 1,
  "explicacion": "Física, Enlace, Red, Transporte, Sesión, Presentación y Aplicación."
},
{
  "asignatura": "Despliegue Web",
  "tema": "Tema 1: Implantación de arquitectura web",
  "pregunta": "¿En qué capa del modelo OSI se encuentran los protocolos web como HTTP, HTTPS, FTP y DNS?",
  "opciones": [
    "Capa de Enlace (capa 2)",
    "Capa Física (capa 1)",
    "Capa de Aplicación (capa 7)",
    "Capa de Red (capa 3)"
  ],
  "correcta": 2,
  "explicacion": "Los protocolos con los que interactúan las aplicaciones de red residen en la capa 7 (Aplicación)."
},
{
  "asignatura": "Despliegue Web",
  "tema": "Tema 1: Implantación de arquitectura web",
  "pregunta": "¿Qué protocolo de la capa de Transporte (capa 4 OSI) garantiza la entrega ordenada y fiable de los paquetes HTTP?",
  "opciones": [
    "ICMP",
    "TCP",
    "UDP",
    "IP"
  ],
  "correcta": 1,
  "explicacion": "TCP es orientado a conexión y verifica que los datos lleguen completos y en orden."
},
{
  "asignatura": "Despliegue Web",
  "tema": "Tema 1: Implantación de arquitectura web",
  "pregunta": "¿En qué capa del modelo OSI trabaja el protocolo IP encargado del direccionamiento y enrutamiento de paquetes?",
  "opciones": [
    "Capa de Sesión (capa 5)",
    "Capa de Aplicación (capa 7)",
    "Capa de Red (capa 3)",
    "Capa Física (capa 1)"
  ],
  "correcta": 2,
  "explicacion": "La capa de Red (IP) encamina los paquetes entre redes distintas hasta su destino."
},
{
  "asignatura": "Despliegue Web",
  "tema": "Tema 1: Implantación de arquitectura web",
  "pregunta": "¿Qué puerto TCP utiliza por defecto el protocolo HTTP sin cifrar?",
  "opciones": [
    "80",
    "22",
    "443",
    "21"
  ],
  "correcta": 0,
  "explicacion": "80 es HTTP por defecto; 443 es HTTPS."
},
{
  "asignatura": "Despliegue Web",
  "tema": "Tema 1: Implantación de arquitectura web",
  "pregunta": "¿Qué puerto TCP utiliza por defecto el protocolo HTTPS?",
  "opciones": [
    "3306",
    "25",
    "80",
    "443"
  ],
  "correcta": 3,
  "explicacion": "HTTPS cifra la comunicación HTTP sobre el puerto 443."
},
{
  "asignatura": "Despliegue Web",
  "tema": "Tema 1: Implantación de arquitectura web",
  "pregunta": "¿Qué dirección IP de loopback apunta siempre a tu propia máquina local (localhost) en IPv4?",
  "opciones": [
    "255.255.255.0",
    "8.8.8.8",
    "192.168.1.1",
    "127.0.0.1"
  ],
  "correcta": 3,
  "explicacion": "127.0.0.1 (o ::1 en IPv6) corresponde a localhost."
},
{
  "asignatura": "Despliegue Web",
  "tema": "Tema 1: Implantación de arquitectura web",
  "pregunta": "¿Qué significan las siglas URL?",
  "opciones": [
    "Uniform Resource Locator (Localizador Uniforme de Recursos)",
    "Universal Router Link",
    "User Remote Login",
    "Unified Response Language"
  ],
  "correcta": 0,
  "explicacion": "La URL identifica de forma única la dirección y protocolo de un recurso en la red."
},
{
  "asignatura": "Despliegue Web",
  "tema": "Tema 1: Implantación de arquitectura web",
  "pregunta": "¿Qué significan los códigos de estado HTTP de la familia 2xx (como 200 OK)?",
  "opciones": [
    "La petición se ha recibido, entendido y procesado correctamente",
    "Error del cliente",
    "Error interno del servidor",
    "Redirección a otra URL"
  ],
  "correcta": 0,
  "explicacion": "2xx = éxito, 3xx = redirección, 4xx = error del cliente, 5xx = error del servidor."
},
{
  "asignatura": "Despliegue Web",
  "tema": "Tema 1: Implantación de arquitectura web",
  "pregunta": "¿Qué indica un código de estado HTTP de la familia 3xx (como 301 o 302)?",
  "opciones": [
    "Error de sintaxis en SQL",
    "Fallo de hardware en el servidor",
    "Éxito sin contenido",
    "Redirección: el cliente debe dirigirse a otra URL para completar la solicitud"
  ],
  "correcta": 3,
  "explicacion": "301 es redirección permanente y 302 es redirección temporal."
},
{
  "asignatura": "Despliegue Web",
  "tema": "Tema 1: Implantación de arquitectura web",
  "pregunta": "¿Qué diferencia hay entre los códigos de error HTTP 403 Forbidden y 404 Not Found?",
  "opciones": [
    "403 significa que el servidor está apagado",
    "Son exactamente lo mismo",
    "403 indica que el acceso al recurso está prohibido por permisos; 404 indica que el recurso no existe en esa ruta",
    "404 es fallo del servidor y 403 es éxito"
  ],
  "correcta": 2,
  "explicacion": "Ambos pertenecen a la familia 4xx (errores del cliente), pero por causas distintas."
},
{
  "asignatura": "Despliegue Web",
  "tema": "Tema 1: Implantación de arquitectura web",
  "pregunta": "¿Qué indica el código de estado HTTP 500 (Internal Server Error)?",
  "opciones": [
    "Que el archivo no existe",
    "Un error inesperado en el lado del servidor al procesar la petición",
    "Que la página se ha movido",
    "Que la petición fue correcta"
  ],
  "correcta": 1,
  "explicacion": "Los códigos 5xx señalan fallos en el servidor (ej. error fatal de PHP o fallo de configuración)."
},
{
  "asignatura": "Despliegue Web",
  "tema": "Tema 1: Implantación de arquitectura web",
  "pregunta": "¿Qué son los entornos de desarrollo, preproducción (staging) y producción en el despliegue web?",
  "opciones": [
    "Tres navegadores web distintos",
    "Tres tipos de cables de red",
    "Fases aisladas para programar en local, probar en un entorno casi idéntico al real y finalmente servir a los usuarios",
    "Tres formatos de imagen"
  ],
  "correcta": 2,
  "explicacion": "Separar entornos evita probar cambios directamente sobre los usuarios reales."
},
{
  "asignatura": "Despliegue Web",
  "tema": "Tema 1: Implantación de arquitectura web",
  "pregunta": "¿Qué ventaja aporta el uso de contenedores (como Docker) en la implantación de arquitecturas web?",
  "opciones": [
    "Empaquetan la aplicación con sus dependencias asegurando que funcione igual en desarrollo y en producción",
    "Eliminan la necesidad de tener código fuente",
    "Sustituyen al protocolo HTTP",
    "Solo funcionan en Windows"
  ],
  "correcta": 0,
  "explicacion": "Acaba con el clásico 'en mi máquina sí funcionaba' al estandarizar el entorno."
},
{
  "asignatura": "Despliegue Web",
  "tema": "Tema 1: Implantación de arquitectura web",
  "pregunta": "¿Qué significan los acrónimos LAMP y WAMP mencionados en el temario?",
  "opciones": [
    "Pilas de software formadas por Linux/Windows, Apache, MySQL y PHP",
    "Lenguajes de marcado antiguos",
    "Sistemas de nombres de dominio",
    "Protocolos de transferencia de archivos"
  ],
  "correcta": 0,
  "explicacion": "Reúnen todo lo necesario para desplegar aplicaciones web dinámicas en PHP y MySQL."
},
{
  "asignatura": "Despliegue Web",
  "tema": "Tema 1: Implantación de arquitectura web",
  "pregunta": "¿Cuál es la diferencia entre escalado vertical y escalado horizontal en una arquitectura web?",
  "opciones": [
    "Vertical aumenta CPU/RAM de un mismo servidor; horizontal añade más servidores trabajando en paralelo",
    "Horizontal apaga servidores",
    "Son sinónimos",
    "Vertical solo cambia el CSS"
  ],
  "correcta": 0,
  "explicacion": "El escalado horizontal con balanceo de carga ofrece mayor tolerancia a fallos."
},
{
  "asignatura": "Despliegue Web",
  "tema": "Tema 1: Implantación de arquitectura web",
  "pregunta": "¿Para qué sirve un servidor de caché (o CDN) delante de nuestra aplicación web?",
  "opciones": [
    "Compila código Java",
    "Almacena copias de recursos frecuentes cerca del usuario para reducir latencia y descargar al servidor principal",
    "Cifra las contraseñas en MySQL",
    "Gestiona el correo corporativo"
  ],
  "correcta": 1,
  "explicacion": "Acelera la entrega de imágenes, CSS, JS y páginas estáticas a nivel global."
},
{
  "asignatura": "Despliegue Web",
  "tema": "Tema 2: Administración de servidores web",
  "pregunta": "¿Qué dos elementos fundamentales necesita procesar un servidor web para portales dinámicos según el temario?",
  "opciones": [
    "Exclusivamente servidores FTP",
    "Un lenguaje de servidor como PHP y conexión con bases de datos mediante SQL",
    "Únicamente archivos .txt",
    "Solo Adobe Flash"
  ],
  "correcta": 1,
  "explicacion": "El servidor web debe estar configurado para interpretar PHP y comunicarse con el motor SQL."
},
{
  "asignatura": "Despliegue Web",
  "tema": "Tema 2: Administración de servidores web",
  "pregunta": "¿En qué se basa el método de cifrado que utiliza el protocolo HTTPS?",
  "opciones": [
    "FTP",
    "STL",
    "DNS",
    "SSL/TLS"
  ],
  "correcta": 3,
  "explicacion": "HTTPS añade una capa de cifrado SSL/TLS sobre HTTP para proteger la privacidad e integridad de los datos."
},
{
  "asignatura": "Despliegue Web",
  "tema": "Tema 2: Administración de servidores web",
  "pregunta": "¿Cuál es la carpeta raíz pública por defecto donde XAMPP sirve las páginas web en local?",
  "opciones": [
    "logs",
    "htdocs",
    "bin",
    "tmp"
  ],
  "correcta": 1,
  "explicacion": "En XAMPP, los proyectos colocados en C:\\xampp\\htdocs\\ son accesibles vía http://localhost/."
},
{
  "asignatura": "Despliegue Web",
  "tema": "Tema 2: Administración de servidores web",
  "pregunta": "¿Qué es un servidor virtual (VirtualHost) en Apache o Nginx?",
  "opciones": [
    "Una configuración que permite alojar varios sitios web o dominios distintos en una misma máquina y servidor web",
    "Un ordenador de juguete",
    "Un archivo de imagen",
    "Una base de datos temporal"
  ],
  "correcta": 0,
  "explicacion": "Los VirtualHosts permiten servir múltiples dominios (por nombre, IP o puerto) desde un único servidor."
},
{
  "asignatura": "Despliegue Web",
  "tema": "Tema 2: Administración de servidores web",
  "pregunta": "¿Qué tipo de VirtualHost es el más utilizado actualmente para alojar múltiples dominios compartiendo una misma dirección IP?",
  "opciones": [
    "VirtualHost basado en nombre (Name-based)",
    "VirtualHost basado en cable",
    "VirtualHost basado en navegador",
    "VirtualHost sin dominio"
  ],
  "correcta": 0,
  "explicacion": "El servidor distingue qué web servir leyendo la cabecera HTTP 'Host' enviada por el navegador."
},
{
  "asignatura": "Despliegue Web",
  "tema": "Tema 2: Administración de servidores web",
  "pregunta": "¿Qué directiva de Apache dentro de un VirtualHost indica la carpeta física donde se guardan los archivos públicos de esa web?",
  "opciones": [
    "ServerRoot",
    "DocumentRoot",
    "ErrorLog",
    "Listen"
  ],
  "correcta": 1,
  "explicacion": "DocumentRoot define la ruta del directorio raíz del sitio web (ej. /var/www/miweb)."
},
{
  "asignatura": "Despliegue Web",
  "tema": "Tema 2: Administración de servidores web",
  "pregunta": "¿Qué directiva de Apache indica el nombre de dominio principal al que responde un VirtualHost?",
  "opciones": [
    "ServerName",
    "AllowOverride",
    "DocumentRoot",
    "DirectoryIndex"
  ],
  "correcta": 0,
  "explicacion": "ServerName especifica el dominio principal (y ServerAlias permite añadir dominios adicionales como www)."
},
{
  "asignatura": "Despliegue Web",
  "tema": "Tema 2: Administración de servidores web",
  "pregunta": "¿Qué directiva de Apache define los archivos que se cargan automáticamente al entrar en un directorio (ej. index.php index.html)?",
  "opciones": [
    "Listen",
    "ServerAdmin",
    "ErrorDocument",
    "DirectoryIndex"
  ],
  "correcta": 3,
  "explicacion": "DirectoryIndex establece el orden de búsqueda del archivo por defecto de cada carpeta."
},
{
  "asignatura": "Despliegue Web",
  "tema": "Tema 2: Administración de servidores web",
  "pregunta": "¿Qué archivo oculto permite aplicar configuraciones por directorio en Apache (redirecciones, URLs amigables, protección con clave)?",
  "opciones": [
    "package.json",
    ".gitignore",
    ".htaccess",
    "server.xml"
  ],
  "correcta": 2,
  "explicacion": "Para que Apache lea .htaccess, la directiva AllowOverride debe permitirlo en la configuración del servidor."
},
{
  "asignatura": "Despliegue Web",
  "tema": "Tema 2: Administración de servidores web",
  "pregunta": "¿Qué directiva de Apache define la ruta del archivo donde se registran los errores del servidor?",
  "opciones": [
    "DocumentRoot",
    "CustomLog",
    "ErrorLog (junto con LogLevel para el nivel de prioridad)",
    "DirectoryIndex"
  ],
  "correcta": 2,
  "explicacion": "ErrorLog fija el fichero de errores (error.log) y LogLevel regula el nivel de detalle registrado."
},
{
  "asignatura": "Despliegue Web",
  "tema": "Tema 2: Administración de servidores web",
  "pregunta": "¿Qué registra el archivo de accesos (access.log / CustomLog) en un servidor web?",
  "opciones": [
    "El código fuente PHP",
    "Cada petición HTTP recibida (IP cliente, fecha, URL solicitada, código de respuesta y navegador)",
    "Únicamente las contraseñas de MySQL",
    "Los correos electrónicos enviados"
  ],
  "correcta": 1,
  "explicacion": "Es fundamental para auditoría, análisis de tráfico y detección de ataques."
},
{
  "asignatura": "Despliegue Web",
  "tema": "Tema 2: Administración de servidores web",
  "pregunta": "¿Qué comando de Apache en Debian/Ubuntu habilita un sitio configurado en sites-available?",
  "opciones": [
    "a2ensite",
    "apache-delete",
    "a2enmod",
    "a2dissite"
  ],
  "correcta": 0,
  "explicacion": "a2ensite habilita un sitio, a2dissite lo deshabilita y a2enmod habilita módulos (como mod_rewrite o mod_ssl)."
},
{
  "asignatura": "Despliegue Web",
  "tema": "Tema 2: Administración de servidores web",
  "pregunta": "¿Qué módulo de Apache es imprescindible activar para crear URLs amigables y reglas de reescritura en .htaccess?",
  "opciones": [
    "mod_mail",
    "mod_rewrite",
    "mod_sql",
    "mod_ftp"
  ],
  "correcta": 1,
  "explicacion": "mod_rewrite permite reescribir URLs dinámicamente mediante RewriteRule."
},
{
  "asignatura": "Despliegue Web",
  "tema": "Tema 2: Administración de servidores web",
  "pregunta": "¿Qué utilidad se emplea en Apache para crear el archivo de usuarios y contraseñas cifradas (.htpasswd) en autenticación básica?",
  "opciones": [
    "mysqladmin",
    "gitpasswd",
    "chmod",
    "htpasswd"
  ],
  "correcta": 3,
  "explicacion": "htpasswd -c /ruta/.htpasswd usuario genera las credenciales usadas junto a AuthType Basic."
},
{
  "asignatura": "Despliegue Web",
  "tema": "Tema 2: Administración de servidores web",
  "pregunta": "¿Qué función cumple una Autoridad de Certificación (CA) en los certificados digitales SSL/TLS?",
  "opciones": [
    "Alojar las bases de datos de la web",
    "Sustituir al servidor DNS",
    "Diseñar el CSS del sitio",
    "Verificar la identidad del dominio y emitir certificados firmados en los que confían los navegadores"
  ],
  "correcta": 3,
  "explicacion": "Autoridades como Let's Encrypt, DigiCert o Sectigo firman certificados válidos reconocidos por los navegadores."
},
{
  "asignatura": "Despliegue Web",
  "tema": "Tema 2: Administración de servidores web",
  "pregunta": "¿Qué ocurre cuando un sitio web utiliza un certificado SSL autofirmado (no emitido por una CA de confianza) en internet?",
  "opciones": [
    "El dominio se borra",
    "Apache no puede arrancar",
    "El navegador muestra una advertencia de seguridad porque no puede verificar la identidad con una CA de confianza",
    "La web no cifra ningún dato"
  ],
  "correcta": 2,
  "explicacion": "Los certificados autofirmados son útiles para pruebas en local, pero en producción se usan certificados de una CA (ej. Let's Encrypt)."
},
{
  "asignatura": "Despliegue Web",
  "tema": "Tema 2: Administración de servidores web",
  "pregunta": "¿Qué servicio gratuito y automatizado es el más popular actualmente para obtener y renovar certificados SSL/TLS válidos?",
  "opciones": [
    "Let's Encrypt (habitualmente con Certbot)",
    "FileZilla",
    "WinRAR",
    "XAMPP"
  ],
  "correcta": 0,
  "explicacion": "Let's Encrypt emite certificados gratuitos de 90 días con renovación automática."
},
{
  "asignatura": "Despliegue Web",
  "tema": "Tema 2: Administración de servidores web",
  "pregunta": "¿Qué caracteriza al servidor web Nginx frente al enfoque tradicional por procesos/hilos de Apache?",
  "opciones": [
    "No soporta HTTPS",
    "No puede actuar como proxy inverso",
    "Su arquitectura asíncrona dirigida por eventos, con bajo consumo de memoria y gran rendimiento ante alta concurrencia",
    "Solo sirve páginas en Windows"
  ],
  "correcta": 2,
  "explicacion": "Nginx destaca sirviendo archivos estáticos y actuando como proxy inverso y balanceador."
},
{
  "asignatura": "Despliegue Web",
  "tema": "Tema 2: Administración de servidores web",
  "pregunta": "¿Qué directiva de Apache permite personalizar la página mostrada ante un error (por ejemplo, una página propia para el 404)?",
  "opciones": [
    "CustomError 404",
    "ErrorDocument 404 /404.html",
    "PageNotFound /404.html",
    "RedirectError 404"
  ],
  "correcta": 1,
  "explicacion": "ErrorDocument mejora la experiencia de usuario y evita mostrar páginas de error genéricas con información del servidor."
},
{
  "asignatura": "Despliegue Web",
  "tema": "Tema 2: Administración de servidores web",
  "pregunta": "¿Qué buena práctica de seguridad conviene aplicar en Apache con el listado de directorios (Options -Indexes)?",
  "opciones": [
    "Borrar el archivo index.html",
    "Desactivar el listado automático de archivos cuando una carpeta no tiene archivo índice",
    "Abrir el puerto 21",
    "Permitir que cualquiera vea todos los archivos de cualquier carpeta"
  ],
  "correcta": 1,
  "explicacion": "Options -Indexes evita exponer archivos internos, copias o configuraciones si falta un index."
},
{
  "asignatura": "Despliegue Web",
  "tema": "Tema 2: Administración de servidores web",
  "pregunta": "¿Qué archivo del sistema operativo local (en Windows o Linux) permite asociar temporalmente un dominio de pruebas a 127.0.0.1 sin contratar un DNS real?",
  "opciones": [
    "El archivo error.log",
    "El archivo .htaccess",
    "El archivo hosts (/etc/hosts en Linux o C:\\Windows\\System32\\drivers\\etc\\hosts)",
    "El archivo php.ini"
  ],
  "correcta": 2,
  "explicacion": "Editar el archivo hosts es el truco clásico para probar VirtualHosts en local (ej. 127.0.0.1 miweb.local)."
},
{
  "asignatura": "Despliegue Web",
  "tema": "Tema 2: Administración de servidores web",
  "pregunta": "En una página web estática servida por un servidor web, ¿cómo responde el servidor?",
  "opciones": [
    "Compila código Java cada vez",
    "Cambia el contenido según el usuario autenticado en BD",
    "Lee el archivo HTML/CSS/imagen tal cual está almacenado en disco y lo envía directamente al cliente sin ejecutar lógica de servidor",
    "Ejecuta consultas SQL en cada clic"
  ],
  "correcta": 2,
  "explicacion": "Al no requerir procesamiento en servidor, las páginas estáticas son muy rápidas y consumen pocos recursos."
},
{
  "asignatura": "Despliegue Web",
  "tema": "Tema 2: Administración de servidores web",
  "pregunta": "¿Qué acción debes hacer en Linux/XAMPP tras modificar un archivo de configuración de Apache o Nginx para que los cambios surtan efecto?",
  "opciones": [
    "Borrar el navegador",
    "Recargar o reiniciar el servicio del servidor web (ej. systemctl reload apache2)",
    "Formatear el disco duro",
    "No hace falta hacer nunca nada"
  ],
  "correcta": 1,
  "explicacion": "Además conviene verificar la sintaxis antes con apachectl configtest o nginx -t."
},
{
  "asignatura": "Despliegue Web",
  "tema": "Tema 2: Administración de servidores web",
  "pregunta": "¿Cuál es el puerto por defecto del servidor de bases de datos MySQL / MariaDB en XAMPP?",
  "opciones": [
    "443",
    "3306",
    "8080",
    "80"
  ],
  "correcta": 1,
  "explicacion": "MySQL y MariaDB escuchan habitualmente en el puerto 3306."
},
{
  "asignatura": "Despliegue Web",
  "tema": "Tema 2: Administración de servidores web",
  "pregunta": "¿Para qué sirve el archivo php.ini en un servidor web con PHP?",
  "opciones": [
    "Para definir los VirtualHosts de Apache",
    "Para guardar las contraseñas de usuarios",
    "Para escribir consultas SQL",
    "Para configurar el comportamiento del intérprete PHP (límites de subida, memoria, visualización de errores, extensiones)"
  ],
  "correcta": 3,
  "explicacion": "Parámetros como upload_max_filesize, memory_limit o display_errors se ajustan en php.ini."
},
{
  "asignatura": "Despliegue Web",
  "tema": "Tema 3: Transferencia de archivos (FTP/SFTP)",
  "pregunta": "¿Qué arquitectura emplea el protocolo FTP (File Transfer Protocol)?",
  "opciones": [
    "Arquitectura de bases de datos",
    "Broadcast unidireccional",
    "Punto a punto sin conexión",
    "Cliente-servidor orientada a conexión"
  ],
  "correcta": 3,
  "explicacion": "El cliente FTP realiza las peticiones y el servidor FTP ofrece y gestiona los archivos tras establecer conexión."
},
{
  "asignatura": "Despliegue Web",
  "tema": "Tema 3: Transferencia de archivos (FTP/SFTP)",
  "pregunta": "¿Qué dos puertos TCP utiliza tradicionalmente el protocolo FTP estándar?",
  "opciones": [
    "Puerto 22 y puerto 25",
    "Puerto 80 y puerto 443",
    "Puerto 53 y puerto 3306",
    "Puerto 21 para control (comandos) y puerto 20 para transferencia de datos (en modo activo)"
  ],
  "correcta": 3,
  "explicacion": "FTP separa el canal de control (puerto 21) del canal de datos (puerto 20 en modo activo)."
},
{
  "asignatura": "Despliegue Web",
  "tema": "Tema 3: Transferencia de archivos (FTP/SFTP)",
  "pregunta": "¿Cuál es la principal debilidad de seguridad del protocolo FTP clásico (sin cifrar)?",
  "opciones": [
    "Envía las credenciales (usuario y contraseña) y los archivos en texto plano por la red",
    "Solo funciona en Linux",
    "Cifra demasiado fuerte y bloquea el router",
    "No permite subir archivos HTML"
  ],
  "correcta": 0,
  "explicacion": "Cualquier atacante en la misma red podría interceptar las claves; por eso se usan FTPS o SFTP."
},
{
  "asignatura": "Despliegue Web",
  "tema": "Tema 3: Transferencia de archivos (FTP/SFTP)",
  "pregunta": "¿Qué diferencia existe entre los modos de conexión ACTIVO y PASIVO (PASV) en FTP?",
  "opciones": [
    "En activo todo va cifrado",
    "En activo el servidor inicia la conexión de datos hacia el cliente; en pasivo es el cliente quien abre ambas conexiones hacia el servidor",
    "En pasivo no se pueden descargar archivos",
    "No hay ninguna diferencia"
  ],
  "correcta": 1,
  "explicacion": "El modo pasivo es el más recomendable hoy porque evita bloqueos con firewalls y routers NAT en el lado cliente."
},
{
  "asignatura": "Despliegue Web",
  "tema": "Tema 3: Transferencia de archivos (FTP/SFTP)",
  "pregunta": "¿Qué diferencia hay entre los modos de transferencia ASCII y BINARIO en FTP?",
  "opciones": [
    "ASCII es más seguro que HTTPS",
    "ASCII adapta saltos de línea para archivos de texto plano; BINARIO transfiere los bytes exactos sin alterarlos (imágenes, zips, ejecutables)",
    "BINARIO solo sirve para texto",
    "BINARIO borra los saltos de línea"
  ],
  "correcta": 1,
  "explicacion": "Transferir una imagen o .zip en modo ASCII puede corromper el archivo; el modo binario preserva el fichero intacto."
},
{
  "asignatura": "Despliegue Web",
  "tema": "Tema 3: Transferencia de archivos (FTP/SFTP)",
  "pregunta": "¿Qué tipos de usuarios pueden configurarse habitualmente en un servidor FTP?",
  "opciones": [
    "Solo usuarios con cuenta de Google",
    "Usuarios anónimos, usuarios locales del sistema y usuarios virtuales",
    "Solo usuarios de MySQL",
    "Únicamente usuarios administradores"
  ],
  "correcta": 1,
  "explicacion": "Cada tipo permite distintos niveles de control y aislamiento."
},
{
  "asignatura": "Despliegue Web",
  "tema": "Tema 3: Transferencia de archivos (FTP/SFTP)",
  "pregunta": "¿Qué caracteriza a un usuario 'anónimo' en un servidor FTP?",
  "opciones": [
    "Permite acceder a una carpeta pública (normalmente solo lectura) sin cuenta personal, usando 'anonymous' o 'ftp'",
    "Tiene permisos de root sobre todo el servidor",
    "Puede borrar las carpetas de otros usuarios",
    "Solo puede conectarse por SFTP"
  ],
  "correcta": 0,
  "explicacion": "Se usa para repositorios públicos de descarga; conviene restringirlo estrictamente a solo lectura o desactivarlo."
},
{
  "asignatura": "Despliegue Web",
  "tema": "Tema 3: Transferencia de archivos (FTP/SFTP)",
  "pregunta": "¿Qué ventaja ofrecen los usuarios VIRTUALES en un servidor FTP frente a los usuarios locales del sistema operativo?",
  "opciones": [
    "Tienen acceso completo por SSH al sistema",
    "No necesitan tener una cuenta real en el sistema operativo (Linux/Windows), mejorando la seguridad y la gestión centralizada",
    "No requieren contraseña",
    "No se les puede aplicar cuotas"
  ],
  "correcta": 1,
  "explicacion": "Los usuarios virtuales existen solo para el servicio FTP y quedan aislados del resto del sistema."
},
{
  "asignatura": "Despliegue Web",
  "tema": "Tema 3: Transferencia de archivos (FTP/SFTP)",
  "pregunta": "¿Qué significa 'enjaular' (chroot) a un usuario en su directorio raíz dentro de un servidor FTP?",
  "opciones": [
    "Desactivar su contraseña",
    "Eliminar su cuenta automáticamente",
    "Aumentar su cuota de disco a ilimitada",
    "Restringir su acceso para que no pueda navegar por carpetas superiores fuera de su directorio asignado"
  ],
  "correcta": 3,
  "explicacion": "El chroot impide que un usuario curiosee archivos del sistema o de otros clientes alojados en el servidor."
},
{
  "asignatura": "Despliegue Web",
  "tema": "Tema 3: Transferencia de archivos (FTP/SFTP)",
  "pregunta": "¿Para qué sirven las 'cuotas' en la administración de un servidor de transferencia de archivos?",
  "opciones": [
    "Para elegir el idioma del cliente FTP",
    "Para cobrar automáticamente con tarjeta",
    "Para cambiar el puerto 21",
    "Para limitar el espacio máximo en disco o el ancho de banda que puede consumir cada usuario o grupo"
  ],
  "correcta": 3,
  "explicacion": "Las cuotas evitan que un solo usuario llene el disco duro del servidor y tumbe el servicio."
},
{
  "asignatura": "Despliegue Web",
  "tema": "Tema 3: Transferencia de archivos (FTP/SFTP)",
  "pregunta": "¿Qué es SFTP (SSH File Transfer Protocol)?",
  "opciones": [
    "FTP sin contraseña",
    "Una extensión de HTML5",
    "Un servidor web de Java",
    "Un protocolo seguro de transferencia de archivos que funciona sobre un túnel cifrado SSH (puerto 22 por defecto)"
  ],
  "correcta": 3,
  "explicacion": "SFTP cifra tanto las credenciales como los datos usando SSH en un único puerto (22), lo que además facilita pasar firewalls."
},
{
  "asignatura": "Despliegue Web",
  "tema": "Tema 3: Transferencia de archivos (FTP/SFTP)",
  "pregunta": "¿Qué es FTPS (FTP Secure)?",
  "opciones": [
    "Un sinónimo exacto de SFTP sobre SSH",
    "Una extensión del protocolo FTP tradicional que añade cifrado mediante SSL/TLS",
    "Un protocolo sin cifrado",
    "Un gestor de bases de datos"
  ],
  "correcta": 1,
  "explicacion": "Aunque suenan parecidos, FTPS cifra FTP con SSL/TLS y SFTP opera sobre SSH (puerto 22)."
},
{
  "asignatura": "Despliegue Web",
  "tema": "Tema 3: Transferencia de archivos (FTP/SFTP)",
  "pregunta": "¿Qué puerto TCP utiliza por defecto el protocolo SFTP?",
  "opciones": [
    "21",
    "22",
    "80",
    "443"
  ],
  "correcta": 1,
  "explicacion": "SFTP utiliza el mismo puerto que SSH: el 22."
},
{
  "asignatura": "Despliegue Web",
  "tema": "Tema 3: Transferencia de archivos (FTP/SFTP)",
  "pregunta": "¿Cuál es uno de los clientes gráficos FTP/FTPS/SFTP multiplataforma más populares utilizados en despliegue web?",
  "opciones": [
    "Audacity",
    "FileZilla Client (o WinSCP / Cyberduck)",
    "Oracle SQL Developer",
    "Microsoft Paint"
  ],
  "correcta": 1,
  "explicacion": "FileZilla ofrece una interfaz de doble panel (local y remoto) para subir y descargar archivos cómodamente."
},
{
  "asignatura": "Despliegue Web",
  "tema": "Tema 3: Transferencia de archivos (FTP/SFTP)",
  "pregunta": "¿Cuál de los siguientes es un servidor FTP muy popular y ligero en sistemas Linux?",
  "opciones": [
    "GitHub Pages",
    "MySQL",
    "vsftpd (o ProFTPD / Pure-FTPd)",
    "Apache Tomcat"
  ],
  "correcta": 2,
  "explicacion": "vsftpd (Very Secure FTP Daemon) es el servidor FTP más habitual en distribuciones Linux."
},
{
  "asignatura": "Despliegue Web",
  "tema": "Tema 3: Transferencia de archivos (FTP/SFTP)",
  "pregunta": "¿Qué servidor FTP incluye habitualmente el paquete XAMPP en Windows?",
  "opciones": [
    "FileZilla Server",
    "IIS FTP",
    "vsftpd",
    "OpenLDAP"
  ],
  "correcta": 0,
  "explicacion": "XAMPP integra FileZilla Server para practicar el despliegue por FTP en entorno local."
},
{
  "asignatura": "Despliegue Web",
  "tema": "Tema 3: Transferencia de archivos (FTP/SFTP)",
  "pregunta": "¿Qué comando de la línea de comandos FTP sirve para subir un archivo local al servidor remoto?",
  "opciones": [
    "ls",
    "get",
    "put (o mput para varios)",
    "cd"
  ],
  "correcta": 2,
  "explicacion": "put sube un archivo, get descarga un archivo, ls lista el directorio remoto y lcd cambia el directorio local."
},
{
  "asignatura": "Despliegue Web",
  "tema": "Tema 3: Transferencia de archivos (FTP/SFTP)",
  "pregunta": "¿Qué comando de la consola FTP sirve para descargar un archivo desde el servidor remoto a tu equipo?",
  "opciones": [
    "delete",
    "put",
    "get (o mget para varios)",
    "mkdir"
  ],
  "correcta": 2,
  "explicacion": "get trae el archivo remoto a tu carpeta local."
},
{
  "asignatura": "Despliegue Web",
  "tema": "Tema 3: Transferencia de archivos (FTP/SFTP)",
  "pregunta": "¿Qué ocurre hoy en día al intentar acceder a una URL ftp:// directamente desde navegadores modernos como Chrome o Firefox?",
  "opciones": [
    "La mayoría han eliminado el soporte nativo de FTP por seguridad y redirigen a clientes externos",
    "Permiten editar bases de datos SQL",
    "Instalan Apache automáticamente",
    "Funcionan con cifrado cuántico automático"
  ],
  "correcta": 0,
  "explicacion": "Históricamente los navegadores soportaban ftp:// para descargas rápidas, pero hoy se priorizan clientes dedicados con SFTP/FTPS."
},
{
  "asignatura": "Despliegue Web",
  "tema": "Tema 3: Transferencia de archivos (FTP/SFTP)",
  "pregunta": "¿Qué papel desempeña el servicio de transferencia de archivos (FTP/SFTP) en el proceso de desarrollo y despliegue web?",
  "opciones": [
    "Permite subir los archivos de la aplicación desde el equipo de desarrollo al directorio público del servidor remoto",
    "Crea automáticamente las tablas SQL",
    "Sustituye al intérprete de PHP",
    "Reemplaza al DNS"
  ],
  "correcta": 0,
  "explicacion": "Es un método clásico y muy extendido en hostings compartidos para publicar y actualizar archivos."
},
{
  "asignatura": "Despliegue Web",
  "tema": "Tema 3: Transferencia de archivos (FTP/SFTP)",
  "pregunta": "¿Qué significa el permiso numérico '755' en Linux al subir una carpeta web por SFTP/FTP?",
  "opciones": [
    "Control total (777) para cualquier usuario",
    "Solo lectura para todo el mundo",
    "Lectura, escritura y ejecución para propietario (7); lectura y ejecución para grupo (5) y otros (5)",
    "Ningún permiso para nadie"
  ],
  "correcta": 2,
  "explicacion": "755 para directorios y 644 para archivos es la configuración estándar y segura en servidores web Linux."
},
{
  "asignatura": "Despliegue Web",
  "tema": "Tema 3: Transferencia de archivos (FTP/SFTP)",
  "pregunta": "¿Por qué es una mala práctica asignar permisos '777' a todos los archivos de una web desplegada en Linux?",
  "opciones": [
    "Porque borra las imágenes",
    "Porque otorga permisos de escritura y ejecución a cualquier usuario del sistema, creando una brecha grave de seguridad",
    "Porque impide que Apache lea el HTML",
    "Porque solo funciona en Windows"
  ],
  "correcta": 1,
  "explicacion": "Un fallo en cualquier script permitiría sobrescribir o ejecutar código malicioso en el servidor."
},
{
  "asignatura": "Despliegue Web",
  "tema": "Tema 3: Transferencia de archivos (FTP/SFTP)",
  "pregunta": "¿Qué datos mínimos necesitas introducir en un cliente como FileZilla para conectarte a un servidor SFTP?",
  "opciones": [
    "Solo el nombre del archivo index.html",
    "Únicamente la dirección MAC del router",
    "Servidor (host/IP), usuario, contraseña (o clave SSH) y puerto (22)",
    "El color del tema y el idioma"
  ],
  "correcta": 2,
  "explicacion": "Con host, credenciales y protocolo/puerto adecuados el cliente negocia la sesión segura."
},
{
  "asignatura": "Despliegue Web",
  "tema": "Tema 3: Transferencia de archivos (FTP/SFTP)",
  "pregunta": "¿Qué diferencia hay entre FTPS explícito (FTPES) y FTPS implícito?",
  "opciones": [
    "Son idénticos",
    "El implícito usa el puerto 80",
    "El explícito conecta en el puerto 21 y negocia el cifrado TLS con AUTH TLS; el implícito exige cifrado desde el inicio (puerto 990)",
    "El explícito no cifra nada"
  ],
  "correcta": 2,
  "explicacion": "FTPES (explícito sobre puerto 21) es el estándar moderno recomendado para FTPS."
},
{
  "asignatura": "Despliegue Web",
  "tema": "Tema 3: Transferencia de archivos (FTP/SFTP)",
  "pregunta": "¿Qué alternativa moderna de despliegue suele preferirse en proyectos profesionales frente a subir archivos sueltos a mano por FTP?",
  "opciones": [
    "Despliegue automatizado mediante Git y pipelines CI/CD",
    "Enviar los archivos por correo electrónico",
    "Copiar carpetas en un pendrive",
    "Renombrar archivos a proyecto_final_BUENO.zip"
  ],
  "correcta": 0,
  "explicacion": "Git + CI/CD aporta trazabilidad, despliegues repetibles y vuelta atrás inmediata ante errores."
},
{
  "asignatura": "Despliegue Web",
  "tema": "Tema 4: Servidores de aplicaciones (Tomcat)",
  "pregunta": "¿Qué es Apache Tomcat?",
  "opciones": [
    "Un editor de imágenes",
    "Un servidor de aplicaciones / contenedor de servlets y páginas JSP escrito en Java",
    "Un gestor de bases de datos MySQL",
    "Un cliente FTP"
  ],
  "correcta": 1,
  "explicacion": "Tomcat ejecuta aplicaciones web Java (Servlets y JSP) sobre la JVM (Java Virtual Machine)."
},
{
  "asignatura": "Despliegue Web",
  "tema": "Tema 4: Servidores de aplicaciones (Tomcat)",
  "pregunta": "¿Qué puerto TCP utiliza Apache Tomcat por defecto para atender peticiones HTTP?",
  "opciones": [
    "21",
    "3306",
    "80",
    "8080"
  ],
  "correcta": 3,
  "explicacion": "Tomcat escucha por defecto en el puerto 8080 (configurable en conf/server.xml)."
},
{
  "asignatura": "Despliegue Web",
  "tema": "Tema 4: Servidores de aplicaciones (Tomcat)",
  "pregunta": "¿Qué requisito previo indispensable necesita Apache Tomcat para poder ejecutarse en cualquier sistema operativo?",
  "opciones": [
    "Tener instalado PHP",
    "Tener instalado el JDK / JRE de Java (y configurada la variable JAVA_HOME)",
    "Tener instalado Microsoft IIS",
    "Ejecutarse exclusivamente en macOS"
  ],
  "correcta": 1,
  "explicacion": "Tomcat corre sobre la Máquina Virtual de Java (JVM)."
},
{
  "asignatura": "Despliegue Web",
  "tema": "Tema 4: Servidores de aplicaciones (Tomcat)",
  "pregunta": "¿Cuál de los dos métodos de despliegue de una aplicación web en Tomcat se considera el MÁS correcto según el temario?",
  "opciones": [
    "Mandarlos por SMTP",
    "Copiar archivos sueltos en el escritorio",
    "Subirlos como archivo .docx",
    "El método WAR (archivo comprimido que contiene todo lo necesario para el despliegue)"
  ],
  "correcta": 3,
  "explicacion": "Un paquete .war (Web Application Archive) agrupa toda la aplicación lista para autodesplegarse en Tomcat."
},
{
  "asignatura": "Despliegue Web",
  "tema": "Tema 4: Servidores de aplicaciones (Tomcat)",
  "pregunta": "¿En qué carpeta principal de Tomcat deben copiarse las aplicaciones web o archivos .war para ser desplegados?",
  "opciones": [
    "webapps",
    "temp",
    "logs",
    "bin"
  ],
  "correcta": 0,
  "explicacion": "Tomcat monitoriza la carpeta webapps y despliega automáticamente los paquetes .war depositados allí."
},
{
  "asignatura": "Despliegue Web",
  "tema": "Tema 4: Servidores de aplicaciones (Tomcat)",
  "pregunta": "Dentro de la estructura de una aplicación web en Tomcat, ¿qué carpeta especial protege archivos internos inaccesibles directamente desde el navegador?",
  "opciones": [
    "public_html",
    "WEB-INF",
    "htdocs",
    "assets"
  ],
  "correcta": 1,
  "explicacion": "El navegador nunca puede pedir directamente archivos dentro de WEB-INF; ahí van web.xml, classes y lib."
},
{
  "asignatura": "Despliegue Web",
  "tema": "Tema 4: Servidores de aplicaciones (Tomcat)",
  "pregunta": "¿Qué archivos deben colocarse dentro de la subcarpeta WEB-INF/lib de una aplicación desplegada en Tomcat?",
  "opciones": [
    "Los archivos CSS",
    "Las contraseñas del sistema operativo",
    "Las imágenes JPG de la portada",
    "Las librerías ejecutables .jar de Java necesarias para la aplicación"
  ],
  "correcta": 3,
  "explicacion": "WEB-INF/lib aloja los ficheros .jar de librerías externas (por ejemplo, el conector JDBC de MySQL)."
},
{
  "asignatura": "Despliegue Web",
  "tema": "Tema 4: Servidores de aplicaciones (Tomcat)",
  "pregunta": "¿Qué archivos deben alojarse en el subdirectorio WEB-INF/classes de Tomcat?",
  "opciones": [
    "Los vídeos MP4",
    "El archivo server.xml de Tomcat",
    "Los archivos binarios compilados (.class) de servlets y clases Java de la aplicación",
    "Los logs de acceso"
  ],
  "correcta": 2,
  "explicacion": "WEB-INF/classes contiene las clases compiladas (.class) respetando la jerarquía de paquetes."
},
{
  "asignatura": "Despliegue Web",
  "tema": "Tema 4: Servidores de aplicaciones (Tomcat)",
  "pregunta": "¿Qué archivo XML ubicado dentro de WEB-INF define las rutas (mappings) de los servlets y la configuración de la aplicación?",
  "opciones": [
    "tomcat-users.xml",
    "index.xml",
    "server.xml",
    "web.xml"
  ],
  "correcta": 3,
  "explicacion": "web.xml es el descriptor de despliegue de la aplicación web."
},
{
  "asignatura": "Despliegue Web",
  "tema": "Tema 4: Servidores de aplicaciones (Tomcat)",
  "pregunta": "¿Qué archivo principal de la carpeta conf/ de Tomcat configura los puertos, conectores (HTTP/HTTPS/AJP) y hosts virtuales?",
  "opciones": [
    "php.ini",
    "web.xml",
    "hosts.txt",
    "server.xml"
  ],
  "correcta": 3,
  "explicacion": "conf/server.xml controla la arquitectura global del servidor Tomcat."
},
{
  "asignatura": "Despliegue Web",
  "tema": "Tema 4: Servidores de aplicaciones (Tomcat)",
  "pregunta": "¿Qué archivo de la carpeta conf/ de Tomcat define los usuarios, contraseñas y roles para acceder al Tomcat Web Manager?",
  "opciones": [
    "users.sql",
    "tomcat-users.xml",
    "server.xml",
    ".htpasswd"
  ],
  "correcta": 1,
  "explicacion": "En tomcat-users.xml se asignan roles como manager-gui o admin-gui."
},
{
  "asignatura": "Despliegue Web",
  "tema": "Tema 4: Servidores de aplicaciones (Tomcat)",
  "pregunta": "¿Mediante qué ruta URL se accede habitualmente a la interfaz gráfica de administración Tomcat Web Manager?",
  "opciones": [
    "http://<IP>:8080/config/xml",
    "http://<IP-o-localhost>:8080/manager/html",
    "http://<IP>:8080/admin/php",
    "http://<IP>:8080/webapps/root"
  ],
  "correcta": 1,
  "explicacion": "La ruta /manager/html abre el panel web tras solicitar credenciales válidas."
},
{
  "asignatura": "Despliegue Web",
  "tema": "Tema 4: Servidores de aplicaciones (Tomcat)",
  "pregunta": "En la administración de aplicaciones desplegadas en Tomcat, ¿qué comando podemos usar para ver la lista de aplicaciones desplegadas?",
  "opciones": [
    "ps",
    "list",
    "showall",
    "dir"
  ],
  "correcta": 1,
  "explicacion": "El comando list (en el Manager text API / herramientas de administración) enumera las aplicaciones activas."
},
{
  "asignatura": "Despliegue Web",
  "tema": "Tema 4: Servidores de aplicaciones (Tomcat)",
  "pregunta": "¿Qué acciones básicas permite realizar el Tomcat Web Manager sobre una aplicación desplegada?",
  "opciones": [
    "Crear servidores DNS",
    "Compilar código PHP",
    "Editar imágenes PNG",
    "Arrancar (Start), detener (Stop), recargar (Reload), desplegar (Deploy) y eliminar (Undeploy)"
  ],
  "correcta": 3,
  "explicacion": "Permite administrar el ciclo de vida completo de cada contexto web sin reiniciar todo Tomcat."
},
{
  "asignatura": "Despliegue Web",
  "tema": "Tema 4: Servidores de aplicaciones (Tomcat)",
  "pregunta": "¿Qué es un 'dominio de seguridad' (Realm) en un servidor de aplicaciones como Tomcat?",
  "opciones": [
    "Un nombre de dominio .es",
    "Una carpeta de imágenes",
    "Una base de datos de usuarios, contraseñas y roles que el servidor utiliza para autenticar y autorizar accesos",
    "Un puerto de red"
  ],
  "correcta": 2,
  "explicacion": "Tomcat soporta Realms basados en XML (UserDatabaseRealm), bases de datos (JDBC/DataSourceRealm) o LDAP (JNDIRealm)."
},
{
  "asignatura": "Despliegue Web",
  "tema": "Tema 4: Servidores de aplicaciones (Tomcat)",
  "pregunta": "Según el solucionario del temario, para configurar la seguridad en Tomcat, ¿debemos tener habilitado el servicio de seguridad SSL en el host por defecto (localhost)?",
  "opciones": [
    "Falso, SSL no existe en Tomcat",
    "Solo en Windows 98",
    "Únicamente por el puerto 21",
    "Verdadero"
  ],
  "correcta": 3,
  "explicacion": "Habilitar SSL/TLS en el conector del servidor protege las credenciales y datos transmitidos."
},
{
  "asignatura": "Despliegue Web",
  "tema": "Tema 4: Servidores de aplicaciones (Tomcat)",
  "pregunta": "¿Qué herramienta del JDK de Java se utiliza habitualmente para generar un almacén de claves (keystore) con un certificado SSL para Tomcat?",
  "opciones": [
    "javac",
    "jar",
    "keytool",
    "javadoc"
  ],
  "correcta": 2,
  "explicacion": "keytool crea y gestiona certificados y almacenes JKS/PKCS12 utilizados por el conector HTTPS de Tomcat."
},
{
  "asignatura": "Despliegue Web",
  "tema": "Tema 4: Servidores de aplicaciones (Tomcat)",
  "pregunta": "¿Por qué suele colocarse un servidor web (como Apache o Nginx) delante de un servidor de aplicaciones como Tomcat en producción?",
  "opciones": [
    "Apache/Nginx sirve archivos estáticos más rápido, gestiona SSL/balanceo y reenvía a Tomcat solo las peticiones dinámicas Java",
    "Para ralentizar la conexión",
    "Porque Tomcat no entiende HTML",
    "Porque Apache no puede abrir el puerto 80"
  ],
  "correcta": 0,
  "explicacion": "Esta cooperación aprovecha lo mejor de cada servidor (mod_proxy / mod_jk con AJP o HTTP)."
},
{
  "asignatura": "Despliegue Web",
  "tema": "Tema 4: Servidores de aplicaciones (Tomcat)",
  "pregunta": "¿Qué protocolo binario optimizado utiliza clásicamente el conector mod_jk de Apache para comunicarse con Tomcat?",
  "opciones": [
    "LDAP",
    "SMTP",
    "FTP",
    "AJP (Apache JServ Protocol, puerto 8009)"
  ],
  "correcta": 3,
  "explicacion": "AJP (o HTTP mediante mod_proxy_http) enlaza Apache HTTP Server con el motor Catalina de Tomcat."
},
{
  "asignatura": "Despliegue Web",
  "tema": "Tema 4: Servidores de aplicaciones (Tomcat)",
  "pregunta": "¿Cómo se llama el contenedor de servlets (núcleo principal) dentro de la arquitectura interna de Apache Tomcat?",
  "opciones": [
    "Catalina",
    "Apache2",
    "Coyote",
    "Jasper"
  ],
  "correcta": 0,
  "explicacion": "Catalina es el contenedor de servlets, Coyote el conector HTTP y Jasper el motor JSP."
},
{
  "asignatura": "Despliegue Web",
  "tema": "Tema 4: Servidores de aplicaciones (Tomcat)",
  "pregunta": "¿Qué componente interno de Tomcat se encarga de compilar las páginas JSP en servlets Java?",
  "opciones": [
    "Coyote",
    "Jasper",
    "Catalina",
    "Nginx"
  ],
  "correcta": 1,
  "explicacion": "Jasper traduce los archivos .jsp a código fuente Java y los compila a .class."
},
{
  "asignatura": "Despliegue Web",
  "tema": "Tema 4: Servidores de aplicaciones (Tomcat)",
  "pregunta": "¿En qué carpeta de Tomcat se encuentran los scripts de arranque y parada (startup.bat / startup.sh y shutdown.bat / shutdown.sh)?",
  "opciones": [
    "bin",
    "webapps",
    "logs",
    "conf"
  ],
  "correcta": 0,
  "explicacion": "La carpeta bin aloja los binarios y scripts de control de Tomcat."
},
{
  "asignatura": "Despliegue Web",
  "tema": "Tema 4: Servidores de aplicaciones (Tomcat)",
  "pregunta": "¿En qué carpeta de Tomcat debes revisar los ficheros (como catalina.out) cuando una aplicación Java falla al desplegarse?",
  "opciones": [
    "logs",
    "lib",
    "webapps",
    "bin"
  ],
  "correcta": 0,
  "explicacion": "La carpeta logs guarda las trazas de arranque, excepciones Java y registros de acceso."
},
{
  "asignatura": "Despliegue Web",
  "tema": "Tema 4: Servidores de aplicaciones (Tomcat)",
  "pregunta": "¿Cuál es la diferencia principal entre un paquete .JAR, un .WAR y un .EAR en el ecosistema Java?",
  "opciones": [
    "Son exactamente iguales",
    "WAR es solo para imágenes",
    "JAR es exclusivo de PHP",
    "JAR empaqueta librerías/clases Java, WAR empaqueta aplicaciones web y EAR empaqueta aplicaciones empresariales completas"
  ],
  "correcta": 3,
  "explicacion": "En servidores web Java como Tomcat el formato estándar de despliegue es .WAR."
},
{
  "asignatura": "Despliegue Web",
  "tema": "Tema 4: Servidores de aplicaciones (Tomcat)",
  "pregunta": "¿Qué archivo permite configurar un contexto específico de una aplicación (por ejemplo, un DataSource de conexión a BD) en Tomcat?",
  "opciones": [
    "readme.txt",
    ".htaccess",
    "index.html",
    "META-INF/context.xml (o conf/context.xml)"
  ],
  "correcta": 3,
  "explicacion": "context.xml define recursos JNDI y parámetros propios del contexto de despliegue."
},
{
  "asignatura": "Despliegue Web",
  "tema": "Tema 5: Servicios de red (DNS y LDAP)",
  "pregunta": "¿Cuál es la función principal del servicio DNS (Domain Name System)?",
  "opciones": [
    "Alojar archivos PHP",
    "Traducir nombres de dominio legibles por humanos (ej. ejemplo.com) en direcciones IP numéricas y viceversa",
    "Transferir archivos pesados",
    "Cifrar contraseñas de usuarios"
  ],
  "correcta": 1,
  "explicacion": "DNS actúa como la agenda telefónica distribuida y jerárquica de internet."
},
{
  "asignatura": "Despliegue Web",
  "tema": "Tema 5: Servicios de red (DNS y LDAP)",
  "pregunta": "¿Qué puerto utiliza habitualmente el servicio DNS (principalmente sobre UDP y también TCP)?",
  "opciones": [
    "53",
    "389",
    "80",
    "21"
  ],
  "correcta": 0,
  "explicacion": "DNS opera en el puerto 53 (UDP para consultas estándar, TCP para transferencias de zona o respuestas grandes)."
},
{
  "asignatura": "Despliegue Web",
  "tema": "Tema 5: Servicios de red (DNS y LDAP)",
  "pregunta": "Según las reglas de nomenclatura de dominios DNS vistas en el temario, ¿pueden los nombres de dominio empezar y terminar en guiones (-)?",
  "opciones": [
    "Solo si tienen números",
    "Verdadero: es obligatorio poner guiones al principio y al final",
    "Solo en dominios .com",
    "Falso: un nombre de dominio nunca puede empezar ni terminar con un guion"
  ],
  "correcta": 3,
  "explicacion": "Las etiquetas de dominio pueden contener letras, números y guiones intermedios, pero nunca empezar ni acabar en guion."
},
{
  "asignatura": "Despliegue Web",
  "tema": "Tema 5: Servicios de red (DNS y LDAP)",
  "pregunta": "¿Cómo se estructura el espacio de nombres DNS a nivel mundial?",
  "opciones": [
    "Sin jerarquía alguna",
    "En forma de árbol jerárquico invertido partiendo del dominio raíz (.) seguido de los TLD (.com, .es, .org...)",
    "Por orden alfabético de usuarios",
    "En una única lista plana en un solo ordenador"
  ],
  "correcta": 1,
  "explicacion": "La jerarquía raíz -> TLD -> dominio -> subdominio permite delegar la gestión a escala mundial."
},
{
  "asignatura": "Despliegue Web",
  "tema": "Tema 5: Servicios de red (DNS y LDAP)",
  "pregunta": "¿Qué son los TLD (Top-Level Domains) en el sistema DNS?",
  "opciones": [
    "Los servidores de correo",
    "Los archivos de configuración de Apache",
    "Las direcciones IP locales",
    "Los dominios de nivel superior como genéricos (.com, .org, .net) o geográficos (.es, .fr, .jp)"
  ],
  "correcta": 3,
  "explicacion": "Los TLD se sitúan justo debajo del nodo raíz (.) en la jerarquía DNS."
},
{
  "asignatura": "Despliegue Web",
  "tema": "Tema 5: Servicios de red (DNS y LDAP)",
  "pregunta": "¿Qué diferencia existe entre una consulta DNS recursiva y una iterativa?",
  "opciones": [
    "La iterativa no usa red",
    "La recursiva solo busca correos",
    "Son exactamente iguales",
    "En la recursiva el servidor DNS se encarga de buscar hasta devolver la respuesta final; en la iterativa devuelve la mejor referencia al siguiente servidor"
  ],
  "correcta": 3,
  "explicacion": "El cliente suele hacer una consulta recursiva a su resolver, y este realiza consultas iterativas hacia raíz, TLD y servidor autoritativo."
},
{
  "asignatura": "Despliegue Web",
  "tema": "Tema 5: Servicios de red (DNS y LDAP)",
  "pregunta": "¿Qué registro DNS asocia un nombre de dominio con una dirección IPv4?",
  "opciones": [
    "Registro A",
    "Registro AAAA",
    "Registro CNAME",
    "Registro MX"
  ],
  "correcta": 0,
  "explicacion": "El registro A apunta a una dirección IPv4 (32 bits)."
},
{
  "asignatura": "Despliegue Web",
  "tema": "Tema 5: Servicios de red (DNS y LDAP)",
  "pregunta": "¿Qué registro DNS asocia un nombre de dominio con una dirección IPv6?",
  "opciones": [
    "Registro NS",
    "Registro PTR",
    "Registro A",
    "Registro AAAA"
  ],
  "correcta": 3,
  "explicacion": "AAAA almacena direcciones IPv6 (128 bits)."
},
{
  "asignatura": "Despliegue Web",
  "tema": "Tema 5: Servicios de red (DNS y LDAP)",
  "pregunta": "¿Qué registro DNS crea un alias apuntando un nombre de dominio o subdominio hacia otro nombre de dominio?",
  "opciones": [
    "Registro CNAME",
    "Registro A",
    "Registro MX",
    "Registro SOA"
  ],
  "correcta": 0,
  "explicacion": "Por ejemplo, apuntar www.ejemplo.com mediante CNAME a ejemplo.com o a un servicio cloud."
},
{
  "asignatura": "Despliegue Web",
  "tema": "Tema 5: Servicios de red (DNS y LDAP)",
  "pregunta": "¿Qué registro DNS indica qué servidores gestionan la recepción de correo electrónico de un dominio?",
  "opciones": [
    "Registro PTR",
    "Registro A",
    "Registro MX (Mail Exchange)",
    "Registro CNAME"
  ],
  "correcta": 2,
  "explicacion": "Los registros MX incluyen además un número de prioridad para ordenar los servidores de correo."
},
{
  "asignatura": "Despliegue Web",
  "tema": "Tema 5: Servicios de red (DNS y LDAP)",
  "pregunta": "¿Qué registro DNS especifica cuáles son los servidores de nombres autoritativos de una zona/dominio?",
  "opciones": [
    "Registro AAAA",
    "Registro TXT",
    "Registro NS (Name Server)",
    "Registro MX"
  ],
  "correcta": 2,
  "explicacion": "Los registros NS delegan la autoridad de resolución de un dominio."
},
{
  "asignatura": "Despliegue Web",
  "tema": "Tema 5: Servicios de red (DNS y LDAP)",
  "pregunta": "¿Qué registro DNS se utiliza para la resolución INVERSA (obtener el nombre de dominio a partir de una IP)?",
  "opciones": [
    "Registro MX",
    "Registro A",
    "Registro CNAME",
    "Registro PTR"
  ],
  "correcta": 3,
  "explicacion": "PTR (Pointer) resuelve una IP hacia un nombre de host, muy importante para reputación de servidores de correo."
},
{
  "asignatura": "Despliegue Web",
  "tema": "Tema 5: Servicios de red (DNS y LDAP)",
  "pregunta": "¿Para qué se utiliza habitualmente el registro DNS de tipo TXT?",
  "opciones": [
    "Para almacenar páginas HTML completas",
    "Para subir archivos por FTP",
    "Para incluir texto arbitrario, como verificaciones de propiedad de dominio o políticas anti-spam (SPF, DKIM, DMARC)",
    "Para definir la dirección IPv4"
  ],
  "correcta": 2,
  "explicacion": "TXT es imprescindible para verificar dominios en servicios cloud y proteger el correo electrónico."
},
{
  "asignatura": "Despliegue Web",
  "tema": "Tema 5: Servicios de red (DNS y LDAP)",
  "pregunta": "¿Qué indica el parámetro TTL (Time To Live) en un registro DNS?",
  "opciones": [
    "El número máximo de usuarios",
    "La velocidad del servidor web",
    "El tamaño del certificado SSL",
    "El tiempo en segundos que un servidor o cliente puede guardar ese registro en caché antes de volver a consultarlo"
  ],
  "correcta": 3,
  "explicacion": "Bajar el TTL antes de una migración acelera la propagación del cambio de IP."
},
{
  "asignatura": "Despliegue Web",
  "tema": "Tema 5: Servicios de red (DNS y LDAP)",
  "pregunta": "¿Qué herramientas de línea de comandos permiten comprobar y depurar la resolución DNS de un dominio?",
  "opciones": [
    "nslookup y dig",
    "htpasswd",
    "git status",
    "javac"
  ],
  "correcta": 0,
  "explicacion": "nslookup y dig consultan registros A, MX, NS o TXT directamente contra servidores DNS."
},
{
  "asignatura": "Despliegue Web",
  "tema": "Tema 5: Servicios de red (DNS y LDAP)",
  "pregunta": "¿Cuál es el servidor DNS de código abierto más utilizado históricamente en entornos Linux/Unix?",
  "opciones": [
    "Tomcat",
    "WordPress",
    "BIND (BIND9)",
    "FileZilla"
  ],
  "correcta": 2,
  "explicacion": "BIND es la implementación de referencia de servidor DNS."
},
{
  "asignatura": "Despliegue Web",
  "tema": "Tema 5: Servicios de red (DNS y LDAP)",
  "pregunta": "¿Qué es un servicio de directorio como LDAP (Lightweight Directory Access Protocol)?",
  "opciones": [
    "Un cliente de correo electrónico",
    "Un sistema jerárquico optimizado para almacenar, consultar y gestionar de forma centralizada usuarios, grupos y recursos de red",
    "Un compilador de JavaScript",
    "Un servidor de páginas HTML estáticas"
  ],
  "correcta": 1,
  "explicacion": "LDAP centraliza la autenticación y datos de la organización (como OpenLDAP o Active Directory)."
},
{
  "asignatura": "Despliegue Web",
  "tema": "Tema 5: Servicios de red (DNS y LDAP)",
  "pregunta": "¿Qué puertos utilizan por defecto LDAP sin cifrar y LDAPS (LDAP seguro sobre SSL/TLS)?",
  "opciones": [
    "389 para LDAP y 636 para LDAPS",
    "53 y 8080",
    "80 y 443",
    "21 y 22"
  ],
  "correcta": 0,
  "explicacion": "389 es el puerto estándar de LDAP (que también soporta StartTLS) y 636 el de LDAPS."
},
{
  "asignatura": "Despliegue Web",
  "tema": "Tema 5: Servicios de red (DNS y LDAP)",
  "pregunta": "En la estructura jerárquica de un directorio LDAP, ¿qué significan las siglas DIT?",
  "opciones": [
    "Domain Internet Transfer",
    "Direct IP Tunnel",
    "Data Index Table",
    "Directory Information Tree (Árbol de Información del Directorio)"
  ],
  "correcta": 3,
  "explicacion": "El DIT organiza todas las entradas en forma de árbol a partir de la raíz (root)."
},
{
  "asignatura": "Despliegue Web",
  "tema": "Tema 5: Servicios de red (DNS y LDAP)",
  "pregunta": "En un árbol LDAP, ¿qué es el DN (Distinguished Name) de una entrada (ej. uid=upruebas,ou=People,dc=ejemplo,dc=com)?",
  "opciones": [
    "El nombre de la base de datos SQL",
    "La ruta completa y única que identifica inequívocamente a esa entrada dentro de todo el árbol DIT",
    "La dirección IP del servidor",
    "La contraseña cifrada del usuario"
  ],
  "correcta": 1,
  "explicacion": "El DN se construye concatenando el RDN (Relative Distinguished Name) de la entrada y el de todos sus padres."
},
{
  "asignatura": "Despliegue Web",
  "tema": "Tema 5: Servicios de red (DNS y LDAP)",
  "pregunta": "En LDAP, ¿qué representan los atributos habituales 'dc', 'ou', 'o' y 'uid'?",
  "opciones": [
    "Son comandos de Git",
    "dc=domainComponent, ou=organizationalUnit, o=organization y uid=userID",
    "dc=database, ou=output, o=oracle, uid=url",
    "dc=directCSS, ou=openURL, o=object, uid=unitID"
  ],
  "correcta": 1,
  "explicacion": "Son los atributos estándar para construir la jerarquía de dominios, departamentos y usuarios."
},
{
  "asignatura": "Despliegue Web",
  "tema": "Tema 5: Servicios de red (DNS y LDAP)",
  "pregunta": "Según el solucionario del temario, en Linux la administración de usuarios y grupos con el servicio de directorio LDAP, ¿mediante qué paquete se realiza?",
  "opciones": [
    "ldapscripts",
    "ldap",
    "ldapp",
    "apache-ldap-only"
  ],
  "correcta": 0,
  "explicacion": "El paquete ldapscripts ofrece comandos sencillos en consola para gestionar usuarios y grupos en OpenLDAP."
},
{
  "asignatura": "Despliegue Web",
  "tema": "Tema 5: Servicios de red (DNS y LDAP)",
  "pregunta": "¿Qué formato de archivo de texto estándar se usa para importar, exportar o modificar entradas en un directorio LDAP?",
  "opciones": [
    "LDIF (LDAP Data Interchange Format)",
    "WAR",
    "HTML5",
    "CSV únicamente"
  ],
  "correcta": 0,
  "explicacion": "Los archivos .ldif describen entradas y modificaciones que se aplican con herramientas como ldapadd o ldapmodify."
},
{
  "asignatura": "Despliegue Web",
  "tema": "Tema 5: Servicios de red (DNS y LDAP)",
  "pregunta": "¿Qué ventaja aporta conectar una aplicación web a un servidor LDAP para la autenticación de usuarios?",
  "opciones": [
    "Sustituye al servidor DNS",
    "Elimina la necesidad de usar contraseñas",
    "Centraliza la gestión de identidades y contraseñas (un mismo usuario y clave para múltiples aplicaciones corporativas)",
    "Acelera la descarga de imágenes PNG"
  ],
  "correcta": 2,
  "explicacion": "Dar de baja a un empleado en LDAP revoca automáticamente su acceso en todas las aplicaciones conectadas."
},
{
  "asignatura": "Despliegue Web",
  "tema": "Tema 5: Servicios de red (DNS y LDAP)",
  "pregunta": "¿Cómo se llama la implementación libre y de código abierto más popular de un servidor LDAP en Linux?",
  "opciones": [
    "OpenLDAP",
    "XAMPP",
    "FileZilla",
    "Tomcat"
  ],
  "correcta": 0,
  "explicacion": "OpenLDAP (con su demonio slapd) es el estándar abierto de servicio de directorios en Linux."
},
{
  "asignatura": "Despliegue Web",
  "tema": "Tema 6: Documentación y control de versiones",
  "pregunta": "Según el temario, ¿qué tres aspectos fundamentales debemos tener en cuenta a la hora de realizar la documentación de una aplicación?",
  "opciones": [
    "La interfaz, la implementación y la toma de decisiones",
    "El precio, el logotipo y el color",
    "Solo el código CSS, las imágenes y el audio",
    "El hosting, el DNS y el router"
  ],
  "correcta": 0,
  "explicacion": "Interfaz (cómo se usa), implementación (cómo funciona cada componente) y toma de decisiones (por qué se eligió cada solución)."
},
{
  "asignatura": "Despliegue Web",
  "tema": "Tema 6: Documentación y control de versiones",
  "pregunta": "A la hora de generar documentación con herramientas como JavaDoc, ¿es necesario transcribir manualmente toda la implementación fuera del código?",
  "opciones": [
    "Verdadero: los comentarios dentro del código están prohibidos",
    "Solo se documenta el archivo CSS",
    "Falso: se documenta mediante comentarios estructurados directamente dentro del propio código fuente",
    "Verdadero: siempre debe reescribirse aparte en Word"
  ],
  "correcta": 2,
  "explicacion": "Mantener la documentación junto al código fuente facilita que esté siempre sincronizada y actualizada."
},
{
  "asignatura": "Despliegue Web",
  "tema": "Tema 6: Documentación y control de versiones",
  "pregunta": "¿Qué diferencia hay entre documentación PÚBLICA y documentación INTERNA al configurar un generador de documentación?",
  "opciones": [
    "La interna no contiene métodos",
    "La pública muestra solo la interfaz/elementos públicos; la interna incluye también bloques private y comentarios internos",
    "Son exactamente iguales",
    "La pública se guarda en papel y la interna en PDF"
  ],
  "correcta": 1,
  "explicacion": "La documentación pública va orientada a quien consume la API/librería; la interna a quienes mantienen el código."
},
{
  "asignatura": "Despliegue Web",
  "tema": "Tema 6: Documentación y control de versiones",
  "pregunta": "¿Qué formatos de salida habituales permiten generar las herramientas de documentación automática mencionadas en el temario?",
  "opciones": [
    "HTML, PDF y XML",
    "MP3, WAV y OGG",
    "WAR, JAR y ZIP",
    "JPG, PNG y GIF"
  ],
  "correcta": 0,
  "explicacion": "HTML es el más común para navegarla en web, pero muchas herramientas también exportan a PDF o XML."
},
{
  "asignatura": "Despliegue Web",
  "tema": "Tema 6: Documentación y control de versiones",
  "pregunta": "¿Cómo se delimita un comentario especial de documentación en JavaDoc (y también en JSDoc / PHPDoc)?",
  "opciones": [
    "// ... //",
    "# ... #",
    "<!-- ... -->",
    "/** ... */ (barra seguida de doble asterisco)"
  ],
  "correcta": 3,
  "explicacion": "Los bloques /** ... */ son reconocidos por JavaDoc, JSDoc y phpDocumentor para generar la documentación."
},
{
  "asignatura": "Despliegue Web",
  "tema": "Tema 6: Documentación y control de versiones",
  "pregunta": "¿Para qué sirven las etiquetas @param y @return dentro de un bloque JavaDoc / PHPDoc / JSDoc?",
  "opciones": [
    "Definen el color de fondo del HTML",
    "Suben el código a GitHub",
    "Crean variables globales",
    "@param documenta los parámetros de entrada de un método y @return describe el valor que devuelve"
  ],
  "correcta": 3,
  "explicacion": "Otras etiquetas frecuentes son @author, @version, @throws y @deprecated."
},
{
  "asignatura": "Despliegue Web",
  "tema": "Tema 6: Documentación y control de versiones",
  "pregunta": "¿Qué herramienta equivalente a JavaDoc se utiliza habitualmente para generar documentación automática en proyectos PHP o JavaScript?",
  "opciones": [
    "FileZilla",
    "OpenLDAP",
    "phpDocumentor (PHP) y JSDoc (JavaScript)",
    "BIND9"
  ],
  "correcta": 2,
  "explicacion": "Cada lenguaje cuenta con generadores propios que siguen una filosofía muy parecida a JavaDoc."
},
{
  "asignatura": "Despliegue Web",
  "tema": "Tema 6: Documentación y control de versiones",
  "pregunta": "¿Por qué afirma el temario que 'copiar carpetas (proyecto_final_BUENO.zip) NO es un sistema de control de versiones'?",
  "opciones": [
    "Porque los archivos .zip no se pueden abrir",
    "Porque solo funciona en Linux",
    "Porque ocupa menos espacio que Git",
    "Porque no registra con precisión qué cambió, quién lo cambió, cuándo ni permite fusionar ramas o volver atrás de forma segura"
  ],
  "correcta": 3,
  "explicacion": "Un VCS aporta historial trazable, trabajo colaborativo en paralelo y recuperación exacta."
},
{
  "asignatura": "Despliegue Web",
  "tema": "Tema 6: Documentación y control de versiones",
  "pregunta": "En control de versiones, ¿qué es una 'copia de trabajo' (working copy / working directory)?",
  "opciones": [
    "El servidor remoto en la nube",
    "Los archivos locales del proyecto que estamos editando actualmente en nuestro equipo",
    "El archivo .gitignore",
    "Un conflicto sin resolver"
  ],
  "correcta": 1,
  "explicacion": "Trabajamos sobre nuestra copia local y luego registramos los cambios en el repositorio."
},
{
  "asignatura": "Despliegue Web",
  "tema": "Tema 6: Documentación y control de versiones",
  "pregunta": "En control de versiones, ¿qué es un 'Repositorio'?",
  "opciones": [
    "Un servidor FTP",
    "El almacén donde se guarda todo el historial, revisiones, ramas y versiones del proyecto",
    "Un editor de código",
    "Un navegador web"
  ],
  "correcta": 1,
  "explicacion": "En Git cada desarrollador tiene un repositorio local completo que sincroniza con uno remoto (como GitHub)."
},
{
  "asignatura": "Despliegue Web",
  "tema": "Tema 6: Documentación y control de versiones",
  "pregunta": "En control de versiones, ¿qué es una 'Rama' (Branch)?",
  "opciones": [
    "Un error de compilación",
    "Un archivo comprimido",
    "Un permiso de Linux",
    "Una línea independiente de desarrollo para crear funcionalidades o arreglos sin romper la rama principal"
  ],
  "correcta": 3,
  "explicacion": "Trabajar con ramas permite aislar cambios y fusionarlos (merge) solo cuando están probados."
},
{
  "asignatura": "Despliegue Web",
  "tema": "Tema 6: Documentación y control de versiones",
  "pregunta": "En control de versiones, ¿qué es un 'Parche' (Patch)?",
  "opciones": [
    "La lista exacta de cambios/diferencias obtenida al comparar dos revisiones",
    "Un servidor web",
    "Un virus informático",
    "Un tipo de cookie"
  ],
  "correcta": 0,
  "explicacion": "Un parche resume líneas añadidas y eliminadas para poder aplicar esos cambios sobre otra copia."
},
{
  "asignatura": "Despliegue Web",
  "tema": "Tema 6: Documentación y control de versiones",
  "pregunta": "¿Qué es un 'Conflicto' en un sistema de control de versiones y en qué consiste su 'Resolución'?",
  "opciones": [
    "Ocurre cuando no hay internet",
    "Se resuelve siempre formateando el PC",
    "Ocurre cuando dos cambios en las mismas líneas son incompatibles; resolverlo es decidir manualmente cómo queda el resultado final",
    "Significa que el repositorio se ha borrado"
  ],
  "correcta": 2,
  "explicacion": "Git marca las zonas en conflicto (<<<<<<<, =======, >>>>>>>) para que el desarrollador elija la versión correcta."
},
{
  "asignatura": "Despliegue Web",
  "tema": "Tema 6: Documentación y control de versiones",
  "pregunta": "¿Qué tipo de sistema de control de versiones es Git frente a sistemas antiguos como SVN (Subversion)?",
  "opciones": [
    "Git es un sistema DISTRIBUIDO (cada clon tiene todo el historial); SVN es centralizado",
    "SVN es distribuido y Git no",
    "Ninguno permite trabajar en equipo",
    "Git es centralizado y no funciona sin internet"
  ],
  "correcta": 0,
  "explicacion": "Al ser distribuido, en Git puedes hacer commits, ramas y consultar el historial incluso sin conexión."
},
{
  "asignatura": "Despliegue Web",
  "tema": "Tema 6: Documentación y control de versiones",
  "pregunta": "Según el solucionario del temario, cada vez que realizamos algún cambio en Git, ¿deja reflejado el estado actual de los archivos (instantánea/snapshot) y hace referencia a ese estado?",
  "opciones": [
    "Solo si pagas una licencia",
    "Verdadero",
    "Falso, Git solo guarda la última versión y borra las anteriores",
    "Falso, Git solo sirve para archivos Java"
  ],
  "correcta": 1,
  "explicacion": "Cada commit en Git guarda una instantánea del estado del proyecto identificada por un hash SHA."
},
{
  "asignatura": "Despliegue Web",
  "tema": "Tema 6: Documentación y control de versiones",
  "pregunta": "¿Qué comando crea un nuevo repositorio Git vacío en la carpeta actual?",
  "opciones": [
    "git start",
    "git create",
    "git init",
    "git new"
  ],
  "correcta": 2,
  "explicacion": "git init crea la carpeta oculta .git donde se almacenará el historial local."
},
{
  "asignatura": "Despliegue Web",
  "tema": "Tema 6: Documentación y control de versiones",
  "pregunta": "¿Qué comando descarga una copia completa de un repositorio remoto (como de GitHub) a tu equipo?",
  "opciones": [
    "git clone <url>",
    "git download <url>",
    "git copy <url>",
    "git init <url>"
  ],
  "correcta": 0,
  "explicacion": "git clone descarga los archivos, el historial y deja configurado el remoto 'origin'."
},
{
  "asignatura": "Despliegue Web",
  "tema": "Tema 6: Documentación y control de versiones",
  "pregunta": "¿Qué comando muestra qué archivos están modificados, sin seguimiento o preparados en el área de staging?",
  "opciones": [
    "git show-all",
    "git status",
    "git check",
    "git info"
  ],
  "correcta": 1,
  "explicacion": "git status es el comando más útil para saber en qué punto exacto se encuentra tu copia de trabajo."
},
{
  "asignatura": "Despliegue Web",
  "tema": "Tema 6: Documentación y control de versiones",
  "pregunta": "¿Cuál es el flujo básico en Git para guardar unos cambios locales y subirlos al repositorio remoto?",
  "opciones": [
    "git pull -> git delete -> git clone",
    "git add -> git commit -m \"mensaje\" -> git push",
    "git status -> git clone -> git init",
    "git push -> git init -> git add"
  ],
  "correcta": 1,
  "explicacion": "Primero se añaden cambios al staging (add), se confirman en local (commit) y se envían al remoto (push)."
},
{
  "asignatura": "Despliegue Web",
  "tema": "Tema 6: Documentación y control de versiones",
  "pregunta": "¿Qué hace el comando 'git pull'?",
  "opciones": [
    "Inicializa un nuevo repo",
    "Borra la rama principal",
    "Descarga los cambios nuevos del repositorio remoto y los fusiona en tu rama local actual (fetch + merge)",
    "Sube tus commits al remoto"
  ],
  "correcta": 2,
  "explicacion": "git pull mantiene tu copia local actualizada con el trabajo de tus compañeros."
},
{
  "asignatura": "Despliegue Web",
  "tema": "Tema 6: Documentación y control de versiones",
  "pregunta": "¿Qué comando permite ver el historial cronológico de commits realizados en el repositorio?",
  "opciones": [
    "git list",
    "git commits",
    "git history-all",
    "git log"
  ],
  "correcta": 3,
  "explicacion": "git log (o git log --oneline) muestra hash, autor, fecha y mensaje de cada commit."
},
{
  "asignatura": "Despliegue Web",
  "tema": "Tema 6: Documentación y control de versiones",
  "pregunta": "¿Qué comando integra los cambios de otra rama (ej. feature-login) dentro de la rama en la que te encuentras actualmente?",
  "opciones": [
    "git add feature-login",
    "git merge feature-login",
    "git join feature-login",
    "git push feature-login"
  ],
  "correcta": 1,
  "explicacion": "git merge fusiona el historial de la rama indicada en la rama activa."
},
{
  "asignatura": "Despliegue Web",
  "tema": "Tema 6: Documentación y control de versiones",
  "pregunta": "¿Para qué sirve el archivo .gitignore en la raíz de un proyecto Git?",
  "opciones": [
    "Para borrar todos los commits antiguos",
    "Para indicar a Git qué archivos o carpetas NO debe rastrear ni subir (ej. .env con contraseñas, node_modules, logs)",
    "Para configurar Apache",
    "Para ocultar el archivo index.html en GitHub Pages"
  ],
  "correcta": 1,
  "explicacion": "Es crucial para la seguridad (evitar subir claves) y para no inflar el repositorio con dependencias pesadas."
},
{
  "asignatura": "Despliegue Web",
  "tema": "Tema 6: Documentación y control de versiones",
  "pregunta": "¿Qué buena práctica de seguridad debe aplicarse siempre en sistemas de control de versiones como GitHub?",
  "opciones": [
    "Compartir la misma contraseña entre todo el equipo",
    "Desactivar el historial de commits",
    "No subir nunca contraseñas/claves (.env), usar autenticación segura (SSH o tokens) y proteger la rama principal (main)",
    "Subir las contraseñas de producción en un repo público"
  ],
  "correcta": 2,
  "explicacion": "Un secreto subido a un repositorio público puede ser encontrado y explotado en segundos por bots."
},
{
  "asignatura": "Despliegue Web",
  "tema": "Tema 6: Documentación y control de versiones",
  "pregunta": "¿Qué comando de Git permite cambiar de rama (o crear una nueva y cambiar a ella con -b / -c)?",
  "opciones": [
    "git move",
    "git goto",
    "git switch (o el clásico git checkout)",
    "git open"
  ],
  "correcta": 2,
  "explicacion": "git switch -c nueva-rama (o git checkout -b nueva-rama) crea la rama y te posiciona en ella."
}
);
