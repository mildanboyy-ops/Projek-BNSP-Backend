'use strict';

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

    const guruMapelData = [];

    // Assign each mapel to a guru (many-to-many relationship)
    mapels.forEach((mapel, index) => {
      // Each mapel gets at least one guru
      guruMapelData.push({
        guruId: gurus[index % gurus.length].id,
        mapelId: mapel.id,
        createdAt: now,
        updatedAt: now
      });

      // Optionally assign some mapels to a second guru for realism
      if (index % 3 === 0) {
        guruMapelData.push({
          guruId: gurus[(index + 1) % gurus.length].id,
          mapelId: mapel.id,
          createdAt: now,
          updatedAt: now
        });
      }
    });

    await queryInterface.bulkInsert('GuruMapel', guruMapelData);
  },

  async down(queryInterface) {
    await queryInterface.bulkDelete('GuruMapel', null, {});
  }
};
