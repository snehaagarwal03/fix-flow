export function errorHandler(error, req, res, next) {
  if (res.headersSent) return next(error);
  const status = error.status || 500;
  res
    .status(status)
    .json({
      error: status >= 500 ? "Internal server error" : "Invalid request",
    });
}
