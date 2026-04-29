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

    const gurus = await queryInterface.sequelize.query(
      `SELECT id FROM Guru`,
      { type: QueryTypes.SELECT }
    );

    const notifications = [];

    // Notifications for Siswa
    siswas.slice(0, 3).forEach(siswa => {
      notifications.push({
        uuid: uuidv4(),
        userId: siswa.id,
        userType: 'siswa',
        title: 'Tagihan Pembayaran',
        message: 'Tagihan SPP bulan Mei 2026 telah diterbitkan. Silakan lakukan pembayaran.',
        isRead: false,
        createdAt: now,
        updatedAt: now
      });
    });

    // Notifications for Guru
    gurus.slice(0, 2).forEach(guru => {
      notifications.push({
        uuid: uuidv4(),
        userId: guru.id,
        userType: 'guru',
        title: 'Rapat Koordinasi',
        message: 'Rapat evaluasi kurikulum akan dilaksanakan pada hari Jumat pukul 14:00.',
        isRead: false,
        createdAt: now,
        updatedAt: now
      });
    });

    await queryInterface.bulkInsert('Notification', notifications);
  },

  async down(queryInterface) {
    await queryInterface.bulkDelete('Notification', null, {});
  }
};
