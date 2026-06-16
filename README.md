# API REST - Sistema de Gestión de Centro Médico

**Arquitectura Modular:** Separación clara de responsabilidades en carpetas (`config`, `controllers`, `middlewares`, `routes`).
- **Base de Datos en Memoria:** Operaciones CRUD completas realizadas sobre arreglos de JavaScript mutables.
- **Seguridad con JWT:** Autenticación de usuarios y protección de rutas privadas mediante Tokens de corta duración (1 hora).
- **Control de Archivos (Multer):** Middleware configurado para la subida exclusiva de archivos `.pdf`, almacenamiento local en la carpeta `uploads/` y renombrado dinámico para evitar colisiones.
- **Códigos de Estado HTTP:** Implementación estricta de códigos según las buenas prácticas (200, 201, 400, 401, 404).

### Instalación y Uso
- Instala dependencias del proyecto: 
```bash
   npm install

- Ejecuta el comando: 
npm run dev

- Las pruebas se encuentran en requests/test.rest