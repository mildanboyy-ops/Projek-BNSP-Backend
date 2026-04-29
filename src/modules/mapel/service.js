const db = require("../../db/models");
const { Mapel } = db;

const tampilMapel = async () => {
  return await Mapel.findAll({
    order: [["createdAt", "DESC"]]
  });
};

const tampilMapelById = async (uuid) => {
  return await Mapel.findOne({ where: { uuid } });
};

const tambahMapel = async (data) => {
  return await Mapel.create(data);
};

const ubahMapel = async (uuid, data) => {
  const mapel = await Mapel.findOne({ where: { uuid } });
  if (!mapel) throw new Error("Mapel tidak ditemukan");

  await mapel.update(data);
  return tampilMapelById(uuid);
};

const hapusMapel = async (uuid) => {
  const mapel = await Mapel.findOne({ where: { uuid } });
  if (!mapel) throw new Error("Mapel tidak ditemukan");

  await mapel.destroy();
  return true;
};

module.exports = {
  tampilMapel,
  tampilMapelById,
  tambahMapel,
  ubahMapel,
  hapusMapel
};