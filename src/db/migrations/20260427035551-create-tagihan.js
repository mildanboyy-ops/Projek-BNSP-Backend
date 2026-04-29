'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {

    await queryInterface.createTable('Tagihan', {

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

      siswaId: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: {
          model: 'Siswa',
          key: 'id'
        },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE'
      },

      bulan: {
        type: Sequelize.STRING
      },

      tahun: {
        type: Sequelize.INTEGER
      },

      jumlah: {
        type: Sequelize.INTEGER,
        allowNull: false
      },

      status: {
        type: Sequelize.ENUM('UNPAID', 'PAID'),
        defaultValue: 'UNPAID'
      },

      keterangan: {
        type: Sequelize.STRING
      },

      jatuhTempo: {
        type: Sequelize.DATE
      },

      denda: {
        type: Sequelize.INTEGER,
        defaultValue: 0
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
    await queryInterface.dropTable('Tagihan');
  }
};