// ----------------------------
// server.js
// ----------------------------
const express = require('express');
const bodyParser = require('body-parser');
const session = require('express-session');
const cors = require('cors');
const db = require('./db');

const app = express();
const PORT = process.env.PORT || 3000;

// ----------------------------
// Middlewares
// ----------------------------
app.use(cors({
  origin: true,
  credentials: true
}));
app.use(bodyParser.json());
app.use(session({
  secret: 'change_this_secret_in_production',
  resave: false,
  saveUninitialized: false,
  cookie: { maxAge: 1000*60*60*24 } // 1 day
}));

app.use(express.json());

// ----------------------------
// Initialize Database
// ----------------------------
require('./models/init_db')(db);

// ----------------------------
// Routes
// ----------------------------
const authRoutes = require('./routes/auth')(db);
const cartRoutes = require('./routes/cart')(db);
const ordersRoutes = require('./routes/orders')(db);
const productRoutes = require('./routes/products')(db);
const userRoutes = require('./routes/users')(db);
const reviewRoutes = require('./routes/reviews')(db);

app.use('/api/auth', authRoutes);
app.use('/api/cart', cartRoutes);
app.use('/api/orders', ordersRoutes);
app.use('/api/products', productRoutes);
app.use('/api/users', userRoutes);
app.use('/api/reviews', reviewRoutes);

// ----------------------------
// Simple health check
// ----------------------------
app.get('/api/ping', (_, res) => {
  res.json({ ok: true });
});

// ----------------------------
// Start server
// ----------------------------
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
