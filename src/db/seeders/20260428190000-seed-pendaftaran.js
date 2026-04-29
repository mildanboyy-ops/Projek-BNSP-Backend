'use strict';

const { v4: uuidv4 } = require('uuid');
const bcrypt = require('bcrypt');

module.exports = {
  async up(queryInterface) {
    const now = new Date();
    const hashedPassword = await bcrypt.hash('password123', 10);

    await queryInterface.bulkInsert('Pendaftaran', [
      {
        uuid: uuidv4(),
        nama: 'Calon Siswa A',
        email: 'calon.a@example.com',
        password: hashedPassword,
        nisn: '9988776655',

        provinceId: '32',
        regencyId: '3201',
        districtId: '3201010',
        villageId: '3201010001',

        status: 'PENDING',
        tanggalDaftar: now,
        createdAt: now,
        updatedAt: now
      },
      {
        uuid: uuidv4(),
        nama: 'Calon Siswa B',
        email: 'calon.b@example.com',
        password: hashedPassword,
        nisn: '9988776654',

        provinceId: '32',
        regencyId: '3202',
        districtId: '3202010',
        villageId: '3202010001',

        status: 'PENDING',
        tanggalDaftar: now,
        createdAt: now,
        updatedAt: now
      }
    ], {});
  },

  async down(queryInterface) {
    await queryInterface.bulkDelete('Pendaftaran', null, {});
  }
};