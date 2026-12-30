# ShopSphere – Smart Online Shopping Experience

ShopSphere is a complete, responsive mini e-commerce web application built as **InternCircle Full Stack Web Development Project 05**. It provides a professional online shopping interface with dynamic product rendering, search/filter/sort controls, a persistent cart, responsive cart drawer and a demonstration checkout.

## Objectives

- Build a functional mini e-commerce experience using only front-end technologies.
- Use JavaScript arrays and objects for product data and dynamic DOM rendering.
- Implement accurate cart calculations, quantity controls and LocalStorage persistence.
- Demonstrate a safe demo checkout without collecting any payment details.
- Create an accessible, responsive and professional UI/UX suitable for a portfolio.

## Features

- 12 fictional products across Electronics, Accessories, Stationery and Home Essentials.
- Dynamic product cards generated from a JavaScript product array.
- Featured products section and category navigation.
- Search by product name.
- Category, minimum rating and sort filters.
- Low-to-high, high-to-low and highest-rating sorting.
- Product detail dialog.
- Responsive slide-out shopping cart.
- Add to cart, increase/decrease quantity, remove item and clear cart.
- Live cart count and item totals.
- Subtotal, delivery fee and grand total calculations.
- Free delivery when subtotal is ₹500 or more.
- Empty cart illustration/message and continue-shopping action.
- Demo checkout dialog with order summary.
- Demo order confirmation with no real payment.
- LocalStorage cart persistence and corrupted-data recovery.
- Add-to-cart success toast.
- Responsive mobile navigation.
- Smooth scrolling, back-to-top button and footer navigation.
- Image fallback generated dynamically when a remote image fails.

## Technologies

- HTML5
- CSS3
- Vanilla JavaScript ES6+
- JavaScript DOM manipulation
- LocalStorage
- Dialog and responsive layout APIs

No React, Angular, Bootstrap, paid services or backend dependencies are used.

## Folder Structure

```text
ShopSphere/
├── index.html
├── style.css
├── script.js
├── README.md
└── assets/
    └── images/
```

The external product image URLs are used directly. `assets/images/` is reserved for future local assets. If an external image fails, JavaScript replaces it with an attractive generated SVG fallback.

## Run in VS Code

1. Open the `ShopSphere` folder in VS Code.
2. Install the optional **Live Server** extension, or use any static web server.
3. Right-click `index.html` and select **Open with Live Server**.
4. Alternatively, open `index.html` directly in a modern browser. Live Server is recommended for the best local experience.

No build command or package installation is required.

## Cart Calculation

The cart is an object keyed by product ID:

```javascript
cart = { 101: 2, 104: 1 };
```

The `calculateTotals()` function uses `reduce()` to calculate subtotal and item count. Product lookup uses `find()` to retrieve the product object for each ID. Prices are numbers, so calculations are accurate.

Delivery rules:

- Empty cart: ₹0 delivery and ₹0 grand total.
- Subtotal below ₹500: ₹40 delivery.
- Subtotal ₹500 or above: free delivery.

The UI formats every amount with:

```javascript
value.toLocaleString("en-IN", {
  style: "currency",
  currency: "INR"
});
```

## LocalStorage

The cart is stored under:

```text
shopsphere-cart-v1
```

`saveCart()` writes the cart object as JSON. `loadCart()` reads and validates the JSON after refresh. Invalid JSON, non-object values and invalid quantities are safely rejected. Valid product IDs are checked against the current product array and quantities must be positive integers. Corrupted saved data is removed and a clean cart is restored.

## Demo Checkout

Proceed to Checkout opens an HTML `<dialog>` containing all selected products, quantities, item totals, subtotal, delivery and grand total. The checkout clearly states:

> Demo Checkout – No Real Payment Required.

Confirm Demo Order displays a friendly confirmation. It does not collect card details, bank details, passwords or any actual payment information. Confirming resets the demo cart.

## Testing Instructions

Use a modern browser and test the following:

1. Confirm all 12 products appear in All Products.
2. Search for a product name.
3. Filter by each category.
4. Test low-to-high, high-to-low and highest-rating sorting.
5. Test minimum-rating filters.
6. Confirm no-results message and Reset Filters.
7. Open a product detail dialog.
8. Add a product to cart.
9. Add the same product again and confirm quantity increases.
10. Increase and decrease quantities.
11. Confirm decreasing from one removes the item.
12. Remove individual items.
13. Clear the cart.
14. Test subtotal for multiple products.
15. Test ₹40 delivery below ₹500.
16. Test free delivery at ₹500 and above.
17. Confirm grand total equals subtotal plus delivery.
18. Refresh the browser and confirm cart quantities survive.
19. Open checkout and confirm all summary values.
20. Confirm demo order and confirm cart resets.
21. Confirm empty-cart message appears.
22. Resize to mobile/tablet and test mobile navigation/cart drawer.
23. Check browser console for errors.

For reliable LocalStorage testing, use Live Server or localhost rather than opening the file through a restricted browser file mode.

## GitHub Pages Deployment

1. Create a new GitHub repository.
2. Upload the complete `ShopSphere` folder contents to the repository root, or upload the folder contents as a repository named `ShopSphere`.
3. Open the repository on GitHub and go to **Settings → Pages**.
4. Under **Build and deployment**, select **Deploy from a branch**.
5. Select the main branch and `/ (root)` folder.
6. Save and wait for the Pages build to complete.
7. Open the generated GitHub Pages URL.

If the repository is named `ShopSphere` and the files are inside a `ShopSphere` subfolder, either move `index.html`, `style.css`, `script.js` and `README.md` to the repository root, or configure Pages to deploy from the `ShopSphere` folder if supported by your repository setup. The simplest GitHub Pages deployment is to place `index.html` at the repository root.
