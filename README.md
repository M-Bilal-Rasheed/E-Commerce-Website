# Forever

Forever is a full-stack clothing store: a storefront for shoppers, an admin dashboard for the shop owner, and an API behind both.

![Storefront home page](screenshots/home.jpg)

## Features

**Storefront**

- Browse clothing by department and type, sort it, and search with instant results. Filters are kept in the address, so a filtered page can be shared.
- Add a size to the cart straight from a product card, or from the product page.
- Fill a cart as a guest. It is kept after a refresh and joined to the account at sign-in.
- Pay with cash on delivery or by card through Stripe Checkout.
- Follow every order from placed to delivered.

**Admin dashboard**

- Orders by status, sales, average order and items sold, each compared with the period before.
- Sales chart, best-selling products and sales by department for the last 7 days, 30 days or 12 weeks.
- Search and filter orders, and update their delivery status. Unpaid card orders are kept apart from sales.
- Add products with up to four photos and a live preview, or delete them.

| | |
|---|---|
| ![Collection page](screenshots/collection.jpg) | ![Product page](screenshots/product.jpg) |
| ![Cart drawer](screenshots/cart.jpg) | ![Admin orders](screenshots/admin-orders.jpg) |

![Admin dashboard](screenshots/admin-dashboard.jpg)

## Tech stack

| Part | Built with |
|---|---|
| Storefront and admin | React 19, React Router 7, Vite 7, Tailwind CSS 4, Axios |
| API | Node.js, Express 5, Mongoose |
| Database | MongoDB |
| Photos | Cloudinary |
| Payments | Stripe Checkout |
| Sign-in | JSON Web Tokens, bcrypt |

## Getting started

You need Node.js 20.19 or newer, a MongoDB database, and Cloudinary and Stripe accounts.

### 1. Install

```bash
git clone https://github.com/M-Bilal-Rasheed/E-Commerce-Website.git
cd E-Commerce-Website
npm install --prefix Backend
npm install --prefix Frontend
npm install --prefix admin
```

### 2. Set the environment

`Backend/.env`

```env
MONGODB_URI=your_mongodb_connection_string
CLOUDINARY_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_cloudinary_key
CLOUDINARY_SECRET_KEY=your_cloudinary_secret
JWT_SECRET=a_long_random_string
ADMIN_EMAIL=your_admin_email
ADMIN_PASSWORD=your_admin_password
STRIPE_SECRET_KEY=your_stripe_secret_key
STRIPE_WEBHOOK_SECRET=your_stripe_webhook_signing_secret
```

`Frontend/.env` and `admin/.env`

```env
VITE_BACKEND_URL=http://localhost:4000
```

### 3. Run

Start each part in its own terminal:

```bash
npm run server --prefix Backend    # API on http://localhost:4000
npm run dev --prefix Frontend      # storefront on http://localhost:5174
npm run dev --prefix admin         # admin: the address is printed in the terminal
```

### Stripe webhook

Stripe reports payments to `POST /api/order/webhook`, so an order is marked paid even if the shopper closes the tab.

- **Live:** in the Stripe dashboard add an endpoint for `https://<your-api>/api/order/webhook` with the events `checkout.session.completed` and `checkout.session.async_payment_succeeded`, and put its signing secret in `STRIPE_WEBHOOK_SECRET`.
- **Local:** run `stripe listen --forward-to localhost:4000/api/order/webhook` and use the secret it prints.

### Tests

```bash
npm test --prefix Backend
npm test --prefix Frontend
npm test --prefix admin
```

## Project structure

```
Backend/
  controllers/   request handlers for users, products, cart and orders
  middleware/    sign-in checks and photo uploads
  models/        MongoDB schemas
  routes/        API routes
  utils/         order pricing and payment checks, with tests
Frontend/src/
  components/    header, cart drawer, search, product cards
  context/       shared shop state
  lib/           catalogue and cart logic, with tests
  pages/         one file per page
admin/src/
  components/    sidebar, sales chart, dialogs
  lib/           API calls, order and sales figures, with tests
  pages/         dashboard, orders, products, add product
```

## Privacy and security

- Card details are entered on Stripe's own page and never reach this server.
- Passwords are stored as bcrypt hashes.
- Order prices are always read from the database, never from the browser.
- An order is marked paid only after Stripe confirms the payment.
- Keys stay in `.env` files on the server.

## Credits

Lifestyle photographs are from [Pexels](https://www.pexels.com).
