# DukaanLink

![CI](https://github.com/Aditi-Kamble/dukaanlink/actions/workflows/ci.yml/badge.svg)

**A no-code, WhatsApp-first storefront builder for small Indian sellers.** A home baker, tiffin service or tailor sets up a catalogue in minutes, shares one link or QR code, and customers place orders as pre-filled WhatsApp messages. No app to install, no commission.

**Live demo:** https://dukaanlink-288fa.web.app
**Example store (customer view):** https://dukaanlink-288fa.web.app/s/IkNmYNpFZLWM1FS8pTk5AoKlBwT2

![Customer view](docs/screenshots/customer.png)

## The problem

Small sellers take orders over WhatsApp and lose them in long chat threads. They have no clean catalogue and cannot afford a developer or a platform with high commission.

## Features

**Seller**
- Store setup (name, tagline, category, WhatsApp number, theme colour) with a **live phone preview**
- Product manager: add, edit, delete, stock toggle, photo upload with **client-side compression**
- Google sign-in, **Publish / Update / Unpublish**, shareable link and **downloadable QR code**

**Customer**
- Fast mobile storefront with search and category filters
- Cart and **"Order on WhatsApp"** with a ready formatted message
- English, Hindi and Marathi (the order message follows the language), dark mode

**Platform**
- Installable **PWA** with an offline app shell and an update prompt
- Accessibility: skip link, per-page titles, keyboard support, reduced motion

![Setup with live preview](docs/screenshots/setup.png)
![Dark mode in Marathi](docs/screenshots/dark-marathi.png)

## Architecture

```mermaid
flowchart LR
  Seller["Seller browser: draft in localStorage"] -->|Publish| DB["Cloud Firestore: stores/uid and products"]
  Customer["Customer phone"] -->|open /s/uid| App["React PWA on Firebase Hosting"]
  App -->|read published store| DB
  Customer -->|Order on WhatsApp| WA["wa.me deep link"]
```

**Draft vs published:** sellers edit a draft in `localStorage`; customers only see what was published to Firestore. **Security Rules** allow anyone to read a store by id, nobody to list all stores, and only the owner to write, with every write validated (types, lengths, price range, photo size).

## Tech stack

React (Vite) · React Router · Context API + `useReducer` · Firebase (Authentication, Firestore, Security Rules, Hosting) · Workbox PWA · CSS variables (theming, dark mode) · custom i18n · `qrcode.react` · Vitest · ESLint · GitHub Actions

## Quality

| | Result |
|---|---|
| Lighthouse (mobile, live site) | Store page: Performance 66, Accessibility 100, Best Practices 100, SEO 100 |
| Lighthouse (mobile, live site) | Customer page: Performance 49, Accessibility 100, Best Practices 100, SEO 100 |
| axe DevTools | 0 issues on all pages |
| Unit tests | 35 tests (Vitest) |
| CI | lint, test and build on every push (GitHub Actions) |

Performance is the weakest score. It is limited by a large JavaScript bundle (mostly Firebase) and by product photos that load after the Firestore data arrives. Planned fixes are listed in the roadmap.

## Run locally

```bash
git clone https://github.com/Aditi-Kamble/dukaanlink.git
cd dukaanlink
npm install
npm run dev
```

The app works without Firebase in local-only mode. To enable sign-in and publishing, create a Firebase project (Authentication with Google, Firestore), copy `.env.example` to `.env.local` and fill in the values, then publish `firestore.rules` in the Firestore console.

| Script | |
|---|---|
| `npm run dev` | development server |
| `npm test` | unit tests |
| `npm run lint` | ESLint |
| `npm run build` / `npm run preview` | production build and preview (the PWA works here) |
| `npm run deploy` | build and deploy to Firebase Hosting |

## Project structure

```
src/
  components/   reusable UI (ProductCard, CartView, StorefrontView...)
  pages/        route screens
  layouts/      SellerLayout, PublicLayout
  context/      store, cart, auth, theme, language (Context + reducers)
  hooks/        useCart, useStore, usePublishedStore...
  services/     Firestore publisher
  i18n/         English, Hindi, Marathi dictionaries
  utils/        pure helpers (WhatsApp message, validators, storage)
```

## Decisions and trade-offs

- Photos are stored as resized data URLs in Firestore so no paid plan is needed. Publishing is capped at 30 products.
- The service worker does not cache Firestore data, which stays live.
- The WhatsApp number becomes public when a store is published (customers need it). The seller is told before publishing.
- UI text is kept separate from seller content, so only the interface is translated.

## Known limitations and roadmap

- Seller pages are English only (customer pages are translated)
- The customer page reads data once; realtime updates with `onSnapshot` are next
- Performance: compress images, prioritise the first product images, and keep Firebase Auth out of the customer bundle
- One manifest for the whole app (per-store install is a future idea)
- No order history yet

## Author

Aditi Kamble · [LinkedIn](https://www.linkedin.com/in/aditi-kamble-42a08b315) · [GitHub](https://github.com/Aditi-Kamble)