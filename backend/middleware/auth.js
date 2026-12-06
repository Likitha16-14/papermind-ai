const jwt = require('jsonwebtoken');
const User = require('../models/User');

module.exports = async (req, res, next) => {
  const authorization = req.headers.authorization || '';
  const match = authorization.match(/^Bearer\s+(\S+)$/i);

  if (!match) {
    return res.status(401).json({ message: 'Authentication required' });
  }

  let data;
  try {
    data = jwt.verify(match[1], process.env.JWT_SECRET);
  } catch (error) {
    if (error instanceof jwt.TokenExpiredError) {
      return res.status(401).json({ message: 'Session expired. Please log in again.' });
    }

    if (error instanceof jwt.JsonWebTokenError) {
      return res.status(401).json({ message: 'Invalid authentication token. Please log in again.' });
    }

    return next(error);
  }

  try {
    req.user = await User.findById(data.id).select('-password');
  } catch (error) {
    return next(error);
  }

  if (!req.user) {
    return res.status(401).json({ message: 'User not found. Please log in again.' });
  }

  return next();
};
