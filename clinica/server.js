require('dotenv').config();
const express = require('express');
const mysql = require('mysql2/promise');
const path = require('path');
const app = express();
const dbHost = process.env.DB_HOST || 'localhost';
const db = mysql.createPool({ host: dbHost, port: Number(process.env.DB_PORT || 3306), user: process.env.DB_USER || 'root', password: process.env.DB_PASSWORD || '', database: process.env.DB_NAME || 'clinica_sprints', allowPublicKeyRetrieval: ['localhost', '127.0.0.1', '::1'].includes(dbHost) });
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));
app.get('/api/pacientes', async (req, res) => {
  try { const [rows] = await db.query('SELECT id, nombre, telefono FROM pacientes ORDER BY id DESC'); res.json(rows); }
  catch (error) { console.error(error.message); res.status(500).json({ error: 'No se pudo consultar la base de datos.' }); }
});
app.post('/api/pacientes', async (req, res) => {
  const nombre = typeof req.body?.nombre === 'string' ? req.body.nombre.trim() : '';
  const telefono = typeof req.body?.telefono === 'string' ? req.body.telefono.trim() : '';
  if (!nombre || nombre.length > 100 || !telefono || telefono.length > 30) return res.status(400).json({ error: 'Introduce un nombre y un teléfono válidos.' });
  try { const [result] = await db.execute('INSERT INTO pacientes (nombre, telefono) VALUES (?, ?)', [nombre, telefono]); res.status(201).json({ id: result.insertId, nombre, telefono }); }
  catch (error) { console.error(error.message); res.status(500).json({ error: 'No se pudo guardar el paciente.' }); }
});
app.listen(Number(process.env.PORT || 3000), '127.0.0.1', () => console.log(`Aplicación disponible en http://localhost:${process.env.PORT || 3000}`));
