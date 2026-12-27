# CURAKART · The Saffron Table

Premium restaurant website demonstration created by CURAKART. The restaurant is fictional; all menu content is illustrative.

## Stack
- Next.js App Router, React and TypeScript
- Custom responsive CSS design system
- Browser-local demo persistence for menu, offers, settings, reservations, enquiries and admin changes
- WhatsApp deep-link ordering and reservation enquiry handoff

## Run locally
1. Install Node.js 26.x (the configured Vercel runtime).
2. Run `npm install`.
3. Run `npm run dev` and open http://localhost:3000.

## Demo admin
Open `/admin`. Demo access code: `saffron-demo`.

**Demo-only security:** Records are stored in this browser's localStorage and are not shared across devices. Demo authentication is not production security. A live client deployment requires Supabase Auth, tenant-scoped database tables, Row Level Security, protected server actions, server-side validation and private image storage.

## WhatsApp and customer intent
The WhatsApp number is intentionally unconfigured. Set it in Admin → Settings before testing the handoff. The app prepares an order or reservation message; the customer must send it in WhatsApp and the restaurant must confirm it. No payment is collected and no order is claimed as confirmed.

## Launch checklist
- Replace fictional brand, contact, address, map, social and menu data.
- Configure a Supabase project and apply production schema/migrations.
- Configure canonical domain, sitemap, robots policy and Restaurant structured data.
- Replace demo auth/localStorage with authenticated, tenant-scoped server persistence.
- Add client-approved privacy policy and terms.
- Verify image licensing and replace demo photography with approved restaurant assets.
- Enable search indexing only after client approval and launch readiness.

## Analytics
Demo analytics count events in the current browser only. They start at zero and are not business-wide or server-verified metrics.
