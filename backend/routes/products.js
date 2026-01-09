const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const authorize = require('../middleware/roles');
const { check, validationResult } = require('express-validator');
const { Product, User } = require('../models');

// @route   GET api/products
// @desc    Get all products
// @access  Public
router.get('/', async (req, res) => {
  try {
    const products = await Product.findAll({
      include: [{
        model: User,
        as: 'farmer',
        attributes: ['name']
      }]
    });
    res.json(products);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

// @route   POST api/products
// @desc    Create a product
// @access  Private (Farmer)
router.post(
  '/',
  [
    auth,
    authorize(['Farmer']),
    [
      check('name', 'Name is required').not().isEmpty(),
      check('description', 'Description is required').not().isEmpty(),
      check('price', 'Price is required').isNumeric(),
      check('quantity', 'Quantity is required').isNumeric(),
    ],
  ],
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { name, description, price, quantity } = req.body;

    try {
      const newProduct = await Product.create({
        name,
        description,
        price,
        quantity,
        farmerId: req.user.id,
      });

      res.json(newProduct);
    } catch (err) {
      console.error(err.message);
      res.status(500).send('Server Error');
    }
  }
);

// @route   PUT api/products/:id
// @desc    Update a product
// @access  Private (Farmer)
router.put('/:id', auth, async (req, res) => {
  const { name, description, price, quantity } = req.body;

  try {
    let product = await Product.findByPk(req.params.id);

    if (!product) {
      return res.status(404).json({ msg: 'Product not found' });
    }

    // Ensure the user updating the product is the farmer who created it
    if (product.farmerId !== req.user.id) {
      return res.status(401).json({ msg: 'Not authorized' });
    }

    product.name = name;
    product.description = description;
    product.price = price;
    product.quantity = quantity;

    await product.save();

    res.json(product);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

// @route   DELETE api/products/:id
// @desc    Delete a product
// @access  Private (Farmer)
router.delete('/:id', auth, async (req, res) => {
  try {
    let product = await Product.findByPk(req.params.id);

    if (!product) {
      return res.status(404).json({ msg: 'Product not found' });
    }

    // Ensure the user deleting the product is the farmer who created it
    if (product.farmerId !== req.user.id) {
      return res.status(401).json({ msg: 'Not authorized' });
    }

    await product.destroy();

    res.json({ msg: 'Product removed' });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

module.exports = router;
