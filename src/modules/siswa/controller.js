const { success, error } = require("../../utils/response")

const {
  tampilSiswa,
  tampilSiswaById,
  tambahSiswa,
  ubahSiswa,
  hapusSiswa
} = require("./service")

const getAllSiswa = async (req, res) => {
  try {

    const data = await tampilSiswa()

    return success(res, "Data siswa berhasil didapatkan", data)

  } catch (err) {

    return error(res, err.message)

  }
}

const getSiswaByUuid = async (req, res) => {
  try {

    const { uuid } = req.params

    const data = await tampilSiswaById(uuid)

    return success(res, "Detail siswa berhasil didapatkan", data)

  } catch (err) {

    return error(res, err.message)

  }
}

const createSiswa = async (req, res) => {
  try {

    const payload = req.user

    const data = await tambahSiswa({
      ...req.body,
      created_by: payload?.id
    })

    return success(res, "Siswa berhasil dibuat", data)

  } catch (err) {

    return error(res, err.message)

  }
}

const updateSiswa = async (req, res) => {
  try {

    const { uuid } = req.params

    const data = await ubahSiswa(uuid, req.body)

    return success(res, "Siswa berhasil diupdate", data)

  } catch (err) {

    return error(res, err.message)

  }
}

const deleteSiswa = async (req, res) => {
  try {

    const { uuid } = req.params

    await hapusSiswa(uuid)

    return success(res, "Siswa berhasil dihapus")

  } catch (err) {

    return error(res, err.message)

  }
}

module.exports = {
  getAllSiswa,
  getSiswaByUuid,
  createSiswa,
  updateSiswa,
  deleteSiswa
}