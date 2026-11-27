# GameShop – Tienda Web de Videojuegos

Tienda web de videojuegos construida con **React**, **Vite**, **JavaScript**, **Tailwind CSS** y **Firebase**.

## Características principales
- Catálogo interactivo con **54 videojuegos** filtrables por búsqueda, categoría/género y plataforma.
- Carrito de compras completo (agregar, ajustar cantidades, eliminar, resumen con cálculo de total y simulación de orden).
- Autenticación de usuarios mediante **Firebase Authentication** (registro e inicio de sesión con correo y contraseña, más modo de prueba local automático si aún no se configuran credenciales).

## Instalación y ejecución local
1. Instala las dependencias:
   ```bash
   npm install
   ```
2. Configura tus credenciales de Firebase en `src/firebase/config.js`.
3. Inicia el servidor de desarrollo:
   ```bash
   npm run dev
   ```
