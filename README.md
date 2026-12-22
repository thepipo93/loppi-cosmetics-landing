# LOPPI Cosmetics · landing estática

Versión propia de la landing de LOPPI Cosmetics, lista para subir a un hosting estático. No depende de Zapia. Se puede publicar la carpeta `web/` tal cual.

## Vista previa pública

https://thepipo93.github.io/loppi-cosmetics-landing/

Publicada en GitHub Pages desde `thepipo93/loppi-cosmetics-landing`. No reemplaza la página de Zapia.
Verificada el 21-dic-2026: carga de fuente e imágenes sin errores y carrito con sérum + Cali por $137.000.

## Ver en local

Desde la raíz del proyecto:

```powershell
python -m http.server 8790 --bind 127.0.0.1 --directory empresas/loppi-cosmetics/web
```

Abrir `http://127.0.0.1:8790/`.

No abrir `index.html` directamente con doble clic: la fuente y las rutas están pensadas para servidor local.

## Archivos

- `index.html`: estructura, contenido, metadatos.
- `styles.css`: tokens, sistema visual, estados y adaptación móvil.
- `app.js`: cantidades, total, envío a Cali por $12.000 y al resto por $18.000, envío gratis desde $180.000 en productos, enlaces a Bold y WhatsApp.
- `404.html`: página de error.
- `assets/`: ocho activos de LOPPI en WebP (logo, portada y seis productos), favicon y Manrope alojada.

## Publicar

1. Subir todo el contenido de esta carpeta a un hosting estático (Netlify, Cloudflare Pages, Vercel o servidor propio).
2. Cuando exista el dominio final, cambiar la URL canónica, `og:url`, `og:image` y `twitter:image` a ese dominio. Hoy apuntan a la vista previa de GitHub Pages; la imagen social nueva está en `assets/og-loppi.jpg`.
3. Si se cambia un precio, actualizarlo en dos lugares: el texto visible de `index.html` y el arreglo `products` de `app.js`.
4. Si se cambia una condición de envío, actualizar `index.html` y las constantes `FREE_SHIPPING_FROM` y `SHIPPING` de `app.js`.

## Límites conocidos

- El pago con Bold usa el mismo enlace existente de la página de Zapia. El monto se escribe manualmente en Bold, como ya se indicaba en la página original.
- No hay analítica, píxeles ni cookies instaladas.
- Las imágenes son las que ya usaba LOPPI en Zapia; no se tomó una nueva sesión de fotos.
- La interfaz se verificó en Chromium a 320, 390, 768, 1280 y 1440 px. No se probó en un teléfono real ni en Safari/iOS.

La evidencia local de auditoría está en `output/web/loppi/DIAGNOSTICO.md` dentro del proyecto de trabajo.
