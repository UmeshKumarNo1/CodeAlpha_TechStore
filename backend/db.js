const sqlite3 = require('sqlite3').verbose();
const path = require('path');
const dataDir = path.join(__dirname, 'data');
const dbPath = path.join(dataDir, 'db.sqlite');
const fs = require('fs');
if (!fs.existsSync(dataDir)) fs.mkdirSync(dataDir);
const db = new sqlite3.Database(dbPath);
module.exports = db;
