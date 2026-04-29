const { success, error } = require("../../utils/response.js");

const {
    tampilTagihan,
    tambahTagihan,
    tampilTagihanById,
    ubahTagihan,
    hapusTagihan
} = require("./service.js")

const getAllTagihan = async (req, res) => {
    try {
        const data = await tampilTagihan();
        return success(res, "Berhasil ambil data tagihan", data);
    } catch (err) {
        return error(res, err.message);
    }
};

const getTagihanById = async (req, res) => {
    try {
        const { id } = req.params;

        const data = await tampilTagihanById(id);

        if (!data) return error(res, "Data tidak ditemukan", 404);

        return success(res, "Berhasil ambil detail tagihan", data);
    } catch (err) {
        return error(res, err.message);
    }
};

const createTagihan = async (req, res) => {
    try {
        const data = await tambahTagihan(req.body);
        return success(res, "Berhasil tambah tagihan", data);
    } catch (err) {
        return error(res, err.message);
    }
};

const updateTagihan = async (req, res) => {
    try {
        const { id } = req.params;

        const data = await ubahTagihan(id, req.body);

        if (!data) return error(res, "Data tidak ditemukan", 404);

        return success(res, "Berhasil update tagihan", data);
    } catch (err) {
        return error(res, err.message);
    }
};

const deleteTagihan = async (req, res) => {
    try {
        const { id } = req.params;

        const data = await hapusTagihan(id);

        if (!data) return error(res, "Data tidak ditemukan", 404);

        return success(res, "Berhasil hapus tagihan");
    } catch (err) {
        return error(res, err.message);
    }
};

module.exports = {
    getAllTagihan,
    getTagihanById,
    createTagihan,
    updateTagihan,
    deleteTagihan
}