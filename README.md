# ecommerce-studio — Store Management Studio

React + JavaScript + Vite frontend for the supplied Spring Boot **Store Admin API** documentation. The project/package name is `ecommerce-studio`. The displayed brand is separately editable through `VITE_APP_NAME` in `.env`.

## 1. Requirements

- Node.js 18.18+ (Node 20 LTS recommended)
- npm
- Running Spring Boot backend
- A valid account with `ROLE_STORE_ADMIN`

## 2. Configure the backend

The project is preconfigured to use the deployed Render backend:

```env
VITE_API_BASE_URL=https://ecommerce-platform-backend-ka5m.onrender.com
VITE_STORE_KEY=
VITE_APP_NAME=ecommerce-studio
```

For local development, `.env` can override this value. Do not add `/api` at the end; endpoint paths already include `/api`. The committed `.env.production` is loaded by Vite for production builds. If you configure environment variables in Vercel, Netlify, or another host, set `VITE_API_BASE_URL` to the same backend origin and trigger a fresh deployment because Vite embeds environment values during build.

## Public website and administrator access

- `/` is the public Ecommerce Studio landing page and can be browsed without signing in.
- `/admin/login` (also `/login`) is the existing Store Administrator login.
- After successful Store Administrator authentication, the user is redirected to `/admin/dashboard`.
- There is intentionally no public registration page or registration flow in this demo. Store Administrator accounts must be provisioned through the authorized backend process.

## 3. Run locally (Windows PowerShell)

The project replaces Rollup's native Node binary with the official WebAssembly distribution. This avoids loading `rollup.win32-x64-msvc.node`, which can be blocked by Windows Application Control policies.

From the project folder, run:

```powershell
# Remove any old install/lockfile that may still reference the native Rollup package
Remove-Item -Recurse -Force node_modules -ErrorAction SilentlyContinue
Remove-Item -Force package-lock.json -ErrorAction SilentlyContinue

npm install
npm run dev
```

Open the Vite URL shown in the terminal. Store admin sign-in is at `/admin/login`.

Open the Vite URL shown in the terminal. Store admin sign-in is at `/admin/login`.

## 4. Production build

```bash
npm run build
npm run preview
```

Deploy the generated `dist/` directory to your static hosting provider. Configure SPA fallback so unknown routes serve `index.html`.

## 5. Implemented backend integrations

All of the following use the exact paths and methods from the supplied Store Admin API document:

- `POST /api/store-admin/auth/login`
- `GET /api/store-admin/auth/me`
- `GET /api/store-admin/current`
- `PATCH /api/store-admin/current`
- Category list/get/create/update/delete under `/api/store-admin/categories`
- Product list/get/create/update/delete under `/api/store-admin/products`
- Inventory get/create/adjust under `/api/store-admin/products/{productId}/inventory`
- Order list/summary/details/status update/COD collection under `/api/store-admin/orders`
- Review list/details/moderation/delete under `/api/store-admin/reviews`

The axios client adds `Authorization: Bearer <token>` to authenticated requests. The token is held in `sessionStorage` for the current browser tab and cleared on a protected-request 401. The login flow validates `role === "STORE_ADMIN"` and then attempts `GET /api/store-admin/auth/me`.

## 6. Important API-contract notes

- The frontend is configured to use `https://ecommerce-platform-backend-ka5m.onrender.com` by default. Override it with `VITE_API_BASE_URL` only when using a different backend.
- The supplied product DTO requires `imageUrls`. The UI accepts URL strings only. There is no file upload or multipart request because no media-upload endpoint was supplied.
- `OrderStatus`, `PaymentMethod`, `PaymentStatus`, and `ReviewStatus` enum definitions were not included. The order/review interfaces accept exact enum strings rather than guessing dropdown values.
- Spring `Page` response shape can vary. The list mapper supports a direct array or the common `{ content, totalPages, ... }` shape.
- Store-admin profile update endpoint `/api/store-admin/auth/update` is documented as an empty/unimplemented controller method and is intentionally not used.
- The supplied docs do not include a dedicated payment/refund, customer CRUD, shipment, sales analytics, coupon, cart recovery, or media upload API. Those screens are clearly marked as awaiting integration / coming soon; they do not fabricate successful backend operations.
- Dashboard order-summary data is live. The trend chart is explicitly labelled a preview because no daily sales analytics endpoint was supplied.
- The app does not ship mock product/order/review data. Tables render actual API responses or honest empty/error states.

## 7. Dashboard feature status

The dashboard separates connected modules from the roadmap. Connected now: products, categories, inventory, orders (including the documented order summary, status update and COD collection), reviews, store settings and API management.

Planned / awaiting backend contracts: customer management, payment transactions and refunds, shipping and returns, advanced sales analytics, coupons and marketing automation, loyalty, AI assistant and workflow automation. These roadmap cards are informational and do not send fake API requests.

## 8. Main routes

- `/admin/login`
- `/admin/dashboard`
- `/admin/products`
- `/admin/categories`
- `/admin/inventory`
- `/admin/orders`
- `/admin/reviews`
- `/admin/settings`
- `/admin/api`
- `/admin/customers` (frontend-ready, API pending)
- `/admin/payments` (frontend-ready, API pending)
- `/admin/analytics` (coming soon)
- `/admin/marketing` (coming soon)

## 9. Security and deployment

Frontend route protection is a usability measure only. Spring Security must continue to enforce `ROLE_STORE_ADMIN` and tenant/store isolation on every protected backend endpoint. Do not embed backend credentials or secrets in Vite environment variables. `VITE_*` values are public in the browser bundle.

For production, consider a backend-managed secure HttpOnly cookie architecture or a short-lived in-memory access token design. This starter uses tab-scoped `sessionStorage` to match the documented Bearer-token contract without persisting the token across browser restarts.


## 10. Project naming

The npm package name is `ecommerce-studio`. To rename the project package later, edit the `name` field in `package.json` and rename the project folder. To rename the displayed product brand, set `VITE_APP_NAME` in `.env`; the default is `ecommerce-studio`.

## 11. Windows Application Control note

The Rollup override uses `@rollup/wasm-node` instead of Rollup's platform-specific `.node` native addon. This addresses the specific Rollup DLL-loading error. If your organization's Application Control policy blocks other executables or packages, only your IT administrator can approve those items or change that policy; do not disable security controls.
