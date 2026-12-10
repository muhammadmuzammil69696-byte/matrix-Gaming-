Gaming Matrix
An interactive PC hardware storefront and custom gaming rig configurator built with React, TypeScript, and Vite, featuring PKR pricing, real-time compatibility and PSU headroom checks, saved builds, and direct order logging to Google Sheets via Google Apps Script.
Live Website: https://matrix-gaming-0wck.netlify.app/
Repository: https://github.com/muhammadmuzammil69696-byte/matrix-Gaming-
Features
Hardware Catalog (PKR): Browse GPUs, CPUs, rigs, and components with pricing in Pakistani Rupees (`Rs.`).
Live Rig Builder & Compatibility Previewer: Configure custom PC builds with live socket compatibility checks, wattage/TDP tracking, and PSU safety headroom indicators.
Saved Builds & Order Tracking: Save configurations for later and track placed orders.
Multi-Step Checkout & Google Sheets Backend: Customers enter shipping details, confirm orders, and submit payloads via `fetch()` (`POST`) from `src/components/CheckoutModal.tsx` to a Google Apps Script Web App (`doPost(e)`) that appends rows to the Matrix Gaming Orders Google Sheet.
Tech Stack
Frontend: React, TypeScript, Vite
Version Control: Git & GitHub
Hosting: Netlify
Backend / Database: Google Apps Script Web App + Google Sheets
Project Structure
```text
matrix-Gaming-/
├── src/
│   ├── components/
│   │   ├── RigBuilder/
│   │   ├── AdminPortal.tsx
│   │   ├── CartDrawer.tsx
│   │   ├── CheckoutModal.tsx
│   │   ├── Footer.tsx
│   │   ├── HeroBanner.tsx
│   │   ├── Navbar.tsx
│   │   ├── OrderTrackingModal.tsx
│   │   ├── ProductCatalog.tsx
│   │   ├── ProductDetailModal.tsx
│   │   └── SavedBuildsModal.tsx
│   ├── data/
│   ├── types/
│   ├── utils/
│   ├── App.tsx
│   └── main.tsx
├── index.html
├── package.json
└── vite.config.ts
```
Google Sheets & Apps Script Setup
Create a Google Sheet (e.g., Matrix Gaming Orders) with headers: `Time stamp`, `Full name`, `Phone`, `Email`, `City`, `Delivery_address`, `Total Amount`, `Build specs`
Open Extensions > Apps Script, add a `doPost(e)` handler using `SpreadsheetApp.openById(...)` to parse the JSON payload and call `sheet.appendRow([...])`.
Deploy as a Web app (Execute as: `Me`, Who has access: `Anyone`) and copy the `/exec` URL into the `fetch()` call inside `src/components/CheckoutModal.tsx`.
Local Development
```bash
npm install
npm run dev
```
To create a production build:
```bash
npm run build
```
