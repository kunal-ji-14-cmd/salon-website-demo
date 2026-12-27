# CURAKART · The Saffron Table

A premium, fictional restaurant website demo built by CURAKART for sales presentations. This is a front-end demonstration, not a live restaurant ordering platform.

## Architecture
- Next.js App Router, React and TypeScript.
- Static HTML export (out/) hosted on Cloudflare Pages.
- No database, server runtime, authentication, payment processing or private backend.
- Browser-local storage for menu, offers, gallery, restaurant settings, reservation enquiries, customer enquiries and demo analytics.
- WhatsApp deep links for order and reservation handoff. The customer still sends the message and the restaurant confirms it.

## Run locally
- Install Node.js 22 LTS.
- Run npm install.
- Run npm run dev and open http://localhost:3000.
- Production static build: npm run build (output: out/).

## Cloudflare Pages deployment

The connected Pages project uses `feature/the-saffron-table` as its production branch. Keep the repository root as `/`, build with `npm run build`, and publish `out/`.
Create a Cloudflare Pages project connected to this GitHub repository and select branch feature/the-saffron-table for the demo.

Build settings:
- Framework preset: Next.js (Static HTML Export) or None if unavailable.
- Build command: npm run build.
- Build output directory: out.
- Node.js version: 22 (set NODE_VERSION=22 in Pages environment variables).
- Set NEXT_PUBLIC_SITE_URL to the final Cloudflare Pages URL or custom demo domain before building.

Alternatively, after authenticating Wrangler:
npx wrangler pages deploy out --project-name=curakart-restaurant-demo

The project is configured for static export. Do not add API routes, middleware, server actions or image optimization without revisiting the Cloudflare architecture.

## Demo behaviour and limitations
- Admin is intentionally open; there is no login or password.
- Changes persist only in the current browser's localStorage. They do not sync across devices or visitors.
- Analytics are local demonstration event counts, not real traffic or unique visitors.
- WhatsApp phone number must be configured in Admin → Settings. The site prepares a message but does not send it automatically.
- Reservations and customer messages are enquiry handoffs, not confirmed bookings.
- No online payments, revenue reporting, confirmed orders or fake reviews.
- The sample restaurant, menu, chef and location are fictional. Replace them before any public client launch.

## Before presenting to a restaurant owner
1. Set the restaurant name, phone, WhatsApp number, email, address, map URL, hours and social links.
2. Review menu names, prices, dietary labels, add-ons and availability.
3. Check WhatsApp ordering and reservation handoff using a real configured business number.
4. Replace sample photography with client-approved/licensed images.
5. Keep the demo noindex until the restaurant approves its real brand and public launch.