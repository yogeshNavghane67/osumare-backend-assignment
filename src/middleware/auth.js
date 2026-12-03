const API_KEY = process.env.API_KEY || 'osumare-secret-key-2026';

function requireApiKey(req, res, next) {
  const key = req.header('x-api-key');

  if (!key) {
    return res.status(401).json({
      error: 'Unauthorized: Missing x-api-key header.'
    });
  }

  if (key !== API_KEY) {
    return res.status(403).json({
      error: 'Forbidden: Invalid API key.'
    });
  }

  next();
}

module.exports = requireApiKey;