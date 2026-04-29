const express = require('express');
const router = express.Router();
const { getSettings, updateSetting } = require('./controller');
const { auth } = require('../../middlewares/authMiddleware/authMiddleware');
const role = require('../../middlewares/roleMiddleware/roleMiddleware');

router.get('/', auth, getSettings);
router.post('/update', auth, role(['super_admin', 'admin']), updateSetting);

module.exports = router;
