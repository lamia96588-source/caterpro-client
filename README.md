# CaterPro (client)

CaterPro connects customers with catering businesses. Customers compare
packages, book for an event date, and pay after the service is done.

This is the Next.js app. The REST API lives in
[caterpro-server](https://github.com/lamia96588-source/caterpro-server).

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

## Main packages

next, react, tailwindcss, shadcn/ui with Base UI, better-auth, mongodb,
react-hook-form, zod, motion, sonner, lucide-react
