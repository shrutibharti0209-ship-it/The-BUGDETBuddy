const bcrypt = require('bcrypt');
const { User } = require('../models');
// Register
exports.registerUser = async (req, res) => {
  try {
    const { username, password } = req.body;
    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await User.create({ username, password: hashedPassword });
    res.json({ message: 'User registered successfully!', userId: user.id });
  } catch (err) {
    res.status(400).json({ error: 'Username already exists or error' });
  }
};

// Login

exports.loginUser = async (req, res) => {
  try {
    const { username, password } = req.body;
    // console.log("login requested", username, password);
    // Find user by username
    const user = await User.findOne({ where: { username } });

    if (!user) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    // 🔐 Compare entered password with hashed password
    const isValid = await bcrypt.compare(password, user.password);
    // console.log("password valid?", isValid);
    if (!isValid) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    res.json({ message: 'Login successful!', userId: user.id, username: user.username });
  } catch (err) {
    res.status(500).json({ error: 'Login error' });
  }
};

// Get all users
exports.getAllUsers = async (req, res) => {
  try {
    const users = await User.findAll({ attributes: ['id', 'username'] });
    res.json({ users });
  } catch (err) {
    // console.log("login error:", err);
    res.status(500).json({ error: 'Error fetching users' });
  }
};
