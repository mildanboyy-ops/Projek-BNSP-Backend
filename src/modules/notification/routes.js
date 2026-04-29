const express = require('express');
const router = express.Router();
const { getMyNotifications, markAsRead } = require('./controller');
const { auth } = require('../../middlewares/authMiddleware/authMiddleware');

router.get('/', auth, getMyNotifications);
router.put('/read/:uuid', auth, markAsRead);

module.exports = router;
