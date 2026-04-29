const router = require("express").Router()

const {
  getAllGuru,
  getGuruByUuid,
  createGuru,
  updateGuru,
  deleteGuru
} = require("./controller.js")

const { auth } = require("../../middlewares/authMiddleware/authMiddleware")
const role = require("../../middlewares/roleMiddleware/roleMiddleware")
const validate = require("../../middlewares/validator/validator")

const {
  createGuruValidator,
  updateGuruValidator
} = require("../../middlewares/middlewareGuru/middlewareGuru")

const { param } = require("express-validator")

const uuidValidator = [
  param("uuid").isUUID().withMessage("ID harus format UUID")
]

router.get(
  "/",
  auth,
  role(["admin","super_admin"]),
  getAllGuru
)

router.get(
  "/search/:uuid",
  auth,
  role(["admin","super_admin","guru"]),
  validate(uuidValidator),
  getGuruByUuid
)

router.post(
  "/create",
  auth,
  role(["admin","super_admin"]),
  validate(createGuruValidator),
  createGuru
)

router.put(
  "/update/:uuid",
  auth,
  role(["admin","super_admin"]),
  validate([...uuidValidator, ...updateGuruValidator]),
  updateGuru
)

router.delete(
  "/delete/:uuid",
  auth,
  role(["admin","super_admin"]),
  validate(uuidValidator),
  deleteGuru
)

module.exports = router