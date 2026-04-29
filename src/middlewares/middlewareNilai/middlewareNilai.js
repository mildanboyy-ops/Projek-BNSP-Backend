const { body } = require("express-validator")

const createNilaiValidator = [
  body("siswaId")
    .notEmpty().withMessage("siswaId wajib diisi")
    .isInt().withMessage("siswaId harus angka (integer ID)"),

  body("guruId")
    .notEmpty().withMessage("guruId wajib diisi")
    .isInt().withMessage("guruId harus angka (integer ID)"),

  body("mapelId")
    .notEmpty().withMessage("mapelId wajib diisi")
    .isInt().withMessage("mapelId harus angka (integer ID)"),

  body("nilai")
    .notEmpty().withMessage("Nilai wajib diisi")
    .isFloat({ min: 0, max: 100 }).withMessage("Nilai harus antara 0 - 100")
    .toFloat(),

  body("semester")
    .notEmpty().withMessage("Semester wajib diisi")
    .isIn(["ganjil", "genap"]).withMessage("Semester harus ganjil atau genap"),

  body("tahunAjaran")
    .trim()
    .notEmpty().withMessage("Tahun ajaran wajib diisi")
]

const updateNilaiValidator = [
  body("nilai")
    .optional()
    .isFloat({ min: 0, max: 100 }).withMessage("Nilai harus antara 0 - 100")
    .toFloat(),

  body("semester")
    .optional()
    .isIn(["ganjil", "genap"]).withMessage("Semester harus ganjil atau genap"),

  body("jenis")
    .optional()
    .isIn(["harian", "tugas", "uts", "uas"]).withMessage("Jenis harus: harian, tugas, uts, atau uas")
]

module.exports = {
  createNilaiValidator,
  updateNilaiValidator
}