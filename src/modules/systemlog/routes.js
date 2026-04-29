const express = require('express');
const router = express.Router();
const { getAllLogs } = require('./controller');
const { auth } = require('../../middlewares/authMiddleware/authMiddleware');
const roleMiddleware = require('../../middlewares/roleMiddleware/roleMiddleware');

// Only super_admin and admin can view logs
router.get('/', auth, roleMiddleware(['super_admin', 'admin']), getAllLogs);

module.exports = router;
