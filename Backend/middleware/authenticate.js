const jwt = require('jsonwebtoken');
const { JWT_SECRET } = require('../config/auth');

const authenticateToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];
  if (!token) return res.status(401).json({ message: 'Access denied, token missing!' });

  jwt.verify(token, JWT_SECRET, (err, user) => {
    if (err) return res.status(403).json({ message: 'Invalid token!' });
    req.user = user; // { id, role }
    next();
  });
};

module.exports = authenticateToken;
