# Buffete — Puntos de mejora

Auditoría de la landing · 5 de diciembre de 2026 · 390×844 y 1920×1080

| # | Prioridad | Problema | Solución |
|---|---|---|---|
| 1 | Crítico | No hay forma de contactar: la página cierra con "Contanos qué hacés" sin botón, mail ni WhatsApp. | Cargar `contacto` en `src/config/site.ts` (mailto o wa.me) para que aparezca "Escribinos", y repetirlo en el pie. |
| 2 | Mayor | La descripción para Google promete "catálogo con pago y envío, o reserva online con seña", pero eso no figura en los servicios de la página. | Reescribirla con los tres servicios reales, o sumar esas ofertas a "Qué hacemos" si siguen vigentes. |
| 3 | Mayor | La cinta del héroe dice "Diseño" (yo) y el resto de la página dice "Diseñamos", "Entendemos" (nosotros). | Elegir una sola voz y usarla en toda la página. |
| 4 | Mayor | La propuesta de valor solo está en la cinta animada y nunca se lee completa (a 1920 se ven ~30 de 66 caracteres). Además, la cinta sigue con el estilo viejo (peso 700, -.02em). | Sumar una línea fija y corta en el héroe (quién sos y qué hacés) y pasar la cinta al sistema swiss (peso 600, -.045em). |
| 5 | Mayor | "Servicios" nombra dos cosas: el tipo de negocio del cliente (en Porque) y lo que vende Buffete (en el menú, que lleva a "Qué hacemos"). | Cambiar el botón del menú a "Qué hacemos" (o "Qué"). |
| 6 | Menor | La frase "la viva, no solo la vea" aparece 4 veces con variaciones y pierde fuerza. | Dejarla en el héroe y en Entornos, y reescribir las otras dos. |
| 7 | Menor | Hay medidas fuera de la base de 8px: rellenos en `em` del resaltado (3,87 px) y de la cinta (74,88 px). | Reemplazarlos por `var(--s-xs)` y `var(--s-2xl)`. |
| 8 | Menor | Los pasos de Cómo se numeran dos veces (`<ol>` + "01/02/03") y un lector de pantalla los anuncia repetidos. | Poner `aria-hidden="true"` en `.n` y `role="list"` en `.steps`. |
| 9 | Menor | Faltan canonical, imagen para compartir (og:image) y datos estructurados. | Agregar canonical, una imagen OG y el esquema LocalBusiness (CABA). |
| 10 | Menor | En celular la página mide casi 6 pantallas y el menú solo está arriba. | Poner el botón de contacto fijo abajo en celular, al alcance del pulgar. |

## Orden sugerido

1, 5 → 3, 2 → 4 → 8, 7, 6, 9, 10
