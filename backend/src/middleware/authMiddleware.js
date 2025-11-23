const jwt = require('jsonwebtoken');
const User = require('../models/User');

module.exports = async function (req, res, next) {
  const auth = req.headers.authorization || '';
  const token = auth.split(' ')[1];
  if (!token) return res.status(401).json({ message: 'No token' });
  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET);
    req.user = { id: payload.userId, orgId: payload.orgId };
    // optional: fetch user
    req.userDoc = await User.findById(payload.userId);
    next();
  } catch (err) {
    return res.status(401).json({ message: 'Invalid token' });
  }
};
EOF