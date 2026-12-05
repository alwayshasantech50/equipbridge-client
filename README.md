# EquipBridge — Equipment Rental Platform

## Purpose

EquipBridge connects equipment owners with customers who need equipment for a specific period. Customers can browse equipment, save favorites, book rentals, and pay through Stripe Checkout.

## Live Links

- Website: https://equipbridge-client.vercel.app
- Server: https://equipbridge-server.vercel.app

## Key Features

- Responsive homepage with animations and six approved equipment listings.
- Six equipment categories, customer reviews, and rental guidance.
- Equipment search, filtering, and sorting through backend APIs.
- Email/password registration and Google login using Better Auth.
- Protected dashboards for Customer, Owner, and Admin accounts.
- Equipment details and database-backed favorites.
- Rental booking with date, quantity, pricing, and availability checks.
- Stripe Checkout with payment confirmation and booking history.
- Owner equipment management with imgbb image uploads.
- Admin equipment approval, rental management, and user role changes.
- Dynamic Owner and Admin analytics with charts.
- Profile updates, notifications, loading states, and custom error pages.

## Technologies and npm Packages

- Next.js
- React and React DOM
- Tailwind CSS
- @tailwindcss/turbopack
- daisyUI
- Better Auth
- Framer Motion
- Lucide React
- Recharts
- React Hot Toast
- SweetAlert2
- ESLint and eslint-config-next

## Local Setup

1. Clone the repository.
2. Run `npm install`.
3. Create `.env.local` in the project root.
4. Add the environment variables below.
5. Start the backend on port 7000.
6. Run `npm run dev`.

Open http://localhost:3000.

## Environment Variables

NEXT_PUBLIC_SERVER_URL=http://localhost:7000
NEXT_PUBLIC_AUTH_URL=http://localhost:7000

These contain public URLs. Keep authentication secrets, database credentials, and payment secret keys in the server environment.

## Available Commands

- `npm run dev` — start development.
- `npm run build` — create a production build.
- `npm start` — serve the production build.
- `npm run lint` — run ESLint.

## Payment Testing

Payments use Stripe sandbox mode. No real money is charged.

- Card: 4242 4242 4242 4242
- Expiration: any valid future date
- CVC: any three digits

## Deployment

Hosted on Vercel. Authentication requests are proxied through the client domain to the Express backend.

## Demo Content

Homepage customer reviews are illustrative samples.

## Admin Access

Admin credentials are provided separately in the assignment submission.
