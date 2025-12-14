const errorHandler = (err, req, res, next) => {
  console.error(err.stack);

  // Handle Multer Errors
  if (err.name === 'MulterError') {
    return res.status(400).json({ message: err.message });
  }

  // Default Error
  res.status(500).json({
    message: 'Internal Server Error',
    error: process.env.NODE_ENV === 'development' ? err.message : {}
  });
};

module.exports = errorHandler;