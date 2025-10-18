# TechStore - Full-Fledged E-Commerce Website

A complete, production-ready e-commerce platform built with Node.js/Express backend and vanilla JavaScript frontend. Features a responsive design, user authentication, shopping cart, checkout, and order management.

## 🚀 Features

### Frontend
- **Responsive Design**: Mobile-first approach with Bootstrap 5 and custom CSS
- **Product Browsing**: Grid layout with filtering, sorting, and search
- **Product Details**: Detailed product pages with reviews and ratings
- **Shopping Cart**: Local storage-based cart management with real-time updates
- **User Authentication**: Secure login and registration
- **Checkout**: Multi-step checkout with shipping address
- **User Profile**: Profile management and order history
- **Order Tracking**: View order details and status

### Backend
- **User Management**: Registration, login, profile management
- **Product Management**: Product listing, search, and filtering
- **Shopping Cart**: Server-side cart management
- **Order Processing**: Order creation and management
- **Reviews System**: Product reviews and ratings
- **Database**: SQLite for data persistence
- **Security**: Password hashing with bcrypt, session management

## 📋 Project Structure

```
simple-ecommerce-app/
├── frontend/
│   ├── index.html              # Home page with product listing
│   ├── product.html            # Product details page
│   ├── cart.html               # Shopping cart page
│   ├── checkout.html           # Checkout page
│   ├── profile.html            # User profile page
│   ├── orders.html             # Order history page
│   ├── login.html              # Login page
│   ├── register.html           # Registration page
│   ├── css/
│   │   └── styles.css          # Comprehensive responsive CSS (700+ lines)
│   └── js/
│       ├── main.js             # Home page functionality
│       ├── product.js          # Product details functionality
│       ├── cart.js             # Cart management
│       ├── checkout.js         # Checkout functionality
│       ├── profile.js          # Profile management
│       ├── orders.js           # Order history
│       └── auth.js             # Authentication
├── backend/
│   ├── server.js               # Express server setup
│   ├── db.js                   # SQLite database connection
│   ├── package.json            # Dependencies
│   ├── models/
│   │   └── init_db.js          # Database initialization
│   ├── routes/
│   │   ├── auth.js             # Authentication routes
│   │   ├── products.js         # Product routes
│   │   ├── cart.js             # Cart routes
│   │   ├── orders.js           # Order routes
│   │   ├── users.js            # User profile routes
│   │   └── reviews.js          # Review routes
│   └── data/
│       └── db.sqlite           # SQLite database file
└── README.md
```

## 🛠️ Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Start the server:
```bash
npm start
```

The backend will run on `http://localhost:3000`

### Frontend Setup

1. Open the frontend directory in a web server or use a local server:
```bash
# Using Python 3
python -m http.server 8000

# Or using Node.js http-server
npx http-server frontend -p 8000
```

2. Open your browser and navigate to `http://localhost:8000`

## 📱 Responsive Design

The application is fully responsive with breakpoints for:
- **Desktop**: 1200px and above
- **Tablet**: 768px to 1199px
- **Mobile**: 576px to 767px
- **Extra Small**: Below 576px

All pages are optimized for touch interactions on mobile devices.

## 🔐 Authentication

- **Registration**: Create new account with username, email, and password
- **Login**: Secure login with session management
- **Profile**: Update personal information and shipping address
- **Logout**: Secure logout functionality

## 🛒 Shopping Features

- **Product Search**: Real-time search by product name
- **Filtering**: Filter by category and price range
- **Sorting**: Sort by newest, price, and rating
- **Cart Management**: Add/remove items, update quantities
- **Checkout**: Multi-step checkout with address validation
- **Order Tracking**: View order history and status

## 💾 Database Schema

### Users Table
- id, username, email, password_hash
- first_name, last_name, phone
- address, city, state, zip_code, country
- created_at

### Products Table
- id, name, description, price, image
- category, stock, rating, created_at

### Orders Table
- id, user_id, items (JSON), total
- status, shipping_address
- created_at, updated_at

### Reviews Table
- id, product_id, user_id, rating, comment, created_at

## 🔌 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `POST /api/auth/logout` - Logout user
- `GET /api/auth/me` - Get current user

### Products
- `GET /api/products` - Get all products
- `GET /api/products/:id` - Get product by ID
- `GET /api/products/search?q=query` - Search products

### Cart
- `GET /api/cart` - Get cart items
- `POST /api/cart/add` - Add item to cart
- `POST /api/cart/clear` - Clear cart

### Orders
- `POST /api/orders` - Create order
- `GET /api/orders` - Get user orders

### Users
- `GET /api/users/profile` - Get user profile
- `PUT /api/users/profile` - Update user profile

### Reviews
- `GET /api/reviews/product/:productId` - Get product reviews
- `POST /api/reviews` - Add review

## 🎨 Styling

The application uses:
- **Bootstrap 5**: For responsive grid and components
- **Font Awesome 6**: For icons
- **Custom CSS**: 700+ lines of responsive styling
- **CSS Variables**: For easy theme customization
- **Mobile-first approach**: Optimized for all screen sizes

## 📦 Dependencies

### Backend
- express: Web framework
- body-parser: Request parsing
- cors: Cross-origin requests
- express-session: Session management
- bcrypt: Password hashing
- sqlite3: Database

### Frontend
- Bootstrap 5: CSS framework
- Font Awesome 6: Icon library
- Vanilla JavaScript: No external JS libraries

## 🚀 Deployment

### Backend Deployment
1. Set environment variables (PORT, DATABASE_URL)
2. Use a process manager like PM2
3. Deploy to services like Heroku, AWS, or DigitalOcean

### Frontend Deployment
1. Build static files
2. Deploy to CDN or static hosting (Netlify, Vercel, GitHub Pages)
3. Update API_URL in JavaScript files

## 🔒 Security Considerations

- Passwords are hashed using bcrypt
- Session-based authentication
- CORS enabled for API requests
- Input validation on backend
- SQL injection prevention with parameterized queries

## 🐛 Troubleshooting

### Backend won't start
- Check if port 3000 is available
- Ensure Node.js is installed
- Run `npm install` to install dependencies

### Frontend not loading products
- Verify backend is running on port 3000
- Check browser console for errors
- Ensure CORS is enabled

### Cart not persisting
- Check browser's localStorage is enabled
- Clear browser cache and try again

## 📝 Future Enhancements

- Payment gateway integration (Stripe, PayPal)
- Email notifications
- Admin dashboard
- Product inventory management
- Advanced analytics
- Wishlist feature
- Product recommendations
- Multi-language support

## 📄 License

This project is open source and available under the MIT License.

## 👨‍💻 Author

Created as a full-fledged e-commerce solution for learning and production use.

## 📞 Support

For issues or questions, please create an issue in the repository.
