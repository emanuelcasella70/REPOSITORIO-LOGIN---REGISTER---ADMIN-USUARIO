🔐 Node.js Auth System (JWT & Cookies)
Este es un sistema de autenticación robusto desarrollado con Node.js y Express, enfocado en la gestión segura de sesiones mediante JSON Web Tokens (JWT) y cookies de servidor.

🚀 Funcionalidades Clave
Registro de Usuarios: Sistema de registro con hashing de contraseñas mediante bcrypt para garantizar la seguridad de las credenciales.

Autenticación JWT: Generación de tokens firmados con una clave secreta y tiempo de expiración configurable vía variables de entorno.

Gestión de Cookies Seguras: Uso de cookie-parser para almacenar el JWT en el navegador con opciones de seguridad como httpOnly.

Middlewares de Autorización: Protección de rutas privadas (/api/admin) y redirección inteligente de usuarios ya autenticados mediante middlewares personalizados.

🛠️ Tecnologías Utilizadas
Backend: Node.js, Express.js.

Seguridad: JSON Web Tokens (JWT), bcrypt.js.

Herramientas: Cookie-parser, Dotenv, Path.

Frontend: HTML5, CSS3, JavaScript.


!!!!! NO OCULTO LAS VARIABLES DE ENTORNO PARA QUE LA PERSONA QUE VEA MI PORTAFOLIO PUEDA INTERACTUAR CON ELLA!!!!