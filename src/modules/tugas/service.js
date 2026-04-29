const db = require("../../db/models");
const { Tugas } = db;

const tampilTugas = async () => {
  return await Tugas.findAll({
    order: [["createdAt", "DESC"]]
  });
};

const tampilTugasById = async (uuid) => {
  return await Tugas.findOne({ where: { uuid } });
};

const tambahTugas = async (data) => {
  return await Tugas.create(data);
};

const ubahTugas = async (uuid, data) => {
  const tugas = await Tugas.findOne({ where: { uuid } });
  if (!tugas) throw new Error("Tugas tidak ditemukan");

  await tugas.update(data);
  return tampilTugasById(uuid);
};

const hapusTugas = async (uuid) => {
  const tugas = await Tugas.findOne({ where: { uuid } });
  if (!tugas) throw new Error("Tugas tidak ditemukan");

  await tugas.destroy();
  return true;
};

module.exports = {
  tampilTugas,
  tampilTugasById,
  tambahTugas,
  ubahTugas,
  hapusTugas
};