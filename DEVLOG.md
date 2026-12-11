# Development Log

A running record of how DukaanLink is being built: what I built, which problems I hit, how I solved them, and what I learned.

## Progress

| Phase | What | Status |
|---|---|---|
| 0 | Planning: problem, users, MVP, data model | Done |
| 1 | Setup: Vite + React, folders, routing, CSS tokens, sample data, GitHub | Done |
| 2A | Storefront UI: ProductCard, ProductGrid, Navbar | Done |
| 2B | Search and category filters | Done |
| 3 | Cart and WhatsApp order flow | Next |
| 4 | Seller builder (store setup, product manager, live preview) | Planned |
| 5 | Persistence (localStorage, then Firebase) | Planned |
| 6 | Themes, Hindi/Marathi toggle, dark mode | Planned |
| 7 | PWA, accessibility, performance | Planned |
| 8 | Deployment, README polish, demo video, testing with real sellers | Planned |

---

## Phase 0: Planning (11 Dec 2026)

**Goal:** decide what to build before writing code.

**Decisions**
- **Problem:** small Indian sellers (home bakers, tiffin services, tailors) take orders over WhatsApp and lose them in chat threads. They have no clean catalogue and cannot afford a developer or a high-commission platform.
- **Solution:** a no-code storefront builder. The seller creates a catalogue, shares a link, and the customer's cart becomes a formatted WhatsApp message.
- **Users:** a seller (non-technical, on a phone) and a customer (opens a link on a phone).
- **MVP scope:** create a store, manage products, browse and search, cart, send the order on WhatsApp. Themes, language toggle, dashboard and PWA are later phases.
- **Data model:** designed the store, product and cart shapes first so the components and the future database share one structure.
- **Mobile first:** the target users are on low-end phones.

**What I learned:** scoping an MVP and pushing nice-to-have features to later phases keeps the project finishable.

---

## Phase 1: Setup (11 Dec 2026)

**Built**
- Vite + React project (ESLint chosen as the linter)
- Folder structure: `components`, `pages`, `context`, `hooks`, `utils`, `data`, `styles`
- React Router with 4 placeholder pages: Storefront, Cart, Seller Setup, Product Manager
- CSS design tokens in `variables.css` and mobile-first global styles in `global.css`
- Sample store ("Aditi's Home Bakery") and 8 products across 4 categories, with local images in `public/images`
- Git repository with small, descriptive commits, pushed to GitHub with a README

**Problems I hit and how I solved them**

1. **`npm create vite` was cancelled.**
   I typed `cd dukaanlink` at the "Ok to proceed?" prompt, so npm treated it as an answer and cancelled.
   *Fix:* answer prompts with only the answer (`y`) and type commands after setup finishes.

2. **New prompts in Vite 8 (linter, DevTools).**
   *Decision:* chose ESLint because it is the industry standard with the most documentation, and declined Vite DevTools to keep the setup minimal.

3. **Confusion about where the dev server runs.**
   I started it in a Command Prompt window and then worked in VS Code, so I could not find it.
   *Fix:* use the VS Code integrated terminal. Keep one terminal for `npm run dev` and open a second one for other commands. Stop a server with Ctrl + C. Never run two servers on the same port.

4. **VS Code Restricted Mode.**
   VS Code limited features because the folder was not trusted.
   *Fix:* trusted my own project folder through the Workspace Trust prompt.

5. **PowerShell crashed on a multi-line paste** (a PSReadLine rendering error).
   Git was not affected, only the terminal display.
   *Fix:* paste commands one or two lines at a time.

6. **Default branch was `master` but GitHub uses `main`.**
   *Fix:* `git branch -M main`.

7. **`git push` failed with "Repository not found".**
   I had not created the repository on GitHub yet.
   *Fix:* create an empty repository first (no README, .gitignore or license, to avoid a conflicting history), then push.

8. **LF to CRLF warnings on Windows.**
   Git warns because Windows and Git use different line endings. This is harmless, so I left it.

**What I learned**
- What each Vite-generated file does (`index.html` with the `#root` div, `main.jsx` as the entry point, `package.json` scripts and dependencies)
- How a single-page app and client-side routing work (`BrowserRouter`, `Routes`, `Link`)
- Why CSS custom properties make theming easy
- The difference between `public/` and `src/assets/`
- Why small commits with clear messages (`feat:`, `fix:`, `chore:`, `style:`, `docs:`) make history readable and bugs easier to trace
- A remote repository only changes after `git push`, and a browser tab needs a refresh to show it

---

## Phase 2A: Storefront UI (11 Dec 2026)

**Built**
- `formatPrice` utility using `Intl.NumberFormat` for Indian rupee formatting
- `ProductCard` component with props, destructuring, conditional rendering for the "Out of stock" badge, and a disabled button for unavailable items
- `ProductGrid` component that renders cards with `map()` and unique `key` props
- Responsive CSS Grid: 2 columns on mobile, 3 on tablet, 4 on desktop
- `Navbar` component with `NavLink` and an active-link style, sticky at the top
- BEM-style class names (`product-card__price`) and a component-level CSS file for each component

**Problems I hit and how I solved them**

1. **Tall portrait photos stretched the product cards far beyond the 4:3 image box.**
   `height: 100%` on an image does not resolve inside an `aspect-ratio` box, so the image set the box height itself.
   *Fix:* `overflow: hidden` on the wrapper, and the image positioned absolutely with `inset: 0`, `width: 100%`, `height: 100%` and `object-fit: cover`.

**What I learned**
- Props are read-only data passed from parent to child
- Why list items need a stable unique `key`
- Conditional rendering with `&&` and ternaries
- CSS Grid is two-dimensional and Flexbox is one-dimensional
- Why semantic HTML (`article`, `main`, `header`, `nav`) and `alt` text matter for accessibility
- `loading="lazy"` delays offscreen images
- `NavLink` adds an `active` class, and the `end` prop stops the home link matching every route

---

## Phase 2B: Search and category filters (11 Dec 2026)

**Built**
- `SearchBar`: a controlled input with a visually hidden label for screen readers
- `CategoryFilter`: chips with `aria-pressed`, horizontally scrollable on mobile
- Live filtering on product name and description, case-insensitive and trimmed
- Search and category filters work together
- Result count ("3 of 8 products") and an empty state with a "Clear filters" button

**Key design decisions**
- **State lives in `Storefront`** (lifting state up) because the search box, the chips and the grid all depend on it.
- **`filteredProducts` and `categories` are derived, not stored in state.** They are computed from `sampleProducts`, `searchTerm` and `activeCategory`, which avoids duplicate state going out of sync.
- **`SearchBar` and `CategoryFilter` are presentational components.** They only receive props and call callbacks, which makes them reusable.
- **`filter()` returns a new array** and never mutates the original data.

**What I learned**
- `useState` and why state must be updated through its setter, not assigned directly
- Controlled inputs: React state is the single source of truth for the value
- Derived state: do not store what you can compute
- Why `onClick={() => fn(x)}` is needed instead of `onClick={fn(x)}`, which would run during render
- `new Set()` removes duplicates, so categories come from the products themselves
- `visually-hidden` hides a label from sight but not from screen readers, unlike `display: none`
- Performance ideas for larger catalogues: debouncing the input, `useMemo`, virtualised lists. They are not needed at this size.

---

## Next: Phase 3, Cart and WhatsApp order

- Cart state with Context API and `useReducer` (add, remove, change quantity)
- Cart page with a total
- Build a formatted order message and open it through a `wa.me` link with the seller's number

---

## Commit history highlights

- `chore: initial Vite + React setup`
- `style: add design tokens and global CSS`
- `feat: add routing with placeholder pages`
- `feat: add sample store and product data`
- `feat: add ProductCard component with out-of-stock state`
- `feat: render product grid on storefront page`
- `feat: add responsive navbar with active link`
- `feat: add accessible SearchBar component`
- `feat: add CategoryFilter chips`
- `feat: filter products by search and category with empty state`