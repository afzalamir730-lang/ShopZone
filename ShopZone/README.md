# ShopZone – React E-commerce Frontend

A responsive, multi-page e-commerce frontend built with React, Vite, React Router and plain CSS.

## Run in VS Code

1. Install **Node.js (LTS)** if it is not already installed.
2. Extract the `ShopZone.zip` file.
3. Open the extracted `ShopZone` folder in VS Code.
4. Open **Terminal → New Terminal**.
5. Run:

   ```bash
   npm install
   npm run dev
   ```

6. Open the local URL printed by Vite (usually `http://localhost:5173`).

## Included pages and sections

- Home: hero banner, benefits, categories, featured products, newsletter
- Products: search, category filtering, result count, no-results state, price/rating/discount sorting
- Product details: description, stock, sale badge, sample review form, related products
- Categories: category cards and product counts
- Cart: add/remove items, quantity controls, subtotal and total
- Wishlist: save/remove products
- Login and signup: browser-only demo authentication
- Checkout: delivery form and simulated cash-on-delivery option
- Order success: confirmation receipt
- Account: profile, order history and logout
- About and Contact pages
- Responsive mobile navigation
- Light/dark theme
- Footer and social links

## React and JavaScript concepts demonstrated

- Reusable components and props
- `useState`, `useEffect`, `useMemo`, `useContext`, `useReducer`
- React Context for shared cart, wishlist, theme, user and order state
- React Router and URL search parameters
- `map`, `filter`, `reduce`, `find`, `some`
- Event handling, controlled forms and conditional rendering
- Lifting and sharing state across components
- `localStorage` persistence

## Important frontend-only note

This is a learning/demo project. Product data is stored in `src/data/products.js`. Cart, wishlist, theme, demo user and demo orders are saved in the current browser's local storage. There is no backend, database, real user authentication, inventory service, email service or payment gateway. Checkout creates a local demo order only.

## Main structure

```text
ShopZone/
├── index.html
├── package.json
├── README.md
└── src/
    ├── App.jsx
    ├── main.jsx
    ├── components/
    │   ├── Navbar.jsx
    │   ├── Footer.jsx
    │   ├── ProductCard.jsx
    │   ├── CategoryCard.jsx
    │   └── SearchBar.jsx
    ├── context/
    │   └── ShopContext.jsx
    ├── data/
    │   └── products.js
    ├── pages/
    │   ├── Home.jsx
    │   ├── Products.jsx
    │   ├── ProductDetails.jsx
    │   ├── Categories.jsx
    │   ├── Cart.jsx
    │   ├── Wishlist.jsx
    │   ├── Auth.jsx
    │   ├── Checkout.jsx
    │   ├── OrderSuccess.jsx
    │   └── InfoPages.jsx
    └── styles/
        └── index.css
```
