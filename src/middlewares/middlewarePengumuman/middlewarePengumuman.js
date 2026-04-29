const { body } = require("express-validator")

const createPengumumanValidator = [
  body("title")
    .trim()
    .notEmpty().withMessage("Judul pengumuman wajib diisi")
    .isLength({ min: 5, max: 255 }).withMessage("Judul 5 - 255 karakter"),

  body("content")
    .trim()
    .notEmpty().withMessage("Isi pengumuman wajib diisi")
    .isLength({ min: 10 }).withMessage("Isi minimal 10 karakter"),

  body("createdById")
    .notEmpty().withMessage("createdById wajib diisi")
    .isInt().withMessage("createdById harus angka"),

  body("createdByType")
    .notEmpty().withMessage("createdByType wajib diisi")
    .isIn(["guru", "admin"]).withMessage("createdByType harus guru atau admin")
]

const updatePengumumanValidator = [
  body("title")
    .optional()
    .trim()
    .isLength({ min: 5, max: 255 }).withMessage("Judul 5 - 255 karakter"),

  body("content")
    .optional()
    .trim()
    .isLength({ min: 10 }).withMessage("Isi minimal 10 karakter"),

  body("priority")
    .optional()
    .isIn(["low", "normal", "high", "urgent"]).withMessage("Priority harus: low, normal, high, atau urgent"),

  body("target")
    .optional()
    .isIn(["all", "guru", "siswa", "admin"]).withMessage("Target harus: all, guru, siswa, atau admin")
]

module.exports = {
  createPengumumanValidator,
  updatePengumumanValidator
}