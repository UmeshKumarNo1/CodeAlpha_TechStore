module.exports = function(db){
  db.serialize(() => {
    db.run(`CREATE TABLE IF NOT EXISTS users (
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
    )`);

    db.run(`CREATE TABLE IF NOT EXISTS products (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT,
      description TEXT,
      price REAL,
      image TEXT,
      category TEXT,
      stock INTEGER,
      rating REAL,
      created_at TEXT
    )`);

    db.run(`CREATE TABLE IF NOT EXISTS orders (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER,
      items TEXT,
      total REAL,
      status TEXT,
      shipping_address TEXT,
      created_at TEXT,
      updated_at TEXT
    )`);

    db.run(`CREATE TABLE IF NOT EXISTS reviews (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      product_id INTEGER,
      user_id INTEGER,
      rating INTEGER,
      comment TEXT,
      created_at TEXT
    )`);

    // insert sample products if table empty
    db.get("SELECT COUNT(*) as c FROM products", (err,row) => {
      if(err) return console.error(err);
      if(row.c === 0){
        const stmt = db.prepare("INSERT INTO products (name,description,price,image,category,stock,rating,created_at) VALUES (?,?,?,?,?,?,?,?)");
        const now = new Date().toISOString();
        // Using real product images from Unsplash with prices in INR (₹)
        stmt.run("Wireless Headphones", "Comfortable wireless headphones with long battery life, noise cancellation, and premium sound quality", 3999, "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=300&h=300&fit=crop", "Electronics", 50, 4.5, now);
        stmt.run("Smart Watch", "Feature-rich smart watch with health tracking, fitness modes, and heart rate monitor", 7299, "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=300&h=300&fit=crop", "Electronics", 30, 4.3, now);
        stmt.run("Portable Charger", "10,000 mAh fast-charging powerbank with dual USB ports", 1999, "https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?w=300&h=300&fit=crop", "Accessories", 100, 4.7, now);
        stmt.run("USB-C Cable", "Durable USB-C charging cable 2 meters with fast charging support", 499, "https://images.unsplash.com/photo-1625948515291-69613efd103f?w=300&h=300&fit=crop", "Accessories", 200, 4.6, now);
        stmt.run("Phone Case", "Protective phone case with shock absorption and premium materials", 799, "https://images.unsplash.com/photo-1592286927505-1def25e6caeb?w=300&h=300&fit=crop", "Accessories", 150, 4.4, now);
        stmt.run("Screen Protector", "Tempered glass screen protector with anti-fingerprint coating", 299, "https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=300&h=300&fit=crop", "Accessories", 300, 4.5, now);
        stmt.finalize();
        console.log('Inserted sample products');
      }
    });
  });
};
