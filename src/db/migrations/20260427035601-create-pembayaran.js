'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {

    await queryInterface.createTable('Pembayaran', {

      id: {
        type: Sequelize.INTEGER,
        autoIncrement: true,
        primaryKey: true
      },

      uuid: {
        type: Sequelize.UUID,
        defaultValue: Sequelize.UUIDV4,
        unique: true
      },

      tagihanId: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: {
          model: 'Tagihan',
          key: 'id'
        },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE'
      },

      tanggalBayar: {
        type: Sequelize.DATE,
        allowNull: false
      },

      metode: {
        type: Sequelize.ENUM('CASH', 'TRANSFER'),
        defaultValue: 'CASH'
      },

      jumlahBayar: {
        type: Sequelize.INTEGER,
        allowNull: false
      },

      paymentCode: {
        type: Sequelize.STRING
      },

      buktiPembayaran: {
        type: Sequelize.STRING
      },

      keterangan: {
        type: Sequelize.STRING
      },

      createdAt: {
        type: Sequelize.DATE
      },

      updatedAt: {
        type: Sequelize.DATE
      }

    });
  },

  async down(queryInterface) {
    await queryInterface.dropTable('Pembayaran');
  }
};