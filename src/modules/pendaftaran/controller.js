const { Pendaftaran, Siswa, sequelize } = require('../../db/models');
const { success, error } = require('../../utils/response');
const bcrypt = require('bcrypt');

// ================= REGISTER =================
const registerSiswa = async (req, res) => {
  try {
    const { nama, email, password, nisn } = req.body;

    if (!nama || !email || !password || !nisn) {
      return error(res, "Semua field wajib diisi", 400);
    }

    const existing = await Pendaftaran.findOne({ where: { email } });
    if (existing) {
      return error(res, "Email sudah digunakan dalam pendaftaran", 400);
    }

    const existingSiswa = await Siswa.findOne({ where: { email } });
    if (existingSiswa) {
      return error(res, "Email sudah terdaftar sebagai siswa", 400);
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const data = await Pendaftaran.create({
      nama,
      email,
      password: hashedPassword,
      nisn,
      status: 'PENDING'
    });

    return success(
      res,
      "Pendaftaran berhasil dikirim. Tunggu persetujuan admin.",
      data
    );
  } catch (err) {
    return error(res, err.message);
  }
};

// ================= GET ALL =================
const getAllPendaftaran = async (req, res) => {
  try {
    const data = await Pendaftaran.findAll({
      order: [['createdAt', 'DESC']]
    });

    return success(res, "Data pendaftaran berhasil didapatkan", data);
  } catch (err) {
    return error(res, err.message);
  }
};

// ================= APPROVE =================
const approvePendaftaran = async (req, res) => {
  const t = await sequelize.transaction();

  try {
    const { uuid } = req.params;
    const { kelasId } = req.body;

    if (!kelasId) {
      return error(res, "kelasId wajib diisi", 400);
    }

    const pendaftaran = await Pendaftaran.findOne({
      where: { uuid },
      transaction: t
    });

    if (!pendaftaran) throw new Error("Data pendaftaran tidak ditemukan");
    if (pendaftaran.status !== 'PENDING') {
      throw new Error("Pendaftaran sudah diproses");
    }

    const tahun = new Date().getFullYear();
    let nis;
    let isExist = true;

    while (isExist) {
      const randomDigit = String(Math.floor(10000 + Math.random() * 90000));
      nis = `${tahun}${randomDigit}`;

      const check = await Siswa.findOne({ where: { nis }, transaction: t });
      if (!check) isExist = false;
    }

    const siswa = await Siswa.create({
      name: pendaftaran.nama,
      email: pendaftaran.email,
      password: pendaftaran.password,
      nis,
      kelasId,
      status: 'aktif'
    }, { transaction: t });

    await pendaftaran.update(
      { status: 'APPROVED' },
      { transaction: t }
    );

    await t.commit();

    return success(res, "Pendaftaran disetujui. Akun siswa telah aktif.", siswa);

  } catch (err) {
    await t.rollback();
    return error(res, err.message);
  }
};

// ================= REJECT =================
const rejectPendaftaran = async (req, res) => {
  try {
    const { uuid } = req.params;

    const pendaftaran = await Pendaftaran.findOne({ where: { uuid } });

    if (!pendaftaran) {
      return error(res, "Data pendaftaran tidak ditemukan", 404);
    }

    if (pendaftaran.status !== 'PENDING') {
      return error(res, "Pendaftaran sudah diproses", 400);
    }

    await pendaftaran.update({ status: 'REJECTED' });

    return success(res, "Pendaftaran ditolak.");
  } catch (err) {
    return error(res, err.message);
  }
};

module.exports = {
  registerSiswa,
  getAllPendaftaran,
  approvePendaftaran,
  rejectPendaftaran
};