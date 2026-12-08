import jwt from 'jsonwebtoken';
import { authenticateUser } from '../models/users.model.js';
import { AppError } from '../middlewares/error.middleware.js';

export async function loginUser({ email, password }) {
  if (!email || !password || typeof email !== 'string' || typeof password !== 'string') {
    throw new AppError('Solicitud inválida: debes proporcionar "email" y "password".', 400);
  }

  const user = await authenticateUser(email, password);

  if (!user) {
    throw new AppError('Credenciales inválidas: email o contraseña incorrectos.', 401);
  }

  const jwtSecret = process.env.JWT_SECRET;
  if (!jwtSecret) {
    throw new AppError('Configuración de seguridad incompleta: JWT_SECRET no está definido.', 500);
  }

  const expiresIn = process.env.JWT_EXPIRES_IN || '1h';
  const payload = {
    id: user.id,
    email: user.email,
    role: user.role,
  };

  const accessToken = jwt.sign(payload, jwtSecret, { expiresIn });

  return {
    token: `Bearer ${accessToken}`,
    accessToken,
    tokenType: 'Bearer',
    expiresIn,
    user: {
      id: user.id,
      email: user.email,
      role: user.role,
    },
  };
}
