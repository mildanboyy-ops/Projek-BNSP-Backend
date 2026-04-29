const router = require("express").Router();
const controller = require("./controller");

// agak straightforward aja biar gampang dipakai frontend
router.get("/provinces", controller.provinces);
router.get("/regencies/:provinceId", controller.regencies);
router.get("/districts/:regencyId", controller.districts);
router.get("/villages/:districtId", controller.villages);

module.exports = router;