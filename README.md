# CaterPro (client)

CaterPro connects customers with catering businesses. Customers compare
packages, book for an event date, and pay after the service is done.

- Live site: https://caterpro-catering.vercel.app
- API repository: [caterpro-server](https://github.com/lamia96588-source/caterpro-server)

## Key features

- **Packages:** search, category and price filters, sorting and pages. Each package shows its full menu and a fixed price per person.
- **Booking:** the total is price times guests. The customer follows each step from request to completed event.
- **Payment:** one card payment through Stripe, open only after the event is completed.
- **Reviews:** customers rate a completed event. Reviews show on the package page and the home page.
- **Notifications:** a bell and toasts for new requests, status changes and payments.
- **CaterPro Assistant:** a chatbot that suggests real packages for an event, guest count and budget. It uses Gemini when the API has a key, and built-in rules when it does not.
- **Three dashboards:** Customer, Catering Manager and Admin, each closed to the other roles.
- **Admin charts:** revenue per month, bookings by status, popular packages and more.
- **Login:** email and password, or Google.
- Works on phone, tablet and desktop, and with a keyboard.

## Run it

1. Start the database and API from the server repository.
2. Copy `.env.example` to `.env.local` and fill in the values.
3. Run `npm install`, then `npm run dev`, and open http://localhost:3100.

## How login works

- Better Auth runs inside this app and stores users in MongoDB.
- Everyone who signs up is a Customer. Role and status cannot be sent by the browser.
- For API calls the browser gets a 15-minute JWT. Express verifies it with the
  public keys at `/api/auth/jwks`.

## Payment, notifications and chat

- After an event is completed, the booking page opens Stripe Checkout. On return,
  `/dashboard/customer/payments/complete` asks the API whether the payment is real.
- The bell checks for news every minute and shows a toast when something changes.
- CaterPro Assistant talks to the API only. The Stripe and Gemini keys are in the
  server's `.env`, never here.

## Deploy on Vercel

Deploy the API first, because this site reads packages from it.

1. Import this repository. Vercel finds Next.js by itself.
2. Add every value from `.env.example`. `BETTER_AUTH_URL` is the address of this site and `NEXT_PUBLIC_API_URL` is the address of the API, both without a slash at the end.
3. Use the same `MONGODB_URI` and `DB_NAME` as the API.
4. In Google Cloud, add `<site address>/api/auth/callback/google` as a redirect URI.

The functions run in Mumbai (`vercel.json`). Keep the database in the same region.

## npm packages

| Package | Used for |
| --- | --- |
| next, react, react-dom | The app |
| tailwindcss, tw-animate-css, shadcn, @base-ui/react | Design and accessible components |
| cn, class-variance-authority | Class names |
| better-auth, mongodb | Login, sessions and tokens |
| react-hook-form, @hookform/resolvers, zod | Forms and their checks |
| motion | Animation |
| sonner | Toasts |
| lucide-react | Icons |
