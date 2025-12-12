const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const authorize = require('../middleware/roles');
const { Order, Product } = require('../models');

// @route   POST api/orders
// @desc    Create an order
// @access  Private (Buyer)
router.post('/', [auth, authorize(['Buyer'])], async (req, res) => {
  const { products, delivererId } = req.body;

  try {
    const newOrder = await Order.create({
      buyerId: req.user.id,
      delivererId,
    });

    if (products && products.length > 0) {
      const productIds = products.map(p => p.id);
      const productInstances = await Product.findAll({ where: { id: productIds } });
      await newOrder.addProducts(productInstances);
    }

    res.json(newOrder);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

// @route   GET api/orders
// @desc    Get all orders for a user
// @access  Private
router.get('/', auth, async (req, res) => {
  try {
    const orders = await Order.findAll({
      where: { buyerId: req.user.id },
      include: [{
        model: Product,
        attributes: ['name', 'price'],
        through: { attributes: [] } // Exclude join table attributes
      }]
    });
    res.json(orders);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

module.exports = router;
