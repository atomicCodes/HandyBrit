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

Submissions are emailed to the address you register with Web3Forms.

### Fallback: mailto

If `WEB3FORMS_ACCESS_KEY` is not set, the API tells the browser to open the visitor's email app with the request pre-filled to `OWNER_EMAIL`.

## Production

```bash
npm run build
npm start
```

Deploy to [Vercel](https://vercel.com), Netlify, or any Node host. Set `WEB3FORMS_ACCESS_KEY` and `OWNER_EMAIL` in your hosting environment variables.

## Customise

- **Phone & email** — `lib/site.ts`
- **Services** — `SERVICES` and `SERVICE_OPTIONS` in `lib/site.ts`
- **Colours & layout** — `app/globals.css`
