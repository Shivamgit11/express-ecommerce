const path = require('path');

const express = require('express');

const productControllers = require('../controllers/product')


const router = express.Router();

router.get('/', productControllers.getProdcuts);

module.exports = router;
