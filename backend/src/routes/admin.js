
const express = require('express');
const router = express.Router();
const { User, Store, Rating } = require('../models');
const { authenticate, permit } = require('../middleware/auth');
const bcrypt = require('bcrypt');

router.use(authenticate, permit('admin'));

router.get('/dashboard', async (req, res) => {
  const usersCount = await User.count();
  const storesCount = await Store.count();
  const ratingsCount = await Rating.count();
  res.json({ usersCount, storesCount, ratingsCount });
});

router.post('/stores', async (req, res) => {
  const { name, email, address, ownerId } = req.body;
  const store = await Store.create({ name, email, address, ownerId: ownerId || null });
  res.json(store);
});

router.post('/users', async (req, res) => {
  const { name, email, address, password, role } = req.body;
  if (!name || name.length < 20 || name.length > 60) return res.status(400).json({ error:'Name length must be 20-60 chars' });
  if (!password) return res.status(400).json({ error:'Password required' });
  const passwordHash = await bcrypt.hash(password, 10);
  const user = await User.create({ name, email, address, passwordHash, role: role || 'user' });
  res.json({ id: user.id, email: user.email, role: user.role });
});

router.get('/stores', async (req, res) => {
  const { name, email, address, sortBy='name', sortDir='ASC' } = req.query;
  const where = {};
  const Op = require('sequelize').Op;
  if (name) where.name = { [Op.like ]: `%${name}%` };
  if (email) where.email = { [Op.like ]: `%${email}%` };
  if (address) where.address = { [Op.like ]: `%${address}%` };
  const stores = await Store.findAll({ where, order: [[sortBy, sortDir]] });
  const result = await Promise.all(stores.map(async s => {
    const ratings = await Rating.findAll({ where: { storeId: s.id }});
    const avg = ratings.length ? (ratings.reduce((a,b)=>a+b.value,0)/ratings.length) : null;
    return { ...s.toJSON(), averageRating: avg };
  }));
  res.json(result);
});

router.get('/users', async (req, res) => {
  const { name, email, address, role, sortBy='name', sortDir='ASC' } = req.query;
  const where = {};
  const Op = require('sequelize').Op;
  if (name) where.name = { [Op.like ]: `%${name}%` };
  if (email) where.email = { [Op.like ]: `%${email}%` };
  if (address) where.address = { [Op.like ]: `%${address}%` };
  if (role) where.role = role;
  const users = await User.findAll({ where, order: [[sortBy, sortDir]] });
  res.json(users);
});

module.exports = router;
// inside admin.js (after other admin routes)
router.patch('/users/:id/role', async (req, res) => {
  const { id } = req.params;
  const { role } = req.body; // expected 'admin' | 'user' | 'store_owner'
  if (!['admin','user','store_owner'].includes(role)) return res.status(400).json({ error: 'Invalid role' });
  const user = await User.findByPk(id);
  if (!user) return res.status(404).json({ error: 'User not found' });
  user.role = role;
  await user.save();
  res.json({ id: user.id, email: user.email, role: user.role });
});
