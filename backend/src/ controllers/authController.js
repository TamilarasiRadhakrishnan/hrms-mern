const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const Organisation = require('../models/Organisation');
const User = require('../models/User');
const Log = require('../models/Log');

exports.registerOrg = async (req, res) => {
  try {
    const { orgName, adminName, email, password } = req.body;
    if (!orgName || !email || !password) return res.status(400).json({ message: 'Missing fields' });

    // create organisation
    const org = new Organisation({ name: orgName });
    await org.save();

    const salt = await bcrypt.genSalt(10);
    const hash = await bcrypt.hash(password, salt);

    const user = new User({ organisation: org._id, name: adminName, email, password: hash, role: 'admin' });
    await user.save();

    await Log.create({ organisation: org._id, user: user._id, action: 'organisation_created', meta: { orgName } });

    const token = jwt.sign({ userId: user._id, orgId: org._id }, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES_IN || '8h' });
    res.status(201).json({ token, user: { id: user._id, email: user.email, name: user.name }});
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user) return res.status(401).json({ message: 'Invalid credentials' });

    const match = await bcrypt.compare(password, user.password);
    if (!match) return res.status(401).json({ message: 'Invalid credentials' });

    await Log.create({ organisation: user.organisation, user: user._id, action: 'user_logged_in' });

    const token = jwt.sign({ userId: user._id, orgId: user.organisation }, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES_IN || '8h' });
    res.json({ token, user: { id: user._id, email: user.email, name: user.name }});
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};
EOF