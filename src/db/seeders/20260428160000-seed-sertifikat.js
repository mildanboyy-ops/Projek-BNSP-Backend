'use strict';

const { v4: uuidv4 } = require('uuid');
const { QueryTypes } = require('sequelize');

module.exports = {
  async up(queryInterface) {
    const now = new Date();

    const siswas = await queryInterface.sequelize.query(
      `SELECT id FROM Siswa`,
      { type: QueryTypes.SELECT }
    );

    if (!siswas.length) {
      throw new Error("Data Siswa kosong");
    }

    const sertifikatData = siswas.slice(0, 5).map((siswa, index) => ({
      uuid: uuidv4(),
      title: index % 2 === 0 ? 'Sertifikat Kompetensi Keahlian' : 'Sertifikat Kelulusan PKL',
      nomorSertifikat: `CERT/BNSP/2026/${1000 + index}`,
      fileUrl: `/uploads/sertifikat/cert-${1000 + index}.pdf`,
      siswaId: siswa.id,
      tanggalTerbit: '2026-04-15',
      createdAt: now,
      updatedAt: now
    }));

    await queryInterface.bulkInsert('Sertifikat', sertifikatData);
  },

  async down(queryInterface) {
    await queryInterface.bulkDelete('Sertifikat', null, {});
  }
};
