'use strict';

const { v4: uuidv4 } = require('uuid');
const { QueryTypes } = require('sequelize');

module.exports = {
  async up(queryInterface) {
    const now = new Date();

    const gurus = await queryInterface.sequelize.query(
      `SELECT id FROM Guru`,
      { type: QueryTypes.SELECT }
    );

    const mapels = await queryInterface.sequelize.query(
      `SELECT id FROM Mapel`,
      { type: QueryTypes.SELECT }
    );

    if (!gurus.length || !mapels.length) {
      throw new Error("Data Guru / Mapel kosong");
    }

    const materiData = [
      {
        uuid: uuidv4(),
        title: 'Pengenalan Algoritma Dasar',
        description: 'Modul pengenalan struktur data dan algoritma untuk pemula.',
        fileUrl: '/uploads/materi/algoritma-dasar.pdf',
        mapelId: mapels[0].id,
        guruId: gurus[0].id,
        isActive: true,
        createdAt: now,
        updatedAt: now
      },
      {
        uuid: uuidv4(),
        title: 'Pemrograman Web dengan Node.js',
        description: 'Langkah-langkah membangun API menggunakan Express dan Sequelize.',
        fileUrl: '/uploads/materi/web-nodejs.pdf',
        mapelId: mapels[1 % mapels.length].id,
        guruId: gurus[1 % gurus.length].id,
        isActive: true,
        createdAt: now,
        updatedAt: now
      },
      {
        uuid: uuidv4(),
        title: 'Manajemen Basis Data Relasional',
        description: 'Teori normalisasi dan implementasi SQL.',
        fileUrl: '/uploads/materi/database-mgmt.pdf',
        mapelId: mapels[2 % mapels.length].id,
        guruId: gurus[2 % gurus.length].id,
        isActive: true,
        createdAt: now,
        updatedAt: now
      }
    ];

    await queryInterface.bulkInsert('Materi', materiData);
  },

  async down(queryInterface) {
    await queryInterface.bulkDelete('Materi', null, {});
  }
};
