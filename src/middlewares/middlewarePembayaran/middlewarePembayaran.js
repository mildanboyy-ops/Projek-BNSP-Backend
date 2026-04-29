const { body, param } = require("express-validator"); // 🔥 tambahin param

const validateCreatePembayaran = [
    body("tagihanId")
        .notEmpty().withMessage("tagihanId wajib diisi")
        .isInt().withMessage("tagihanId harus angka"),

    body("tanggalBayar")
        .notEmpty().withMessage("tanggalBayar wajib diisi")
        .isISO8601().withMessage("Format tanggal tidak valid"),

    body("metode")
        .notEmpty().withMessage("metode wajib diisi")
        .isIn(["CASH", "TRANSFER", "EWALLET"]).withMessage("Metode tidak valid"),

    body("jumlahBayar")
        .notEmpty().withMessage("jumlahBayar wajib diisi")
        .isNumeric().withMessage("jumlahBayar harus angka"),

    body("paymentCode")
        .optional()
        .isString().withMessage("paymentCode harus string"),
];

const validateUpdatePembayaran = [
    param("id")
        .isUUID().withMessage("ID harus UUID"), 

    body("tagihanId")
        .optional()
        .isInt().withMessage("tagihanId harus angka"),

    body("tanggalBayar")
        .optional()
        .isISO8601().withMessage("Format tanggal tidak valid"),

    body("metode")
        .optional()
        .isIn(["CASH", "TRANSFER", "EWALLET"]).withMessage("Metode tidak valid"),

    body("jumlahBayar")
        .optional()
        .isNumeric().withMessage("jumlahBayar harus angka"),
];

const validateIdPembayaran = [
    param("id")
        .isUUID().withMessage("ID harus UUID"),
];

module.exports = {
    validateCreatePembayaran,
    validateUpdatePembayaran,
    validateIdPembayaran
};