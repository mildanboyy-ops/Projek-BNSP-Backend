const express = require('express');
const router = express.Router();

const { getDashboardStats } = require('./controller');
const { auth } = require('../../middlewares/authMiddleware/authMiddleware');
const role = require('../../middlewares/roleMiddleware/roleMiddleware');

router.get('/stats', auth, role(['admin', 'super_admin', 'guru']), getDashboardStats);

module.exports = router;