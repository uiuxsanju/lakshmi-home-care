# Lakshmi Home Care Services — website

Next.js website for Lakshmi Home Care Services (LCS), Vizag.
WhatsApp booking built in: floating button, "Book on WhatsApp" on every service and price,
and a booking form that opens WhatsApp with the customer's details filled in.

## Run on your computer
Needs Node.js 20 or newer (https://nodejs.org).

```bash
npm install
npm run dev        # open http://localhost:3000
```

## Build for hosting
```bash
npm run build      # creates the "out" folder (plain HTML/CSS/JS)
```
Upload the `out` folder to any host (Netlify drag-and-drop, Vercel, Hostinger, GitHub Pages…).
Or push this project to GitHub and import it on Vercel — it builds automatically.

## Change prices, services, phone number
Everything is in **`lib/data.ts`** — edit and rebuild. No other file needs changes.

- `business` → phone, WhatsApp number, Instagram, hours
- `packages` → 2BHK / 3BHK deep-cleaning packages and checklists
- `washroomPrices`, `acPrices` → price lists
- `categories` → all services (cleaning, AC, painting, ceiling, interiors)
- `faqs`, `whyUs`, `vizagAreas`

Posters shown in the gallery are in `public/posters/`. Service photos are in `public/images/` (free-to-use Pexels photos; swap in your own work photos anytime with the same file names). Logo is `public/logo.png`.

## Before going live (marked as guesses)
- Working hours (`business.hours`) — not on the posters, currently "Mon – Sun, 8 AM – 8 PM".
- Website domain in `app/layout.tsx` (`SITE_URL`) — placeholder `lakshmihomecare.in`.
- Vizag area suggestions in the booking form (`vizagAreas`) — customers can still type any area.
