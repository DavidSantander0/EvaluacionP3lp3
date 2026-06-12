const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
app.use(express.json());
app.use(cors());


mongoose.connect('mongodb://127.0.0.1:27017/odontologico')
  .then(() => console.log('MongoDB conectado'))
  .catch(err => console.error('Error de conexión:', err));


const visitaSchema = new mongoose.Schema({
  nombre: { type: String, required: true },
  motivo: { type: String, required: true },
  fecha: { type: Date, default: Date.now }
});
const Visita = mongoose.model('Visita', visitaSchema);

// POST
app.post('/visitas', async (req, res) => {
  const { nombre, motivo } = req.body;
  
  // Validación de campos requeridos 
  if (!nombre || !motivo) {
    return res.status(400).json({ error: 'El nombre y el motivo son obligatorios.' });
  }

  try {
    const nuevaVisita = new Visita({ nombre, motivo });
    await nuevaVisita.save();
    res.status(201).json(nuevaVisita);
  } catch (error) {
    res.status(500).json({ error: 'Error interno del servidor.' });
  }
});

// GET
app.get('/visitas', async (req, res) => {
  try {
    const visitas = await Visita.find().sort({ fecha: -1 });
    res.status(200).json(visitas);
  } catch (error) {
    res.status(500).json({ error: 'Error al obtener las visitas.' });
  }
});

// Puerto 
app.listen(3000, () => {
  console.log('Servidor Backend en ejecución en puerto 3000');
});