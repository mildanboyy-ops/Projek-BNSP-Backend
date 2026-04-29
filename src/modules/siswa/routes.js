const express = require("express")
const router = express.Router()

const {
  getAllSiswa,
  getSiswaByUuid,
  createSiswa,
  updateSiswa,
  deleteSiswa
} = require("./controller")

const { auth } = require("../../middlewares/authMiddleware/authMiddleware")
const role = require("../../middlewares/roleMiddleware/roleMiddleware")
const validate = require("../../middlewares/validator/validator")

const {
  createSiswaValidator,
  updateSiswaValidator
} = require("../../middlewares/middlewareSiswa/middlewareSiswa")

const { param } = require("express-validator")

const uuidValidator = [
  param("uuid").isUUID().withMessage("ID harus format UUID")
]

router.get(
  "/",
  auth,
  role(["admin", "super_admin", "guru", "siswa"]),
  getAllSiswa
)

router.get(
  "/search/:uuid",
  auth,
  role(["admin", "super_admin", "guru", "siswa"]),
  validate(uuidValidator),
  getSiswaByUuid
)

router.post(
  "/create",
  auth,
  role(["admin", "super_admin", "guru"]),
  validate(createSiswaValidator),
  createSiswa
)

router.put(
  "/update/:uuid",
  auth,
  role(["admin", "super_admin", "guru"]),
  validate([...uuidValidator, ...updateSiswaValidator]),
  updateSiswa
)

router.delete(
  "/delete/:uuid",
  auth,
  role(["admin", "super_admin", "guru"]),
  validate(uuidValidator),
  deleteSiswa
)

module.exports = router