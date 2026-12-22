# Grupo MyNetics

Company website for a telecom and construction company, with a section on fiber optics. In Spanish.

[mynetics.mx](https://mynetics.mx)

## What it includes

- Services grouped by category, photo carousel and animated figures.
- Contact form that sends email through Resend.
- "Solicitar Asesoría" form that saves the request in a shared database, read by [CRM-AMP](https://github.com/Bebu24/crm-amp).
- Reduced motion support and a privacy notice.

Both forms are validated on the server and have a hidden field against bots.

## Run it

```bash
npm install
npm run dev
```

`npm run build` writes a static site to `out`. The forms run as Cloudflare Pages Functions in `functions/api` and need:

| Setting | Purpose |
| --- | --- |
| `RESEND_API_KEY`, `CONTACT_TO`, `CONTACT_FROM` | Contact form |
| `CRM_DB` (D1 binding) | Request form |

Texts and services are in `src/content`.

## Stack

Next.js, React, TypeScript, Tailwind CSS, Lenis, Cloudflare Pages, D1, Resend.
