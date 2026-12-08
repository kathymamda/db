# LOVEBOOK — estructura del proyecto

## Carpetas y archivos

- `frontend/`: contiene todo lo que ve y utiliza la persona visitante.
  - `index.html`: estructura y contenido de la página.
  - `style.css`: colores, tipografías, distribución y adaptación a móviles.
  - `script.js`: búsqueda, filtros, botones de favoritos y mensaje del formulario.
- `backend/`: carpeta reservada para el servidor Node.js y la conexión con MongoDB Atlas. Todavía no está incluida en esta primera entrega visual.

## Cómo abrir la página

1. Extrae el ZIP.
2. Abre la carpeta `lovebook` en Visual Studio Code.
3. Abre `frontend/index.html` en el navegador (o usa la extensión Live Server).
4. Prueba el buscador, el filtro de categorías y los corazones de favoritos.

## Próximo paso: conectar con MongoDB

Esta entrega es solo el frontend. Los favoritos y el formulario son demostraciones locales; todavía no guardan información en MongoDB. Más adelante conectaremos el frontend con un backend Node.js/Express y MongoDB Atlas. La contraseña y la cadena de conexión deben permanecer en un archivo `.env` del backend, nunca en HTML o JavaScript del navegador.
