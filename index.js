import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import bodyParser from 'body-parser';

import productsRoutes from './src/routes/products.routes.js';
import authRoutes from './src/routes/auth.routes.js';
import { notFoundHandler, errorHandler } from './src/middlewares/error.middleware.js';

const app = express();
const PORT = process.env.PORT || 3000;

// Middlewares globales
app.use(cors());
app.use(bodyParser.json());

// Rutas de la aplicación
app.use('/auth', authRoutes);
app.use('/api/products', productsRoutes);

// Middleware para rutas desconocidas (404)
app.use(notFoundHandler);

// Middleware global de manejo de errores (400, 401, 403, 404, 500)
app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`Servidor API REST escuchando en http://localhost:${PORT}`);
});
