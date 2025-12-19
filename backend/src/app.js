const express = require('express');
const cors = require('cors');
const plannerRoutes = require('./routes/plannerRoutes');

const app = express();

app.use(cors());
app.use(express.json());
app.use('/api', plannerRoutes);

app.get('/health', (req, res) => res.json({ status: 'OK' }));

module.exports = app;