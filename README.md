# Cyan Chaos

[**Abrir el catálogo de Herbolaria Mística**](https://hb-kappa-eight.vercel.app/)

¿Cómo toma pedidos una tienda que ya atiende por WhatsApp? En este prototipo la persona elige productos en el sitio y llega a la conversación con las cantidades y el total ya escritos. La tienda puede confirmar disponibilidad y entrega en el mismo chat.

## Dos formas de empezar la conversación

**Desde el teléfono**, agrega dos productos a la canasta. Cambia una cantidad, entra a otra ficha y vuelve a abrir la canasta. Al elegir *Completar pedido en WhatsApp*, el sitio prepara un mensaje con las cantidades, el subtotal de cada artículo y el total. Tú decides si lo envías.

**Desde una segunda pantalla**, escanea el código QR de un producto. El mensaje empieza con el nombre de ese artículo. Es útil para preguntar por una sola cosa sin armar un pedido entero.

## Cómo está hecho

- Astro genera las [rutas de producto](src/pages/product/%5Bid%5D.astro) a partir de los [datos de muestra](src/data/mockProducts.ts). Cada ficha incluye un [QR](src/components/QRCodeGenerator.astro) que codifica un enlace de WhatsApp.
- La [canasta](src/store/cartStore.ts) usa un mapa persistente de Nano Stores. El identificador del producto es la clave. Si vuelves a añadirlo se incrementa la cantidad en la misma línea.
- El [panel de la canasta](src/components/CartDrawer.astro) convierte los artículos en un texto que se puede revisar antes de enviarlo. Preparar el mensaje no realiza un cobro ni confirma la venta.

## Desarrollo local

```sh
npm ci
npm run dev
```

Abre la dirección que muestra Astro. Puedes probar el catálogo y la canasta con los datos incluidos. Para guardar consultas del formulario copia [.env.example](.env.example) a `.env`, configura tu instancia de Supabase y revisa la tabla `contact_submissions`. Sin esa configuración, el [cliente de demostración](src/lib/supabase.ts) no guarda las consultas. El panel de administración también es parte del prototipo.

<details>
<summary>English overview</summary>

[Try the storefront](https://hb-kappa-eight.vercel.app/). A shopper can scan a product QR code to ask about one item or build a persistent cart and open WhatsApp with an itemized order. The shop confirms availability and delivery in the conversation. The demo does not process payments.

</details>
