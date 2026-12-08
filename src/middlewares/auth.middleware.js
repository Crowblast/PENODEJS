import jwt from 'jsonwebtoken';
import { AppError } from './error.middleware.js';

export function authenticateToken(req, res, next) {
  const authHeader = req.headers.authorization;

  if (!authHeader) {
    return next(
      new AppError('Acceso no autorizado: falta el encabezado Authorization con el Bearer token.', 401)
    );
  }

  const [scheme, token] = authHeader.split(' ');

  if (scheme !== 'Bearer' || !token) {
    return next(
      new AppError('Acceso no autorizado: el encabezado debe tener el formato "Bearer <token>".', 401)
    );
  }

  const jwtSecret = process.env.JWT_SECRET;
  if (!jwtSecret) {
    return next(
      new AppError('Configuración de seguridad incompleta: JWT_SECRET no está definido en el servidor.', 500)
    );
  }

  jwt.verify(token, jwtSecret, (err, decoded) => {
    if (err) {
      return next(
        new AppError('Acceso prohibido: el token es inválido o ha expirado.', 403)
      );
    }

    req.user = decoded;
    return next();
  });
}
