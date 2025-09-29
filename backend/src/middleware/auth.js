
const jwt = require('jsonwebtoken');
const { User } = require('../models');
const JWT_SECRET = process.env.JWT_SECRET || 'secret';

async function authenticate(req, res, next) {
  const auth = req.headers.authorization;
  if (!auth) return res.status(401).json({error:'Missing auth'});
  const parts = auth.split(' ');
  if (parts.length !== 2) return res.status(401).json({error:'Invalid auth'});
  const token = parts[1];
  try {
    const payload = jwt.verify(token, JWT_SECRET);
    const user = await User.findByPk(payload.id);
    if (!user) return res.status(401).json({error:'User not found'});
    req.user = user;
    next();
  } catch (err) {
    return res.status(401).json({error:'Invalid token'});
  }
}

function permit(...roles) {
  return (req, res, next) => {
    if (!req.user) return res.status(401).json({error:'Not authenticated'});
    if (!roles.includes(req.user.role)) return res.status(403).json({error:'Forbidden'});
    next();
  };
}

module.exports = { authenticate, permit };
