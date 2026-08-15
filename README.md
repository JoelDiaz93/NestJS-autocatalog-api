# AutoCatalog API

API REST de catálogo automotriz construida con **NestJS + MongoDB/Mongoose**. Nace a partir de los conceptos CRUD, DTOs, validación, paginación, MongoDB y seed del curso, pero cambia por completo el dominio y el diseño para convertirse en un proyecto de portafolio.

## Qué demuestra

- Arquitectura modular de NestJS.
- MongoDB con Mongoose y un índice compuesto único.
- CRUD con búsquedas por texto y filtros.
- DTOs con `class-validator` y transformación de query params.
- Paginación con metadata.
- Swagger en `/docs`.
- Seed automotriz propio.
- Configuración por variables de entorno.

## Inicio rápido

```bash
cp .env.example .env
docker compose up -d
npm install
npm run start:dev
```

Swagger: `http://localhost:3001/docs`

## Endpoints principales

- `POST /api/v1/vehicles`
- `GET /api/v1/vehicles?search=x-trail&limit=20&offset=0`
- `GET /api/v1/vehicles/:term`
- `PATCH /api/v1/vehicles/:id`
- `DELETE /api/v1/vehicles/:id`
- `POST /api/v1/seed`

## Personalización sugerida

Siguiente evolución: historial de mantenimientos, compatibilidad de repuestos, ingestión desde una fuente externa mediante un adapter HTTP y pruebas e2e.
