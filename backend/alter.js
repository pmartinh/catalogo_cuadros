const sqlite3 = require('sqlite3').verbose();
const db = new sqlite3.Database('./database/catalogo.db');

db.serialize(() => {
  db.run("ALTER TABLE cuadros ADD COLUMN ubicacion TEXT", (err) => {
    if (err) {
      if (err.message.includes('duplicate column name')) {
        console.log('✅ La columna "ubicación" ya existe.');
      } else {
        console.error('❌ Error al modificar la tabla:', err.message);
      }
    } else {
      console.log('✅ Columna "ubicación" añadida correctamente.');
    }
    db.close();
  });
});
