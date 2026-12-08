import * as authService from '../services/auth.service.js';

export async function login(req, res, next) {
  try {
    const authResult = await authService.loginUser(req.body || {});
    return res.status(200).json({
      message: 'Autenticación exitosa',
      ...authResult,
    });
  } catch (error) {
    return next(error);
  }
}
