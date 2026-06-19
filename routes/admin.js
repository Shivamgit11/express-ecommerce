const path = require('path');

const express = require('express');

const { getAddProduct } = require('../controllers/product');
const productControllers = require('../controllers/product')

const router = express.Router();

const products = [];

router.get('/add-product', productControllers.getAddProduct);


router.post('/add-product', productControllers.postAddProduct);

exports.routes = router;
exports.products = products;
