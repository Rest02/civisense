# Reglas de Desarrollo del Proyecto

Este documento contiene las reglas y convenciones a seguir durante el desarrollo de este proyecto.

## Estructura del Proyecto

Esta sección describe la estructura de carpetas que se debe seguir.

```
civisense/
├── app/
│   ├── (auth)/              # Rutas de autenticación (login, register, etc.)
│   │   ├── login/
│   │   │   └── page.tsx
│   │   └── callback/
│   │       └── route.ts
│   ├── (main)/              # Rutas principales de la aplicación (protegidas)
│   │   ├── dashboard/
│   │   │   └── page.tsx
│   │   └── layout.tsx       # Layout para las rutas principales
│   ├── api/                 # Endpoints de la API
│   │   └── embeddings/
│   │       └── route.ts
│   ├── globals.css
│   └── layout.tsx           # Layout principal de la aplicación
├── components/
│   ├── ui/                  # Componentes de UI pequeños y reusables (Button, Input, etc.)
│   │   ├── Button.tsx
│   │   └── Input.tsx
│   └── common/              # Componentes más complejos (Header, Footer, Sidebar)
│       ├── Header.tsx
│       └── Footer.tsx
├── lib/
│   ├── supabase/
│   │   ├── client.ts        # Cliente de Supabase para el lado del cliente
│   │   └── server.ts        # Cliente de Supabase para el lado del servidor
│   ├── ai/
│   │   ├── embeddings.ts    # Lógica para generar y gestionar embeddings
│   │   └── vector-store.ts  # Lógica para interactuar con tu base de datos de vectores
│   └── utils.ts             # Funciones de utilidad generales
├── public/                  # Archivos estáticos (imágenes, fuentes, etc.)
│   └── images/
├── types/                   # Definiciones de tipos de TypeScript
│   └── index.ts
├── .env.local               # Variables de entorno (API keys, etc.)
├── next.config.mjs
├── package.json
└── tsconfig.json
```
