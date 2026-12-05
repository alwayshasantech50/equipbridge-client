# EquipBridge — Equipment Rental Platform

EquipBridge connects equipment owners with customers who need equipment for a specific period. Customers can explore approved listings, save favorites, check rental availability, and book equipment through Stripe Checkout.

## Live Links

- Website: https://equipbridge-client.vercel.app
- Server: https://equipbridge-server.vercel.app
- Client repository: https://github.com/alwayshasantech50/equipbridge-client
- Server repository: https://github.com/alwayshasantech50/equipbridge-server

## Key Features

### Public Marketplace

- Responsive homepage with an animated banner.
- Six recently added, approved equipment listings.
- Categories for construction, photography, transportation, agriculture, electronics, and events.
- Why Choose Us, How It Works, customer reviews, and an equipment-owner invitation.
- Equipment catalogue with server-side search, filtering, and sorting.
- Search by equipment name, location, or category.
- Filter by category, rental type, price range, and listed availability.
- Sort by price or recently added listings.

### Authentication

- Email/password registration and login.
- Google social login.
- Password validation requiring at least six characters, an uppercase letter, and a lowercase letter.
- Customer, Owner, and Admin dashboards.
- Protected pages with session-loading states.
- Profile updates and logout.

### Customer Features

- Private equipment details with owner information and rental terms.
- Add and remove database-backed favorites.
- Request rental quotes using dates and quantity.
- Provide contact information, delivery address, and additional notes.
- Pay through Stripe-hosted Checkout.
- View payment results, transaction information, and booking history.
- Resume or explicitly cancel an unfinished checkout.

### Owner Features

- Create equipment listings with imgbb image uploads.
- Submit new listings with Pending status.
- View, update, and delete eligible equipment listings.
- Monitor rentals for owned equipment.
- View business analytics and charts.

### Admin Features

- View registered users and change roles.
- Review, approve, reject, update, and delete eligible equipment listings.
- Monitor platform rentals and manage eligible booking-status transitions.
- View platform analytics and charts.

## Design and User Experience

- Responsive layouts for desktop, tablet, and mobile.
- Consistent amber, cream, and dark-green styling.
- Framer Motion animations with reduced-motion support.
- Loading indicators, empty states, error messages, and custom error pages.
- Toast notifications and confirmation dialogs.

Homepage customer reviews are illustrative sample content and are labelled accordingly.

## Technologies and npm Packages

- Next.js — App Router and React framework
- React and React DOM — user interface
- Tailwind CSS — styling
- @tailwindcss/turbopack — Tailwind integration
- daisyUI — UI styling utilities
- Better Auth — authentication client and JWT client plugin
- Framer Motion — animations
- Lucide React — icons
- Recharts — dashboard charts
- React Hot Toast — notifications
- SweetAlert2 — confirmation dialogs
- ESLint and eslint-config-next — code linting

## Run Locally

Clone the repository:

```bash
git clone https://github.com/alwayshasantech50/equipbridge-client.git
cd equipbridge-client
npm install
```

Create `.env.local` in the project root:

```env
NEXT_PUBLIC_SERVER_URL=http://localhost:7000
NEXT_PUBLIC_AUTH_URL=http://localhost:7000
```

Start the Express backend, then run:

```bash
npm run dev
```

Open http://localhost:3000.

## Available Commands

```bash
npm run dev
npm run build
npm start
npm run lint
```

`npm start` serves an existing production build, so run `npm run build` first.

## Production Configuration

The deployed client uses:

```env
NEXT_PUBLIC_SERVER_URL=https://equipbridge-server.vercel.app
NEXT_PUBLIC_AUTH_URL=https://equipbridge-client.vercel.app
```

The Next.js configuration proxies `/api/auth/:path*` to the Express backend. The browser uses the client domain for authentication requests.

Variables beginning with `NEXT_PUBLIC_` are exposed to the browser. Store database credentials, Google client secrets, Stripe secret keys, and webhook signing secrets only in the server environment.

## Rental Rules

- Prices are displayed in USD.
- Rental dates use UTC calendar days.
- The return date is not charged.
- Daily rentals use one-day periods.
- Weekly rentals use seven-day periods.
- Monthly rentals use thirty-day periods.
- Partial weekly or monthly periods are rounded up.
- Catalogue availability shows listed inventory; date-specific availability is checked during booking.

## Payment Testing

The deployed assignment uses Stripe sandbox payments.

Use:

- Card number: `4242 4242 4242 4242`
- Expiration: any valid future date
- CVC: any three digits

No real money is transferred. Do not enter real card details for testing.

## Evaluation Access

Admin login credentials are provided separately in the assignment submission.