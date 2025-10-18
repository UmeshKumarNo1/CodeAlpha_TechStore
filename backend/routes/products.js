const express = require('express');

module.exports = function(db){
  const router = express.Router();

  // Get all products
  router.get('/', (req, res) => {
    db.all("SELECT * FROM products", [], (err, rows) => {
      if(err) return res.status(500).json({error: 'db_error'});
      res.json(rows);
    });
  });

  // Search products by name or description
  router.get('/search', (req, res) => {
    const q = req.query.q;
    if(!q) return res.json([]);
    const searchTerm = `%${q}%`;
    db.all("SELECT * FROM products WHERE name LIKE ? OR description LIKE ?", [searchTerm, searchTerm], (err, rows) => {
      if(err) return res.status(500).json({error: 'db_error'});
      res.json(rows);
    });
  });

  // Get product by ID
  router.get('/:id', (req, res) => {
    db.get("SELECT * FROM products WHERE id = ?", [req.params.id], (err, row) => {
      if(err || !row) return res.status(404).json({error: 'not_found'});
      res.json(row);
    });
  });

  return router;
};
