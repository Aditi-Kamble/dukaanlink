# Development Log

A running record of how DukaanLink is being built: what I built, which problems I hit, how I solved them, and what I learned.

## Progress

| Phase | What | Status |
|---|---|---|
| 0 | Planning: problem, users, MVP, data model | Done |
| 1 | Setup: Vite + React, folders, routing, CSS tokens, sample data, GitHub | Done |
| 2A | Storefront UI: ProductCard, ProductGrid, Navbar | Done |
| 2B | Search and category filters | Done |
| 3A | Cart state: Context API, useReducer, Add to cart, navbar badge | Done |
| 3B | Cart page, quantity controls, WhatsApp order | Done |
| 4A | Store state: StoreContext for store and products | Done |
| 4B | Seller store setup form with theme colour | Done |
| 4C | Product manager (add, edit, delete) | Done |
| 4D | Live preview | Done |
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
- **`filteredProducts` and `categories` are derived, not stored in state.** They are computed from the products, `searchTerm` and `activeCategory`, which avoids duplicate state going out of sync.
- **`SearchBar` and `CategoryFilter` are presentational components.** They only receive props and call callbacks, which makes them reusable.
- **`filter()` returns a new array** and never mutates the original data.

**Problems I hit and how I solved them**

1. **`git log` seemed stuck with `(END)` at the bottom.**
   Git showed the output in a pager.
   *Fix:* press `q` to leave the pager. Use `git log --oneline -5` for short output.

**What I learned**
- `useState` and why state must be updated through its setter, not assigned directly
- Controlled inputs: React state is the single source of truth for the value
- Derived state: do not store what you can compute
- Why `onClick={() => fn(x)}` is needed instead of `onClick={fn(x)}`, which would run during render
- `new Set()` removes duplicates, so categories come from the products themselves
- `visually-hidden` hides a label from sight but not from screen readers, unlike `display: none`
- Performance ideas for larger catalogues: debouncing the input, `useMemo`, virtualised lists. They are not needed at this size.

---

## Phase 3A: Cart state (12 Dec 2026)

**Built**
- `cartReducer` with five actions: add item, increase quantity, decrease quantity, remove item, clear cart
- `CartContext`, `CartProvider` and a `useCart` custom hook
- Working "Add to cart" button on every product card
- Cart item count badge in the navbar, hidden when the cart is empty

**Key design decisions**
- **Context API instead of props drilling.** The cart is needed by the navbar, the product cards and the cart page, which sit in different parts of the tree.
- **`useReducer` instead of `useState`.** The cart has five different state transitions, and a reducer keeps all of that logic in one pure function that is easy to test.
- **Immutable updates.** The reducer uses `map`, `filter` and the spread operator and never mutates state, so React can detect the change.
- **Each cart item stores a snapshot** (id, name, price, image, quantity), so the cart page does not need to look products up again. In a real app the server would re-verify prices at checkout.
- **`totalItems` and `totalPrice` are derived with `reduce()`**, not stored in state.
- **Context, provider and hook are in three small files** so each file exports only one kind of thing, which keeps Fast Refresh and the linter happy.
- **`useCart` throws a clear error** when it is used outside a `CartProvider`.

**What I learned**
- Props drilling and how Context solves it, and its downside: every consumer re-renders when the value changes
- When to choose `useReducer` over `useState`
- Why reducers must be pure functions, and why `push()` on state is a bug
- How the spread operator copies arrays and objects
- How to build a custom hook that wraps `useContext`
- How `reduce()` turns an array into a single value

---

## Phase 3B: Cart page and WhatsApp order (12 Dec 2026)

**Built**
- `CartItem` component with quantity controls and a remove button
- `CartPage` with an order summary, total, customer name, optional note, and an empty-cart state
- Name validation with an accessible error message
- `buildWhatsAppMessage` and `buildWhatsAppUrl` utilities
- "Order on WhatsApp" opens a `wa.me` link with a ready formatted order message (store name, customer, items with quantity and price, total, note)
- Responsive layout: items above and summary below on mobile, side by side with a sticky summary on desktop

**Key design decisions**
- **No backend needed.** A `wa.me` deep link opens WhatsApp with the order message already written, so the seller pays nothing and setup takes minutes.
- **The message builder is a pure function in `utils/`**, separate from the UI, so it is easy to test and reuse.
- **`encodeURIComponent` encodes the message**, so spaces, new lines, `&` and the rupee sign cannot break the URL.
- **The phone number is cleaned with a regex** (`replace(/\D/g, '')`) so only digits remain.
- **Customer name and note are local state in `CartPage`**, not in Context, because only that page needs them.
- **Early return for the empty cart** keeps the main JSX simple.
- **`window.open` uses `noopener,noreferrer`** so the new tab cannot access my page.
- **Dark green WhatsApp button (`#167a4a`)** instead of the brand green, because white text on the brand green has too little contrast.
- **Quantity buttons have `aria-label`s and the quantity is an `aria-live` region**, so screen reader users hear changes.

**Problems I hit and how I solved them**

1. **Risk of publishing my real phone number.**
   To test the WhatsApp flow I needed a real number in the store data, but the repository is public.
   *Fix:* test locally with a real number, change it back to a fake one afterwards, and run `git diff src/data/sampleProducts.js` before every commit. In Phase 4 the seller enters the number in a setup form, so no number lives in the code.

**What I learned**
- How a WhatsApp deep link (`wa.me`) works and the required phone format (country code, digits only)
- Why URLs need encoding and what `encodeURIComponent` does
- A first regex: `\D` matches any non-digit
- The early return pattern for empty states
- Passing context actions down to a presentational child through props
- Why local state belongs next to the component that needs it
- Basics of colour contrast and accessible form errors (`role="alert"`)
- Never commit personal data or secrets to a public repository

---

## Phase 4A and 4B: Store state and seller setup (13 Dec 2026)

**Built**
- `StoreContext` (store and products in shared state) with `storeReducer`, `StoreProvider` and a `useStore` hook
- Storefront and CartPage now read the store name, tagline, products and WhatsApp number from context instead of the sample file
- Seller setup form: store name, tagline, category, WhatsApp number and theme colour, with validation
- Theme colour changes `--color-primary`, so the whole site recolours
- The reducer already includes add, update and delete product actions, ready for the product manager

**Key design decisions**
- **Separate `StoreContext` and `CartContext`**, so a cart change does not re-render components that only read the store.
- **The sample file is now only seed data.** The single source of truth is the store state.
- **The setup form keeps a draft in local state** and writes to context only on Save, so the storefront never shows half-typed data.
- **Theme presets are all dark enough for white text.** A free colour picker could produce unreadable buttons.
- **Phone is validated with a regex** (`^[6-9]\d{9}$`) and stored with the `91` prefix.
- **Shared form styles moved to `global.css`.** Vite CSS imports are global, not scoped, so shared rules belong in one place.

**Problems I hit and how I solved them**

1. **A stray `qq` typed into `cartReducer.js`.**
   The VS Code Problems panel flagged it before I committed.
   *Fix:* removed it and checked that Problems showed 0 and `npm run lint` passed. Habit: check the Problems panel and run lint before every commit.

2. **Shared form styles were duplicated** in `CartPage.css` and `global.css` after the refactor.
   *Fix:* kept them only in `global.css` and left page-specific layout in `CartPage.css`.

**What I learned**
- Single source of truth and refactoring without changing behaviour
- Controlled forms with one state object and computed keys (`[name]: value`)
- `useEffect` and its dependency array for a DOM side effect
- `fieldset` and `legend` for accessible radio groups, and why radios are hidden with opacity, not `display: none`
- Validation with a regex and `aria-invalid` / `aria-describedby`
- Plain CSS in Vite is global, so BEM naming or CSS Modules prevent collisions
- Run lint and check the Problems panel before each commit

---

## Phase 4C: Product manager (14 Dec 2026)

**Built**
- Product manager page: list of products, add, edit, delete, and a one-click in-stock toggle
- `ProductForm` shared by add and edit, with validation, category suggestions (`datalist`) and photo upload
- Client-side image compression: `FileReader` and `canvas` resize every photo to 800 px JPEG, so a 4 MB photo becomes about 80 KB
- Inline delete confirmation instead of `window.confirm`
- New categories appear as storefront chips automatically, because categories are derived from products

**Key design decisions**
- **One form for add and edit.** The `initialProduct` prop is `null` for add. The parent passes `key={editingId ?? 'new'}` so React resets the form state when switching products.
- **Categories are case-insensitively merged** so "cakes" and "Cakes" never create two chips.
- **Prices are whole rupees** and validated as integers, which avoids floating point surprises.
- **Photos are stored as data URLs** because there is no backend yet. Resizing keeps them small. In production they would go to cloud storage and the state would hold a URL.
- **Image `alt=""` in the manager list** because the product name is right next to it (decorative image).
- **The update action merges fields**, so the stock toggle only sends `{ id, inStock }`.

**Problems I hit and how I solved them**
- (tumhala ala te lihaa)

**Known limitation**
- If a product is deleted while it is already in a customer's cart, the cart still holds its snapshot. A real app would reconcile the cart with the catalogue.

**What I learned**
- CRUD with a reducer: spread for create, `map` for update, `filter` for delete
- Reusing one form for two modes, and resetting component state with `key`
- Optional chaining (`?.`) and nullish coalescing (`??`), and how `??` differs from `||`
- Lazy initial state in `useState`
- Promises and `async/await` with `try/catch/finally`
- `FileReader`, `canvas` and data URLs for client-side image processing
- Accessible forms: `aria-describedby`, `role="alert"`, decorative images with empty `alt`

---

## Phase 4D: Live preview (14 Dec 2026)

**Built**
- `StorePreview`: a phone-frame preview of the storefront on the setup page that updates as the seller types
- "Not saved yet" / "Saved" indicator
- Live product card preview next to the product form, with a placeholder when no photo is chosen

**Key design decisions**
- **Preview reads the draft form state, not the saved store.** The seller sees the result before saving, and the real storefront only changes on Save.
- **Theme colour is scoped with a CSS custom property** set on the preview container (`style={{ '--color-primary': themeColor }}`). Custom properties inherit, so only the preview recolours. This is the payoff of the design tokens from Phase 1.
- **The preview reuses `ProductCard` and `CategoryFilter`**, so it can never drift from the real storefront.
- **The preview is `inert`**, so it cannot be clicked, tabbed into or read twice by screen readers.
- **"Unsaved changes" is derived** by comparing the draft with the saved store. It is not stored in state.
- **The product preview is derived from the form** and falls back to placeholders (name, price, SVG photo) when fields are empty.

**Problems I hit and how I solved them**
- (tumhala ala te lihaa)

**What I learned**
- Draft state versus saved state
- Scoping a CSS custom property to one subtree
- Component reuse instead of duplicating UI
- The `inert` attribute and why preview-only UI should not be focusable
- Sticky positioning for side-by-side layouts
- Derived values (unsaved flag, preview product) instead of extra state

---

## Phase 5A: Persistence with localStorage (14 Dec 2026)

**Built**
- `storage.js` helpers that never throw (`loadFromStorage`, `saveToStorage`)
- Store, products and cart now survive refresh and browser restart
- Saved data is validated before use; corrupted or outdated data falls back to the sample data
- A warning in the product manager when browser storage is 80% full

**Key design decisions**
- **Lazy initialiser** (`useReducer(reducer, initialState, init)`) so storage is read once, not on every render.
- **Saving happens in `useEffect`**, because reducers must stay pure and `setItem` is a side effect.
- **Store and cart use separate versioned keys** (`dukaanlink:store:v1`, `dukaanlink:cart:v1`). A bad cart cannot break the store, and a future shape change can move to `v2`.
- **Stored data is treated as untrusted** and validated with `isValidStoreState` and `isValidCartState`.
- **Storage usage is derived** (`useMemo` and a percentage) instead of being kept in state. This also avoids calling `setState` inside an effect.
- **Known limitation:** `localStorage` is per browser and per device. A customer opening the shared link cannot see the seller's data. Phase 5B moves the catalogue to Firebase.

**Problems I hit and how I solved them**
- (tumhala ala te lihaa)

**What I learned**
- `localStorage` basics: strings only, about 5 MB, synchronous, per origin
- `JSON.stringify` and `JSON.parse`, and why every read and write needs `try/catch`
- Lazy initial state for `useReducer`
- Why side effects belong in `useEffect` and not in reducers
- Validating untrusted data, and `typeof null === 'object'`
- Inspecting and editing storage in DevTools (Application tab)
- Saved data wins over seed data, so clear storage to see changes in the sample file

---

## Commit history highlights

- `chore: initial Vite + React setup`
- `style: add design tokens and global CSS`
- `feat: add routing with placeholder pages`
- `feat: add sample store and product data`
- `feat: add ProductCard component with out-of-stock state`
- `feat: render product grid on storefront page`
- `feat: add responsive navbar with active link`
- `fix: constrain product image to 4:3 box so tall photos do not stretch cards`
- `feat: add accessible SearchBar component`
- `feat: add CategoryFilter chips`
- `feat: filter products by search and category with empty state`
- `feat: add cart reducer, CartProvider and useCart hook`
- `feat: wire Add to cart and show cart count badge in navbar`
- `feat: add WhatsApp order message and wa.me URL builders`
- `feat: add CartItem component with quantity controls`
- `feat: add cart page with order summary and WhatsApp checkout`
- `feat: add StoreProvider with store and product state and theme colour effect`
- `refactor: read store and products from StoreContext`
- `refactor: move shared form and page title styles to global.css`
- `feat: add seller store setup form with validation and theme colour picker`