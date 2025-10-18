const express = require('express');
module.exports = function(db){
  const router = express.Router();

  router.post('/', (req,res) => {
    const user = req.session.user;
    const { items, total } = req.body; // items: [{productId, qty, price}]
    if(!user) return res.status(401).json({error:'login_required'});
    if(!items || !Array.isArray(items) || typeof total !== 'number') return res.status(400).json({error:'invalid_order'});
    const stmt = db.prepare("INSERT INTO orders (user_id, items, total, created_at) VALUES (?,?,?,?)");
    stmt.run(user.id, JSON.stringify(items), total, new Date().toISOString(), function(err){
      if(err) return res.status(500).json({error:'db'});
      // clear cart
      req.session.cart = [];
      res.json({ok:true, orderId: this.lastID});
    });
  });

  router.get('/', (req,res) => {
    const user = req.session.user;
    if(!user) return res.status(401).json({error:'login_required'});
    db.all("SELECT * FROM orders WHERE user_id = ?", [user.id], (err,rows)=>{
      if(err) return res.status(500).json({error:'db'});
      // parse items
      rows.forEach(r => { try{ r.items = JSON.parse(r.items); } catch(e){} });
      res.json(rows);
    });
  });

  return router;
};
