const express = require('express');

module.exports = function(db){
  const router = express.Router();

  // Get reviews for a product
  router.get('/product/:productId', (req, res) => {
    db.all(
      `SELECT r.id, r.rating, r.comment, r.created_at, u.username 
       FROM reviews r 
       JOIN users u ON r.user_id = u.id 
       WHERE r.product_id = ? 
       ORDER BY r.created_at DESC`,
      [req.params.productId],
      (err, rows) => {
        if(err) return res.status(500).json({error: 'db_error'});
        res.json(rows || []);
      }
    );
  });

  // Add a review
  router.post('/', (req, res) => {
    if(!req.session.user) return res.status(401).json({error: 'unauthenticated'});
    
    const { product_id, rating, comment } = req.body;
    if(!product_id || !rating || rating < 1 || rating > 5) {
      return res.status(400).json({error: 'invalid_review'});
    }

    const now = new Date().toISOString();
    db.run(
      `INSERT INTO reviews (product_id, user_id, rating, comment, created_at) VALUES (?,?,?,?,?)`,
      [product_id, req.session.user.id, rating, comment || '', now],
      function(err) {
        if(err) return res.status(500).json({error: 'db_error'});
        res.json({ok: true, reviewId: this.lastID});
      }
    );
  });

  return router;
};

