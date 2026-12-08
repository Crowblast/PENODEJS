import { Router } from 'express';
import * as productsController from '../controllers/products.controller.js';
import { authenticateToken } from '../middlewares/auth.middleware.js';

const router = Router();

// Rutas públicas de lectura del catálogo
// GET /api/products
router.get('/', productsController.getAllProducts);

// GET /api/products/:id
router.get('/:id', productsController.getProductById);

// Rutas protegidas con JWT (administración del catálogo)
// POST /api/products/create
router.post('/create', authenticateToken, productsController.createProduct);

// PUT /api/products/:id
router.put('/:id', authenticateToken, productsController.updateProduct);

// DELETE /api/products/:id
router.delete('/:id', authenticateToken, productsController.deleteProduct);

export default router;
