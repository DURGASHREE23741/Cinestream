const jwt = require('jsonwebtoken');
const { query } = require('../config/db');

const verifyToken = async (req, res, next) => {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ message: 'Access denied. No token provided.' });
  }
  const token = authHeader.split(' ')[1];
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const [rows] = await query(
      'SELECT id, name, email, role, subscription FROM users WHERE id = ?',
      [decoded.userId]
    );
    if (!rows || rows.length === 0) {
      return res.status(401).json({ message: 'User not found.' });
    }
    req.user = rows[0];
    next();
  } catch (err) {
    return res.status(401).json({ message: 'Invalid or expired token.' });
  }
};

module.exports = { verifyToken };
