const express = require('express');
module.exports = function(db){
  const router = express.Router();

  // client-side cart recommended; server supports simple session cart
  router.get('/', (req,res) => {
    const cart = req.session.cart || [];
    res.json(cart);
  });

  router.post('/add', (req,res) => {
    const item = req.body; // { productId, qty }
    if(!item || !item.productId) return res.status(400).json({error:'invalid_item'});
    req.session.cart = req.session.cart || [];
    // merge
    const existing = req.session.cart.find(i=>i.productId == item.productId);
    if(existing) existing.qty = (existing.qty || 0) + (item.qty || 1);
    else req.session.cart.push({ productId: item.productId, qty: item.qty || 1 });
    res.json(req.session.cart);
  });

  router.post('/clear', (req,res) => {
    req.session.cart = [];
    res.json({ok:true});
  });

  return router;
};
