const db = require("../../db/models");
const { Absensi } = db;

const tampilAbsensi = async () => {
  return await Absensi.findAll({
    order: [["createdAt", "DESC"]]
  });
};

const tampilAbsensiById = async (uuid) => {
  return await Absensi.findOne({ where: { uuid } });
};

const tambahAbsensi = async (data) => {
  return await Absensi.create(data);
};

const ubahAbsensi = async (uuid, data) => {
  const absensi = await Absensi.findOne({ where: { uuid } });
  if (!absensi) throw new Error("Absensi tidak ditemukan");

  await absensi.update(data);
  return tampilAbsensiById(uuid);
};

const hapusAbsensi = async (uuid) => {
  const absensi = await Absensi.findOne({ where: { uuid } });
  if (!absensi) throw new Error("Absensi tidak ditemukan");

  await absensi.destroy();
  return true;
};

module.exports = {
  tampilAbsensi,
  tampilAbsensiById,
  tambahAbsensi,
  ubahAbsensi,
  hapusAbsensi
};