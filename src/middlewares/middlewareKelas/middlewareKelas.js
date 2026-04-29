const { body } = require("express-validator")

const createKelasValidator = [
  body("name")
    .trim()
    .notEmpty().withMessage("Nama kelas wajib diisi")
    .isLength({ min: 2 }).withMessage("Nama kelas minimal 2 karakter"),

  body("tingkat")
    .notEmpty().withMessage("Tingkat wajib diisi")
    .isIn(["X", "XI", "XII"]).withMessage("Tingkat harus X, XI, atau XII"),

  body("jurusan")
    .trim()
    .notEmpty().withMessage("Jurusan wajib diisi")
]

const updateKelasValidator = [
  body("name")
    .optional()
    .trim()
    .isLength({ min: 2 }).withMessage("Nama kelas minimal 2 karakter"),

  body("tingkat")
    .optional()
    .isIn(["X", "XI", "XII"]).withMessage("Tingkat harus X, XI, atau XII"),

  body("jurusan")
    .optional()
    .trim()
]

module.exports = {
  createKelasValidator,
  updateKelasValidator
}