import { signInWithEmailAndPassword } from 'firebase/auth';
import { auth, isFirebaseConfigured } from '../config/firebase.config.js';
import { AppError } from '../middlewares/error.middleware.js';

const INVALID_CREDENTIAL_CODES = new Set([
  'auth/invalid-credential',
  'auth/invalid-email',
  'auth/user-not-found',
  'auth/wrong-password',
  'auth/user-disabled',
]);

export async function authenticateUser(email, password) {
  if (!isFirebaseConfigured()) {
    throw new AppError(
      'Servicio de autenticación no configurado: completa las credenciales reales de Firebase en .env.',
      500
    );
  }

  try {
    const userCredential = await signInWithEmailAndPassword(auth, email.trim(), password);
    const { user } = userCredential;

    return {
      id: user.uid,
      email: user.email,
      role: 'admin',
    };
  } catch (error) {
    if (INVALID_CREDENTIAL_CODES.has(error.code)) {
      return null;
    }

    if (error.code === 'auth/too-many-requests') {
      throw new AppError(
        'Demasiados intentos fallidos de inicio de sesión. Intenta nuevamente más tarde.',
        401
      );
    }

    console.error('[Firebase Auth error]:', error);
    throw new AppError(
      'Error al comunicarse con el servicio de autenticación de Firebase.',
      500
    );
  }
}
