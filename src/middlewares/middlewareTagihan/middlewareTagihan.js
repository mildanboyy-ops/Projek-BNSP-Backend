const { body, param } = require("express-validator")

const validateCreateTagihan = [
  body("siswaId")
    .notEmpty().withMessage("siswaId wajib diisi")
    .isInt().withMessage("siswaId harus angka"),

  body("bulan")
    .notEmpty().withMessage("bulan wajib diisi")
    .isString().withMessage("bulan harus string"),

  body("tahun")
    .notEmpty().withMessage("tahun wajib diisi")
    .isInt().withMessage("tahun harus angka"),

  body("jumlah")
    .notEmpty().withMessage("jumlah tagihan wajib diisi")
    .isNumeric().withMessage("jumlah harus angka"),

  body("status")
    .optional()
    .isIn(["UNPAID", "PAID"]).withMessage("Status harus UNPAID atau PAID")
]

const validateUpdateTagihan = [
  param("id")
    .isUUID().withMessage("ID harus UUID"),

  body("jumlah")
    .optional()
    .isNumeric().withMessage("jumlah harus angka"),

  body("status")
    .optional()
    .isIn(["UNPAID", "PAID"]).withMessage("Status harus UNPAID atau PAID"),

  body("jatuhTempo")
    .optional()
    .isISO8601().withMessage("Format tanggal jatuh tempo tidak valid")
]

const validateIdTagihan = [
  param("id")
    .isUUID().withMessage("ID harus UUID")
]

module.exports = {
  validateCreateTagihan,
  validateUpdateTagihan,
  validateIdTagihan
}