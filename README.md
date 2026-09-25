# Pure Sydney Cleaning — website

Services, pricing and quote requests for Pure Sydney Cleaning.

| | |
|---|---|
| **Status** | Live · maintenance only (no active development) |
| **Owner** | [@Algorythmos-AI/maintainers](https://github.com/orgs/Algorythmos-AI/teams/maintainers) |
| **Runs at** | <https://www.puresydneycleaning.com.au> (Vercel project `pure-sydney-cleaning`, deploys from `main`) |
| **Run locally** | `npm ci && npm run dev` |
| **Context** | [Org repository map](https://github.com/Algorythmos-AI/.github-private/blob/main/profile/README.md#repository-map) · [Glossary](https://github.com/Algorythmos-AI/.github-private/blob/main/docs/glossary.md) |

---

Professional website for Pure Sydney Cleaning—a Sydney-based cleaning company featuring service details, pricing, and quote generation.

## Tech Stack

- React 19
- TypeScript
- Vite
- React Router (client-side routing)
- Tailwind CSS (via CDN)
- Lucide React (icons)

## Getting Started

### Prerequisites

- Node.js 18+

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Opens at http://localhost:3000

### Production Build

```bash
npm run build
npm run preview
```

## Project Structure

```
├── App.tsx          # Main app with routing
├── constants.tsx    # Static content (services, FAQs, reviews)
├── types.ts         # TypeScript interfaces
├── components/      # Reusable UI components
├── pages/           # Route pages (Home, Services, Contact, etc.)
├── public/          # Static assets and hosting config
└── index.html       # Entry HTML with Tailwind config
```

## Customization

All business content is defined in `constants.tsx`:
- Service descriptions and pricing
- Testimonials
- FAQs
- Service areas

Update these constants to customize the site content.

## Deployment

This site uses client-side routing with clean URLs. For deployment, ensure your hosting platform serves `index.html` for all routes.

### Cloudflare Pages / Netlify
The `public/_redirects` file handles SPA routing automatically.

### Vercel
Create a `vercel.json` in the project root:
```json
{
  "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }]
}
```

### Production URLs
After deployment, your routes will be:
- `https://puresydneycleaning.com.au/`
- `https://puresydneycleaning.com.au/services`
- `https://puresydneycleaning.com.au/pricing`
- `https://puresydneycleaning.com.au/about`
- `https://puresydneycleaning.com.au/contact`

## License

MIT
