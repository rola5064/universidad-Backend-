export const notFound = (req, res) => {
  res.status(404).json({
    success: false,
    message: "Ruta no encontrada",
  });
};

export const errorHandler = (error, req, res, next) => {
  const statusCode =
    error.statusCode || error.status || 500;

  console.error(error.message);

  res.status(statusCode).json({
    success: false,
    message:
      statusCode === 500
        ? "Error interno del servidor"
        : error.message,
  });
};

