# API de Notas (uso personal)

API sencilla en Express + TypeScript + Prisma para gestionar notas. Pensada para uso personal y práctico.

## Requisitos
- Node.js 18+ (recomendado 20+)
- Docker (para la base de datos Postgres)

## Instalación
```bash
npm install
```

## Variables de entorno
Crea un archivo `.env` en la raíz del proyecto con al menos:
```bash
PORT=3001
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/estudio?schema=public"
```

- Puedes cambiar usuario, contraseña, puerto o nombre de base de datos según necesites.

## Base de datos local con Docker (Postgres)
Levanta un contenedor de Postgres 16:
```bash
docker run --name notes-db \
  -e POSTGRES_USER=postgres \
  -e POSTGRES_PASSWORD=postgres \
  -e POSTGRES_DB=notes \
  -p 5432:5432 \
  -v estudio_pg:/var/lib/postgresql/data \
  -d postgres:16
```

Aplica las migraciones de Prisma (y genera el cliente):
```bash
npx prisma migrate dev --name init
npx prisma generate
```

Si solo quieres crear el esquema sin migraciones nuevas:
```bash
npx prisma db push
npx prisma generate
```

## Ejecutar en desarrollo
```bash
npm run dev
```
La API quedará en `http://localhost:3001` (o el puerto que definas).

## Endpoints
Base: `/api/notes`

- GET `/` — listar todas las notas
- GET `/:id` — obtener una nota por id
- POST `/` — crear nota
  - body JSON: `{ "title": string, "content": string }`
- PUT `/:id` — actualizar nota
  - body JSON: `{ "title": string, "content": string }`
- DELETE `/:id` — eliminar nota

Ejemplos rápidos (curl):
```bash
# Crear
curl -X POST http://localhost:3001/api/notes \
  -H "Content-Type: application/json" \
  -d '{"title":"Mi nota","content":"Contenido"}'

# Listar
curl http://localhost:3001/api/notes
```

## Notas
- Este proyecto es para fines personales/educativos. No está pensado para producción.
- Prisma está configurado para `PostgreSQL` (ver `prisma/schema.prisma`).
