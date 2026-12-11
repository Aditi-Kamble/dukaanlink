# DukaanLink

A no-code storefront builder for small Indian sellers such as home bakers, tiffin services and tailors. A seller creates a mobile-friendly catalogue in minutes, shares it by link, and receives customer orders as a formatted WhatsApp message.

**Status:** In development (Phase 1 complete: project setup and routing)

## The problem

Small sellers take orders over WhatsApp and lose them in long chat threads. They have no clean catalogue and cannot afford a developer or a platform with high commission.

## Planned features

**Seller:** store setup, product manager, live preview, shareable link and QR code
**Customer:** responsive catalogue, search and filters, cart, one-tap order on WhatsApp
**Extras:** Hindi/Marathi toggle, themes, dark mode, installable PWA

## Tech stack

- React (Vite)
- React Router
- HTML and CSS (CSS variables, mobile-first)

## Run locally

```bash
git clone https://github.com/Aditi-Kamble/dukaanlink.git
cd dukaanlink
npm install
npm run dev
```

## Project structure

```
src/
  components/   reusable UI
  pages/        route-level screens
  context/      shared state
  hooks/        custom hooks
  utils/        helper functions
  data/         sample data
  styles/       global CSS and design tokens
```

## Author

Aditi Kamble