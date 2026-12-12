# NutriCart — upgraded supplement store demo

A Flipkart-inspired responsive React + Vite frontend project.

## Run the project
1. Extract the ZIP.
2. Open the `NutriCart_Enhanced_Upgraded` folder (the folder containing `package.json`) in VS Code.
3. Open the terminal in that folder.
4. Run:
   ```bash
   npm install
   npm run dev
   ```
5. Open the local URL printed by Vite (usually http://localhost:5173).

## What's included
- Flipkart-inspired blue-and-white storefront, responsive product cards, search, category/brand filters, sorting, discount labels, hover animations and toast notifications.
- 30 sample products: five brands in each of Whey Protein, Creatine, Fish Oil, Vitamins, Pre Workout and Mass Gainer.
- Customer dashboard: editable profile, order count, cart count, purchase total and order history.
- Admin dashboard: add products, edit products, delete products, upload a product image (max 2 MB) or use an image URL, view orders and update order status.
- Customer shopping cart, quantity controls, demo checkout and order confirmation.
- Product catalogue, cart, profile and orders persist in the browser using LocalStorage.

## Demo limitations
This is a frontend-only educational project. The Admin page has client-side role checks only, not secure server-side authorization. Data is stored in the current browser's LocalStorage, so it is not shared between devices/users and may be cleared by the browser. Uploaded images are stored as browser data and use LocalStorage space. Checkout does not charge money or connect to a payment gateway. For a real multi-user store, connect a backend/database, secure admin authentication, image storage and payment/order APIs.

Product images are remote sample images and require an internet connection. Admin can upload actual product photos from the device.

## Unified login
Use the Login button for both roles. Admin: admin@nutricart.com / Admin@123. Customer: user@nutricart.com / User@123. New customers can register. Logout switches accounts. New orders are associated with the customer email; legacy orders without an owner remain visible to admin only. Authentication is a browser-only simulation with public test credentials and locally stored registration passwords; do not use real passwords. A backend is required for secure authentication and authorization.
