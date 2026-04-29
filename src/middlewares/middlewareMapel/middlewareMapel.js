const { body } = require("express-validator")

const createMapelValidator = [
  body("name")
    .trim()
    .notEmpty().withMessage("Nama mapel wajib diisi")
    .isLength({ min: 3 }).withMessage("Nama mapel minimal 3 karakter"),

  body("kodeMapel")
    .trim()
    .notEmpty().withMessage("Kode mapel wajib diisi")
]

const updateMapelValidator = [
  body("name")
    .optional()
    .trim()
    .isLength({ min: 3 }).withMessage("Nama mapel minimal 3 karakter"),

  body("kodeMapel")
    .optional()
    .trim()
]

module.exports = {
  createMapelValidator,
  updateMapelValidator
}