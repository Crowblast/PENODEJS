import * as productsModel from '../models/products.model.js';
import { AppError } from '../middlewares/error.middleware.js';

function validateNewProductPayload(payload) {
  if (!payload || typeof payload !== 'object' || Array.isArray(payload)) {
    throw new AppError('El cuerpo de la petición debe ser un objeto JSON válido.', 400);
  }

  const rawName = payload.name ?? payload.title;
  const { price, category, description = '', stock = 0 } = payload;
  const errors = [];

  if (typeof rawName !== 'string' || rawName.trim() === '') {
    errors.push('El campo "name" (o "title") es obligatorio y debe ser un texto no vacío.');
  }

  const parsedPrice = Number(price);
  if (price === undefined || price === null || price === '' || Number.isNaN(parsedPrice) || parsedPrice < 0) {
    errors.push('El campo "price" es obligatorio y debe ser un número mayor o igual a 0.');
  }

  if (typeof category !== 'string' || category.trim() === '') {
    errors.push('El campo "category" es obligatorio y debe ser un texto no vacío.');
  }

  if (typeof description !== 'string') {
    errors.push('El campo "description" debe ser un texto.');
  }

  const parsedStock = Number(stock);
  if (Number.isNaN(parsedStock) || parsedStock < 0 || !Number.isInteger(parsedStock)) {
    errors.push('El campo "stock" debe ser un número entero mayor o igual a 0.');
  }

  if (errors.length > 0) {
    throw new AppError('Datos de producto inválidos.', 400, errors);
  }

  return {
    name: rawName.trim(),
    price: parsedPrice,
    category: category.trim(),
    description: description.trim(),
    stock: parsedStock,
    createdAt: new Date().toISOString(),
  };
}

function validateUpdateProductPayload(payload) {
  if (!payload || typeof payload !== 'object' || Array.isArray(payload)) {
    throw new AppError('El cuerpo de la petición debe ser un objeto JSON válido.', 400);
  }

  const updates = {};
  const errors = [];

  const rawName = payload.name !== undefined ? payload.name : payload.title;
  if (rawName !== undefined) {
    if (typeof rawName !== 'string' || rawName.trim() === '') {
      errors.push('El campo "name" (o "title") debe ser un texto no vacío.');
    } else {
      updates.name = rawName.trim();
    }
  }

  if (payload.price !== undefined) {
    const parsedPrice = Number(payload.price);
    if (payload.price === null || payload.price === '' || Number.isNaN(parsedPrice) || parsedPrice < 0) {
      errors.push('El campo "price" debe ser un número mayor o igual a 0.');
    } else {
      updates.price = parsedPrice;
    }
  }

  if (payload.category !== undefined) {
    if (typeof payload.category !== 'string' || payload.category.trim() === '') {
      errors.push('El campo "category" debe ser un texto no vacío.');
    } else {
      updates.category = payload.category.trim();
    }
  }

  if (payload.description !== undefined) {
    if (typeof payload.description !== 'string') {
      errors.push('El campo "description" debe ser un texto.');
    } else {
      updates.description = payload.description.trim();
    }
  }

  if (payload.stock !== undefined) {
    const parsedStock = Number(payload.stock);
    if (Number.isNaN(parsedStock) || parsedStock < 0 || !Number.isInteger(parsedStock)) {
      errors.push('El campo "stock" debe ser un número entero mayor o igual a 0.');
    } else {
      updates.stock = parsedStock;
    }
  }

  if (errors.length > 0) {
    throw new AppError('Datos de actualización inválidos.', 400, errors);
  }

  if (Object.keys(updates).length === 0) {
    throw new AppError(
      'Debes enviar al menos un campo válido para actualizar (name, price, category, description o stock).',
      400
    );
  }

  updates.updatedAt = new Date().toISOString();
  return updates;
}

export async function getAllProducts() {
  return productsModel.getAllProducts();
}

export async function getProductById(id) {
  if (!id || typeof id !== 'string' || id.trim() === '') {
    throw new AppError('El ID del producto es obligatorio.', 400);
  }

  const product = await productsModel.getProductById(id.trim());
  if (!product) {
    throw new AppError(`Producto con ID "${id}" no encontrado.`, 404);
  }

  return product;
}

export async function createProduct(payload) {
  const sanitizedProduct = validateNewProductPayload(payload);
  return productsModel.createProduct(sanitizedProduct);
}

export async function updateProduct(id, payload) {
  if (!id || typeof id !== 'string' || id.trim() === '') {
    throw new AppError('El ID del producto es obligatorio.', 400);
  }

  const sanitizedUpdates = validateUpdateProductPayload(payload);
  const updatedProduct = await productsModel.updateProduct(id.trim(), sanitizedUpdates);

  if (!updatedProduct) {
    throw new AppError(`Producto con ID "${id}" no encontrado.`, 404);
  }

  return updatedProduct;
}

export async function deleteProduct(id) {
  if (!id || typeof id !== 'string' || id.trim() === '') {
    throw new AppError('El ID del producto es obligatorio.', 400);
  }

  const deletedProduct = await productsModel.deleteProduct(id.trim());
  if (!deletedProduct) {
    throw new AppError(`Producto con ID "${id}" no encontrado.`, 404);
  }

  return deletedProduct;
}
