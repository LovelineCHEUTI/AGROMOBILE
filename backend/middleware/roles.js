const User = require('../models/User');

const authorize = (roles) => async (req, res, next) => {
  try {
    const user = await User.findById(req.user.id);

    if (!roles.includes(user.role)) {
      return res.status(401).json({ msg: 'Not authorized' });
    }
    next();
  } catch (err) {
    res.status(500).send('Server Error');
  }
};

module.exports = authorize;
