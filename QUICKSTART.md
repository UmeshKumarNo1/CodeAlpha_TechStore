# TechStore - Quick Start Guide

## 🚀 Get Started in 5 Minutes

### Step 1: Start the Backend

```bash
cd backend
npm install
npm start
```

You should see:
```
Server running on port 3000
Inserted sample products
```

### Step 2: Open the Frontend

Open your browser and navigate to:
```
file:///path/to/simple-ecommerce-app/frontend/index.html
```

Or use a local server:
```bash
# Python 3
python -m http.server 8000

# Then visit: http://localhost:8000/frontend/
```

### Step 3: Test the Application

#### 1. Browse Products
- View all products on the home page
- Use search to find products
- Filter by category and price
- Sort by price or rating

#### 2. View Product Details
- Click "View" on any product
- See product details, price, and reviews
- Add to cart with custom quantity

#### 3. Register & Login
- Click "Register" to create an account
- Use username, email, and password
- Login with your credentials

#### 4. Shopping Cart
- Add products to cart
- View cart items
- Update quantities
- See order summary with tax and shipping

#### 5. Checkout
- Click "Proceed to Checkout"
- Fill in shipping address
- Review order
- Click "Place Order"

#### 6. View Orders
- Go to "My Orders" from account menu
- See order history
- View order details

#### 7. Update Profile
- Go to "My Profile"
- Update personal information
- Save changes

## 📝 Sample Credentials

After registration, you can login with any username/email/password combination you create.

## 🎯 Key Features to Try

1. **Search**: Type in the search box to find products
2. **Filters**: Use category and price filters
3. **Sorting**: Sort products by price or rating
4. **Cart**: Add multiple items and update quantities
5. **Checkout**: Complete the checkout process
6. **Profile**: Update your profile information
7. **Orders**: View your order history

## 🔧 Troubleshooting

### Backend won't start
```bash
# Make sure you're in the backend directory
cd backend

# Install dependencies
npm install

# Start the server
npm start
```

### Port 3000 already in use
```bash
# Kill the process using port 3000
# On Windows:
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# On Mac/Linux:
lsof -i :3000
kill -9 <PID>
```

### Frontend not loading
- Make sure backend is running on port 3000
- Check browser console for errors (F12)
- Clear browser cache
- Try a different browser

### Cart not saving
- Enable localStorage in browser settings
- Check if cookies are enabled
- Try incognito/private mode

## 📱 Responsive Design

The app works on:
- ✅ Desktop (1200px+)
- ✅ Tablet (768px - 1199px)
- ✅ Mobile (576px - 767px)
- ✅ Small phones (< 576px)

Try resizing your browser or opening on a mobile device!

## 🗄️ Database

The SQLite database is automatically created at:
```
backend/data/db.sqlite
```

To reset the database:
1. Stop the backend server
2. Delete `backend/data/db.sqlite`
3. Restart the backend server

## 📚 API Documentation

See `README.md` for complete API documentation.

## 🎨 Customization

### Change Colors
Edit `frontend/css/styles.css` and modify CSS variables:
```css
:root {
  --primary-color: #007bff;
  --secondary-color: #6c757d;
  /* ... */
}
```

### Add More Products
Edit `backend/models/init_db.js` and add more sample products.

### Change Port
Edit `backend/server.js`:
```javascript
const PORT = process.env.PORT || 3000; // Change 3000 to your port
```

## 🚀 Next Steps

1. **Explore the code**: Check out the frontend and backend files
2. **Modify features**: Add new features or customize existing ones
3. **Deploy**: Deploy to production using the deployment guide in README.md
4. **Integrate payments**: Add Stripe or PayPal integration
5. **Add admin panel**: Create an admin dashboard for product management

## 📞 Need Help?

- Check the README.md for detailed documentation
- Review the code comments
- Check browser console for errors
- Check backend logs for API errors

## ✨ Enjoy!

You now have a fully functional e-commerce website. Happy coding! 🎉

