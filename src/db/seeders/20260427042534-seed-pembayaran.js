const { v4: uuidv4 } = require('uuid');
const { QueryTypes } = require('sequelize');

module.exports = {
  async up(queryInterface) {

    const now = new Date();

    const tagihans = await queryInterface.sequelize.query(
      `SELECT id, jumlah FROM Tagihan WHERE status = 'PAID'`,
      { type: QueryTypes.SELECT }
    );

    if (!tagihans.length) {
      console.log("Tidak ada tagihan PAID untuk di-seed ke Pembayaran");
      return;
    }

    const pembayaranData = tagihans.map((tagihan, index) => ({
      uuid: uuidv4(),
      tagihanId: tagihan.id,
      tanggalBayar: new Date(),
      metode: index % 2 === 0 ? 'CASH' : 'TRANSFER',
      jumlahBayar: tagihan.jumlah,
      paymentCode: `PAY-${String(index + 1).padStart(3, "0")}`,
      buktiPembayaran: index % 2 === 0 ? null : `bukti-${index}.jpg`,
      keterangan: `Lunas pembayaran ke-${index + 1}`,
      createdAt: now,
      updatedAt: now
    }));

    await queryInterface.bulkInsert('Pembayaran', pembayaranData);

  },

  async down(queryInterface) {
    await queryInterface.bulkDelete('Pembayaran', null, {});
  }
};