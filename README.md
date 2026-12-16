# Cyan Chaos · Catálogo de productos

Prototipo de tienda con **Astro, TypeScript y Supabase**. La persona que visita el catálogo puede consultar los productos, armar un carrito y preparar un mensaje de pedido para WhatsApp. La tienda también genera códigos QR.

## Recorrido por el código

- [Catálogo de muestra](src/data/mockProducts.ts) y [vista de producto](src/pages/product/%5Bid%5D.astro).
- [Estado del carrito](src/store/cartStore.ts) y [preparación del pedido](src/components/CartDrawer.astro).
- [Generador de códigos QR](src/components/QRCodeGenerator.astro) y [cliente de Supabase](src/lib/supabase.ts).

## Desarrollo local

Con Node.js y npm instalados, ejecuta desde la raíz del proyecto.

```sh
npm ci
npm run dev
```

Abre la dirección que muestra Astro. Puedes recorrer el catálogo con los datos de ejemplo. Prueba añadir dos productos y modificar la cantidad de uno antes de preparar el mensaje.

Para persistir consultas, copia `.env.example` como `.env`, configura la URL y la clave pública de tu instancia de Supabase y revisa la tabla `contact_submissions`. Sin esa configuración, el cliente simulado no almacena los mensajes. El panel de administración es parte del prototipo.
