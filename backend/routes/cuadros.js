// backend/routes/cuadros.js
const { db } = require('../models/initDB');

const express = require('express');
const multer = require('multer');
const path = require('path');
const { insertCuadro, getCuadros, getCuadroById } = require('../models/cuadro');
const { generateDescripcion } = require('../services/openaiService');
// const { uploadToDrive } = require('../services/googleDrive'); // opcional
const router = express.Router();

const storage = multer.diskStorage({
  destination: './uploads/',
  filename: (_, file, cb) => cb(null, Date.now() + path.extname(file.originalname))
});
const upload = multer({ storage });

router.post('/', upload.array('imagenes', 5), async (req, res) => {
  try {
    const { titulo, autor, estilo, precio, ubicacion } = req.body;
    const imagenes = req.files.map(file => file.filename);
    const descripcion = await generateDescripcion(titulo, autor);
    console.log('🧠 Descripción generada:', descripcion);
    //const descripcion ="Descripcion desactivada temporalmente";
    const precioNum = parseFloat(precio);

    const cuadroId = await insertCuadro({ titulo, autor, descripcion, estilo, precio: precioNum, imagenes, ubicacion });
    res.status(201).json({ id: cuadroId, mensaje: 'Cuadro subido correctamente' });
  } catch (error) {
    console.error('Error al subir cuadro:', error);
    res.status(500).json({ error: 'Error al subir cuadro' });
  }
});

router.get('/', async (req, res) => {
  try {
    const cuadros = await getCuadros();
    res.json(cuadros);
  } catch (error) {
    console.error('❌ Error al obtener cuadros:', error);
    res.status(500).json({ error: 'Error al obtener cuadros' });
  }
});


router.get('/:id', (req, res) => {
  const cuadro = getCuadroById(req.params.id);
  if (cuadro) res.json(cuadro);
  else res.status(404).json({ error: 'Cuadro no encontrado' });
});

router.put('/:id', express.json(), async (req, res) => {
  try {
    const { titulo, autor, estilo, precio, ubicacion } = req.body;

    const id = req.params.id;

    db.run(
  `UPDATE cuadros SET titulo = ?, autor = ?, estilo = ?, precio = ?, ubicacion = ? WHERE id = ?`,
  [titulo, autor, estilo, precio, ubicacion, id],
      function (err) {
        if (err) {
          console.error('Error al actualizar cuadro:', err);
          return res.status(500).json({ error: 'Error al actualizar cuadro' });
        }
        res.json({ mensaje: 'Cuadro actualizado' });
      }
    );
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Error inesperado' });
  }
});

router.delete('/:id', (req, res) => {
  const id = req.params.id;
  db.run('DELETE FROM cuadros WHERE id = ?', [id], function (err) {
    if (err) {
      console.error('Error al eliminar:', err);
      return res.status(500).json({ error: 'Error al eliminar cuadro' });
    }
    res.json({ mensaje: 'Cuadro eliminado' });
  });
});




module.exports = router;
