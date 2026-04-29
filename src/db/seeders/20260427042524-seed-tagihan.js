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

    const tagihanData = [];

    siswas.forEach((siswa, index) => {
      // April Tagihan
      tagihanData.push({
        uuid: uuidv4(),
        siswaId: siswa.id,
        bulan: 'April',
        tahun: 2026,
        jumlah: 500000,
        status: index % 2 === 0 ? 'PAID' : 'UNPAID',
        keterangan: 'SPP Bulan April',
        jatuhTempo: new Date('2026-04-10'),
        denda: index % 3 === 0 ? 0 : 10000,
        createdAt: now,
        updatedAt: now
      });

      // Mei Tagihan
      tagihanData.push({
        uuid: uuidv4(),
        siswaId: siswa.id,
        bulan: 'Mei',
        tahun: 2026,
        jumlah: 500000,
        status: index % 3 === 0 ? 'PAID' : 'UNPAID',
        keterangan: 'SPP Bulan Mei',
        jatuhTempo: new Date('2026-05-10'),
        denda: 0,
        createdAt: now,
        updatedAt: now
      });
    });

    await queryInterface.bulkInsert('Tagihan', tagihanData);

  },

  async down(queryInterface) {
    await queryInterface.bulkDelete('Tagihan', null, {});
  }
};