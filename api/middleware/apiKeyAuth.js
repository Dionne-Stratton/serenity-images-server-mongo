const apiKeyAuth = (req, res, next) => {
  const apiKey = req.headers['x-api-key'] || req.headers['authorization'];
  const validApiKey = process.env.API_KEY;

  if (!validApiKey) {
    return res.status(500).json({ 
      error: 'Server configuration error: API key not set' 
    });
  }

  if (!apiKey || apiKey !== validApiKey) {
    return res.status(401).json({ 
      error: 'Unauthorized: Invalid or missing API key' 
    });
  }

  next();
};

module.exports = apiKeyAuth;

