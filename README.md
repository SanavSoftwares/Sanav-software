# Sanav Softwares website

This repository contains the production static website for Sanav Softwares Pvt. Ltd. It uses semantic HTML, shared CSS and progressive vanilla JavaScript; it has no React, Vite, Node.js, PHP or database runtime requirement.

## Site structure

- `index.html` — Home
- `about/index.html` — About
- `services/index.html` — Services
- `training/index.html` — Industrial Training
- `clients/index.html` — Clients
- `contact/index.html` — Contact
- `assets/css/style.css` — shared styles and theme variables
- `assets/js/main.js` — theme, mobile navigation, search and progressive enhancements
- `assets/js/clients-data.js` — approved client records, when available

## Apache/cPanel deployment

Upload the repository contents into the target document root, such as `public_html/` or `public_html/test/`. Keep the folder structure intact. The pages use relative links and asset paths, so the same files work at the domain root or under `/test/`; no build step, SPA fallback or server process is required.

For the complete cPanel upload package, use the deployment ZIP generated from the static source. Do not upload `node_modules`, source-control metadata or development files.

## Local preview

Any static file server can preview the site, for example:

```sh
python3 -m http.server 4173
```

Then open `http://localhost:4173/`.
