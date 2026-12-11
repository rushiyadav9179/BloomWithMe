import type {
  Request,
  Response,
  NextFunction,
} from 'express';

export function notFound(
  _req: Request,
  res: Response,
) {
  res.status(404).json({
    success: false,
    message: 'Route not found',
  });
}

export function errorHandler(
  error: unknown,
  _req: Request,
  res: Response,
  next: NextFunction,
) {
  if (res.headersSent) {
    next(error);
    return;
  }

  console.error('[API Error]', error);

  const status =
    typeof error === 'object' &&
    error !== null &&
    'status' in error &&
    typeof error.status === 'number' &&
    error.status >= 400 &&
    error.status < 500
      ? error.status
      : 500;

  res.status(status).json({
    success: false,
    message: status === 500
      ? 'Internal server error'
      : 'Invalid request',
  });
}