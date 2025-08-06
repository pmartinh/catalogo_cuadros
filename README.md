# Catálogo de Cuadros

Aplicación web para gestión de una colección de cuadros, con funcionalidades de:

- Login y autenticación JWT
- Subida de cuadros con imágenes (hasta 5 por obra)
- Descripción generada con OpenAI
- Filtros por autor, estilo, precio y ubicación
- Exportación a PDF
- Backend en Express + SQLite
- Frontend en React + Tailwind

## Estructura

- `/backend` — Backend en Node.js (sirve también el frontend)
- `/frontend` — React app con Vite
- `/uploads` y `/database` — Persistencia de imágenes y datos

## Despliegue con Docker (Render)

1. Crear un repo en GitHub y subir esta estructura
2. En Render, crear un servicio web Docker apuntando a `/backend`
3. Definir las variables de entorno:

```env
PORT=4000
JWT_SECRET=una_clave_segura
OPENAI_API_KEY=tu_clave_openai
```

4. Crear dos volúmenes persistentes:
   - `/app/uploads`
   - `/app/database`

5. Compilar frontend localmente:
```bash
cd frontend
npm install
npm run build
mv dist ../backend/frontend/
```

6. Render servirá automáticamente frontend + backend

