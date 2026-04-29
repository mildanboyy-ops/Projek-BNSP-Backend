const bcrypt = require("bcrypt");
const db = require("../../db/models");
const { Guru } = db;

const tampilGuru = async () => {
  return await Guru.findAll({
    attributes: { exclude: ["password"] },
    order: [["createdAt", "DESC"]]
  });
};

const tampilGuruById = async (uuid) => {
  return await Guru.findOne({
    where: { uuid },
    attributes: { exclude: ["password"] }
  });
};

const tambahGuru = async (data) => {
  if (data.password) {
    data.password = await bcrypt.hash(data.password, 10);
  }
  return await Guru.create(data);
};

const ubahGuru = async (uuid, data) => {
  const guru = await Guru.findOne({ where: { uuid } });

  if (!guru) {
    throw new Error("Guru tidak ditemukan");
  }

  if (data.password) {
    data.password = await bcrypt.hash(data.password, 10);
  }

  await guru.update(data);

  return tampilGuruById(uuid);
};

const hapusGuru = async (uuid) => {
  const guru = await Guru.findOne({ where: { uuid } });

  if (!guru) {
    throw new Error("Guru tidak ditemukan");
  }

  await guru.destroy();

  return true;
};

module.exports = {
  tampilGuru,
  tampilGuruById,
  tambahGuru,
  ubahGuru,
  hapusGuru
};