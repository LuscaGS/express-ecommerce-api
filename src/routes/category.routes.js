const express = require('express');
const router = express.Router();
const { createCategory, getCategories } = require('../controllers/category.controller');
const authMiddleware = require('../middlewares/auth.middleware');

router.post('/', authMiddleware, createCategory);
router.get('/', authMiddleware, getCategories);

module.exports = router;