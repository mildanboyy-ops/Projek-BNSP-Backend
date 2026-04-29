const express = require("express")
const router = express.Router()

const {
  getAllTugas,
  getTugasById,
  createTugas,
  updateTugas,
  deleteTugas,
} = require("./controller")

const { auth } = require("../../middlewares/authMiddleware/authMiddleware")
const role = require("../../middlewares/roleMiddleware/roleMiddleware")
const validate = require("../../middlewares/validator/validator")

const upload = require("../../middlewares/uploadMiddleware/uploadMiddleware")

const {
  createTugasValidator,
  updateTugasValidator
} = require("../../middlewares/middlewareTugas/middlewareTugas") 

const { param } = require("express-validator")

const idValidator = [
  param("id").isUUID().withMessage("ID harus UUID")
]

router.get("/", auth, role(["admin", "super_admin", "guru", "siswa"]), getAllTugas)

router.get(
  "/search/:id",
  auth,
  role(["admin", "super_admin", "guru", "siswa"]),
  validate(idValidator),
  getTugasById
)

router.post(
  "/create",
  auth,
  role(["guru", "admin", "super_admin"]),
  upload.single("file"),
  validate(createTugasValidator), 
  createTugas
)

router.put(
  "/update/:id",
  auth,
  role(["guru", "admin", "super_admin"]),
  upload.single("file"),
  validate([...idValidator, ...updateTugasValidator]), 
  updateTugas
)

router.delete(
  "/delete/:id",
  auth,
  role(["admin", "super_admin"]),
  validate(idValidator),
  deleteTugas
)

module.exports = router