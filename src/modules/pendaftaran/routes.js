const express = require('express');
const router = express.Router();

const {
  registerSiswa,
  getAllPendaftaran,
  approvePendaftaran,
  rejectPendaftaran
} = require('./controller');

const { auth } = require('../../middlewares/authMiddleware/authMiddleware');
const role = require('../../middlewares/roleMiddleware/roleMiddleware');

router.post('/', registerSiswa);

router.get('/', auth, role(['admin', 'super_admin']), getAllPendaftaran);
router.put('/approve/:uuid', auth, role(['admin', 'super_admin']), approvePendaftaran);
router.put('/reject/:uuid', auth, role(['admin', 'super_admin']), rejectPendaftaran);

module.exports = router;