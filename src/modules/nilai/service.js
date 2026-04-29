const db = require("../../db/models");
const { Nilai } = db;

const tampilNilai = async () => {
  return await Nilai.findAll({
    order: [["createdAt", "DESC"]]
  });
};

const tampilNilaiById = async (uuid) => {
  return await Nilai.findOne({ where: { uuid } });
};

const tambahNilai = async (data) => {
  return await Nilai.create(data);
};

const ubahNilai = async (uuid, data) => {
  const nilai = await Nilai.findOne({ where: { uuid } });
  if (!nilai) throw new Error("Nilai tidak ditemukan");

  await nilai.update(data);
  return tampilNilaiById(uuid);
};

const hapusNilai = async (uuid) => {
  const nilai = await Nilai.findOne({ where: { uuid } });
  if (!nilai) throw new Error("Nilai tidak ditemukan");

  await nilai.destroy();
  return true;
};

module.exports = {
  tampilNilai,
  tampilNilaiById,
  tambahNilai,
  ubahNilai,
  hapusNilai
};