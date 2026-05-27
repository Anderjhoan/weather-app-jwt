WeatherApp - Aplicación de Clima con Autenticación

Esta es una aplicación web interactiva que permite a los usuarios consultar el pronóstico del clima en tiempo real de cualquier ciudad, implementando un flujo completo de autenticación y manejo de sesiones.
🚀 Características principales

    Consulta de Clima Real: Integración con la API de OpenWeatherMap para obtener datos climáticos precisos (temperatura, descripción, país).

    Autenticación de Usuario: Flujo de inicio y cierre de sesión (Login/Logout) con persistencia de estado mediante localStorage.

    Diseño Moderno: Interfaz de usuario limpia, centrada y responsiva, diseñada para una experiencia de usuario (UX) óptima.

    Manejo de estados: Uso eficiente de Hooks de React (useState, useEffect) para gestionar la sesión del usuario y las peticiones a la API.

🛠 Tecnologías utilizadas

    Frontend: React.js

    Estilos: CSS3 (Flexbox para diseño centrado y responsivo)

    API: OpenWeatherMap API

    Herramientas: JavaScript (ES6+), Git

💡 Flujo de Autenticación

El sistema gestiona el acceso mediante un token de autenticación (JWT simulado).

    Nota sobre la autenticación: El sistema actual utiliza un servicio de autenticación simulado (mock) para propósitos de demostración de la interfaz de usuario, preparado para ser conectado fácilmente a un servidor backend con Node.js/Express en futuras iteraciones.

📦 Cómo ejecutar este proyecto localmente

    Clona este repositorio:
    Bash

    git clone https://github.com/Anderjhoan/weather-app-jwt.git

    Instala las dependencias:
    Bash

    npm install

    Ejecuta el entorno de desarrollo:
    Bash

    npm run dev

✒️ Autor

    Anderjhoan - Desarrollador Frontend