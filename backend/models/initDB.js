// backend/models/initDB.js
const sqlite3 = require('sqlite3').verbose();
const db = new sqlite3.Database('./database/catalogo.db');

function initDB() {
  db.serialize(() => {
    db.run(`
      CREATE TABLE IF NOT EXISTS cuadros (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        titulo TEXT,
        autor TEXT,
        descripcion TEXT,
        estilo TEXT,
        precio REAL,
        imagen TEXT
      )
    `);
  });
}

module.exports = { db, initDB };
