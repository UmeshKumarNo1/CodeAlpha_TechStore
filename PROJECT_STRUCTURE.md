# TechStore - Complete Project Structure

## 📁 Directory Tree

```
CodeAlpha_TechStore/
│
├── 📄 README.md                          # Main project documentation
├── 📄 QUICKSTART.md                      # 5-minute quick start guide
├── 📄 FEATURES.md                        # Detailed features list
├── 📄 IMPLEMENTATION_SUMMARY.md           # What was built
├── 📄 GITHUB_SETUP.md                    # GitHub setup instructions
├── 📄 DEPLOYMENT.md                      # Production deployment guide
├── 📄 FIXES_AND_IMPROVEMENTS.md           # Issues fixed and improvements
├── 📄 PROJECT_STRUCTURE.md               # This file
├── 📄 .gitignore                         # Git ignore rules
│
├── 📁 frontend/                          # Frontend application
│   ├── 📄 index.html                     # Home page with product grid
│   ├── 📄 product.html                   # Product details page
│   ├── 📄 cart.html                      # Shopping cart page
│   ├── 📄 checkout.html                  # Checkout page
│   ├── 📄 profile.html                   # User profile page
│   ├── 📄 orders.html                    # Order history page
│   ├── 📄 login.html                     # Login page
│   ├── 📄 register.html                  # Registration page
│   │
│   ├── 📁 css/
│   │   └── 📄 styles.css                 # Main stylesheet (700+ lines)
│   │
│   └── 📁 js/
│       ├── 📄 main.js                    # Home page functionality
│       ├── 📄 product.js                 # Product details functionality
│       ├── 📄 cart.js                    # Cart management
│       ├── 📄 checkout.js                # Checkout functionality
│       ├── 📄 profile.js                 # Profile management
│       ├── 📄 orders.js                  # Order history
│       └── 📄 auth.js                    # Authentication
│
└── 📁 backend/                           # Backend application
    ├── 📄 server.js                      # Express server setup
    ├── 📄 db.js                          # Database connection
    ├── 📄 package.json                   # Dependencies
    │
    ├── 📁 models/
    │   ├── 📄 init_db.js                 # Database initialization
    │   └── 📄 Product.js                 # Product model
    │
    ├── 📁 routes/
    │   ├── 📄 auth.js                    # Authentication routes
    │   ├── 📄 products.js                # Product routes
    │   ├── 📄 cart.js                    # Cart routes
    │   ├── 📄 orders.js                  # Order routes
    │   ├── 📄 users.js                   # User profile routes
    │   └── 📄 reviews.js                 # Review routes
    │
    └── 📁 data/
        └── 📄 db.sqlite                  # SQLite database (auto-created)
```

## 📊 File Statistics

### Frontend Files
| File | Type | Lines | Purpose |
|------|------|-------|---------|
| index.html | HTML | 145 | Home page with product grid |
| product.html | HTML | 120 | Product details page |
| cart.html | HTML | 110 | Shopping cart page |
| checkout.html | HTML | 130 | Checkout page |
| profile.html | HTML | 100 | User profile page |
| orders.html | HTML | 100 | Order history page |
| login.html | HTML | 80 | Login page |
| register.html | HTML | 80 | Registration page |
| styles.css | CSS | 700+ | Responsive styling |
| main.js | JS | 210 | Home functionality |
| product.js | JS | 170 | Product details |
| cart.js | JS | 150 | Cart management |
| checkout.js | JS | 150 | Checkout process |
| profile.js | JS | 100 | Profile management |
| orders.js | JS | 150 | Order history |
| auth.js | JS | 180 | Authentication |

### Backend Files
| File | Type | Lines | Purpose |
|------|------|-------|---------|
| server.js | JS | 80 | Express setup |
| db.js | JS | 20 | Database connection |
| init_db.js | JS | 70 | Database initialization |
| auth.js | JS | 50 | Auth routes |
| products.js | JS | 60 | Product routes |
| cart.js | JS | 40 | Cart routes |
| orders.js | JS | 50 | Order routes |
| users.js | JS | 40 | User routes |
| reviews.js | JS | 40 | Review routes |

### Documentation Files
| File | Purpose |
|------|---------|
| README.md | Complete documentation |
| QUICKSTART.md | Quick start guide |
| FEATURES.md | Features list |
| IMPLEMENTATION_SUMMARY.md | Build summary |
| GITHUB_SETUP.md | GitHub instructions |
| DEPLOYMENT.md | Deployment guide |
| FIXES_AND_IMPROVEMENTS.md | Fixes and improvements |
| PROJECT_STRUCTURE.md | This file |

## 🗄️ Database Schema

### Users Table
```sql
CREATE TABLE users (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  username TEXT UNIQUE,
  email TEXT UNIQUE,
  password_hash TEXT,
  first_name TEXT,
  last_name TEXT,
  phone TEXT,
  address TEXT,
  city TEXT,
  state TEXT,
  zip_code TEXT,
  country TEXT,
  created_at TEXT
)
```

### Products Table
```sql
CREATE TABLE products (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT,
  description TEXT,
  price REAL,
  image TEXT,
  category TEXT,
  stock INTEGER,
  rating REAL,
  created_at TEXT
)
```

### Orders Table
```sql
CREATE TABLE orders (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id INTEGER,
  items TEXT,
  total REAL,
  status TEXT,
  shipping_address TEXT,
  created_at TEXT,
  updated_at TEXT
)
```

### Reviews Table
```sql
CREATE TABLE reviews (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  product_id INTEGER,
  user_id INTEGER,
  rating INTEGER,
  comment TEXT,
  created_at TEXT
)
```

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

## 📦 Dependencies

### Backend (package.json)
```json
{
  "express": "^4.18.2",
  "body-parser": "^1.20.2",
  "cors": "^2.8.5",
  "express-session": "^1.17.3",
  "bcrypt": "^5.1.0",
  "sqlite3": "^5.1.6"
}
```

### Frontend
- Bootstrap 5.3.2 (CDN)
- Font Awesome 6.4.0 (CDN)
- Vanilla JavaScript (no external libraries)

## 🎯 Key Features

### Frontend Features
- ✅ Responsive design (mobile, tablet, desktop)
- ✅ Product search and filtering
- ✅ Shopping cart with local storage
- ✅ User authentication
- ✅ Checkout process
- ✅ Order history
- ✅ User profile management
- ✅ Product reviews

### Backend Features
- ✅ RESTful API
- ✅ User authentication with bcrypt
- ✅ Session management
- ✅ Product management
- ✅ Order processing
- ✅ Review system
- ✅ Error handling
- ✅ Input validation

## 🚀 Getting Started

1. **Install dependencies**:
   ```bash
   cd backend
   npm install
   ```

2. **Start backend**:
   ```bash
   npm start
   ```

3. **Open frontend**:
   ```
   file:///path/to/frontend/index.html
   ```

4. **Test the application**:
   - Register a new account
   - Browse products
   - Add to cart
   - Checkout
   - View orders

## 📝 Notes

- Database is auto-created on first run
- Sample products are pre-loaded
- All images are from Unsplash (free, high-quality)
- Responsive design works on all devices
- No external JavaScript libraries (vanilla JS)
- Clean, modular code structure

## ✨ Ready to Deploy!

Your project is complete and ready for:
- ✅ GitHub upload
- ✅ Production deployment
- ✅ Further customization
- ✅ Team collaboration

Good luck! 🎉

