const db = require("../../db/models");
const { Jadwal } = db;

const tampilJadwal = async () => {
  return await Jadwal.findAll({
    order: [["createdAt", "DESC"]]
  });
};

const tampilJadwalById = async (uuid) => {
  return await Jadwal.findOne({ where: { uuid } });
};

const tambahJadwal = async (data) => {
  return await Jadwal.create(data);
};

const ubahJadwal = async (uuid, data) => {
  const jadwal = await Jadwal.findOne({ where: { uuid } });
  if (!jadwal) throw new Error("Jadwal tidak ditemukan");

  await jadwal.update(data);
  return tampilJadwalById(uuid);
};

const hapusJadwal = async (uuid) => {
  const jadwal = await Jadwal.findOne({ where: { uuid } });
  if (!jadwal) throw new Error("Jadwal tidak ditemukan");

  await jadwal.destroy();
  return true;
};

module.exports = {
  tampilJadwal,
  tampilJadwalById,
  tambahJadwal,
  ubahJadwal,
  hapusJadwal
};