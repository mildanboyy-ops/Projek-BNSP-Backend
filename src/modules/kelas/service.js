const db = require("../../db/models");
const { Kelas } = db;

const tampilKelas = async () => {
  return await Kelas.findAll({
    order: [["createdAt", "DESC"]]
  });
};

const tampilKelasById = async (uuid) => {
  return await Kelas.findOne({ where: { uuid } });
};

const tambahKelas = async (data) => {
  return await Kelas.create(data);
};

const ubahKelas = async (uuid, data) => {
  const kelas = await Kelas.findOne({ where: { uuid } });
  if (!kelas) throw new Error("Kelas tidak ditemukan");

  await kelas.update(data);
  return tampilKelasById(uuid);
};

const hapusKelas = async (uuid) => {
  const kelas = await Kelas.findOne({ where: { uuid } });
  if (!kelas) throw new Error("Kelas tidak ditemukan");

  await kelas.destroy();
  return true;
};

module.exports = {
  tampilKelas,
  tampilKelasById,
  tambahKelas,
  ubahKelas,
  hapusKelas
};