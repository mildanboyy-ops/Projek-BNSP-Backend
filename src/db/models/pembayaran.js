'use strict';

module.exports = (sequelize, DataTypes) => {

  const Pembayaran = sequelize.define(
    'Pembayaran',
    {
      id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
      },

      uuid: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        unique: true
      },

      tagihanId: {
        type: DataTypes.INTEGER,
        allowNull: false
      },

      tanggalBayar: {
        type: DataTypes.DATE,
        allowNull: false
      },

      metode: {
        type: DataTypes.ENUM('CASH', 'TRANSFER'),
        defaultValue: 'CASH'
      },

      jumlahBayar: {
        type: DataTypes.INTEGER,
        allowNull: false
      },

      paymentCode: {
        type: DataTypes.STRING
      },

      buktiPembayaran: {
        type: DataTypes.STRING,
        allowNull: true
      },

      keterangan: {
        type: DataTypes.STRING,
        allowNull: true
      }
    },
    {
      tableName: 'Pembayaran',
      timestamps: true
    }
  );

  Pembayaran.associate = (models) => {

    Pembayaran.belongsTo(models.Tagihan, {
      foreignKey: 'tagihanId',
      as: 'tagihan'
    });

  };

  return Pembayaran;
};