const { success, error } = require("../../utils/response.js")

const {
  tambahGuru,
  tampilGuru,
  tampilGuruById,
  ubahGuru,
  hapusGuru,
} = require("./service.js")

const getAllGuru = async (req, res) => {
  try {

    const data = await tampilGuru()

    return success(res, "Data guru berhasil didapatkan", data)

  } catch (err) {

    return error(res, err.message)

  }
}

const getGuruByUuid = async (req, res) => {
  try {

    const { uuid } = req.params

    const data = await tampilGuruById(uuid)

    if (!data) {
      return error(res, "Guru tidak ditemukan", 404)
    }

    return success(res, "Detail guru berhasil didapatkan", data)

  } catch (err) {

    return error(res, err.message)

  }
}

const createGuru = async (req, res) => {
  try {

    const data = await tambahGuru(req.body)

    return success(res, "Guru berhasil dibuat", data)

  } catch (err) {

    return error(res, err.message)

  }
}

const updateGuru = async (req, res) => {
  try {

    const { uuid } = req.params

    const data = await ubahGuru(uuid, req.body)

    return success(res, "Guru berhasil diupdate", data)

  } catch (err) {

    return error(res, err.message)

  }
}

const deleteGuru = async (req, res) => {
  try {

    const { uuid } = req.params

    await hapusGuru(uuid)

    return success(res, "Guru berhasil dihapus")

  } catch (err) {

    return error(res, err.message)

  }
}

module.exports = {
  getAllGuru,
  getGuruByUuid,
  createGuru,
  updateGuru,
  deleteGuru
}