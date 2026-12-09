# Plataforma de Gestión de Eventos Universitarios

Presento el proyecto del curso Desarrollo de aplicaciones Web (Evaluación final), Universidad Continental.

Aplicación web en React para gestionar eventos académicos y sus participantes.

## Funcionalidades

- Eventos: registrar, visualizar, buscar, actualizar y eliminar.
- Participantes: registrar y listar.
- Inscripciones: inscribir participantes (sin duplicados y con control de cupos) y consultar inscritos por evento.

## Tecnologías

React, Vite, React Router, Axios, Bootstrap, JSON Server, Vitest y React Testing Library.

## Cómo ejecutarlo

```
npm install
npx json-server --watch api/db.json --port 3000
npm run dev
```

La API corre en `http://localhost:3000` y la aplicación en `http://localhost:5173`. Usa dos terminales, una para cada comando.

## Pruebas

```
npx vitest run
```

## Autora

Geraldine Stefany Chalco Baldeon