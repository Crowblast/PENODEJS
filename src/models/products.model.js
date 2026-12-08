import {
  collection,
  getDocs,
  getDoc,
  addDoc,
  updateDoc,
  deleteDoc,
  doc,
} from 'firebase/firestore';
import { db, PRODUCTS_COLLECTION, isFirebaseConfigured } from '../config/firebase.config.js';
import { AppError } from '../middlewares/error.middleware.js';

const productsCollection = collection(db, PRODUCTS_COLLECTION);

function ensureFirebaseReady() {
  if (!isFirebaseConfigured()) {
    throw new AppError(
      'Servicio de datos no configurado: completa las credenciales reales de Firebase en el archivo .env.',
      500
    );
  }
}

function wrapFirestoreError(error, actionDescription) {
  if (error instanceof AppError) {
    return error;
  }
  console.error(`[Firestore error - ${actionDescription}]:`, error);
  return new AppError(
    `Error al ${actionDescription} en el servicio externo de datos (Firestore).`,
    500
  );
}

export async function getAllProducts() {
  ensureFirebaseReady();
  try {
    const querySnapshot = await getDocs(productsCollection);
    return querySnapshot.docs.map((document) => ({
      id: document.id,
      ...document.data(),
    }));
  } catch (error) {
    throw wrapFirestoreError(error, 'obtener los productos');
  }
}

export async function getProductById(id) {
  ensureFirebaseReady();
  try {
    const docRef = doc(db, PRODUCTS_COLLECTION, id);
    const docSnap = await getDoc(docRef);

    if (!docSnap.exists()) {
      return null;
    }

    return {
      id: docSnap.id,
      ...docSnap.data(),
    };
  } catch (error) {
    throw wrapFirestoreError(error, `obtener el producto con ID ${id}`);
  }
}

export async function createProduct(productData) {
  ensureFirebaseReady();
  try {
    const docRef = await addDoc(productsCollection, productData);
    return {
      id: docRef.id,
      ...productData,
    };
  } catch (error) {
    throw wrapFirestoreError(error, 'crear el producto');
  }
}

export async function updateProduct(id, updatedData) {
  ensureFirebaseReady();
  try {
    const docRef = doc(db, PRODUCTS_COLLECTION, id);
    const docSnap = await getDoc(docRef);

    if (!docSnap.exists()) {
      return null;
    }

    await updateDoc(docRef, updatedData);

    return {
      id,
      ...docSnap.data(),
      ...updatedData,
    };
  } catch (error) {
    throw wrapFirestoreError(error, `actualizar el producto con ID ${id}`);
  }
}

export async function deleteProduct(id) {
  ensureFirebaseReady();
  try {
    const docRef = doc(db, PRODUCTS_COLLECTION, id);
    const docSnap = await getDoc(docRef);

    if (!docSnap.exists()) {
      return null;
    }

    const deletedProduct = {
      id: docSnap.id,
      ...docSnap.data(),
    };

    await deleteDoc(docRef);
    return deletedProduct;
  } catch (error) {
    throw wrapFirestoreError(error, `eliminar el producto con ID ${id}`);
  }
}
