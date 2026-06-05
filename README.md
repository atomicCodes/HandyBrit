# Handy Brit

A modern Next.js website for the Handy Brit handyman business, with a job request form that emails the owner.

## Setup

Install dependencies (requires [Node.js](https://nodejs.org/) 18+):

```bash
npm install
```

Copy environment variables:

```bash
cp .env.example .env.local
```

## Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Contact form

Job requests are sent via a Next.js API route at `/api/request`.

### Recommended: Web3Forms

1. Sign up free at [web3forms.com](https://web3forms.com).
2. Add your access key to `.env.local`:

```env
WEB3FORMS_ACCESS_KEY=your-key-here
OWNER_EMAIL=your-real-email@example.com
```

Submissions are emailed to the address you register with Web3Forms. Job requests can include up to 5 photo attachments (requires a Web3Forms plan that supports file uploads).

### Fallback: mailto

If `WEB3FORMS_ACCESS_KEY` is not set, the API tells the browser to open the visitor's email app with the request pre-filled to `OWNER_EMAIL`.

## Production

```bash
npm run build
npm start
```

Deploy to [Vercel](https://vercel.com), Netlify, or any Node host. Set `WEB3FORMS_ACCESS_KEY` and `OWNER_EMAIL` in your hosting environment variables.

## Logo font (Phosphate Inline)

The **HANDY BRIT** wordmark uses **Phosphate Inline** (outlined), matching the business card. See `public/fonts/README.md` for system-font vs self-hosted setup.

## SEO

Set in `.env.local` (or your host’s env vars):

```env
NEXT_PUBLIC_SITE_URL=https://your-domain.com
NEXT_PUBLIC_SERVICE_AREA=Marin
```

The site includes:

- Page titles, descriptions, and keywords
- Open Graph and Twitter cards for link previews
- Canonical URLs and `/sitemap.xml` + `/robots.txt`
- JSON-LD structured data (`LocalBusiness` + `WebSite`)

After deploying, submit your sitemap in [Google Search Console](https://search.google.com/search-console).

## Gallery

Visit `/gallery` or use the **Gallery** link in the nav. To add content:

Edit `GALLERY_ENTRIES` in `lib/gallery.ts` — each item has a photo and customer quote together. Images are stored in `public/gallery/`.

See `public/gallery/README.md` for photo naming tips.

## Customise

- **Phone & email** — `lib/site.ts`
- **Services** — `SERVICES` and `SERVICE_OPTIONS` in `lib/site.ts`
- **Colours & layout** — `app/globals.css`
