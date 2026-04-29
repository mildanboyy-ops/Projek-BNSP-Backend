const bcrypt = require("bcrypt");
const db = require("../../db/models");
const { Siswa } = db;

const tampilSiswa = async () => {
  return await Siswa.findAll({
    attributes: { exclude: ["password"] },
    order: [["createdAt", "DESC"]]
  });
};

const tampilSiswaById = async (uuid) => {
  return await Siswa.findOne({
    where: { uuid },
    attributes: { exclude: ["password"] }
  });
};

const tambahSiswa = async (data) => {
  if (data.password) {
    data.password = await bcrypt.hash(data.password, 10);
  }
  return await Siswa.create(data);
};

const ubahSiswa = async (uuid, data) => {
  const siswa = await Siswa.findOne({ where: { uuid } });

  if (!siswa) throw new Error("Siswa tidak ditemukan");

  if (data.password) {
    data.password = await bcrypt.hash(data.password, 10);
  }

  await siswa.update(data);

  await siswa.reload();

  return siswa;
};

const hapusSiswa = async (uuid) => {
  const siswa = await Siswa.findOne({ where: { uuid } });
  if (!siswa) throw new Error("Siswa tidak ditemukan");

  await siswa.destroy();
  return true;
};

module.exports = {
  tampilSiswa,
  tampilSiswaById,
  tambahSiswa,
  ubahSiswa,
  hapusSiswa
};