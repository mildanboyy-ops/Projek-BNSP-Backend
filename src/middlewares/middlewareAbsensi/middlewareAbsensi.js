const { body } = require("express-validator")

const createAbsensiValidator = [
  body("siswaId")
    .notEmpty().withMessage("siswaId wajib diisi")
    .isInt().withMessage("siswaId harus angka (integer ID)"),

  body("status")
    .trim()
    .notEmpty().withMessage("Status wajib diisi")
    .isIn(["hadir", "izin", "sakit", "alpha"])
    .withMessage("Status harus salah satu: hadir, izin, sakit, alpha"),

  body("tanggal")
    .notEmpty().withMessage("Tanggal wajib diisi")
    .isDate().withMessage("Format tanggal tidak valid (YYYY-MM-DD)")
]

const updateAbsensiValidator = [
  body("siswaId")
    .optional()
    .isInt().withMessage("siswaId harus angka (integer ID)"),

  body("status")
    .optional()
    .trim()
    .isIn(["hadir", "izin", "sakit", "alpha"])
    .withMessage("Status harus salah satu: hadir, izin, sakit, alpha"),

  body("tanggal")
    .optional()
    .isDate().withMessage("Format tanggal tidak valid (YYYY-MM-DD)")
]

module.exports = {
  createAbsensiValidator,
  updateAbsensiValidator
}