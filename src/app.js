const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const rateLimit = require('express-rate-limit');
const authRoutes = require('./routes/auth.routes');
//Ruta usuario
const usuarioRoutes = require('./routes/usuario.router')
const app = express();
const limiter = rateLimit({ windowMs: 15 * 60 * 1000, max: 100 });
app.use(limiter);
app.use(cors());
app.use(helmet());
app.use(morgan('dev'));

app.use(express.json());
app.use('./api/auth', authRoutes)
app.use('/api/usuarios', usuarioRoutes)
app.get('/', (req, res) => {
  res.send('Api funcionando correctamente')
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log('Servidor activo');
});

module.exports = app;
