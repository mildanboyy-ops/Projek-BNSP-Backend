const { body } = require("express-validator")

const createTugasValidator = [
  body("title")
    .trim()
    .notEmpty().withMessage("Judul tugas wajib diisi")
    .isLength({ min: 5, max: 100 }).withMessage("Judul 5 - 100 karakter"),

  body("deadlineAt")
    .notEmpty().withMessage("Deadline wajib diisi")
    .isISO8601().withMessage("Format deadline harus tanggal valid (ISO8601)")
    .custom((value) => {
      const now = new Date()
      const inputDate = new Date(value)
      if (inputDate < now) {
        throw new Error("Deadline tidak boleh di masa lalu")
      }
      return true
    }),

  body("guruId")
    .notEmpty().withMessage("guruId wajib diisi")
    .isInt().withMessage("guruId harus angka"),

  body("mapelId")
    .notEmpty().withMessage("mapelId wajib diisi")
    .isInt().withMessage("mapelId harus angka"),

  body("kelasId")
    .notEmpty().withMessage("kelasId wajib diisi")
    .isInt().withMessage("kelasId harus angka"),

  body("siswaId")
    .notEmpty().withMessage("siswaId wajib diisi")
    .isInt().withMessage("siswaId harus angka")
]

const updateTugasValidator = [
  body("title")
    .optional()
    .trim()
    .isLength({ min: 5, max: 100 }).withMessage("Judul 5 - 100 karakter"),

  body("description")
    .optional()
    .trim()
    .isLength({ min: 10 }).withMessage("Deskripsi minimal 10 karakter"),

  body("deadlineAt")
    .optional()
    .isISO8601().withMessage("Format deadline harus tanggal valid (ISO8601)")
]

module.exports = {
  createTugasValidator,
  updateTugasValidator
}