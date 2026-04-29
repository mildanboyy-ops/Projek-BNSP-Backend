const { success, error } = require("../../utils/response.js");

const {
    tampilPembayaran,
    tambahPembayaran,
    tampilPembayaranById,
    ubahPembayaran,
    hapusPembayaran
} = require("./service.js")

const getAllPembayaran = async (req, res) => {
    try {
        const data = await tampilPembayaran();
        return success(res, "Berhasil ambil data pembayaran", data);
    } catch (err) {
        return error(res, err.message);
    }
};

const getPembayaranById = async (req, res) => {
    try {
        const { id } = req.params;

        const data = await tampilPembayaranById(id);

        if (!data) return error(res, "Data tidak ditemukan", 404);

        return success(res, "Berhasil ambil detail pembayaran", data);
    } catch (err) {
        return error(res, err.message);
    }
};

const createPembayaran = async (req, res) => {
    try {
        const data = await tambahPembayaran(req.body);
        return success(res, "Berhasil tambah pembayaran", data);
    } catch (err) {
        return error(res, err.message);
    }
};

const updatePembayaran = async (req, res) => {
    try {
        const { id } = req.params;

        const data = await ubahPembayaran(id, req.body);

        if (!data) return error(res, "Data tidak ditemukan", 404);

        return success(res, "Berhasil update pembayaran", data);
    } catch (err) {
        return error(res, err.message);
    }
};

const deletePembayaran = async (req, res) => {
    try {
        const { id } = req.params;

        const data = await hapusPembayaran(id);

        if (!data) return error(res, "Data tidak ditemukan", 404);

        return success(res, "Berhasil hapus pembayaran");
    } catch (err) {
        return error(res, err.message);
    }
};

module.exports = {
    getAllPembayaran,
    getPembayaranById,
    createPembayaran,
    updatePembayaran,
    deletePembayaran
}