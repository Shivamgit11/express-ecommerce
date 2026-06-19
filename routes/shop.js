const path = require('path');

const express = require('express');

const productControllers = require('../controllers/product')


const router = express.Router();

router.get('/', productControllers.getProdcuts);
router.get('/contact-us', productControllers.getContactUs);
router.post('/contact-us', productControllers.postContactUs)
module.exports = router;
