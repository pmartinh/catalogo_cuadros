// backend/models/cuadro.js
const { db } = require('./initDB');

function insertCuadro({ titulo, autor, descripcion, estilo, precio, imagenes, ubicacion }) {
  return new Promise((resolve, reject) => {
    const stmt = db.prepare(`INSERT INTO cuadros (titulo, autor, descripcion, estilo, precio, imagenes, ubicacion)
                             VALUES (?, ?, ?, ?, ?, ?, ?)`);
    stmt.run(titulo, autor, descripcion, estilo, precio, JSON.stringify(imagenes), ubicacion, function (err) {
      if (err) reject(err);
      else resolve(this.lastID);
    });
    stmt.finalize();
  });
}




function getCuadros() {
  return new Promise((resolve, reject) => {
    db.all('SELECT id, titulo, autor, estilo, precio, descripcion, imagenes, ubicacion FROM cuadros', [], (err, rows) => {
      if (err) reject(err);
      else resolve(rows);
    });
  });
}


function getCuadroById(id) {
  return new Promise((resolve, reject) => {
    db.get('SELECT * FROM cuadros WHERE id = ?', [id], (err, row) => {
      if (err) reject(err);
      else resolve(row);
    });
  });
}

module.exports = { insertCuadro, getCuadros, getCuadroById };
