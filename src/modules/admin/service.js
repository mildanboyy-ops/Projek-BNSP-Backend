const bcrypt = require("bcrypt")
const db = require("../../db/models/index.js")

const { Admin, Pengumuman } = db

const tampilAdmin = async () => {
  return await Admin.findAll({
    where: { role: "admin" },
    attributes: { exclude: ["password"] },
    include: [
      {
        model: Pengumuman,
        as: "pengumuman"
      }
    ]
  })
}

const tampilAdminById = async (uuid) => {
  return await Admin.findOne({
    where: {
      uuid,
      role: "admin"
    },
    attributes: { exclude: ["password"] },
    include: [
      {
        model: Pengumuman,
        as: "pengumuman"
      }
    ]
  })
}

const tambahAdmin = async (data) => {

  const password = await bcrypt.hash(data.password, 10)

  return await Admin.create({
    name: data.name,
    email: data.email,
    password,
    role: "admin"
  })
}

const ubahAdmin = async (uuid, data) => {

  const admin = await Admin.findOne({
    where: { uuid, role: "admin" }
  })

  if (!admin) {
    throw new Error("Admin tidak ditemukan")
  }

  if (data.password) {
    data.password = await bcrypt.hash(data.password, 10)
  }

  await admin.update(data)

  return tampilAdminById(uuid)
}

const hapusAdmin = async (uuid) => {

  const admin = await Admin.findOne({
    where: { uuid, role: "admin" }
  })

  if (!admin) {
    throw new Error("Admin tidak ditemukan")
  }

  await admin.destroy()

  return true
}

module.exports = {
  tampilAdmin,
  tampilAdminById,
  tambahAdmin,
  ubahAdmin,
  hapusAdmin
}