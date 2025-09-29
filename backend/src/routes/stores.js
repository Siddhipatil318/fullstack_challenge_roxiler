
const express = require('express');
const router = express.Router();
const { Store, Rating, User } = require('../models');
const { authenticate, permit } = require('../middleware/auth');

router.get('/', authenticate, async (req, res) => {
  const { name, address, sortBy='name', sortDir='ASC' } = req.query;
  const where = {};
  const Op = require('sequelize').Op;
  if (name) where.name = { [Op.like ]: `%${name}%` };
  if (address) where.address = { [Op.like ]: `%${address}%` };
  const stores = await Store.findAll({ where, order: [[sortBy, sortDir]] });
  const out = await Promise.all(stores.map(async s => {
    const ratings = await Rating.findAll({ where: { storeId: s.id }});
    const avg = ratings.length ? (ratings.reduce((a,b)=>a+b.value,0)/ratings.length) : null;
    const userRatingObj = await Rating.findOne({ where: { storeId: s.id, userId: req.user.id }});
    const userRating = userRatingObj ? userRatingObj.value : null;
    return { ...s.toJSON(), averageRating: avg, userRating };
  }));
  res.json(out);
});

router.post('/:storeId/rate', authenticate, permit('user'), async (req, res) => {
  const { value } = req.body;
  const storeId = req.params.storeId;
  if (!value || value < 1 || value > 5) return res.status(400).json({ error: 'Rating must be 1-5' });
  const existing = await Rating.findOne({ where: { storeId, userId: req.user.id }});
  if (existing) {
    existing.value = value;
    await existing.save();
    return res.json(existing);
  } else {
    const rating = await Rating.create({ storeId, userId: req.user.id, value });
    return res.json(rating);
  }
});

router.get('/owner/:storeId/ratings', authenticate, permit('store_owner'), async (req, res) => {
  const storeId = req.params.storeId;
  const store = await Store.findByPk(storeId);
  if (!store) return res.status(404).json({ error: 'Store not found' });
  if (store.ownerId !== req.user.id) return res.status(403).json({ error: 'Not owner' });
  const ratings = await Rating.findAll({ where: { storeId }, include: [{ model: User, attributes: ['id','name','email'] }] });
  const avg = ratings.length ? (ratings.reduce((a,b)=>a+b.value,0)/ratings.length) : null;
  res.json({ averageRating: avg, ratings });
});

module.exports = router;
