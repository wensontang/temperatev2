const express = require('express');
const cors = require('cors');
const productsRouter = require('./routes/products');

const app = express();
app.use(cors());
app.use(express.json());

app.use('/api/products', productsRouter);
const ordersRouter = require('./routes/orders')
app.use('/api/orders', ordersRouter)

app.post('/api/customizations', (req, res) => {
  // In-memory stub for customization saves
  const customization = req.body || {};
  customization.id = Math.random().toString(36).slice(2, 9);
  // In production this would be persisted
  res.status(201).json({ ok: true, customization });
});

const port = process.env.PORT || 4000;
app.listen(port, () => console.log(`Temperate backend listening on ${port}`));
