const { success, error } = require("../../utils/response");

const {
  tampilTugas,
  tampilTugasById,
  tambahTugas,
  ubahTugas,
  hapusTugas,
} = require("./service");

const getAllTugas = async (req, res) => {
  try {
    const data = await tampilTugas();
    return success(res, "Data tugas berhasil didapatkan", data);
  } catch (err) {
    return error(res, err.message);
  }
};

const getTugasById = async (req, res) => {
  try {
    const { id } = req.params;
    const data = await tampilTugasById(id);
    return success(res, "Detail tugas berhasil didapatkan", data);
  } catch (err) {
    return error(res, err.message);
  }
};

const createTugas = async (req, res) => {
  try {
    const payload = req.user;
    const body = req.body;

    if (req.file) {
      body.file = "uploads/" + req.file.filename;
    }

    const data = await tambahTugas({
      ...body,
      created_by: payload?.id
    });

    return success(res, "Tugas berhasil dibuat", data);

  } catch (err) {
    return error(res, err.message);
  }
};

const updateTugas = async (req, res) => {
  try {
    const { id } = req.params;
    const body = req.body;

    if (req.file) {
      body.file = "uploads/" + req.file.filename;
    }

    const data = await ubahTugas(id, body);

    return success(res, "Tugas berhasil diupdate", data);

  } catch (err) {
    return error(res, err.message);
  }
};

const deleteTugas = async (req, res) => {
  try {
    const { id } = req.params;

    await hapusTugas(id);

    return success(res, "Tugas berhasil dihapus");

  } catch (err) {
    return error(res, err.message);
  }
};

module.exports = {
  getAllTugas,
  getTugasById,
  createTugas,
  updateTugas,
  deleteTugas,
};