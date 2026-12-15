# AA3 · Aplicació isomòrfica (Next.js)

Llista de tasques que demostra una aplicació **isomòrfica**: el mateix codi JavaScript/TypeScript
s'executa al **servidor** (SSR) i al **navegador** (hidratació).

## Què és isomòrfic aquí
- `app/page.tsx` (servidor): llegeix les dades i genera el HTML inicial → la pàgina arriba ja plena (es veu a "Mostra el codi font").
- `app/TaskApp.tsx` (client): React **hidrata** aquest HTML i afegeix la interactivitat (afegir, marcar, eliminar).
- `lib/format.ts`: funcions compartides (`formatTask`, `summary`) que s'executen als **dos** llocs.
- `app/api/tasks/*`: API REST (GET, POST, PATCH, DELETE) que usa el client.
- L'indicador de dalt mostra "servidor" al HTML inicial i passa a "navegador" quan s'ha hidratat.

## Executar en local
```bash
npm install
npm run dev          # desenvolupament  → http://localhost:3000
npm run build && npm start   # producció
```

## Desplegament
Vercel / Render / Railway: importar el repositori de GitHub (detecta Next.js sol; build `npm run build`, start `npm start`).
Nota: les dades estan en memòria (es perden en reiniciar el servidor); suficient per a la demo.
