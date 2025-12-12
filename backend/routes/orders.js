const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const authorize = require('../middleware/roles');
const Order = require('../models/Order');

// @route   POST api/orders
// @desc    Create an order
// @access  Private (Buyer)
router.post('/', [auth, authorize(['Buyer'])], async (req, res) => {
  const { products, deliverer } = req.body;

  try {
    const newOrder = new Order({
      buyer: req.user.id,
      products,
      deliverer,
    });

    const order = await newOrder.save();
    res.json(order);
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
    const orders = await Order.find({ buyer: req.user.id }).populate('products.product', 'name price');
    res.json(orders);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

module.exports = router;
