export class AppError extends Error {
  constructor(message, statusCode = 500, details = null) {
    super(message);
    this.name = 'AppError';
    this.statusCode = statusCode;
    this.details = details;
  }
}

export function notFoundHandler(req, res) {
  res.status(404).json({
    error: 'Ruta no encontrada',
    message: `El recurso ${req.method} ${req.originalUrl} no existe en este servidor.`,
  });
}

export function errorHandler(err, req, res, _next) {
  // Error de sintaxis en el JSON enviado por el cliente (body-parser)
  if (err instanceof SyntaxError && err.status === 400 && 'body' in err) {
    return res.status(400).json({
      error: 'Solicitud inválida',
      message: 'El cuerpo de la petición contiene JSON con formato inválido.',
    });
  }

  if (err instanceof AppError) {
    const payload = {
      error: err.message,
    };
    if (err.details) {
      payload.details = err.details;
    }
    return res.status(err.statusCode).json(payload);
  }

  console.error('[Error no controlado]:', err);

  return res.status(500).json({
    error: 'Error interno del servidor',
    message: 'Ocurrió un error inesperado al procesar la solicitud o comunicarse con el servicio de datos.',
  });
}
