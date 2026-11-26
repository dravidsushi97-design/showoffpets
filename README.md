# Showoff Pets website

Storefront for Showoff Pets: exotic ornamental fish, koi, food and accessories, plus aquarium and koi pond design in Chennai.

Static site with no build step: `index.html`, `styles.css`, `app.js`.

## Run locally

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000.

## Before going live

- Set `WHATSAPP_NUMBER` at the top of `app.js` (country code + number, digits only). Until then, WhatsApp buttons run in demo mode.
- Replace the placeholder products and prices in the `PRODUCTS` list in `app.js`.
- Add the store address and opening hours in the footer of `index.html`.
