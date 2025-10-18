const express = require('express');

module.exports = function(db){
  const router = express.Router();

  // Get user profile
  router.get('/profile', (req, res) => {
    if(!req.session.user) return res.status(401).json({error: 'unauthenticated'});
    
    db.get("SELECT id, username, email, first_name, last_name, phone, address, city, state, zip_code, country FROM users WHERE id = ?", 
      [req.session.user.id], (err, row) => {
      if(err || !row) return res.status(404).json({error: 'user_not_found'});
      res.json(row);
    });
  });

  // Update user profile
  router.put('/profile', (req, res) => {
    if(!req.session.user) return res.status(401).json({error: 'unauthenticated'});
    
    const { email, first_name, last_name, phone, address, city, state, zip_code, country } = req.body;
    
    db.run(
      `UPDATE users SET email=?, first_name=?, last_name=?, phone=?, address=?, city=?, state=?, zip_code=?, country=? WHERE id=?`,
      [email, first_name, last_name, phone, address, city, state, zip_code, country, req.session.user.id],
      function(err) {
        if(err) return res.status(400).json({error: 'update_failed'});
        res.json({ok: true});
      }
    );
  });

  return router;
};

