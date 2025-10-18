const express = require('express');
const bcrypt = require('bcrypt');

module.exports = function(db){
  const router = express.Router();

  router.post('/register', async (req,res) => {
    const { username, email, password } = req.body;
    if(!username || !email || !password) return res.status(400).json({error:'username, email and password required'});

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if(!emailRegex.test(email)) return res.status(400).json({error:'invalid_email_format'});

    // Validate password length
    if(password.length < 6) return res.status(400).json({error:'password_must_be_at_least_6_characters'});

    const hash = await bcrypt.hash(password, 10);
    const now = new Date().toISOString();
    db.run("INSERT INTO users (username, email, password_hash, created_at) VALUES (?,?,?,?)", [username, email, hash, now], function(err){
      if(err){
        if(err.message.includes('UNIQUE constraint failed: users.username')){
          return res.status(400).json({error: 'username_already_taken'});
        }
        if(err.message.includes('UNIQUE constraint failed: users.email')){
          return res.status(400).json({error: 'email_already_registered'});
        }
        console.error('Registration error:', err);
        return res.status(500).json({error: 'database_error'});
      }
      req.session.user = { id: this.lastID, username };
      res.json({ok:true, user:{id:this.lastID, username, email}});
    });
  });

  router.post('/login', (req,res) => {
    const { username, password } = req.body;
    if(!username || !password) return res.status(400).json({error:'username and password required'});
    db.get("SELECT * FROM users WHERE username = ?", [username], async (err,row)=>{
      if(err || !row) return res.status(400).json({error:'invalid_credentials'});
      const match = await bcrypt.compare(password, row.password_hash);
      if(!match) return res.status(400).json({error:'invalid_credentials'});
      req.session.user = { id: row.id, username: row.username };
      res.json({ok:true, user:{id: row.id, username: row.username}});
    });
  });

  router.post('/logout', (req,res) => {
    req.session.destroy(()=> res.json({ok:true}));
  });

  router.get('/me', (req,res) => {
    if(req.session && req.session.user) return res.json({user: req.session.user});
    return res.status(401).json({error:'unauthenticated'});
  });

  return router;
};
