const express = require('express');
const router = express.Router();
const products = require('../data/products');

router.get('/', (req, res) => {
  res.json(products.map(p => ({ id: p.id, name: p.name, price: p.price, slug: p.slug })));
});

router.get('/:id', (req, res) => {
  const p = products.find(x => x.id === req.params.id || x.slug === req.params.id);
  if (!p) return res.status(404).json({ error: 'Not found' });
  res.json(p);
});

module.exports = router;
