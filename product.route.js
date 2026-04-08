const express = require('express');
const router = express.Router();
const {createProduct, getProducts, getProductByName, getProductById, updateProduct, deleteProduct} = require('../controllers/product.controller.js');

router.post('/', createProduct);
router.get('/:name', getProductByName);
router.get('/:id', getProductById);
router.get('/', getProducts);
router.put('/:id', updateProduct);
router.delete('/:id', deleteProduct);

module.exports = router;