import * as productsService from '../services/products.service.js';

export async function getAllProducts(req, res, next) {
  try {
    const products = await productsService.getAllProducts();
    return res.status(200).json({
      count: products.length,
      data: products,
    });
  } catch (error) {
    return next(error);
  }
}

export async function getProductById(req, res, next) {
  try {
    const product = await productsService.getProductById(req.params.id);
    return res.status(200).json({
      data: product,
    });
  } catch (error) {
    return next(error);
  }
}

export async function createProduct(req, res, next) {
  try {
    const createdProduct = await productsService.createProduct(req.body);
    return res.status(201).json({
      message: 'Producto creado exitosamente',
      data: createdProduct,
    });
  } catch (error) {
    return next(error);
  }
}

export async function updateProduct(req, res, next) {
  try {
    const updatedProduct = await productsService.updateProduct(req.params.id, req.body);
    return res.status(200).json({
      message: 'Producto actualizado exitosamente',
      data: updatedProduct,
    });
  } catch (error) {
    return next(error);
  }
}

export async function deleteProduct(req, res, next) {
  try {
    const deletedProduct = await productsService.deleteProduct(req.params.id);
    return res.status(200).json({
      message: 'Producto eliminado exitosamente',
      data: deletedProduct,
    });
  } catch (error) {
    return next(error);
  }
}
