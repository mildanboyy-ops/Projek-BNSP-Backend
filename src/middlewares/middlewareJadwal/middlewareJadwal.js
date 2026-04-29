const { body } = require("express-validator")

const createJadwalValidator = [
  body("guruId")
    .notEmpty().withMessage("guruId wajib diisi")
    .isInt().withMessage("guruId harus angka (integer ID)"),

  body("mapelId")
    .notEmpty().withMessage("mapelId wajib diisi")
    .isInt().withMessage("mapelId harus angka (integer ID)"),

  body("kelasId")
    .notEmpty().withMessage("kelasId wajib diisi")
    .isInt().withMessage("kelasId harus angka (integer ID)"),

  body("hari")
    .trim()
    .notEmpty().withMessage("Hari wajib diisi")
    .isIn(["senin", "selasa", "rabu", "kamis", "jumat", "sabtu"])
    .withMessage("Hari tidak valid"),

  body("jamMulai")
    .notEmpty().withMessage("Jam mulai wajib diisi")
    .matches(/^([01]\d|2[0-3]):([0-5]\d)$/)
    .withMessage("Format jam mulai HH:mm"),

  body("jamSelesai")
    .notEmpty().withMessage("Jam selesai wajib diisi")
    .matches(/^([01]\d|2[0-3]):([0-5]\d)$/)
    .withMessage("Format jam selesai HH:mm")
    .custom((value, { req }) => {
      if (value <= req.body.jamMulai) {
        throw new Error("Jam selesai harus setelah jam mulai")
      }
      return true
    })
]

const updateJadwalValidator = [
  body("guruId").optional().isInt().withMessage("guruId harus angka"),
  body("mapelId").optional().isInt().withMessage("mapelId harus angka"),
  body("kelasId").optional().isInt().withMessage("kelasId harus angka"),

  body("hari")
    .optional()
    .isIn(["senin", "selasa", "rabu", "kamis", "jumat", "sabtu"])
    .withMessage("Hari tidak valid"),

  body("jamMulai")
    .optional()
    .matches(/^([01]\d|2[0-3]):([0-5]\d)$/)
    .withMessage("Format jam mulai HH:mm"),

  body("jamSelesai")
    .optional()
    .matches(/^([01]\d|2[0-3]):([0-5]\d)$/)
    .withMessage("Format jam selesai HH:mm")
]

module.exports = {
  createJadwalValidator,
  updateJadwalValidator
}