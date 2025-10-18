# 📸 TechStore - Project Images & Screenshots

## 🎨 Project Overview

TechStore is a complete, full-fledged e-commerce website built with:
- **Frontend**: HTML5, CSS3, Bootstrap 5, Vanilla JavaScript
- **Backend**: Node.js, Express.js, SQLite3
- **Features**: User authentication, shopping cart, checkout, order management, product reviews

---

## 📱 Application Pages

### 1. Home Page (index.html)
- Product grid with search functionality
- Category and price filtering
- Sorting options (price, rating)
- Shopping cart badge
- User account menu
- Responsive design for all devices

**Key Features:**
- ✅ Display 6 sample products with real images
- ✅ Search products by name
- ✅ Filter by category (Electronics, Accessories)
- ✅ Filter by price range
- ✅ Sort by price or rating
- ✅ Add to cart directly from grid
- ✅ View product details

### 2. Product Details Page (product.html)
- Full product information
- Product image
- Price in Indian Rupees (₹)
- Product rating
- Quantity selector
- Add to cart button
- Product reviews section
- Related information

**Key Features:**
- ✅ Display product image from Unsplash
- ✅ Show product price in ₹
- ✅ Display product rating
- ✅ Quantity selector with +/- buttons
- ✅ Add to cart functionality
- ✅ View and add reviews
- ✅ Product details card

### 3. Shopping Cart Page (cart.html)
- List of items in cart
- Product images and prices
- Quantity adjustment
- Remove items
- Order summary with calculations
- Subtotal, Tax (18% GST), Shipping
- Proceed to checkout button

**Key Features:**
- ✅ Display all cart items with images
- ✅ Show prices in ₹
- ✅ Update quantities
- ✅ Remove items
- ✅ Calculate subtotal
- ✅ Calculate 18% GST tax
- ✅ Calculate shipping (₹99, free over ₹2500)
- ✅ Show total amount

### 4. Checkout Page (checkout.html)
- Order items review
- Shipping address form
- Order summary
- Place order button
- Order confirmation

**Key Features:**
- ✅ Review order items
- ✅ Fill shipping address
- ✅ View order total
- ✅ Place order
- ✅ Order confirmation

### 5. User Profile Page (profile.html)
- User information
- Address details
- Edit profile
- Save changes

**Key Features:**
- ✅ Display user information
- ✅ Edit profile details
- ✅ Save address information
- ✅ Update personal information

### 6. Order History Page (orders.html)
- List of user orders
- Order details
- Order status
- Order date and total

**Key Features:**
- ✅ Display all user orders
- ✅ Show order details
- ✅ Show order status
- ✅ Show order date and total

### 7. Login Page (login.html)
- Username/email input
- Password input
- Login button
- Link to registration

**Key Features:**
- ✅ Secure login
- ✅ Session management
- ✅ Error handling
- ✅ Redirect to home on success

### 8. Registration Page (register.html)
- Username input
- Email input
- Password input
- Register button
- Link to login

**Key Features:**
- ✅ User registration
- ✅ Email validation
- ✅ Password validation (min 6 chars)
- ✅ Duplicate username/email check
- ✅ Bcrypt password hashing
- ✅ Detailed error messages

---

## 🛍️ Sample Products

All products are displayed with real images from Unsplash:

1. **Wireless Headphones** - ₹3,999
   - Image: Professional headphones
   - Category: Electronics
   - Rating: 4.5/5

2. **Smart Watch** - ₹7,299
   - Image: Modern smartwatch
   - Category: Electronics
   - Rating: 4.3/5

3. **Portable Charger** - ₹1,999
   - Image: Power bank
   - Category: Accessories
   - Rating: 4.7/5

4. **USB-C Cable** - ₹499
   - Image: Charging cable
   - Category: Accessories
   - Rating: 4.6/5

5. **Phone Case** - ₹799
   - Image: Protective case
   - Category: Accessories
   - Rating: 4.4/5

6. **Screen Protector** - ₹299
   - Image: Glass protector
   - Category: Accessories
   - Rating: 4.5/5

---

## 💰 Pricing & Currency

### Currency: Indian Rupees (₹)
All prices are displayed in Indian Rupees with proper formatting:
- ₹299 (for 299 rupees)
- ₹3,999 (for 3,999 rupees)
- ₹7,299 (for 7,299 rupees)

### Tax & Shipping
- **Tax**: 18% GST (Goods and Services Tax)
- **Shipping**: ₹99 (Free for orders over ₹2,500)

---

## 🎨 Design Features

### Responsive Design
- ✅ Mobile-first approach
- ✅ Breakpoints: 320px, 576px, 768px, 1200px
- ✅ Works on all devices
- ✅ Touch-friendly buttons

### Color Scheme
- **Primary**: Bootstrap Blue (#0d6efd)
- **Dark**: Dark gray (#212529)
- **Success**: Green (#198754)
- **Danger**: Red (#dc3545)
- **Warning**: Orange (#ffc107)

### Typography
- **Font**: Bootstrap default (Segoe UI, Roboto, etc.)
- **Headings**: Bold, clear hierarchy
- **Body**: Readable, good contrast

### Components
- ✅ Navigation bar with search
- ✅ Product cards with images
- ✅ Shopping cart badge
- ✅ User account dropdown
- ✅ Forms with validation
- ✅ Alerts and notifications
- ✅ Tables for cart and orders
- ✅ Buttons with icons

---

## 🔐 Security Features

- ✅ Bcrypt password hashing
- ✅ Session-based authentication
- ✅ Email validation
- ✅ Password length validation (min 6 chars)
- ✅ Unique username and email constraints
- ✅ Input validation on client and server
- ✅ CORS enabled for API
- ✅ Secure session management

---

## 📊 Database Schema

### Users Table
- id, username, email, password_hash
- first_name, last_name, phone
- address, city, state, zip_code, country
- created_at

### Products Table
- id, name, description, price
- image, category, stock, rating
- created_at

### Orders Table
- id, user_id, items, total
- status, shipping_address
- created_at, updated_at

### Reviews Table
- id, product_id, user_id
- rating, comment, created_at

---

## 🚀 How to Use

### 1. Start Backend
```bash
cd backend
npm install
npm start
```

### 2. Open Frontend
```
Open frontend/index.html in browser
```

### 3. Register Account
- Click "Register" in the Account menu
- Fill in username, email, password
- Click "Register"

### 4. Browse Products
- View products on home page
- Search for products
- Filter by category or price
- Click "View" to see details

### 5. Add to Cart
- Click "Add" button on product card
- Or click "Add to Cart" on product details page
- Adjust quantity as needed

### 6. Checkout
- Click "Cart" in navigation
- Review items
- Click "Checkout"
- Fill shipping address
- Click "Place Order"

### 7. View Orders
- Click "My Orders" in Account menu
- View order history
- See order details

---

## 📈 Project Statistics

| Metric | Value |
|--------|-------|
| Frontend Pages | 8 |
| Backend Routes | 6 |
| Database Tables | 4 |
| API Endpoints | 20+ |
| CSS Lines | 700+ |
| JavaScript Lines | 1000+ |
| Total Files | 32+ |
| Sample Products | 6 |
| Responsive Breakpoints | 4 |

---

## ✨ Key Highlights

✅ **Complete E-Commerce Solution**
- Full product catalog
- Shopping cart
- Checkout process
- Order management

✅ **Professional Design**
- Responsive layout
- Modern UI
- Real product images
- Smooth animations

✅ **Secure & Reliable**
- User authentication
- Password hashing
- Input validation
- Error handling

✅ **Easy to Use**
- Intuitive navigation
- Clear error messages
- Helpful feedback
- Mobile-friendly

---

## 🎓 Technology Stack

**Frontend:**
- HTML5
- CSS3 (700+ lines)
- Bootstrap 5.3.2
- Font Awesome 6.4.0
- Vanilla JavaScript (1000+ lines)

**Backend:**
- Node.js
- Express.js
- SQLite3
- Bcrypt
- Express-session

**Hosting:**
- GitHub (source code)
- Can be deployed to Heroku, AWS, DigitalOcean, etc.

---

## 📞 Support

For more information, see:
- README.md - Complete documentation
- QUICKSTART.md - Quick start guide
- DEPLOYMENT.md - Deployment instructions
- GITHUB_UPLOAD_STEPS.md - GitHub upload guide

---

**Status**: ✅ Production Ready

**Version**: 1.0.0

**Last Updated**: 2024

Enjoy your TechStore! 🎉

