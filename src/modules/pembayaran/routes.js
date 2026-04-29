const express = require("express")
const router = express.Router()

const {
  getAllPembayaran,
  getPembayaranById,
  createPembayaran,
  updatePembayaran,
  deletePembayaran
} = require("./controller")

const { auth } = require("../../middlewares/authMiddleware/authMiddleware")
const role = require("../../middlewares/roleMiddleware/roleMiddleware")
const validate = require("../../middlewares/validator/validator")

const {
  validateCreatePembayaran,
  validateUpdatePembayaran
} = require("../../middlewares/middlewarePembayaran/middlewarePembayaran")

const { param } = require("express-validator")

const idValidator = [
  param("id").isUUID().withMessage("ID harus UUID")
]

router.get(
  "/",
  auth,
  role(["admin","super_admin","guru"]),
  getAllPembayaran
)

router.get(
  "/search/:id",
  auth,
  role(["admin","super_admin","guru"]),
  validate(idValidator),
  getPembayaranById
)

router.post(
  "/create",
  auth,
  role(["admin","super_admin"]),
  validate(validateCreatePembayaran),
  createPembayaran
)

router.put(
  "/update/:id",
  auth,
  role(["admin","super_admin"]),
  validate(validateUpdatePembayaran), 
  updatePembayaran
)

router.delete(
  "/delete/:id",
  auth,
  role(["admin","super_admin"]),
  validate(idValidator),
  deletePembayaran
)

module.exports = router