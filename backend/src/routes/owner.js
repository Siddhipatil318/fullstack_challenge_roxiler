// backend/src/routes/owner.js
const express = require('express');
const router = express.Router();
const { Store, Rating, User } = require('../models');
const { authenticate, permit } = require('../middleware/auth');

// Get my store (owner)
router.get('/my-store', authenticate, permit('store_owner'), async (req, res) => {
  const ownerId = req.user.id;
  const store = await Store.findOne({ where: { ownerId }});
  if (!store) return res.status(404).json({ error: 'No store found for this owner' });
  const ratings = await Rating.findAll({ where: { storeId: store.id }, include: [{ model: User, attributes: ['id','name','email'] }] });
  res.json({ store, ratings });
});

// Update my store
router.put('/my-store', authenticate, permit('store_owner'), async (req, res) => {
  const ownerId = req.user.id;
  const store = await Store.findOne({ where: { ownerId }});
  if (!store) return res.status(404).json({ error: 'No store found for this owner' });
  const { name, email, address } = req.body;
  store.name = name ?? store.name;
  store.email = email ?? store.email;
  store.address = address ?? store.address;
  await store.save();
  res.json(store);
});

// Owner respond to a rating
router.post('/my-store/ratings/:ratingId/respond', authenticate, permit('store_owner'), async (req, res) => {
  const ownerId = req.user.id;
  const ratingId = req.params.ratingId;
  const store = await Store.findOne({ where: { ownerId }});
  if (!store) return res.status(404).json({ error: 'No store found for this owner' });
  const rating = await Rating.findByPk(ratingId);
  if (!rating || rating.storeId !== store.id) return res.status(404).json({ error: 'Rating not found' });
  rating.response = req.body.response;
  await rating.save();
  res.json(rating);
});

module.exports = router;
