const db = require("../../db/models");
const { Pengumuman } = db;

const tampilPengumuman = async () => {
  return await Pengumuman.findAll({
    order: [["createdAt", "DESC"]]
  });
};

const tampilPengumumanById = async (uuid) => {
  return await Pengumuman.findOne({ where: { uuid } });
};

const tambahPengumuman = async (data) => {
  return await Pengumuman.create(data);
};

const ubahPengumuman = async (uuid, data) => {
  const pengumuman = await Pengumuman.findOne({ where: { uuid } });
  if (!pengumuman) throw new Error("Pengumuman tidak ditemukan");

  await pengumuman.update(data);
  return tampilPengumumanById(uuid);
};

const hapusPengumuman = async (uuid) => {
  const pengumuman = await Pengumuman.findOne({ where: { uuid } });
  if (!pengumuman) throw new Error("Pengumuman tidak ditemukan");

  await pengumuman.destroy();
  return true;
};

module.exports = {
  tampilPengumuman,
  tampilPengumumanById,
  tambahPengumuman,
  ubahPengumuman,
  hapusPengumuman
};