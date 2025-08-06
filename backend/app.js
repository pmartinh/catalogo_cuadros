// backend/app.js
require('dotenv').config();
const express = require('express');
const cors = require('cors');
const authRoutes = require('./routes/auth');
const cuadrosRoutes = require('./routes/cuadros');
const { authenticateJWT } = require('./middleware/auth');
const { initDB } = require('./models/initDB');
const app = express();

initDB();

app.use(cors());
app.use(express.json());
app.use('/uploads', express.static('uploads'));

app.use('/api/auth', authRoutes);
app.use('/api/cuadros', authenticateJWT, cuadrosRoutes);

app.get('/', (req, res) => res.send('Backend funcional para catálogo de cuadros'));

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`Servidor corriendo en puerto ${PORT}`));
const path = require('path');

app.use(express.static(path.join(__dirname, 'frontend/dist')));
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'frontend/dist/index.html'));
});