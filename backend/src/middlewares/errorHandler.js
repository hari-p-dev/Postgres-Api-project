const errorHandler = (err, req, res, next) => {
  console.error(err.stack);

  // PostgreSQL errors
  if (err.code === "23505") {
    return res.status(400).json({
      success: false,
      message: "Duplicate key error",
      error: err.detail,
    });
  }

  if (err.code === "23503") {
    return res.status(400).json({
      success: false,
      message: "Foreign key constraint violation",
      error: err.detail,
    });
  }

  // Default error
  res.status(err.statusCode || 500).json({
    success: false,
    message: err.message || "Server Error",
    ...(process.env.NODE_ENV === "development" && { stack: err.stack }),
  });
};

module.exports = errorHandler;
