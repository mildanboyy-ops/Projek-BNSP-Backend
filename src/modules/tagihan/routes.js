const express = require("express")
const router = express.Router()

const {
  getAllTagihan,
  getTagihanById,
  createTagihan,
  updateTagihan,
  deleteTagihan
} = require("./controller")

const { auth } = require("../../middlewares/authMiddleware/authMiddleware")
const role = require("../../middlewares/roleMiddleware/roleMiddleware")
const validate = require("../../middlewares/validator/validator")

const {
  validateCreateTagihan,
  validateUpdateTagihan
} = require("../../middlewares/middlewareTagihan/middlewareTagihan")

const { param } = require("express-validator")

const idValidator = [
  param("id").isUUID().withMessage("ID harus UUID")
]

router.get(
  "/",
  auth,
  role(["admin","super_admin"]),
  getAllTagihan
)

router.get(
  "/search/:id",
  auth,
  role(["admin","super_admin"]),
  validate(idValidator),
  getTagihanById
)

router.post(
  "/create",
  auth,
  role(["admin","super_admin"]),
  validate(validateCreateTagihan),
  createTagihan
)

router.put(
  "/update/:id",
  auth,
  role(["admin","super_admin"]),
  validate(validateUpdateTagihan),
  updateTagihan
)

router.delete(
  "/delete/:id",
  auth,
  role(["admin","super_admin"]),
  validate(idValidator),
  deleteTagihan
)

module.exports = router