# Medicart - Online Pharmacy Frontend

A complete frontend application for an online pharmacy built with HTML, CSS, and JavaScript, similar to Apollo Pharmacy.

## Features

- **Product Catalog**: Browse medicines, vitamins, personal care, and baby care products
- **Search & Filter**: Search products and filter by categories
- **Shopping Cart**: Add/remove items, update quantities, view cart total
- **User Authentication**: Login and registration modals
- **Responsive Design**: Works on desktop, tablet, and mobile devices
- **Interactive UI**: Smooth animations and user-friendly interface
- **Admin Dashboard**: Manage products, users, and orders

## Project Structure

```
medicart-frontend/
├── css/
│   ├── style.css              # Main styling
│   ├── login.css              # Login modal styles
│   └── medicine-schedule.css  # Schedule page styles
├── js/
│   ├── app.js                 # Main JavaScript functionality
│   └── medicine-schedule.js   # Schedule management
├── server/
│   ├── server.js              # Backend server
│   ├── database.js            # Database operations
│   └── medicart.db            # SQLite database
├── index.html                 # Homepage
├── products.html              # Products catalog
├── cart.html                  # Shopping cart
├── admin.html                 # Admin dashboard
├── medicine-schedule.html     # Medicine schedule
└── README.md
```

## Pages

1. **Homepage (index.html)**
   - Hero section with call-to-action
   - Category cards for easy navigation
   - Featured products grid
   - Footer with contact information

2. **Products Page (products.html)**
   - Complete product catalog
   - Category filtering buttons
   - Search functionality
   - Add to cart functionality

3. **Cart Page (cart.html)**
   - Detailed cart view
   - Quantity management
   - Order summary with delivery charges
   - Checkout functionality

4. **Admin Dashboard (admin.html)**
   - User management
   - Product management
   - Order tracking
   - Analytics

## How to Run

### Frontend Only
1. Open `index.html` in any modern web browser
2. Navigate through the application using the menu and buttons

### With Backend Server
1. Navigate to `server/` directory
2. Install dependencies: `npm install`
3. Start server: `node server.js`
4. Open `http://localhost:3000` in browser

## Technologies Used

- **HTML5**: Semantic markup and structure
- **CSS3**: Modern styling with Flexbox and Grid
- **JavaScript**: Interactive functionality and DOM manipulation
- **Font Awesome**: Icons for better UI/UX
- **Node.js**: Backend server (optional)
- **SQLite**: Database for product storage (optional)

## Color Scheme

- Primary: Blue (#2c5aa0)
- Secondary: Green (#4CAF50)
- Background: White (#ffffff)
- Text: Dark Gray (#333)

## Browser Compatibility

- Chrome (recommended)
- Firefox
- Safari
- Edge
- Mobile browsers

## Customization

You can easily customize the application by:

1. **Adding Products**: Modify the `products` array in `js/app.js`
2. **Styling**: Update colors and styles in `css/style.css`
3. **Features**: Add new functionality in `js/app.js`
4. **Content**: Update text and images in HTML files

## Future Enhancements

- Payment integration
- Order history
- Product reviews and ratings
- Wishlist functionality
- Advanced search filters
- Real-time inventory management
- Email notifications

## License

This project is open source and available under the MIT License.

## Note

This is a separate project from the HealthCare Medicine Reminder application. Do not mix files between projects.
