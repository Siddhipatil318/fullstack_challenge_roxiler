
const express = require('express');
const router = express.Router();
const { User } = require('../models');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

const JWT_SECRET = process.env.JWT_SECRET || 'secret';

// Signup (normal user)
router.post('/signup', async (req, res) => {
  try {
    const { name, email, address, password } = req.body;
    if (!name || name.length < 10 || name.length > 60) {return res.status(400).json({ error: 'Name must be 10-60 chars' });}
    if (address && address.length > 400) return res.status(400).json({ error:'Address too long' });
    if (!password || password.length < 8 || password.length > 16) return res.status(400).json({ error:'Password must be 8-16 chars' });
    if (!/[A-Z]/.test(password) || !/[^A-Za-z0-9]/.test(password)) return res.status(400).json({ error:'Password must include uppercase and special char' });
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) return res.status(400).json({ error:'Invalid email' });

    const existing = await User.findOne({ where: { email }});
    if (existing) return res.status(400).json({ error: 'Email already registered' });

    const passwordHash = await bcrypt.hash(password, 10);
    const user = await User.create({ name, email, address, passwordHash, role: 'user' });
    return res.json({ id: user.id, email: user.email });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ where: { email }});
    if (!user) return res.status(401).json({ error: 'Invalid credentials' });
    const ok = await bcrypt.compare(password, user.passwordHash);
    if (!ok) return res.status(401).json({ error: 'Invalid credentials' });
    const token = jwt.sign({ id: user.id, role: user.role }, JWT_SECRET, { expiresIn: '8h' });
    res.json({ token, role: user.role, userId: user.id });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;
