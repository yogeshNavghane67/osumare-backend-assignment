function errorHandler(err, req, res, next) {
  
  // check for invalid json
  if (err instanceof SyntaxError && err.status === 400 && 'body' in err) {
    return res.status(400).json({
      error: 'Invalid JSON payload.'
    });
  }

  console.log('Error:', err);
  res.status(500).json({
    error: 'Something went wrong on the server.'
  });
}

module.exports = errorHandler;