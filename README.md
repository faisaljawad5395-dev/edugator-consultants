# Edugator Consultants

A responsive, single-page education services website for Edugator Consultants, built with React, TypeScript and Vite. It is configured for Cloudflare Pages and includes a server-side enquiry relay so no email or webhook credentials are exposed in the browser.

## Local development

```bash
pnpm install
pnpm dev
```

Create a local `.env` file only if the contact form should send directly to a non-Cloudflare endpoint:

```bash
VITE_CONTACT_ENDPOINT=https://example.com/your-public-form-endpoint
```

`VITE_` variables are visible to browsers. Never place API keys, mail-service secrets, or webhook tokens in them.

## Cloudflare Pages deployment

1. Push this folder to a Git repository and import it in Cloudflare Pages.
2. Use `pnpm build` as the build command and `dist` as the build output directory.
3. Use Node 22 or newer in the build environment.
4. In **Settings → Variables and Secrets**, create a secret named `CONTACT_WEBHOOK_URL`.
5. Set it to a trusted HTTPS webhook or an internal endpoint that accepts a JSON `POST` request. This destination is called only by `functions/api/enquiry.ts` on Cloudflare’s server side.

The contact form posts to `/api/enquiry` by default. If the secret is not configured, it returns a safe error rather than dropping a student enquiry or exposing a credential.

## Quality and accessibility

- Semantic landmarks, keyboard-accessible navigation and FAQ controls, focus states, a skip link, and reduced-motion support.
- Responsive layout designed for narrow mobile viewports through desktop screens.
- SEO-ready title, description, social metadata, and structured organization data.
- Optimized Vite production build, cache headers, and no third-party JavaScript bundles.

## Before launch

Replace the placeholder `https://edugator.pk` in `index.html` with the final public domain if it differs. Add the final phone, email, office address, privacy policy, and terms links once those business details are available.
