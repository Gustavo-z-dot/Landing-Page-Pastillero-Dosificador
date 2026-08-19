# MiToma - Next.js

Landing page de presentación y venta del producto MiToma.

## Ejecutar el proyecto

```bash
npm install
npm run dev
```

Luego abrir:

http://localhost:3000

## Estructura principal

- `app/layout.jsx`: layout general y metadata.
- `app/page.jsx`: página principal.
- `app/globals.css`: estilos globales y responsive.
- `public/mitoma-producto.png`: imagen principal del producto.

## Diferencia con la versión React + Vite

En Next.js no se usa `ReactDOM.createRoot()`.
El archivo `app/page.jsx` representa automáticamente la página principal `/`.
