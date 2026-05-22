const IS_PROD = process.env.NODE_ENV === 'production';

const errorHandler = (err, req, res, next) => {
  const statusCode = res.statusCode && res.statusCode !== 200 ? res.statusCode : 500;

  // Always log full error server-side for debugging
  console.error(`[ERROR] ${req.method} ${req.path} → ${statusCode}: ${err.message}`);
  if (!IS_PROD) console.error(err.stack);

  // Never expose stack traces or internal error details to clients
  res.status(statusCode).json({
    message: IS_PROD
      ? (statusCode < 500 ? err.message : 'An internal server error occurred')
      : err.message,
    // Only expose validation errors (safe, user-facing) — nothing else
    errors: err.errors || undefined,
    // Stack only in dev
    ...(IS_PROD ? {} : { stack: err.stack }),
  });
};

export default errorHandler;
