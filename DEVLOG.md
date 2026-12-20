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
| 4C | Product manager: add, edit, delete, stock toggle, photo upload | Done |
| 4D | Live preview of the storefront and the product card | Done |
| 5A | Persistence with localStorage | Done |
| 5B-1 | Firebase project, SDK, environment config | Done |
| 5B-2 | Google sign-in | Done |
| 5B-3 | Publish to Firestore with Security Rules | Done |
| 5B-4 | Public customer store link (`/s/<id>`) | Done |
| 6A | Dark mode | Done |
| 6B | QR code for the store link | Done |
| 6C | Hindi and Marathi | Done |
| 7A | Installable PWA | Done |
| 7B |  Performance | Done |
| 7C | Accessibility | Done |
| 8 | Deployment, README polish, demo video, testing with real sellers | Next |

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
- "Order on WhatsApp" opens a `wa.me` link with a ready formatted order message (store name, customer, items with quantity and price, total, note). I tested it and the message arrived on WhatsApp.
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
- Storefront and CartPage read the store name, tagline, products and WhatsApp number from context instead of the sample file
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
- Client-side image compression: `FileReader` and `canvas` resize every photo to an 800 px JPEG, so a 4 MB photo becomes about 80 KB
- Inline delete confirmation instead of `window.confirm`
- New categories appear as storefront chips automatically, because categories are derived from products

**Key design decisions**
- **One form for add and edit.** The `initialProduct` prop is `null` for add. The parent passes `key={editingId ?? 'new'}` so React resets the form state when switching products.
- **Categories are merged case-insensitively**, so "cakes" and "Cakes" never create two chips.
- **Prices are whole rupees** and validated as integers, which avoids floating point surprises.
- **Photos are stored as data URLs** because there is no backend. Resizing keeps them small.
- **The product image has `alt=""` in the manager list** because the product name is right next to it (decorative image).
- **The update action merges fields**, so the stock toggle only sends `{ id, inStock }`.

**Notes**
- The category suggestion list also showed old values that Chrome had saved from earlier typing. That is the browser's own autofill history, not my data. It only affects my browser, so I left it as it is.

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
- A "Not saved yet" / "Saved" indicator
- A live product card preview next to the product form, with a placeholder when no photo is chosen

**Key design decisions**
- **The preview reads the draft form state, not the saved store.** The seller sees the result before saving, and the real storefront only changes on Save.
- **The theme colour is scoped with a CSS custom property** set on the preview container (`style={{ '--color-primary': themeColor }}`). Custom properties inherit, so only the preview recolours. This is the payoff of the design tokens from Phase 1.
- **The preview reuses `ProductCard` and `CategoryFilter`**, so it can never drift from the real storefront.
- **The preview is `inert`**, so it cannot be clicked, tabbed into or read twice by screen readers.
- **"Unsaved changes" is derived** by comparing the draft with the saved store. It is not stored in state.

**What I learned**
- Draft state versus saved state
- Scoping a CSS custom property to one subtree
- Component reuse instead of duplicating UI
- The `inert` attribute, and why preview-only UI should not be focusable
- Sticky positioning for side-by-side layouts

---

## Phase 5A: Persistence with localStorage (15 Dec 2026)

**Built**
- `storage.js` helpers that never throw (`loadFromStorage`, `saveToStorage`)
- Store, products and cart survive a refresh and a browser restart
- Saved data is validated before use. Corrupted or outdated data falls back to the sample data.
- A warning in the product manager when browser storage is 80% full

**Key design decisions**
- **Lazy initialiser** (`useReducer(reducer, initialState, init)`) so storage is read once, not on every render.
- **Saving happens in `useEffect`**, because reducers must stay pure and `setItem` is a side effect.
- **Store and cart use separate versioned keys** (`dukaanlink:store:v1`, `dukaanlink:cart:v1`). A bad cart cannot break the store, and a future shape change can move to `v2`.
- **Stored data is treated as untrusted** and validated with `isValidStoreState` and `isValidCartState`.
- **Storage usage is derived** (`useMemo` and a percentage) instead of being kept in state. This also avoids calling `setState` inside an effect.
- **Known limitation:** `localStorage` is per browser and per device, so a customer cannot see the seller's data. That is why Phase 5B moves the catalogue to Firebase.

**What I learned**
- `localStorage` basics: strings only, about 5 MB, synchronous, per origin
- `JSON.stringify` and `JSON.parse`, and why every read and write needs `try/catch`
- Lazy initial state for `useReducer`
- Why side effects belong in `useEffect` and not in reducers
- Validating untrusted data, and the fact that `typeof null === 'object'`
- Inspecting and editing storage in DevTools (Application tab)
- Saved data wins over seed data, so clear storage to see changes made in the sample file

---

## Phase 5B-1 and 5B-2: Firebase setup and sign-in (15 Dec 2026)

**Built**
- Firebase project (Spark plan), Google sign-in enabled, Firestore created in `asia-south1`
- `src/lib/firebase.js` reads the config from `VITE_` environment variables, with a local-only fallback
- `AuthProvider` and `useAuth` with `onAuthStateChanged`, a loading state and error handling
- Sign in and sign out in the navbar

**Key design decisions**
- **Draft and published model.** The seller edits a draft locally (`localStorage`) and publishes to Firestore. Customers only see published data, and the existing code stays almost unchanged.
- **Photos stay in Firestore** as resized data URLs instead of Cloud Storage, so no paid plan or card is needed.
- **The app runs without Firebase.** If the environment variables are missing, sign-in is hidden.
- **The config lives in `.env.local`** (ignored by Git) with a committed `.env.example`. The Firebase web `apiKey` is not a secret, since protection comes from Security Rules.
- **The auth listener is cleaned up** (`return unsubscribe`) to avoid a memory leak.
- **`isLoading` hides the buttons** until Firebase has restored the session, so there is no flicker.

**Problems I hit and how I solved them**

1. **The Firebase console demanded 2-step verification** before I could open it.
   *Fix:* turned on 2-step verification on my Google account (the page first asked me to confirm with a passkey) and saved the backup codes.

2. **The new console has no obvious Web `</>` icon.**
   *Fix:* used "+ Add app" and chose Web.

3. **`npm run dev` failed with "Found another Vite dev process".**
   A server was already running in another terminal, and new Vite versions refuse to start a second one for the same project.
   *Fix:* used the server that was already running (Vite restarts it automatically when `.env.local` changes) and did not use `--bypass-lock`.

**What I learned**
- Firebase project setup: Authentication, Firestore, web app config
- Environment variables in Vite (`VITE_` prefix)
- `onAuthStateChanged` as a subscription, and why it needs a cleanup function
- Graceful degradation when configuration is missing

---

## Phase 5B-3: Publish with Firestore Security Rules (16 Dec 2026)

**Built**
- Firestore data model: `stores/{uid}` with a `products` subcollection
- Security Rules: anyone can read a store by id, nobody can list all stores, only the owner can write, and every write is validated (types, lengths, price range, photo size, allowed fields)
- `storePublisher` service using an atomic `writeBatch`, which also deletes products the seller removed
- Publish panel on the setup page: publish, update, unpublish and a copy-link button
- Checked in the Firebase console that the store document and all its products arrived (8 sample products and one product I added myself)

**Key design decisions**
- **Products live in a subcollection** because a Firestore document is limited to 1 MiB and photos are stored as data URLs.
- **The document id is the seller's uid**, which makes the ownership rule one line.
- **`list` is denied** so nobody can scrape every store.
- **Rules validate on the server side**, because client validation can be bypassed.
- **Draft and published are separate.** Customers only see what the seller published.
- **Publishing is capped at 30 products** to stay under the batch size limit.
- **The seller is told that the WhatsApp number becomes public** when published.

**Problems I hit and how I solved them**

1. **`git add` failed with "pathspec did not match any files"** (for `usePublishedStore.js` and `firestore.rules`).
   I ran the commit commands before I had created those files. The rules were already published in the Firebase console, but the `firestore.rules` file did not exist in my project.
   *Fix:* create the file first (copy the rules from the console), save it, and only then commit. Rule: create the file, save, test, then commit, and run `git status` before committing.

**What I learned**
- Security Rules: `request.auth`, `request.resource.data`, `hasOnly`, and why server-side validation matters
- Batched writes are atomic, and deleting a parent document does not delete its subcollection
- Race-condition cleanup in `useEffect` with a `cancelled` flag
- The rules of hooks (no hooks after an early return)
- Why a public database needs rules that match how the app is used

---


## Phase 5B-4: Public customer store link (16 Dec 2026)

**Built**
- `/s/:storeId` customer storefront and cart, loaded from Firestore
- `StorefrontView` and `CartView` as presentational components used by both the seller and public pages
- `SellerLayout` and `PublicLayout` with nested routes, `<Outlet />` and `useOutletContext`
- `usePublishedStore` hook with loading, not-found, error and ready states
- A separate cart for each store (`dukaanlink:cart:<storeId>`), and a 404 page

**Key design decisions**
- **Presentational components take data through props**, so the same UI serves the draft (local) and the published (Firestore) data.
- **The public theme colour is a scoped CSS variable** on the public wrapper, so it never touches the seller's own theme. The colour is validated with a regex before use because it comes from the network.
- **`key={storeId}`** remounts the shell when the store changes, so no state leaks between stores.
- **Each store has its own cart storage key**, so items from two stores never mix.
- **Orders use the published store's number**, not the seller's local draft.

**What I learned**
- Layout routes, nested routes, `useParams` and `<Outlet context>`
- Designing UI states: loading, not found, error and ready
- Nested providers and how an inner provider shadows an outer one
- Testing as a customer with an incognito window

---

## Phase 6A: Dark mode (17 Dec 2026)

**Built**
- Dark theme with a toggle in the seller and customer headers
- The theme follows the system setting until the user chooses, then remembers the choice
- No flash of the wrong theme on load

**Key design decisions**
- **Colours already lived in CSS variables**, so dark mode is one `:root[data-theme='dark']` block and no component CSS was rewritten.
- **A small inline script in `index.html`** sets `data-theme` before React loads, which prevents a flash of the light theme.
- **The choice is saved only when the user toggles**, so people who never choose keep following their system setting.
- **A seller's dark brand colour is unreadable as text on a dark background**, so a separate `--color-primary-text` token uses `color-mix()` to lighten it. Buttons keep the original colour.
- **`--color-primary-text` is declared again on the public site and the preview**, because a custom property that uses `var()` is resolved on the element where it is declared, not where it is used.
- **All dark overrides live in one `dark.css`**, loaded after the other styles.
- **The toggle is a button with a changing `aria-label`**, and the emoji is hidden from screen readers.

**Problems I hit and how I solved them**
- (tumhala ala te lihaa)

**What I learned**
- `data-theme`, `prefers-color-scheme` and `color-scheme`
- Why theme flashes happen and how an inline script prevents them
- Custom property inheritance and where `var()` is resolved
- `color-mix()` for deriving accessible colours

---

## Phase 6B: QR code for the store link (17 Dec 2026)

**Built**
- A QR code under the store link after publishing, with a "Download QR image" button
- A configurable public base URL (`VITE_PUBLIC_BASE_URL`)

**Key design decisions**
- **The QR is drawn on a canvas and exported with `toDataURL`**, so no server is needed.
- **The QR stays black on white in dark mode** and has a quiet-zone margin, because scanners need that contrast.
- **The base URL comes from an environment variable**, because a QR that encodes `localhost` is useless on a phone. After deployment it will hold the real domain.
- **Error correction level M** so a slightly damaged print still scans.

**Problems I hit and how I solved them**
- (tumhala ala te lihaa, jase hotspot test)

**What I learned**
- How QR codes encode a URL, quiet zones and error correction
- Canvas export with `toDataURL` and a download link
- `useRef` to reach a DOM element
- Why environment-based configuration matters for development versus production

---

## Phase 6C: Hindi and Marathi (17 Dec 2026)

**Built**
- A language switcher (English, हिन्दी, मराठी) in the seller and customer headers
- Translated customer UI: header, store page, search, filters, product cards, cart and errors
- The WhatsApp order message is written in the selected language
- The choice is saved, the browser language is used the first time, and `<html lang>` follows it

**Key design decisions**
- **A small custom i18n layer** (dictionaries, a pure `translate()` function, a context and a `useLanguage` hook) instead of a library, so I understand every line. A bigger app would use `react-i18next` or FormatJS for plurals, ICU messages and lazy-loaded languages.
- **Keys, not strings.** Components call `t('cart.total')`, and English is the fallback when a key is missing in another language.
- **Interpolation instead of string concatenation** (`'{total} पैकी {shown}'`), because word order differs between languages.
- **Plurals are avoided by wording** ("Items in cart: {count}").
- **Translated text is never stored in state.** The cart error is a boolean, so the message changes language immediately.
- **The 'All' filter keeps an internal value** and only its label is translated.
- **`buildWhatsAppMessage` receives its labels as an argument**, so it stays a pure function that does not depend on the language.
- **Seller-written content** (store name, product names, categories) is not translated. UI text and user content are separate things.
- **A development-only check** warns in the console when Hindi or Marathi miss a key.
- **`<html lang>` is updated** so screen readers and browsers use the right language, and Devanagari text gets a taller line height.
- **Numbers keep Latin digits** for clarity.
- **Scope:** customer pages and headers are translated. The seller pages (setup, products, forms) are still English.

**Problems I hit and how I solved them**
- (tumhala ala te lihaa)

**What I learned**
- i18n basics: keys, interpolation, fallback and the `lang` attribute
- Why strings must not be concatenated, and why translated text must not live in state
- Keeping UI text separate from user content
- Passing labels into a pure function so it stays testable
- A dev-time completeness check for translations

**Known limitation**
- Seller pages are not translated yet. The same dictionary system can be extended to them.

---

## Phase 7A: Installable PWA (18 Dec 2026)

**Built**
- Web app manifest, generated icons (including a maskable icon) and a Workbox service worker through `vite-plugin-pwa`
- The app can be installed from the browser and opens in its own window
- The app shell works offline
- A "new version available, reload" prompt, and an "Install app" button in the seller navbar

**Key design decisions**
- **`registerType: 'prompt'`** so a seller who is filling a form is never reloaded by a silent update.
- **Firestore requests are not cached by the service worker.** Firestore has its own connection and offline layer, and caching live data would show stale stores.
- **Product images use a `CacheFirst` runtime cache** (60 files, 30 days). The app shell is precached at build time.
- **`navigateFallback` to `index.html`** so deep links such as `/s/<id>` work offline for the app shell.
- **The install button is only in the seller navbar.** There is one static manifest with `start_url: '/'`, so installing from a customer page would open the seller app.
- **The offline behaviour was tested on a production build**, because service workers do not run in the dev server.

**Problems I hit and how I solved them**
1. **`logo.svg` was an empty file (0 bytes)** and VS Code showed "An error occurred while loading the image". The file had been created but the SVG code was never saved into it. *Fix:* pasted the SVG and checked that the file size was no longer 0 B.
2. **npm printed `install-scripts` warnings** for `@firebase/util` and `protobufjs`. Newer npm does not run install scripts automatically. They are not needed by the app, so I did not approve them.
3. **A second `npm run preview` / dev server was refused** ("another Vite process"). *Fix:* only one Vite server per project at a time.

**What I learned**
- Web app manifest, service workers, precache and runtime caching, and cache strategies
- The install flow (`beforeinstallprompt`) and maskable icons
- How to inspect a PWA in DevTools (Application tab: Manifest, Service workers, Cache storage)
- Why offline tests must run on a production build

---

## Phase 7B: Performance (18 Dec 2026)

**Built**
- Seller pages (`SellerSetup`, `ProductManager`) are loaded lazily with `React.lazy` and `Suspense`, so customers do not download them

**Measured**

| Metric | Before | After |
|---|---|---|
| Main JavaScript | 904.41 kB | 869.10 kB |
| Main JavaScript (gzip) | 276.98 kB | 266.01 kB |
| Lazy chunks | none | `SellerSetup` 26.82 kB, `ProductManager` 9.31 kB |

Lighthouse (mobile, production build, incognito):

| Page | Performance | Accessibility | Best Practices | SEO |
|---|---|---|---|---|
| `/` | ___ | ___ | ___ | ___ |
| `/s/<id>` | ___ | ___ | ___ | ___ |

**Key design decisions**
- **One `Suspense` boundary in `SellerLayout`** covers every lazy seller page.
- **The layouts and the public pages stay eager** because customers need them immediately.
- **I measured before and after** instead of guessing. The saving is about 4%, because most of the bundle is Firebase, which customers also need.

**What I learned**
- Code splitting with `React.lazy`, dynamic `import()` and `Suspense`
- Reading Vite's build output (raw and gzip sizes)
- Running Lighthouse correctly: production build, incognito, mobile, several runs
- Core Web Vitals (LCP, CLS, INP)

**Next improvement**
- Keep Firebase Auth out of the customer bundle (separate the auth code from the Firestore code and load it only on seller routes).

---

## Phase 7C: Accessibility (19 Dec 2026)

**Built**
- A "Skip to main content" link that appears on the first Tab press
- A page title for every page (store name and page name), translated into the selected language
- Respect for the "reduce motion" system setting
- Larger tap targets for text buttons
- `robots.txt` (seller pages are not indexed)

**Measured**
- Lighthouse (mobile, local production preview): Accessibility 100 and Best Practices 100 on both the seller page and the customer page, SEO 92. Performance was 61 (seller) and 49 (customer) on the uncompressed local preview server, so I will measure again on the deployed site.

**Key design decisions**
- **Automatic tools catch only part of the problems**, so I also tested with the keyboard only, at 200% zoom, with axe DevTools, and with different theme colours in dark mode.
- **The skip link moves focus to `<main tabIndex={-1}>`** with JavaScript and does not change the URL, so it does not fight the router.
- **Page titles come from hooks in the layouts**, and the customer layout waits for the store data before using the store name.
- **Hooks are called before any early return** in the public layout, as the rules of hooks require.

**Problems I hit and how I solved them**
- - **axe DevTools found one serious issue** on the setup page: the QR code had `role="img"` on a wrapper while the canvas inside had no name. Lighthouse missed it because the QR only appears after publishing. *Fix:* moved `role="img"` and `aria-label` onto the canvas itself, and re-scanned to 0 issues.

**What I learned**
- What automatic accessibility audits miss, and how to test with a keyboard and a screen reader
- Skip links, focus management and `tabIndex={-1}`
- `prefers-reduced-motion`, target size (WCAG 2.2) and `document.title`
- Why Lighthouse numbers from a local preview server are not the final truth

---

## After that

- **Phase 8:** deployment, README with screenshots, demo video, testing with real sellers

---

## Commit history highlights

- `chore: initial Vite + React setup`
- `feat: add routing with placeholder pages`
- `feat: add ProductCard component with out-of-stock state`
- `fix: constrain product image to 4:3 box so tall photos do not stretch cards`
- `feat: filter products by search and category with empty state`
- `feat: add cart reducer, CartProvider and useCart hook`
- `feat: add cart page with order summary and WhatsApp checkout`
- `feat: add StoreProvider with store and product state and theme colour effect`
- `feat: add seller store setup form with validation and theme colour picker`
- `feat: add product manager with add, edit, delete and stock toggle`
- `feat: show live storefront preview and unsaved indicator on setup page`
- `feat: persist store and products in localStorage with lazy init and usage tracking`
- `feat: add Firebase SDK, env-based config and local-only fallback`
- `feat: add AuthProvider with Google sign-in and session restore`
- `feat: add Firestore security rules (public read, owner-only validated writes)`
- `feat: add store publisher service using atomic batch writes`
- `feat: add publish panel with share link, update and unpublish`