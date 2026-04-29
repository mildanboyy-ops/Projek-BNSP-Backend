const express = require('express');
const router = express.Router();
const { globalSearch } = require('./controller');
const { auth } = require('../../middlewares/authMiddleware/authMiddleware');

router.get('/', auth, globalSearch);

module.exports = router;
